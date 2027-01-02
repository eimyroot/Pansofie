"""Local stdio-only MCP admission filter. No remote listener or command tool."""
import json
import pathlib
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


def main():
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
            "--workspace", str(ROOT), "--permission-mode", "safe",
            "--shell-env-inherit", "none"]
    with subprocess.Popen(argv, cwd=ROOT, env=env, stdin=subprocess.PIPE,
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
                    if not isinstance(params.get("arguments", {}), dict):
                        error(ident, -32602, "Invalid arguments")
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
                    result["result"]["instructions"] = "Read-only MCP profile; no write, command or network tools."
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
