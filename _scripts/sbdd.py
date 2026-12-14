"""Build the public dashboard snapshot from a local sbdd-3d-benchmark checkout."""
import csv
import json
import math
import re
import subprocess
import sys
from pathlib import Path

repo = Path(sys.argv[1])
revision, date = subprocess.check_output(
    ["git", "log", "-1", "--format=%H %cs"], cwd=repo, text=True
).split()
fields = """pockets records tested unique tested_relaxed relax_input vina_score vina_score_relaxed vina_min vina_min_relaxed diversity qed sa
valid3d strain clash_free centroid_dist valid3d_relaxed strain_relaxed clash_free_relaxed
centroid_dist_relaxed relax_ok valid3d_crossdocked valid3d_crossdocked_relaxed""".split()
rows = []
with (repo / "results/summary.csv").open() as f:
    for raw in csv.DictReader(f):
        name = raw["model"]
        if not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_. +()-]*", name):
            raise ValueError(name)
        row = {k: float(raw[k]) for k in fields}
        if not all(map(math.isfinite, row.values())) or not 0 < row["pockets"] <= 100:
            raise ValueError(name)
        rows.append(dict(model=name, **row))
if not rows or len({r["model"] for r in rows}) != len(rows):
    raise ValueError("Missing or duplicate results")
Path("assets/sbdd/results.json").write_text(
    json.dumps(dict(revision=revision, date=date, rows=rows), indent=2) + "\n"
)
