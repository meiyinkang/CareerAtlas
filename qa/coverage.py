"""Generate comparable coverage counts from the exact published snapshot."""
from pathlib import Path
import json
import sys

db = json.loads(Path("dist/data.json").read_text())
eu = {row["id"] for row in db["eu"]}
us = {row["id"] for row in db["us"]}
tasks = json.loads(Path("dist/tasks.json").read_text())
lines = [
    "# How much detail is available?",
    "",
    f"US occupations with pay, projections and an applicability score — {len(us)}. "
    f"Paired employment estimates — {sum(bool(v.get('past')) for v in db['work'].values())}. "
    f"US codes with rated task examples — {len(us & tasks.keys())}.",
    "",
    f"Each EU row starts with the same {len(eu)} international occupations. Field and broad pay counts count distinct available group codes. "
    "National matches count occupations linked to a national table. The last column counts distinct national source codes, which may be shared. Zero means no supplementary national table here.",
    "",
    "| Market | Fields with trends | Broad pay groups | National matches | National pay groups |",
    "|---|---:|---:|---:|---:|",
]
for key, data in sorted(db["markets"].items(), key=lambda pair: pair[1]["name"]):
    national = db["national"].get(key, {})
    codes = {}
    for job, row in national.items():
        assert job in eu and row["code"] and row["amount"] > 0
        assert codes.setdefault(row["code"], row["amount"]) == row["amount"]
    fields = {job[:2] for job in eu if data["trend"].get(job[:2]) is not None}
    groups = {job[0] for job in eu if data["pay"].get(job[0]) is not None}
    name = "EU-27 aggregate" if key == "EU27_2020" else data["name"]
    lines.append(f"| {name} | {len(fields)} | {len(groups)} | {len(national)} | {len(codes)} |")
target = Path("COVERAGE.md")
content = "\n".join(lines) + "\n"
if "--check" in sys.argv:
    if content != target.read_text():
        raise SystemExit("Coverage changed. Regenerate with python3 qa/coverage.py and review DATA.md.")
else:
    target.write_text(content)
