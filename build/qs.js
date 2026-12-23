/* ===== Pesquisa rápida ===== */
const QS=[];let qMore=12;
const qsEl=$("qs"),qb=$("qsBody");
async function needBooks(){if(!BOOKS)BOOKS=await J("books.json");return BOOKS}
function qOpen(item,reset){if(reset)QS.length=0;QS.push(item);qMore=12;qsEl.hidden=false;document.body.style.overflow="hidden";qRender();if(reset&&item.f)setTimeout(()=>$("qsIn").focus(),30)}
function qClose(){qsEl.hidden=true;document.body.style.overflow=""}
async function qRender(){const it=QS[QS.length-1];$("qsBack").disabled=QS.length<2;await needBooks();
 if(it.q!=null)return qSearch(it.q);if(!it.r){qb.innerHTML=`<p class="ui mute">Digite uma referência (por exemplo, Jo 3:16, Rm 8 ou Salmos 23:1) ou palavras (por exemplo, “bom pastor”). Ou toque em qualquer referência do aplicativo.</p>`;return}
 const[b,c,v]=it.r;qb.innerHTML=`<p class="ui mute">Carregando…</p>`;
 let pt,x;try{[pt,x]=await Promise.all([J(`p/${b}.json`),J(`x/${b}.json`)])}catch(e){qb.innerHTML=`<p class="ui">Sem conexão para carregar este livro.</p>`;return}
 const refs=(x[c-1]&&x[c-1][v-1])||[];const sid=STUDY[`${b}.${c}.${v}`];
 const W=Math.min(qb.clientWidth||360,560);
 qb.innerHTML=`<h3 id="qsT" class="qref">${esc(BOOKS[b-1].n)} ${c}:${v}</h3><p class="qtx">${esc(pt[c-1]?.[v-1]||"")}</p>
 <div class="qact ui"><button type="button" data-open="${b}.${c}.${v}">Abrir no livro com o original</button>${sid?`<button type="button" class="study" data-study="${sid}">Estudo aprofundado</button>`:""}</div>
 ${refs.length?webSvg(refs,b,c,v,W)+`<p class="ui mute small">Toque num ponto para seguir a teia a partir dele. Antigo Testamento à direita, Novo à esquerda.</p>`:`<p class="ui mute">Sem referências cruzadas registradas.</p>`}
 <h4 class="ui">Ligações <span class="mute">(${refs.length})</span></h4><div class="rl ui">${refs.slice(0,qMore).map(e=>`<button type="button" data-r="${e[0]}.${e[1]}.${e[2]}"><b>${esc(refTxt(...e.slice(0,3),e[4],e[5]))}</b><span class="vt">${e[3]} votos</span><span class="pv" data-k="${e[0]}.${e[1]}.${e[2]}">…</span></button>`).join("")}${refs.length>qMore?`<button type="button" class="obtn" id="qMoreB">Mostrar mais (${refs.length-qMore})</button>`:""}</div>`;
 const bs=[...new Set(refs.slice(0,qMore).map(e=>e[0]))];await Promise.all(bs.map(b=>J(`p/${b}.json`).catch(()=>null)));
 for(const s of qb.querySelectorAll(".pv")){const[b2,c2,v2]=s.dataset.k.split(".").map(Number);s.textContent=C[`p/${b2}.json`]?.[c2-1]?.[v2-1]||""}}
