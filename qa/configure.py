"""Connect a release to its real GitHub repository without guessing the owner."""
from pathlib import Path
import re
import sys

if len(sys.argv) != 2 or not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9-]{0,38}/[a-zA-Z0-9][a-zA-Z0-9_.-]{0,99}", sys.argv[1]):
    sys.exit("Usage: python3 qa/configure.py OWNER/REPOSITORY")

repo = "https://github.com/" + sys.argv[1]
links = (f'<a href="{repo}">Source on GitHub</a>'
         f'<a href="{repo}/issues/new/choose">Suggest a correction</a>'
         f'<a href="{repo}/blob/main/CONTRIBUTING.md">Contribute</a>')
page = Path('dist/index.html')
start, end = '<!-- community:start -->', '<!-- community:end -->'
s = page.read_text()
if s.count(start) != 1 or s.count(end) != 1:
    sys.exit("Expected one community block")
page.write_text(s.split(start)[0] + start + links + end + s.split(end)[1])
print(repo)
