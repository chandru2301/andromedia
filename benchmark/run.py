#!/usr/bin/env python3
"""Run benchmark questions against each arm headlessly and record raw metrics.

Arms
  claude_plain   Claude Code + official connectors (arms/plain.mcp.json; Zoho excluded for now)
  claude_andro   Claude Code + official connectors + Andro context MCP   (same model, same prompt)
  cursor_plain   cursor-agent with whatever is in ~/.cursor/mcp.json (must NOT contain andro)

Usage
  python3 run.py --preflight
  python3 run.py --arms claude_plain,claude_andro,cursor_plain --reps 3 [--ids habtoor-conflict]
  python3 run.py --include-unverified      # also run questions without ground truth (no scoring)
"""
import argparse, json, os, subprocess, sys, tempfile, time
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).resolve().parent
WORKDIR = HERE.parent / "workspace"   # code the agents may grep; identical for every arm

PROMPT = (
    "Answer this question about our company using the tools you have. "
    "Cite the specific sources you relied on (source type and identifier, e.g. Slack channel/thread, "
    "Jira/Linear key, Notion page, CRM deal). If the sources do not contain the answer, say so plainly "
    "instead of guessing.\n\nQuestion: {q}"
)


def mcp_config(arm):
    cfg = json.loads((HERE / "arms/plain.mcp.json").read_text())
    if arm == "claude_andro":
        andro = json.loads((HERE / "arms/andro.mcp.json").read_text())["mcpServers"]["andro"]
        andro["args"] = [str((HERE / a).resolve()) if a.endswith(".js") else a for a in andro["args"]]
        cfg["mcpServers"]["andro"] = andro
    f = tempfile.NamedTemporaryFile("w", suffix=".mcp.json", delete=False)
    json.dump(cfg, f); f.close()
    return f.name


def run_claude(arm, q, model, timeout):
    cmd = ["claude", "-p", PROMPT.format(q=q), "--output-format", "stream-json", "--verbose",
           "--strict-mcp-config", "--mcp-config", mcp_config(arm), "--no-session-persistence",
           "--permission-mode", "bypassPermissions",
           "--disallowedTools", "Edit", "Write", "NotebookEdit", "WebSearch", "WebFetch"]
    if model:
        cmd += ["--model", model]
    return exec_stream(cmd, timeout, "claude")


def run_cursor(q, model, timeout):
    cmd = ["cursor-agent", "-p", PROMPT.format(q=q), "--output-format", "stream-json",
           "--mode", "ask", "--approve-mcps", "--workspace", str(WORKDIR)]
    if model:
        cmd += ["--model", model]
    return exec_stream(cmd, timeout, "cursor")


def exec_stream(cmd, timeout, kind):
    t0 = time.time()
    try:
        p = subprocess.run(cmd, cwd=WORKDIR, capture_output=True, text=True, timeout=timeout)
        out, err, rc = p.stdout, p.stderr, p.returncode
    except subprocess.TimeoutExpired as e:
        out, err, rc = (e.stdout or ""), "timeout", -1
        if isinstance(out, bytes): out = out.decode()
    wall = time.time() - t0
    events = []
    for line in out.splitlines():
        try: events.append(json.loads(line))
        except ValueError: pass
    return summarize(events, kind, wall, rc, err)


def summarize(events, kind, wall, rc, err):
    tools, answer, usage, cost, turns, servers = [], "", {}, None, None, []
    for e in events:
        t = e.get("type")
        if kind == "claude":
            if t == "system" and e.get("subtype") == "init":
                servers = e.get("mcp_servers", [])
            elif t == "assistant":
                for b in e.get("message", {}).get("content", []):
                    if b.get("type") == "tool_use":
                        tools.append(b["name"])
            elif t == "result":
                answer = e.get("result", "") or ""
                usage, cost, turns = e.get("usage", {}), e.get("total_cost_usd"), e.get("num_turns")
        else:
            if t == "tool_call" and e.get("subtype") == "started":
                tc = e.get("tool_call", {})
                tools.append(next(iter(tc), "tool"))
            elif t == "result":
                answer = e.get("result", "") or answer
                usage = e.get("usage", {}) or usage
            elif t == "assistant" and not answer:
                pass
    tok = None
    if usage:
        tok = sum(usage.get(k, 0) or 0 for k in
                  ("input_tokens", "output_tokens", "cache_read_input_tokens", "cache_creation_input_tokens",
                   "inputTokens", "outputTokens", "cacheReadTokens", "cacheWriteTokens"))
    return {"answer": answer, "wall_s": round(wall, 1), "tool_calls": len(tools), "tools": tools,
            "tokens_total": tok, "usage": usage, "cost_usd": cost, "turns": turns,
            "mcp_servers": servers, "exit": rc, "stderr": (err or "")[-300:]}


def preflight():
    ok = True
    try:
        r = json.loads(subprocess.run(["curl", "-s", "-m", "3", "localhost:8083/api/v1/health"],
                                      capture_output=True, text=True).stdout or "{}")
        print("andro API:", r.get("status", "DOWN"))
        ok &= r.get("status") == "UP"
    except Exception:
        print("andro API: DOWN"); ok = False
    for arm in ("claude_plain", "claude_andro"):
        res = run_claude(arm, "Reply with the single word ok.", None, 120)
        bad = [s for s in res["mcp_servers"] if s.get("status") != "connected"]
        print(f"{arm}: servers=" + ", ".join(f"{s['name']}:{s['status']}" for s in res["mcp_servers"]))
        ok &= not bad
    c = subprocess.run(["cursor-agent", "mcp", "list"], capture_output=True, text=True).stdout
    print("cursor mcp:\n" + c)
    if "andro" in c.lower():
        print("WARNING: andro is enabled in cursor; cursor_plain would not be plain"); ok = False
    sys.exit(0 if ok else 1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--arms", default="claude_plain,claude_andro,cursor_plain")
    ap.add_argument("--reps", type=int, default=3)
    ap.add_argument("--ids")
    ap.add_argument("--model-claude"); ap.add_argument("--model-cursor")
    ap.add_argument("--timeout", type=int, default=420)
    ap.add_argument("--include-unverified", action="store_true")
    ap.add_argument("--preflight", action="store_true")
    a = ap.parse_args()
    if a.preflight:
        preflight()
    qs = json.loads((HERE / "questions.json").read_text())["questions"]
    if a.ids: qs = [q for q in qs if q["id"] in a.ids.split(",")]
    if not a.include_unverified: qs = [q for q in qs if q["verified"]]
    out = HERE / "results" / datetime.now().strftime("%Y%m%d-%H%M%S")
    out.mkdir(parents=True)
    (out / "meta.json").write_text(json.dumps(vars(a) | {"claude": subprocess.getoutput("claude --version"),
                                                       "cursor": subprocess.getoutput("cursor-agent --version")}))
    with open(out / "runs.jsonl", "w") as f:
        for q in qs:
            for rep in range(a.reps):
                for arm in a.arms.split(","):   # interleave arms to spread provider drift
                    res = (run_cursor(q["question"], a.model_cursor, a.timeout) if arm.startswith("cursor")
                           else run_claude(arm, q["question"], a.model_claude, a.timeout))
                    rec = {"id": q["id"], "arm": arm, "rep": rep} | res
                    f.write(json.dumps(rec) + "\n"); f.flush()
                    print(f"{q['id']:22} {arm:13} rep{rep} {res['wall_s']:6}s tools={res['tool_calls']:2} tok={res['tokens_total']}")
    print("results:", out)


if __name__ == "__main__":
    main()
