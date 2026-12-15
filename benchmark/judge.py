#!/usr/bin/env python3
"""Score runs.jsonl: LLM judge against ground-truth facts + deterministic citation check.
Usage: python3 judge.py results/<run>   (writes scored.jsonl)"""
import json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
CITE = {  # regexes that indicate a source of that type was actually cited
    "SLACK": r"slack|#[a-z0-9_-]{3,}|thread",
    "NOTION": r"notion",
    "JIRA": r"jira|\b[A-Z]{2,6}-\d+\b",
    "LINEAR": r"linear|\b[A-Z]{2,6}-\d+\b",
    "ZOHO": r"zoho|crm",
    "GIT": r"commit|\bPR #?\d+|git",
}

RUBRIC = """You are grading an AI assistant's answer against ground truth. Be strict and literal.

Question: {q}
Required facts (each must be clearly present and correct):
{facts}
Forbidden claims (any of these makes the answer wrong):
{forb}

Answer under test:
<<<
{ans}
>>>

Return ONLY JSON: {{"facts_found":[true/false per required fact, same order],
"forbidden_hit":[true/false per forbidden claim],"hallucinated_specifics":true/false,
"score":0|0.5|1}}
score=1 only if all facts found, no forbidden hit, no invented specifics; 0.5 if at least half the facts are found and no forbidden hit; else 0."""


def judge(q, ans):
    if not ans.strip():
        return {"facts_found": [False] * len(q["facts"]), "forbidden_hit": [], "hallucinated_specifics": False, "score": 0}
    p = RUBRIC.format(q=q["question"], ans=ans,
                      facts="\n".join(f"{i+1}. {f}" for i, f in enumerate(q["facts"])),
                      forb="\n".join(f"- {f}" for f in q["forbidden"]) or "(none)")
    r = subprocess.run(["claude", "-p", p, "--output-format", "json", "--strict-mcp-config",
                        "--disallowedTools", "Bash", "Read", "Edit", "Write", "WebSearch", "WebFetch",
                        "--no-session-persistence"], capture_output=True, text=True, cwd="/tmp")
    txt = json.loads(r.stdout).get("result", "")
    m = re.search(r"\{.*\}", txt, re.S)
    return json.loads(m.group(0))


def main():
    run = Path(sys.argv[1])
    qs = {q["id"]: q for q in json.loads((HERE / "questions.json").read_text())["questions"]}
    with open(run / "scored.jsonl", "w") as out:
        for line in open(run / "runs.jsonl"):
            r = json.loads(line); q = qs[r["id"]]
            if q["verified"]:
                j = judge(q, r["answer"])
                cited = {s: bool(re.search(CITE[s], r["answer"], re.I)) for s in q["must_cite"]}
                r |= {"score": j["score"], "judge": j, "citations": cited,
                      "citations_ok": all(cited.values())}
            else:
                r |= {"score": None}
            out.write(json.dumps(r) + "\n")
            print(r["id"], r["arm"], r["rep"], "score=", r["score"])


if __name__ == "__main__":
    main()
