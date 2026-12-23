# Gera dist/biblia-aplicada-offline.html: um único arquivo com todos os dados embutidos
# (gzip + base64), que funciona sem internet. Rode depois de build_lib.py e build.py.
import json, gzip, base64, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
pack = {}
for f in ['books.json'] + [f'{d}/{i}.json' for d in 'pxo' for i in range(1, 67)]:
    pack[f] = json.load(open('site/' + f))
raw = json.dumps(pack, ensure_ascii=False, separators=(',', ':')).encode()
b = base64.b64encode(gzip.compress(raw, 9)).decode()
s = open('site/index.html').read()
inj = ('<script type="text/plain" id="pk">' + b + '</script>\n'
       '<script>window.PACKP=(async()=>{const t=atob(document.getElementById("pk").textContent);'
       'const u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);'
       'const st=new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"));'
       'return JSON.parse(await new Response(st).text())})();</script>\n')
i = s.rfind('<script>')
s = s[:i] + inj + s[i:]
s = s.replace('<title>Bíblia aplicada em teia</title>', '<title>Bíblia aplicada em teia (offline)</title>')
os.makedirs('../dist', exist_ok=True)
open('../dist/biblia-aplicada-offline.html', 'w').write(s)
print(os.path.getsize('../dist/biblia-aplicada-offline.html') // 1e6, 'MB')
