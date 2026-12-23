/* ===== Livros ===== */
const AB="Gn Êx Lv Nm Dt Js Jz Rt 1Sm 2Sm 1Rs 2Rs 1Cr 2Cr Ed Ne Et Jó Sl Pv Ec Ct Is Jr Lm Ez Dn Os Jl Am Ob Jn Mq Na Hc Sf Ag Zc Ml Mt Mc Lc Jo At Rm 1Co 2Co Gl Ef Fp Cl 1Ts 2Ts 1Tm 2Tm Tt Fm Hb Tg 1Pe 2Pe 1Jo 2Jo 3Jo Jd Ap".split(" ");
const SA="Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev".split(" ");
const STUDY={};for(const n of D.nodes)for(const v of n.verses){const[b,c,x]=v.k.split(".");STUDY[(SA.indexOf(b)+1)+"."+c+"."+x]=n.id}
STUDY["19.8.5"]="sl8-5";
const C={};
async function J(p){if(C[p])return C[p];if(window.PACKP){try{const P=await window.PACKP;if(P[p]){C[p]=P[p];return C[p]}}catch(e){}}const r=await fetch(p);if(!r.ok)throw new Error(p+" "+r.status);const j=await r.json();C[p]=j;return j}
let BOOKS=null,lb=43,lc=3,lv=16,more=20,origOn=false,lwi=-1;
try{const s=JSON.parse(localStorage.getItem("bat-lib")||"null");if(s){lb=s.b;lc=s.c;lv=s.v;origOn=!!s.o}}catch(e){}
const saveL=()=>{try{localStorage.setItem("bat-lib",JSON.stringify({b:lb,c:lc,v:lv,o:origOn}))}catch(e){}};
const strip=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g,"");
const refTxt=(b,c,v,c2,v2)=>`${AB[b-1]} ${c}:${v}`+(c2?(c2===c?`–${v2}`:`–${c2}:${v2}`):"");
const $=id=>document.getElementById(id);
const wide=matchMedia("(min-width:1000px)");

function findBook(q){const raw=q.toLowerCase().replace(/\s+/g,""),s=strip(q);
 for(let i=0;i<66;i++)if(AB[i].toLowerCase()===raw||BOOKS[i].n.toLowerCase().replace(/\s+/g,"")===raw)return i+1;
 if(s==="jo")return 43;
 for(let i=0;i<66;i++)if(strip(AB[i])===s||strip(BOOKS[i].n)===s)return i+1;
 for(let i=0;i<66;i++)if(s.length>=2&&strip(BOOKS[i].n).startsWith(s))return i+1;
 return 0}
function parseRef(t){const m=/^\s*(\d?\s*[^\d\s:.,]+)\.?\s*(\d+)?\s*[:.,]?\s*(\d+)?/.exec(t);if(!m)return null;const b=findBook(m[1]);if(!b)return null;
 const c=Math.min(+m[2]||1,BOOKS[b-1].c.length);const v=m[3]?Math.min(+m[3],BOOKS[b-1].c[c-1]):0;return[b,c,v]}

function libBooks(){const mk=(a,z)=>{let h="";for(let i=a;i<=z;i++)h+=`<button type="button" data-b="${i}" class="${i===lb?"on":""}" title="${esc(BOOKS[i-1].n)}">${esc(AB[i-1])}</button>`;return h};
 $("ot").innerHTML=mk(1,39);$("nt").innerHTML=mk(40,66);$("bkSum").textContent=BOOKS[lb-1].n}
