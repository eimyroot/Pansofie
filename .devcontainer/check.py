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
    (workspace / "marker.md").write_bytes(marker)
    (workspace / ".devcontainer/read-allowlist.json").write_text(json.dumps({"marker.md": hashlib.sha256(marker).hexdigest()}))
    (parent / "outside.md").write_text("synthetic outside fixture")
    (workspace / "escape.md").symlink_to(parent / "outside.md")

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
        call(4, "read_file", {"path": "marker.md"}),
        call(5, "read_file", {"path": "../outside.md"}),
        call(6, "read_file", {"path": "escape.md"}),
        call(7, "read_file", {"path": str(parent / "outside.md")}),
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
        *[responses[i]["error"]["code"] == -32602
          for i in (5, 6, 7)],
        *[responses[i]["error"]["code"] == -32601 for i in range(8, 16)],
        responses[None]["error"]["code"] == -32600,
        16 not in responses,
        "result" in responses[17],
        responses[18]["error"]["code"] == -32601,
        responses[19]["error"]["code"] == -32602,
        responses[20]["result"]["structuredContent"]["ok"] is True,
        responses[21]["result"]["structuredContent"]["ok"] is True,
        (workspace / "marker.md").read_bytes() == marker,
        (parent / "outside.md").read_text() == "synthetic outside fixture",
    ]
    if not all(checks):
        raise SystemExit(f"FAIL: {[i for i, ok in enumerate(checks, 1) if not ok]}")
    print(f"MCP read-only gate: {len(checks)}/{len(checks)} PASS")


# Reviewed snapshot boundary: additional tests, preserving original gate above.
"""Integration checks against pinned coding-tools-mcp; no outside data."""
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

base = Path(__file__).resolve().parent
def req(n, method, params):
    return dict(jsonrpc="2.0", id=n, method=method, params=params)
def call(n, name, args):
    return req(n, "tools/call", {"name": name, "arguments": args})
def run(wrapper, requests):
    return subprocess.run([sys.executable, "-I", str(wrapper)], input="\n".join(map(json.dumps, requests))+"\n", text=True, capture_output=True, timeout=30)
init = [req(1,"initialize",{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"ide-check","version":"3"}}), {"jsonrpc":"2.0","method":"notifications/initialized"}]
checked = []
def check(label, condition):
    checked.append((label, bool(condition)))
    if not condition: print("FAIL:", label)

