import json
exec(open('content.py').read()); exec(open('lex.py').read())
W=json.load(open('words.json'))
nodes=[]
for n in N:
  vs=[]
  for k,g in zip(n['keys'],n['gl']):
    ws=[dict(w,pt=p) for w,p in zip(W[k],g)]
    vs.append(dict(k=k,words=ws))
  nodes.append(dict(id=n['id'],ref=n['ref'],th=n['th'],lang=n['lang'],tr=n['tr'],orig=n['orig'],voices=n['voices'],app=n['app'],verses=vs))
data=dict(nodes=nodes,edges=[dict(a=a,b=b,t=t,d=d) for a,b,t,d in E],lex=LEX)
exec(open('doc.py').read())
AB="Gn Êx Lv Nm Dt Js Jz Rt 1Sm 2Sm 1Rs 2Rs 1Cr 2Cr Ed Ne Et Jó Sl Pv Ec Ct Is Jr Lm Ez Dn Os Jl Am Ob Jn Mq Na Hc Sf Ag Zc Ml Mt Mc Lc Jo At Rm 1Co 2Co Gl Ef Fp Cl 1Ts 2Ts 1Tm 2Tm Tt Fm Hb Tg 1Pe 2Pe 1Jo 2Jo 3Jo Jd Ap".split()
bk=json.load(open('site/books.json'))
for x in DOC:
  L=[]
  for ref,t,n in x['linha']:
    a,cv=ref.rsplit(' ',1);c,v=map(int,cv.split(':'));b=AB.index(a)+1
    assert c<=len(bk[b-1]['c']) and v<=bk[b-1]['c'][c-1],ref
    L.append(dict(ref=ref,r=[b,c,v],t=t,n=n))
  x['linha']=L
  x['termos']=[list(t) for t in x['termos']]
ids={x['id'] for x in DOC}
assert all(r in ids for x in DOC for r in x['rel'])
html=open('template.html').read().replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('</','<\\/')).replace('__LIB__','const DOCS='+json.dumps(DOC,ensure_ascii=False).replace('</','<\\/')+';\n'+open('lib.js').read()+'\n'+open('doc.js').read()+'\n'+open('qs.js').read())
open('site/index.html','w').write(html)
print(len(html))