async function libChapter(){const bk=BOOKS[lb-1];$("ct").textContent=`${bk.n} ${lc}`;
 $("chs").innerHTML=bk.c.map((_,i)=>`<button type="button" data-c="${i+1}" class="${i+1===lc?"on":""}">${i+1}</button>`).join("");
 $("vl").innerHTML=`<li class="ui" style="color:var(--mute)">Carregando…</li>`;
 try{const[p,x]=await Promise.all([J(`p/${lb}.json`),J(`x/${lb}.json`)]);
  $("vl").innerHTML=(p[lc-1]||[]).map((t,i)=>{const n=(x[lc-1]&&x[lc-1][i]||[]).length;return`<li data-v="${i+1}" class="${i+1===lv?"on":""}"><sup>${i+1}</sup> ${esc(t)}${n?` <span class="cnt" title="referências cruzadas">${n}</span>`:""}</li>`}).join("");
 }catch(e){$("vl").innerHTML=`<li>Não foi possível carregar este livro. Verifique a conexão e tente de novo.</li>`}
 placePanel();libVerse()}
function placePanel(){const p=$("vp");if(wide.matches||!lv){$("side").appendChild(p)}else{const li=$("vl").querySelector(`li[data-v="${lv}"]`);if(li)li.after(p);else $("side").appendChild(p)}}
function webSvg(refs,B=lb,Cc=lc,V=lv,W0=0){const W=Math.min(W0||($("vp").clientWidth||360),560),H=Math.round(W*.86),cx=W/2,cy=H/2,R=Math.min(W,H)/2-58;
 const pre=[0];BOOKS.forEach((b,i)=>pre.push(pre[i]+b.c.length));const ot=pre[39],nt=pre[66]-ot;
 const ang=(b,c)=>(b<40?.5*(pre[b-1]+c-.5)/ot:.5+.5*(pre[b-1]-ot+c-.5)/nt)*Math.PI*2-Math.PI/2;
 const pts=refs.slice(0,W<480?12:18).map(e=>({e,a:ang(e[0],e[1])})).sort((p,q)=>p.a-q.a);
 const gap=Math.PI*2/Math.max(pts.length,1)*.9;
 for(let k=0;k<200;k++)for(let i=1;i<pts.length;i++){const d=pts[i].a-pts[i-1].a;if(d<gap){const m=(gap-d)/2;pts[i].a+=m;pts[i-1].a-=m}}
 const self=ang(B,Cc);
 const arc=(a0,a1,r)=>{const L=a1-a0>Math.PI?1:0;return`M${cx+r*Math.cos(a0)} ${cy+r*Math.sin(a0)}A${r} ${r} 0 ${L} 1 ${cx+r*Math.cos(a1)} ${cy+r*Math.sin(a1)}`};
 const mv=Math.max(...pts.map(p=>p.e[3]),1);
 let h=`<path d="${arc(-Math.PI/2+.03,Math.PI/2-.03,R)}" stroke="var(--img)" stroke-width="3" fill="none" opacity=".35"/><path d="${arc(Math.PI/2+.03,Math.PI*1.5-.03,R)}" stroke="var(--fe)" stroke-width="3" fill="none" opacity=".35"/>`;
 h+=`<text x="${cx+R-12}" y="${cy+4}" text-anchor="end" class="lt" fill="var(--img)">AT</text><text x="${cx-R+12}" y="${cy+4}" class="lt" fill="var(--fe)">NT</text>`;
 const sx=cx+R*.0,sy=cy;
 for(const p of pts){const x=cx+R*Math.cos(p.a),y=cy+R*Math.sin(p.a);h+=`<line x1="${sx}" y1="${sy}" x2="${x}" y2="${y}" stroke="${p.e[0]>39?"var(--fe)":"var(--img)"}" stroke-width="${(1+3*Math.sqrt(p.e[3]/mv)).toFixed(1)}" opacity=".55"/>`}
 for(const p of pts){const x=cx+R*Math.cos(p.a),y=cy+R*Math.sin(p.a),ca=Math.cos(p.a);const tx=x+(ca>=0?10:-10),anc=Math.abs(ca)<.25?"middle":(ca>=0?"start":"end"),ty=Math.abs(ca)<.25?y+(Math.sin(p.a)>0?20:-12):y+4;
  h+=`<g class="rn" tabindex="0" role="button" data-r="${p.e[0]}.${p.e[1]}.${p.e[2]}" aria-label="${esc(refTxt(...p.e.slice(0,3)))}"><circle cx="${x}" cy="${y}" r="14" fill="transparent"/><circle cx="${x}" cy="${y}" r="6" fill="${p.e[0]>39?"var(--fe)":"var(--img)"}"/><text x="${tx}" y="${ty}" text-anchor="${anc}">${esc(refTxt(p.e[0],p.e[1],p.e[2]))}</text></g>`}
 h+=`<circle cx="${sx}" cy="${sy}" r="30" fill="var(--ink)"/><text x="${sx}" y="${sy+5}" text-anchor="middle" class="ctr">${esc(AB[B-1]+" "+Cc+":"+V)}</text>`;
 h+=`<line x1="${cx+(R-8)*Math.cos(self)}" y1="${cy+(R-8)*Math.sin(self)}" x2="${cx+(R+8)*Math.cos(self)}" y2="${cy+(R+8)*Math.sin(self)}" stroke="var(--ink)" stroke-width="3"/>`;
 return`<svg class="vw" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Teia das referências mais votadas deste versículo">${h}</svg>`}
