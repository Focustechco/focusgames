import json,base64,mimetypes
from pathlib import Path
root=Path('public')
assets={'/'+p.relative_to(root).as_posix():[mimetypes.guess_type(p.name)[0] or 'application/octet-stream',base64.b64encode(p.read_bytes()).decode()] for p in root.rglob('*') if p.is_file()}
out=Path('dist/server');out.mkdir(parents=True,exist_ok=True)
(out/'index.js').write_text('const assets='+json.dumps(assets,separators=(',',':'))+';\n'+Path('worker/ranking.mjs').read_text())