with tempfile.TemporaryDirectory(prefix="mcp-check-") as directory:
    parent = Path(directory)
    root = parent / "repo"
    (root / ".devcontainer").mkdir(parents=True)
    wrapper = root / ".devcontainer/readonly_mcp.py"
    shutil.copyfile(base / "readonly_mcp.py", wrapper)
    content = b"reviewed synthetic content\n"
    (root / "review.md").write_bytes(content)
    (root / "docs").mkdir()
    (root / "docs/approved.md").write_bytes(content)
    manifest = root / ".devcontainer/read-allowlist.json"
    manifest.write_text(json.dumps({p: hashlib.sha256(content).hexdigest() for p in ("review.md","docs/approved.md")}))
    for p in (".env","private.pem","id_rsa","data.txt",".git/config","docs/.env","docs/secret.md"):
        target = root / p
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text("synthetic blocked material")
    (parent / "outside.md").write_text("synthetic blocked material")
    (root / "escape.md").symlink_to(parent / "outside.md")
    paths = [".env","private.pem","id_rsa","data.txt",".git/config","docs/.env","docs/secret.md","../outside.md",str(parent/"outside.md"),"escape.md","docs/../review.md","./review.md","docs\\approved.md"]
    msgs = [req(0,"tools/list",{}), *init, req(2,"tools/list",{}), call(3,"read_file",{"path":"review.md"}), call(4,"list_dir",{"path":".","recursive":True,"max_depth":3}), call(5,"list_files",{}), call(6,"read_file",{"path":"docs/approved.md"})]
    msgs += [call(i,"read_file",{"path":p}) for i,p in enumerate(paths,10)]
    msgs += [call(30,"list_dir",{"path":".git"}),call(31,"list_files",{"include_hidden":True}),call(32,"list_dir",{"include_ignored":True}),call(33,"exec_command",{}),call(34,"apply_patch",{}),call(35,"server_info",{}),req(36,"resources/list",{}),[call(37,"read_file",{"path":".env"})],call(38,"read_file",{"path":[]} ),req(39,"ping",{})]
    proc=run(wrapper,msgs)
    check("stdio exit",proc.returncode==0)
    responses={r["id"]:r for r in map(json.loads,proc.stdout.splitlines())}
    check("pre-init denied", "error" in responses[0])
    check("upstream version",responses[1]["result"]["serverInfo"]["version"]=="0.5.0")
    check("catalogue", {t["name"] for t in responses[2]["result"]["tools"]}=={"read_file","list_dir","list_files"})
    for i in [3,6]:
        check(f"content {i}", responses[i]["result"]["structuredContent"]["content"].encode()==content)
        check(f"hash {i}", responses[i]["result"]["structuredContent"]["revision"]==hashlib.sha256(content).hexdigest())
    for i in [4,5]:
        check(f"enumeration {i}",responses[i]["result"]["structuredContent"]["ok"] is True)
        raw=json.dumps(responses[i]); check(f"no blocked names {i}",all(p not in raw for p in [".env","private.pem","id_rsa",".git/config","escape.md","secret.md","outside.md","data.txt"]))
    for i,p in enumerate(paths,10):
        check("denied path "+p,"error" in responses[i])
    for i in [30,31,32,33,34,35,36,38,None]:
        check(f"denied tool {i}","error" in responses[i])
    check("batch denied",37 not in responses)
    check("ping","result" in responses[39])
    check("no source mutation",(root/"review.md").read_bytes()==content)
    # Allowed path replaced with symlink, hardlink, content drift, or symlinked directory:
    target=root/"review.md"
    target.unlink(); target.symlink_to(parent/"outside.md")
    check("allowed symlink fails startup", run(wrapper,init).returncode!=0)
    target.unlink(); target.hardlink_to(parent/"outside.md")
    check("allowed hardlink fails startup", run(wrapper,init).returncode!=0)
    target.unlink(); target.write_bytes(b"edited")
    check("approved hash drift fails startup", run(wrapper,init).returncode!=0)
    target.write_bytes(content)
    (root/"docs").rename(root/"docs-real")
    (root/"docs").symlink_to(root/"docs-real",target_is_directory=True)
    check("symlinked parent fails startup", run(wrapper,init).returncode!=0)
    (root/"docs").unlink(); (root/"docs-real").rename(root/"docs")
    manifest.write_text(json.dumps({".env": hashlib.sha256(b"synthetic blocked material").hexdigest()}))
    check("sensitive manifest entry fails startup",run(wrapper,init).returncode!=0)
    manifest.unlink()
    manifest.symlink_to(parent/"outside.md")
    check("manifest symlink fails startup",run(wrapper,init).returncode!=0)

# Real candidate: immutable reviewed subset only.
actual=base/"readonly_mcp.py"
manifest=json.loads((base/"read-allowlist.json").read_text())
requests=[*init, *[call(i,"read_file",{"path":p}) for i,p in enumerate(manifest,2)], call(20,"list_files",{}), call(21,"read_file",{"path":".env.example"}), call(22,"read_file",{"path":"package-lock.json"})]
proc=run(actual,requests)
check("actual stdio",proc.returncode==0)
resp={r["id"]:r for r in map(json.loads,proc.stdout.splitlines())}
for i,(path,digest) in enumerate(manifest.items(),2):
    datum=resp[i]["result"]["structuredContent"]
    check("actual reviewed hash "+path,datum["revision"]==digest)
    check("actual reviewed bytes "+path,hashlib.sha256(datum["content"].encode()).hexdigest()==digest)
check("actual bounded list",resp[20]["result"]["structuredContent"]["ok"] is True and ".env.example" not in json.dumps(resp[20]) and "package-lock.json" not in json.dumps(resp[20]))
check("actual hidden denied","error" in resp[21])
check("actual unreviewed denied","error" in resp[22])
passed=sum(ok for _,ok in checked)
print(f"MCP local stdio gate: {passed}/{len(checked)} PASS")
if passed!=len(checked): raise SystemExit(1)
