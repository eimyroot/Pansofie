"""Test the actual read-only wrapper, on a secret-free synthetic workspace only."""
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parent
with tempfile.TemporaryDirectory(prefix="mcp-check-") as directory:
    parent = Path(directory)
    workspace = parent / "synthetic"
    (workspace / ".devcontainer").mkdir(parents=True)
    wrapper = workspace / ".devcontainer/readonly_mcp.py"
    shutil.copyfile(root / "readonly_mcp.py", wrapper)
    marker = b"AION synthetic MCP fixture\n"
    (workspace / "marker.txt").write_bytes(marker)
    (parent / "outside.txt").write_text("synthetic outside fixture")
    (workspace / "escape.txt").symlink_to(parent / "outside.txt")

    def req(n, method, params):
        return dict(jsonrpc="2.0", id=n, method=method, params=params)

    def call(n, name, args):
        return req(n, "tools/call", {"name": name, "arguments": args})

    msgs = [
        req(1, "tools/list", {}),  # pre-initialization denied
        req(2, "initialize", {"protocolVersion": "2025-11-25", "capabilities": {},
                              "clientInfo": {"name": "ide-check", "version": "2"}}),
        {"jsonrpc": "2.0", "method": "notifications/initialized"},
        req(3, "tools/list", {}),
        call(4, "read_file", {"path": "marker.txt"}),
        call(5, "read_file", {"path": "../outside.txt"}),
        call(6, "read_file", {"path": "escape.txt"}),
        call(7, "read_file", {"path": str(parent / "outside.txt")}),
        *[call(i, tool, {}) for i, tool in enumerate(
            ["apply_patch", "apply_changes", "exec_command", "write_stdin",
             "kill_command", "request_permissions", "server_info"], 8)],
        req(15, "resources/list", {}),
        [call(16, "exec_command", {})],  # batch cannot bypass filter
        {"jsonrpc": "2.0", "method": "tools/call",
         "params": {"name": "apply_changes", "arguments": {}}},
        req(17, "ping", {}),
        call(18, [], {}),
        call(19, "read_file", []),
        call(20, "list_dir", {"path": "."}),
        call(21, "list_files", {}),
    ]
    completed = subprocess.run([sys.executable, "-I", str(wrapper)],
                               input="\n".join(map(json.dumps, msgs)) + "\n",
                               text=True, capture_output=True, timeout=30, check=True)
    responses = {r["id"]: r for r in map(json.loads, completed.stdout.splitlines())}
    checks = [
        responses[1]["error"]["code"] == -32601,
        responses[2]["result"]["serverInfo"]["version"] == "0.5.0",
        responses[2]["result"]["protocolVersion"] == "2025-11-25",
        {t["name"] for t in responses[3]["result"]["tools"]} == {"read_file", "list_dir", "list_files"},
        all(t["annotations"]["readOnlyHint"] is True and not t["annotations"]["destructiveHint"]
            for t in responses[3]["result"]["tools"]),
        responses[4]["result"]["structuredContent"]["content"].encode() == marker,
        responses[4]["result"]["structuredContent"]["revision"] == hashlib.sha256(marker).hexdigest(),
        *[responses[i]["result"]["structuredContent"]["error"]["code"] == code
          for i, code in [(5, "PATH_OUTSIDE_WORKSPACE"), (6, "SYMLINK_ESCAPE"), (7, "ABSOLUTE_PATH_DENIED")]],
        *[responses[i]["error"]["code"] == -32601 for i in range(8, 16)],
        responses[None]["error"]["code"] == -32600,
        16 not in responses,
        "result" in responses[17],
        responses[18]["error"]["code"] == -32601,
        responses[19]["error"]["code"] == -32602,
        responses[20]["result"]["structuredContent"]["ok"] is True,
        responses[21]["result"]["structuredContent"]["ok"] is True,
        (workspace / "marker.txt").read_bytes() == marker,
        (parent / "outside.txt").read_text() == "synthetic outside fixture",
    ]
    if not all(checks):
        raise SystemExit(f"FAIL: {[i for i, ok in enumerate(checks, 1) if not ok]}")
    print(f"MCP read-only gate: {len(checks)}/{len(checks)} PASS")
