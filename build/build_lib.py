import json,re,glob,sys,collections
S="../data/step/Translators Amalgamated OT+NT/"
OUT="site/"
import os
for d in "pxo": os.makedirs(OUT+d,exist_ok=True)
STEP="Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev".split()
OB="Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split()
si={b:i+1 for i,b in enumerate(STEP)}; oi={b:i+1 for i,b in enumerate(OB)}
bl=json.load(open("../data/biblialivre.json"))[1:]
assert len(bl)==66
books=[]
for i,b in enumerate(bl,1):
  ch=b["capitulos"]
  books.append(dict(n=b["nome"],c=[len(c) for c in ch]))
  json.dump(ch,open(OUT+f"p/{i}.json","w"),ensure_ascii=False,separators=(",",":"))
# xrefs
X=collections.defaultdict(list)
def pr(r):
  b,c,v=r.split("."); return oi[b],int(c),int(v)
for line in open("../data/xref/cross_references.txt"):
  if line.startswith("From"): continue
  a,t,vo=line.rstrip("\n").split("\t"); vo=int(vo)
  if vo<1: continue
  A=pr(a); parts=t.split("-"); T=pr(parts[0])
  e=[T[0],T[1],T[2],vo]
  if len(parts)>1:
    E2=pr(parts[1]); e+= [E2[1],E2[2]]
  X[A].append(e)
nx=0
for i in range(1,67):
  arr=[[sorted(X.get((i,c+1,v+1),[]),key=lambda e:-e[3]) for v in range(n)] for c,n in enumerate(books[i-1]["c"])]
  nx+=sum(len(v) for c in arr for v in c)
  json.dump(arr,open(OUT+f"x/{i}.json","w"),separators=(",",":"))
print("xrefs kept",nx)
# originals
O=collections.defaultdict(lambda: collections.defaultdict(list))
def key(s):
  m=re.search(r"\{([HG])0*(\d+)",s) or re.match(r"([HG])0*(\d+)",s)
  return m.group(1)+m.group(2) if m else ""
for f in sorted(glob.glob(S+"TAHOT*")):
  for line in open(f,encoding="utf-8"):
    m=re.match(r"^([1-3A-Za-z]+)\.(\d+)\.(\d+)(?:\([\d.]+\))?#(\d+)=(\S+)\t",line)
    if not m or "L" not in m.group(5): continue
    c=line.rstrip("\n").split("\t")
    O[si[m.group(1)]][(int(m.group(2)),int(m.group(3)))].append([c[1],c[2],key(c[4]),c[5],c[3]])
for f in sorted(glob.glob(S+"TAGNT*")):
  for line in open(f,encoding="utf-8"):
    m=re.match(r"^([1-3A-Za-z]+)\.(\d+)\.(\d+)#(\d+)=(\S+)\t",line)
    if not m: continue
    c=line.rstrip("\n").split("\t")
    g=re.match(r"(.*) \((.*)\)",c[1]); sm=c[3].split("=",1)
    if not g: continue
    na="NA28" in c[5]; tr="TR" in c[5]
    O[si[m.group(1)]][(int(m.group(2)),int(m.group(3)))].append([g.group(1),g.group(2),key(sm[0]),sm[1] if len(sm)>1 else "",c[2],c[4].split("=")[0],1 if na else 0,1 if tr else 0])
for i in range(1,67):
  vs=O[i]; d={}
  for (c,v),ws in vs.items():
    if i>39:
      na=[w for w in ws if w[6]]
      if na: ws=[w[:6] for w in na]; flag=0
      else: ws=[w[:6] for w in ws if w[7]]; flag=1
      d[f"{c}.{v}"]=[flag,ws]
    else: d[f"{c}.{v}"]=[0,ws]
  json.dump(d,open(OUT+f"o/{i}.json","w"),ensure_ascii=False,separators=(",",":"))
json.dump(books,open(OUT+"books.json","w"),ensure_ascii=False)