async function libVerse(){const p=$("vp");if(wide.matches)$("side").scrollTop=0;if(!lv){p.innerHTML=`<p class="ui hint">Toque num versículo para ver a teia de referências cruzadas, o texto original e o interlinear.</p>`;return}
 const[pt,x]=await Promise.all([J(`p/${lb}.json`),J(`x/${lb}.json`)]);const refs=(x[lc-1]&&x[lc-1][lv-1])||[];const sid=STUDY[`${lb}.${lc}.${lv}`];
 p.innerHTML=`<div class="ph"><h3>${esc(BOOKS[lb-1].n)} ${lc}:${lv}</h3><span class="nav"><button type="button" id="vPrev" aria-label="Versículo anterior">←</button><button type="button" id="vNext" aria-label="Próximo versículo">→</button></span></div>
 <p class="ptx">${esc(pt[lc-1][lv-1])}</p>
 ${sid?`<p><button type="button" class="study" data-study="${sid}">Abrir o estudo aprofundado deste texto →</button></p>`:""}
 <h4>Teia de referências <span class="mute">(${refs.length})</span></h4>
 ${refs.length?webSvg(refs)+`<p class="ui mute small">As ${Math.min(($("vp").clientWidth||360)<480?12:18,refs.length)} ligações mais votadas, dispostas em círculo: o Antigo Testamento à direita (de Gênesis, no alto, até Malaquias) e o Novo à esquerda (de Mateus até Apocalipse, no alto). O traço na borda marca o lugar deste versículo. A espessura da linha indica os votos.</p>`:`<p class="ui mute">Sem referências cruzadas registradas para este versículo.</p>`}
 <div class="rl ui" id="rl"></div>
 <h4>Original e interlinear</h4><div id="og">${origOn?"":`<button type="button" id="oShow" class="obtn">Mostrar ${lb>39?"grego":"hebraico"} e interlinear</button>`}</div>`;
 refList(refs);if(origOn)origShow()}
async function refList(refs){const el=$("rl");if(!el)return;const show=refs.slice(0,more);const bs=[...new Set(show.map(e=>e[0]))];
 el.innerHTML=show.map(e=>`<button type="button" data-r="${e[0]}.${e[1]}.${e[2]}"><b>${esc(refTxt(...e.slice(0,3),e[4],e[5]))}</b><span class="vt">${e[3]} votos</span><span class="pv" data-k="${e[0]}.${e[1]}.${e[2]}">…</span></button>`).join("")+(refs.length>more?`<button type="button" id="rMore" class="obtn">Mostrar mais ${Math.min(20,refs.length-more)} de ${refs.length-more}</button>`:"");
 await Promise.all(bs.map(b=>J(`p/${b}.json`).catch(()=>null)));
 for(const s of el.querySelectorAll(".pv")){const[b,c,v]=s.dataset.k.split(".").map(Number);const t=C[`p/${b}.json`]?.[c-1]?.[v-1];s.textContent=t||""}}
