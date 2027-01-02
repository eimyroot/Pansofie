"""Local stdio-only MCP admission filter. No remote listener or command tool."""
import json
import pathlib
import hashlib
import os
import re
import stat
import tempfile
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
TOOLS = frozenset({"read_file", "list_dir", "list_files"})
MAX_LINE = 1024 * 1024


def reply(message):
    print(json.dumps(message, ensure_ascii=False), flush=True)


def error(request_id, code, message):
    reply({"jsonrpc": "2.0", "id": request_id,
           "error": {"code": code, "message": message}})


def review_path(path):
    if not isinstance(path, str) or not path or "\\" in path or "\x00" in path:
        raise ValueError("Invalid reviewed path")
    components = path.split("/")
    if any(not c or c in (".", "..") or c.startswith(".") or
           re.search(r"(^|[_.-])(env|credentials?|keys?|secrets?|tokens?|private)([_.-]|$)", c, re.I)
           for c in components):
        raise ValueError("Unreviewable path")
    if pathlib.PurePosixPath(path).suffix not in (".md", ".py", ".toml", ".json", ".jsx", ".mjs"):
        raise ValueError("Unreviewable file type")
    return components


def read_reviewed(root, path, digest):
    parts = review_path(path)
    if not isinstance(digest, str) or not re.fullmatch(r"[a-f0-9]{64}", digest):
        raise ValueError("Invalid reviewed hash")
    fd = os.open(root, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        for component in parts[:-1]:
            child = os.open(component, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=fd)
            os.close(fd)
            fd = child
        file_fd = os.open(parts[-1], os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd)
        with os.fdopen(file_fd, "rb") as file:
            st = os.fstat(file.fileno())
            if not stat.S_ISREG(st.st_mode) or st.st_nlink != 1 or st.st_size > 1024 * 1024:
                raise ValueError("Unreviewable file")
            data = file.read(1024 * 1024 + 1)
        if len(data) > 1024 * 1024 or hashlib.sha256(data).hexdigest() != digest:
            raise ValueError("Approved hash mismatch")
        data.decode("utf-8")
        return data
    finally:
        os.close(fd)


def snapshot(root, destination):
    root_fd = os.open(root, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        config_fd = os.open(".devcontainer", os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=root_fd)
        try:
            manifest_fd = os.open("read-allowlist.json", os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=config_fd)
            with os.fdopen(manifest_fd, "rb") as stream:
                info = os.fstat(stream.fileno())
                if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_size > 32768:
                    raise ValueError("Invalid review manifest")
                manifest = json.loads(stream.read(32769))
        finally:
            os.close(config_fd)
    finally:
        os.close(root_fd)
    if not isinstance(manifest, dict) or not manifest or len(manifest) > 100:
        raise ValueError("Invalid review manifest")
    for path, digest in manifest.items():
        data = read_reviewed(root, path, digest)
        target = destination.joinpath(*review_path(path))
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        target.chmod(0o400)
    return frozenset(manifest)


def main():
    if len(sys.argv) != 1:
        raise SystemExit("No workspace override allowed")
    try:
        with tempfile.TemporaryDirectory(prefix="mcp-reviewed-") as directory:
            reviewed = pathlib.Path(directory)
            allowed = snapshot(ROOT, reviewed)
            serve(reviewed, allowed)
    except (OSError, ValueError):
        raise SystemExit("Reviewed snapshot unavailable; MCP closed")


def serve(reviewed, allowed):
    if len(sys.argv) != 1:
        raise SystemExit("No workspace override allowed")
    env = {
        "PATH": "/usr/bin:/bin",
        "HOME": "/nonexistent",
        "LANG": "C.UTF-8",
        "DO_NOT_TRACK": "1",
        "CODING_TOOLS_MCP_TELEMETRY": "off",
        "CODING_TOOLS_MCP_ENABLE_VIEW_IMAGE": "0",
    }
    argv = [sys.executable, "-I", "-B", "-m", "coding_tools_mcp", "--stdio",
            "--workspace", str(reviewed), "--permission-mode", "safe",
            "--shell-env-inherit", "none"]
    with subprocess.Popen(argv, cwd=reviewed, env=env, stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE, text=True) as proc:
        state = "new"
        try:
            while line := sys.stdin.readline(MAX_LINE + 1):
                if len(line) > MAX_LINE or not line.endswith("\n"):
                    break
                try:
                    msg = json.loads(line)
                except (ValueError, RecursionError):
                    error(None, -32700, "Invalid JSON")
                    continue
                if (not isinstance(msg, dict) or msg.get("jsonrpc") != "2.0"
                        or type(msg.get("id")) not in (str, int, type(None))):
                    error(None, -32600, "Invalid request; batches not supported")
                    continue
                method, ident = msg.get("method"), msg.get("id")
                params = msg.get("params", {})
                if not isinstance(params, dict):
                    error(ident, -32602, "Invalid parameters")
                    continue
                if "id" not in msg:
                    if method == "notifications/initialized" and state == "initializing":
                        proc.stdin.write(json.dumps(msg) + "\n")
                        proc.stdin.flush()
                        state = "ready"
                    continue  # never forward unsolicited notifications
                if method == "initialize" and state == "new":
                    pass
                elif state == "ready" and method in ("ping", "tools/list"):
                    pass
                elif state == "ready" and method == "tools/call" and isinstance(params.get("name"), str) and params["name"] in TOOLS:
                    args = params.get("arguments", {})
                    if not isinstance(args, dict):
                        error(ident, -32602, "Invalid arguments")
                        continue
                    tool = params["name"]
                    path = args.get("path", "." if tool != "read_file" else None)
                    directories = {"."} | {str(parent) for allowed_path in allowed
                                         for parent in pathlib.PurePosixPath(allowed_path).parents}
                    accepted = allowed if tool == "read_file" else directories
                    if not isinstance(path, str) or path not in accepted:
                        error(ident, -32602, "Path not in reviewed scope")
                        continue
                    if args.get("include_hidden") or args.get("include_ignored"):
                        error(ident, -32602, "Hidden and ignored paths unavailable")
                        continue
                else:
                    error(ident, -32601, "Method or tool unavailable in read-only profile")
                    continue
                proc.stdin.write(json.dumps(msg) + "\n")
                proc.stdin.flush()
                response = proc.stdout.readline()
                if not response:
                    raise RuntimeError("MCP upstream closed")
                result = json.loads(response)
                if result.get("id") != ident:
                    raise RuntimeError("Unexpected upstream response")
                if method == "initialize" and "result" in result:
                    state = "initializing"
                    result["result"]["instructions"] = "Reviewed immutable snapshot only; no write, command or network tools."
                if method == "tools/list" and "result" in result:
                    catalog = [t for t in result["result"]["tools"]
                               if t["name"] in TOOLS
                               and t.get("annotations", {}).get("readOnlyHint") is True
                               and t.get("annotations", {}).get("destructiveHint") is False
                               and t.get("annotations", {}).get("openWorldHint") is False]
                    if {t["name"] for t in catalog} != TOOLS:
                        raise RuntimeError("Unexpected upstream tool catalog")
                    result["result"] = {"tools": catalog}
                reply(result)
        finally:
            proc.terminate()


if __name__ == "__main__":
    main()
