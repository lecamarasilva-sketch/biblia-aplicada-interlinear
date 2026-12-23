import json,re,glob,sys
D=sys.argv[1]
OT=["Gen.1.27","Gen.9.6","Gen.15.6","Lev.19.18","Psa.8.5","Hab.2.4"]
NT=["Mat.22.39","Rom.1.17","Rom.4.3","Rom.8.29","Rom.13.10","2Co.4.4","Gal.3.11","Gal.5.6","Gal.5.14","Eph.2.8","Eph.2.9","Eph.2.10","Col.1.15","Jas.2.8","Jas.2.24","Jas.3.9"]
out={}
for f in glob.glob(D+"/TAHOT*"):
  for line in open(f,encoding='utf-8'):
    m=re.match(r'^([1-3A-Za-z]+\.\d+\.\d+)(\(\d+\.\d+\))?#(\d+)=(\S+)\t',line)
    if not m: continue
    ref=m.group(1)
    if ref not in OT: continue
    c=line.rstrip('\n').split('\t')
    if 'L' not in m.group(4): continue
    out.setdefault(ref,[]).append(dict(t=c[1],tr=c[2],en=c[3],s=c[4],m=c[5],alt=m.group(2)))
for f in glob.glob(D+"/TAGNT*"):
  for line in open(f,encoding='utf-8'):
    m=re.match(r'^([1-3A-Za-z]+\.\d+\.\d+)#(\d+)=(\S+)\t',line)
    if not m or m.group(1) not in NT: continue
    c=line.rstrip('\n').split('\t')
    if 'NA28' not in c[5]: continue
    g=re.match(r'(.*) \((.*)\)',c[1])
    sm=c[3].split('=',1); lg=c[4].split('=',1)
    out.setdefault(m.group(1),[]).append(dict(t=g.group(1),tr=g.group(2),en=c[2],s=sm[0],m=sm[1] if len(sm)>1 else '',lem=lg[0],gl=lg[1] if len(lg)>1 else ''))
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
for k in OT+NT:
  w=out.get(k,[]); print(k,len(w),' '.join(x['t'] for x in w))
