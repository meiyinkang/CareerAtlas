from pathlib import Path
import sys
base=Path(__file__).resolve().parents[1]
dist=base/'dist'
files=['check.html','check.js','market.js','mobile-test.html']
if '--clean' in sys.argv:
 for f in files+['market.html']:(dist/f).unlink(missing_ok=True)
else:
 for f in files:(dist/f).write_bytes((base/'qa'/f).read_bytes())
 (dist/'market.html').write_text((dist/'index.html').read_text().replace('</head>','<script defer src="market.js"></script></head>'))
