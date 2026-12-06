"""
Checks every old dekimo.com address against a running site:
each must answer 301 and point to a page that answers 200.

  python3 scripts/redirects/check.py                      # local dev server
  python3 scripts/redirects/check.py https://new-site.example   # any other host

Prints one line per problem and a summary; exit code 1 if anything fails.
"""
import http.client
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000").rstrip("/")
HERE = Path(__file__).resolve().parent
old = [l.strip() for l in (HERE / "dekimo-urls.txt").read_text().splitlines() if l.strip() and l.strip() != "/"]
expected = {r["source"]: r["destination"] for r in json.loads((HERE.parents[1] / "src/redirects.json").read_text())}


def get(path: str):
    u = urlsplit(BASE)
    conn = (http.client.HTTPSConnection if u.scheme == "https" else http.client.HTTPConnection)(u.netloc, timeout=180)
    conn.request("GET", path)
    res = conn.getresponse()
    res.read()
    conn.close()
    return res.status, res.getheader("Location")


def check(path: str):
    status, location = get(path)
    if status != 301:
        return f"{path}: expected 301, got {status}"
    target = urlsplit(location)
    target_path = target.path + (f"?{target.query}" if target.query else "")
    want = expected.get(path.rstrip("/"))
    got = target_path + (f"#{target.fragment}" if target.fragment else "")
    if want and got != want:
        return f"{path}: goes to {got}, expected {want}"
    status2, _ = get(target_path)
    if status2 != 200:
        return f"{path} → {got}: page answers {status2}"
    return None


with ThreadPoolExecutor(4) as pool:
    problems = [p for p in pool.map(check, old) if p]

for p in problems:
    print("✗", p)
print(f"{len(old) - len(problems)} of {len(old)} old addresses OK on {BASE}")
sys.exit(1 if problems else 0)
