/* ===== Doutrinas ===== */
let dcur=DOCS[6].id;
const dById={};DOCS.forEach(x=>dById[x.id]=x);
const SECS=[[1,5,"Pentateuco"],[6,17,"Históricos"],[18,22,"Poéticos"],[23,39,"Profetas"],[40,43,"Evangelhos"],[44,44,"Atos"],[45,65,"Cartas"],[66,66,"Ap"]];
const CHN=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const CPRE=[0];CHN.forEach((n,i)=>CPRE.push(CPRE[i]+n));
function dsel(){$("dsel").innerHTML=DOCS.map(x=>`<button type="button" data-d="${x.id}" aria-pressed="${x.id===dcur}">${esc(x.nome)}</button>`).join("")}
function dline(){const s=$("dline");if(!s)return;const x0=dById[dcur];const W=s.clientWidth||700,H=124,p=14,ot=CPRE[39],nt=CPRE[66]-ot;const X=(b,c)=>p+(b<40?.6*(CPRE[b-1]+c-.5)/ot:.6+.4*(CPRE[b-1]-ot+c-.5)/nt)*(W-2*p);
 let h=`<line x1="${p}" y1="92" x2="${W-p}" y2="92" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>`;
 SECS.forEach(([a,z,n],i)=>{const xa=X(a,.5),xz=X(z,CHN[z-1]+.5);h+=`<line x1="${xa+1}" y1="92" x2="${xz-1}" y2="92" stroke="${a>39?"var(--fe)":"var(--img)"}" stroke-width="6" opacity="${i%2?.55:.85}"/>`;
  if(xz-xa>58)h+=`<text x="${(xa+xz)/2}" y="118" text-anchor="middle" class="sec">${n}</text>`});
 x0.linha.forEach((st,i)=>{const[b,c]=st.r;const x=X(b,c),y=[16,42,68][i%3];h+=`<line x1="${x}" y1="${y+10}" x2="${x}" y2="88" stroke="var(--ink)" opacity=".35"/><g class="dd" tabindex="0" role="button" data-step="${i}" aria-label="${esc(st.ref)}"><circle cx="${x}" cy="${y}" r="11" fill="${b>39?"var(--fe)":"var(--img)"}"/><text x="${x}" y="${y+4}" text-anchor="middle" class="dn">${i+1}</text></g>`});
 s.setAttribute("viewBox",`0 0 ${W} ${H}`);s.setAttribute("height",H);s.innerHTML=h}
const dRO=new ResizeObserver(()=>{if(!$("vD").hidden)dline()});
async function drender(){const x=dById[dcur];dsel();
 $("dv").innerHTML=`<h2 class="dname">${esc(x.nome)}</h2><p class="dsub ui">${esc(x.sub)}</p><p class="ddef">${x.defn}</p>
 <div class="terms">${x.termos.map(t=>`<div><span class="to" lang="${/[֐-׿]/.test(t[0])?"he":"grc"}">${t[0]}</span><i>${esc(t[1])}</i><span>${t[2]}</span></div>`).join("")}</div>
 <h3>A linha pela Bíblia</h3><p class="ui small mute">Cada ponto é um passo da revelação, na posição em que aparece no cânon, de Gênesis a Apocalipse. O Novo Testamento aparece ampliado (40% da linha) para caber os passos. Toque num ponto para ir ao passo.</p>
 <svg id="dline" width="100%" role="img" aria-label="Linha dos textos ao longo da Bíblia"></svg>
 <ol class="steps">${x.linha.map((st,i)=>`<li id="st${i}"><span class="sn ui">${i+1}</span><div><button type="button" class="sref" data-qv="${st.r.join(".")}">${esc(st.ref)}</button> <b class="stt">${esc(st.t)}</b><p class="svt" data-k="${st.r.join(".")}">…</p><p class="snote">${st.n}</p></div></li>`).join("")}</ol>
 <div class="cols"><div>
 <h3>Confissões de fé</h3>${x.conf.map(c=>`<div class="voice"><div class="work">${c[0]}</div><p>${c[1]}</p></div>`).join("")}
 <h3>Vozes</h3>${x.vozes.map(v=>`<div class="voice"><div class="who">${v[0]}</div><div class="role">${v[2]}</div><div class="work">${v[1]}</div><p>${v[3]}</p></div>`).join("")}
 </div><div>
 <h3>Posições em debate</h3><div class="deb">${x.debate.map(b=>`<div><b>${b[0]}</b><p>${b[1]}</p></div>`).join("")}</div>
 <h3>Ligações com outras doutrinas</h3><div class="rel ui">${x.rel.map(r=>`<button type="button" data-d="${r}">${esc(dById[r].nome)} →</button>`).join("")}</div>
 </div></div>`;
 dline();dRO.observe($("dline"));
 const bs=[...new Set(x.linha.map(s=>s.r[0]))];await Promise.all(bs.map(b=>J(`p/${b}.json`).catch(()=>null)));
 for(const el of $("dv").querySelectorAll(".svt")){const[b,c,v]=el.dataset.k.split(".").map(Number);el.textContent=C[`p/${b}.json`]?.[c-1]?.[v-1]||""}}
function dgo(id){if(!dById[id])return;dcur=id;if(location.hash!=="#d-"+id)history.replaceState(null,"","#d-"+id);drender()}
$("vD").addEventListener("click",e=>{const t=e.target.closest("button,g.dd");if(!t)return;
 if(t.dataset.d){dgo(t.dataset.d);if(t.closest(".rel"))$("dv").scrollIntoView({behavior:"smooth"});return}
 if(t.dataset.step!=null){$("st"+t.dataset.step).scrollIntoView({behavior:"smooth",block:"center"});return}
 if(t.dataset.r){location.hash="#l-"+t.dataset.r.replace(/\./g,"-");scrollTo(0,0)}});
$("vD").addEventListener("keydown",e=>{const g=e.target.closest("g.dd");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();$("st"+g.dataset.step).scrollIntoView({behavior:"smooth",block:"center"})}});