async function origShow(){const el=$("og");if(!el)return;el.innerHTML=`<p class="ui mute">Carregando o original…</p>`;
 let o;try{o=await J(`o/${lb}.json`)}catch(e){el.innerHTML=`<p class="ui">Não foi possível carregar o original.</p>`;return}
 const he=lb<40;const r=o[`${lc}.${lv}`];if(!r){el.innerHTML=`<p class="ui mute">Este versículo não tem texto correspondente no ${he?"Códice de Leningrado":"Nestle-Aland nem no Textus Receptus"} com esta numeração. A numeração pode diferir entre edições.</p>`;return}
 const[flag,ws]=r;
 el.innerHTML=`<p class="orig" lang="${he?"he":"grc"}">${esc(ws.map(w=>he?heTxt(w[0]):w[0].replace(/[¶]/g,"")).join(" "))}</p>
 ${flag?`<p class="ui small" style="color:var(--red)">Versículo ausente do Nestle-Aland 28; texto do Textus Receptus, base da Bíblia Livre no Novo Testamento.</p>`:""}
 <div class="tog ui"><button type="button" id="lTl" aria-pressed="${showTl}">Transliteração</button><button type="button" id="lM" aria-pressed="${showM}">Morfologia</button>${he?`<button type="button" id="lC" aria-pressed="${cant}">Acentos de cantilação</button>`:""}<button type="button" id="oHide">Ocultar</button></div>
 <div class="il ${showTl?"":"noTl"} ${showM?"":"noM"}" ${he?'dir="rtl"':""}>${ws.map((w,i)=>{const W={m:w[3]};return`<button type="button" class="w${lwi===i?" on":""}" data-li="${i}"><span class="o ${he?"he":"grc"}" lang="${he?"he":"grc"}">${esc(he?heTxt(w[0]):w[0].replace(/[¶]/g,""))}</span><span class="tl">${esc(he?heTl(w[1]):w[1])}</span><span class="g">${esc(D.lex[w[2]]?D.lex[w[2]].split(" — ")[1].split(/[;,]/)[0]:w[4])}</span><span class="s">${esc(w[2])}</span><span class="m">${esc(short(W,he))}</span></button>`}).join("")}</div>
 <div id="ldet" class="det">${lwi<0?`<span class="ui mute">Toque numa palavra. A glosa aparece em português quando a palavra está no léxico desta obra; nas demais, em inglês (STEPBible).</span>`:ldet(ws[lwi],he)}</div>`}
function ldet(w,he){const lx=D.lex[w[2]];return`<b class="big" lang="${he?"he":"grc"}" style="font-family:${he?"'Noto Serif Hebrew'":"'Gentium Book Plus'"},serif">${esc(he?heTxt(w[0]):(w[5]||w[0]))}</b> · <b>${esc(w[2])}</b><br>${lx?esc(lx):"<i>Sem verbete em português; veja a glosa inglesa abaixo.</i>"}<br><span class="ui small">Morfologia: ${esc(morph({m:w[3]},he))}<br>Glosa inglesa (STEPBible): ${esc(w[4])}</span>`}
function lgo(b,c,v,push){if(!BOOKS)return;b=Math.max(1,Math.min(66,b));c=Math.max(1,Math.min(BOOKS[b-1].c.length,c));v=Math.max(0,Math.min(BOOKS[b-1].c[c-1],v||0));
 const sameCh=b===lb&&c===lc&&$("vl").children.length>1;lb=b;lc=c;lv=v;more=20;lwi=-1;saveL();
 const h=`#l-${b}-${c}`+(v?`-${v}`:"");if(location.hash!==h)history.replaceState(null,"",h);
 libBooks();if(sameCh){for(const li of $("vl").children)li.classList.toggle("on",+li.dataset.v===v);placePanel();libVerse()}else libChapter();
 if(push){const t=v&&!wide.matches?$("vl").querySelector(`li[data-v="${v}"]`):$("ct");(t||$("ct")).scrollIntoView({behavior:"smooth",block:"start"})}}
