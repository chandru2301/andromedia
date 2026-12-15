#!/usr/bin/env python3
"""Aggregate scored.jsonl into summary.md and landing.json. Usage: python3 report.py results/<run>"""
import json, statistics as st, sys
from collections import defaultdict
from pathlib import Path

run = Path(sys.argv[1])
rows = [json.loads(l) for l in open(run / "scored.jsonl")]
rows = [r for r in rows if r["score"] is not None]
by = defaultdict(list)
for r in rows: by[r["arm"]].append(r)

def med(xs):
    xs = [x for x in xs if x is not None]
    return round(st.median(xs), 1) if xs else None

summary = {}
for arm, rs in by.items():
    summary[arm] = {
        "runs": len(rs),
        "accuracy_pct": round(100 * sum(r["score"] for r in rs) / len(rs), 1),
        "fully_correct_pct": round(100 * sum(r["score"] == 1 for r in rs) / len(rs), 1),
        "cited_ok_pct": round(100 * sum(r.get("citations_ok", False) for r in rs) / len(rs), 1),
        "median_time_s": med([r["wall_s"] for r in rs]),
        "median_tool_calls": med([r["tool_calls"] for r in rs]),
        "median_tokens": med([r["tokens_total"] for r in rs]),
        "median_cost_usd": med([r["cost_usd"] for r in rs]),
    }
cols = ["runs", "accuracy_pct", "fully_correct_pct", "cited_ok_pct", "median_time_s",
        "median_tool_calls", "median_tokens", "median_cost_usd"]
md = ["| arm | " + " | ".join(cols) + " |", "|---|" + "---|" * len(cols)]
for arm, s in summary.items():
    md.append(f"| {arm} | " + " | ".join(str(s[c]) for c in cols) + " |")
(run / "summary.md").write_text("\n".join(md) + "\n")
(run / "landing.json").write_text(json.dumps(summary, indent=2))
print("\n".join(md))