async function qSearch(q){const r=parseRef(q);if(r){QS[QS.length-1]={r:[r[0],r[1],r[2]||1]};return qRender()}
 const words=strip(q.replace(/[^\p{L}\p{N}\s]/gu," ")).length?q.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w=>w.length>1):[];
 if(!words.length){qb.innerHTML=`<p class="ui">Nada para procurar.</p>`;return}
 let n=0;const res=[];qb.innerHTML=`<p class="ui mute" id="qProg">Procurando em 0 de 66 livros…</p>`;
 await Promise.all(Array.from({length:66},(_,i)=>J(`p/${i+1}.json`).then(()=>{n++;const pg=$("qProg");if(pg)pg.textContent=`Procurando em ${n} de 66 livros…`}).catch(()=>{})));
 const norm=t=>t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
 for(let b=1;b<=66;b++){const p=C[`p/${b}.json`];if(!p)continue;p.forEach((ch,ci)=>ch.forEach((t,vi)=>{const s=norm(t);if(words.every(w=>s.includes(w)))res.push([b,ci+1,vi+1,t])}))}
 qb.innerHTML=`<h3 id="qsT" class="qref">“${esc(q)}”</h3><p class="ui mute small">${res.length} versículo${res.length===1?"":"s"} encontrado${res.length===1?"":"s"}${res.length>100?"; mostrando os 100 primeiros":""}. Toque num deles para ver a teia.</p><div class="rl ui">${res.slice(0,100).map(e=>`<button type="button" data-r="${e[0]}.${e[1]}.${e[2]}"><b>${esc(refTxt(e[0],e[1],e[2]))}</b><span></span><span class="pv">${esc(e[3])}</span></button>`).join("")}</div>`}
qsEl.addEventListener("click",e=>{if(e.target===qsEl){qClose();return}const t=e.target.closest("button,g.rn");if(!t)return;
 if(t.id==="qsX"){qClose();return}if(t.id==="qsBack"){if(QS.length>1){QS.pop();qMore=12;qRender()}return}
 if(t.id==="qMoreB"){qMore+=20;qRender();return}
 if(t.dataset.open){qClose();location.hash="#l-"+t.dataset.open.replace(/\./g,"-");scrollTo(0,0);return}
 if(t.dataset.study){qClose();show("T");go(t.dataset.study,false);scrollTo(0,0);return}
 if(t.dataset.r){QS.push({r:t.dataset.r.split(".").map(Number)});qMore=12;qRender();qb.scrollTop=0;$("qsP").scrollTop=0}});
qsEl.addEventListener("keydown",e=>{const g=e.target.closest("g.rn");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();g.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
$("qsF").addEventListener("submit",e=>{e.preventDefault();const q=$("qsIn").value.trim();if(!q)return;QS.push({q});qRender()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&!qsEl.hidden)qClose();else if(e.key==="/"&&qsEl.hidden&&!e.target.closest("input,textarea")){e.preventDefault();qOpen({f:1},true)}});
$("qsOpen").addEventListener("click",()=>qOpen({f:1},true));
/* transformar referências escritas em links */
const RX=new RegExp("(^|[^\\p{L}\\d])("+[...AB].sort((a,b)=>b.length-a.length).join("|")+")\\s(\\d{1,3}):(\\d{1,3})","gu");
function linkify(root){if(!root)return;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("button,svg,.qr,.orig,.w,input,.ref,.head")?NodeFilter.FILTER_REJECT:(RX.lastIndex=0,RX.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP)});
 const ns=[];while(tw.nextNode())ns.push(tw.currentNode);
 for(const n of ns){const t=n.nodeValue;let h="",last=0;RX.lastIndex=0;let m;
  while((m=RX.exec(t))){const b=AB.indexOf(m[2])+1;const st=m.index+m[1].length;h+=esc(t.slice(last,st))+`<button type="button" class="qr" data-q="${b}.${m[3]}.${m[4]}">${esc(m[2]+" "+m[3]+":"+m[4])}</button>`;last=st+m[2].length+1+m[3].length+1+m[4].length}
  h+=esc(t.slice(last));const sp=document.createElement("span");sp.innerHTML=h;n.replaceWith(...sp.childNodes)}}
const lkMO=new MutationObserver(()=>{for(const id of["sv","dv"])linkify($(id))});
for(const id of["sv","dv"])lkMO.observe($(id),{childList:true,subtree:true});
document.addEventListener("click",e=>{const t=e.target.closest(".qr,[data-qv]");if(!t||t.closest("#qs"))return;e.preventDefault();e.stopPropagation();const k=(t.dataset.q||t.dataset.qv).split(".").map(Number);qOpen({r:k},true)},true);