async function libInit(){if(!BOOKS){try{BOOKS=await J("books.json")}catch(e){$("vl").innerHTML="<li>Não foi possível carregar a lista de livros.</li>";return}}
 const m=/^#l-(\d+)-(\d+)(?:-(\d+))?/.exec(location.hash);if(m)lgo(+m[1],+m[2],+(m[3]||0));else lgo(lb,lc,lv)}
$("vL").addEventListener("click",e=>{const t=e.target.closest("button,li[data-v],g.rn");if(!t)return;
 if(t.dataset.b){$("bkd").open=false;lgo(+t.dataset.b,1,0,true);return}
 if(t.dataset.c){lgo(lb,+t.dataset.c,0);return}
 if(t.dataset.r){const[b,c,v]=t.dataset.r.split(".").map(Number);lgo(b,c,v,true);return}
 if(t.dataset.study){show("T");go(t.dataset.study,false);scrollTo(0,0);return}
 if(t.dataset.li!=null){lwi=+t.dataset.li;origShow();return}
 if(t.dataset.v&&t.tagName==="LI"){if(+t.dataset.v===lv)return;lgo(lb,lc,+t.dataset.v,false);if(!wide.matches)t.scrollIntoView({block:"start"});return}
 const id=t.id;
 if(id==="cPrev"){if(lc>1)lgo(lb,lc-1,0);else if(lb>1)lgo(lb-1,BOOKS[lb-2].c.length,0)}
 else if(id==="cNext"){if(lc<BOOKS[lb-1].c.length)lgo(lb,lc+1,0);else if(lb<66)lgo(lb+1,1,0)}
 else if(id==="vPrev"){if(lv>1)lgo(lb,lc,lv-1)}else if(id==="vNext"){if(lv<BOOKS[lb-1].c[lc-1])lgo(lb,lc,lv+1)}
 else if(id==="rMore"){more+=20;J(`x/${lb}.json`).then(x=>refList(x[lc-1][lv-1]))}
 else if(id==="oShow"){origOn=true;saveL();origShow()}else if(id==="oHide"){origOn=false;saveL();libVerse()}
 else if(id==="lTl"){showTl=!showTl;save();origShow()}else if(id==="lM"){showM=!showM;save();origShow()}else if(id==="lC"){cant=!cant;save();origShow()}});
$("vL").addEventListener("keydown",e=>{const g=e.target.closest("g.rn");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();const[b,c,v]=g.dataset.r.split(".").map(Number);lgo(b,c,v,true)}});
$("goF").addEventListener("submit",e=>{e.preventDefault();if(!BOOKS)return;const r=parseRef($("q").value);if(!r){$("qm").textContent="Referência não reconhecida. Tente, por exemplo, Rm 8:28 ou Salmos 23.";return}$("qm").textContent="";$("bkd").open=false;lgo(r[0],r[1],r[2],true)});
wide.addEventListener("change",placePanel);
function show(v){$("vT").hidden=v!=="T";$("vL").hidden=v!=="L";$("vD").hidden=v!=="D";for(const b of document.querySelectorAll("#tabs button"))b.setAttribute("aria-pressed",String(b.dataset.view===v));if(v==="T")draw();else if(v==="L")libInit();else{const m=/^#d-(.+)/.exec(location.hash);dgo(m&&dById[m[1]]?m[1]:dcur)}}
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.view==="L"){show("L")}else if(b.dataset.view==="D"){show("D")}else{history.replaceState(null,"","#"+cur);show("T")}});
addEventListener("hashchange",()=>{if(location.hash.startsWith("#l-")){if($("vL").hidden)show("L");else libInit()}else if(location.hash.startsWith("#d-")){if($("vD").hidden)show("D");else dgo(location.hash.slice(3))}});
