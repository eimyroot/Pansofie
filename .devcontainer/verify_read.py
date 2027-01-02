import json, pathlib, subprocess, sys
def rpc(i, method, **params):
    return dict(jsonrpc="2.0", id=i, method=method, params=params)
messages = [
    rpc(1, "initialize", protocolVersion="2025-11-25", capabilities={}, clientInfo=dict(name="check",version="1")),
    dict(jsonrpc="2.0", method="notifications/initialized"),
    rpc(2, "tools/call", name="read_file", arguments=dict(path="package.json")),
]
result = subprocess.run([sys.executable, "-I", ".devcontainer/readonly_mcp.py"],
    input="".join(json.dumps(m)+"\n" for m in messages), text=True, capture_output=True, check=True)
replies = {r["id"]:r for r in map(json.loads,result.stdout.splitlines())}
data = replies[2]["result"]["structuredContent"]
if not data["ok"] or data["content"].encode() != pathlib.Path("package.json").read_bytes():
    raise SystemExit("Mismatch")
print("MCP read_file matches package.json")
