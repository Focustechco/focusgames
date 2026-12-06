import json,base64,mimetypes,gzip
from pathlib import Path
root=Path('public')
assets={}
for p in root.rglob('*'):
    if not p.is_file():
        continue
    key='/'+p.relative_to(root).as_posix()
    data=p.read_bytes()
    packed=key.startswith('/world/') and p.suffix in ('.svg','.geojson','.json') and len(data)>1024
    media=mimetypes.guess_type(p.name)[0] or 'application/octet-stream'
    if p.suffix=='.geojson':
        media='application/geo+json'
    assets[key]=[media,base64.b64encode(gzip.compress(data,mtime=0) if packed else data).decode(),packed]
out=Path('dist/server');out.mkdir(parents=True,exist_ok=True)
(out/'index.js').write_text('const assets='+json.dumps(assets,separators=(',',':'))+';\n'+Path('worker/ranking.mjs').read_text())
