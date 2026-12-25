"""Produce a local host upload, a source archive and checksums from clean Git HEAD."""
import hashlib
from pathlib import Path
import subprocess as sp
import sys
import zipfile

def run(*args):
    return sp.check_output(args, text=True).strip()

if run('git','status','--porcelain'):
    sys.exit('Commit the intended files and start from a clean working tree.')
for cmd in [('build.py',),('qa/coverage.py','--check'),('qa/verify.py',),('qa/serve.py','--verify')]:
    sp.run([sys.executable,*cmd],check=True)
if run('git','status','--porcelain'):
    sys.exit('Rebuild changed the working tree. Review the diff before packaging.')
version = Path('VERSION').read_text().strip()
out = Path('release')
out.mkdir(exist_ok=True)
sums = []
for label, tree in [('Pages','HEAD:dist'),('OSS','HEAD')]:
    dest = out / f'CareerAtlas-{label}-{version}.zip'
    sp.run(['git','archive','--format=zip','-o',str(dest),tree],check=True)
    with zipfile.ZipFile(dest) as z:
        assert not z.testzip()
        if label == 'Pages':
            assert set(z.namelist()) == {p.name for p in Path('dist').iterdir()}
            assert all(z.read(n)==Path('dist',n).read_bytes() for n in z.namelist())
    sums.append(hashlib.sha256(dest.read_bytes()).hexdigest()+'  '+dest.name)
(out/'SHA256SUMS.txt').write_text('\n'.join(sums)+'\n')
