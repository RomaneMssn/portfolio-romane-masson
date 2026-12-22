const $=s=>document.querySelector(s), el=(tag,cls,txt)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(txt!=null)a.textContent=txt;return a};
const nav=$("#nav"),menu=$("#menu");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Fermer le menu":"Ouvrir le menu")});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Ouvrir le menu")}));
const projectModal=$("#project-modal"),bookModal=$("#book-modal");let data,page=0;
function text(s,t){const n=$(s);if(n)n.textContent=t}
function image(s,url){const n=$(s);if(n){n.hidden=!url;if(url)n.src=url}}
function safeLink(url,label,cls){const a=el("a",cls,label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a}
function mediaFigure(m,poster=""){const fig=el("figure");if(m.type==="video"){const v=el("video");v.src=m.url;if(poster)v.poster=poster;v.controls=true;v.preload="metadata";v.playsInline=true;fig.append(v)}else if(m.type==="image"){const i=el("img");i.src=m.url;i.alt=m.title;i.loading="lazy";const a=safeLink(m.url,"","media-image-link");a.setAttribute("aria-label","Agrandir : "+m.title);a.append(i);fig.append(a)}else{fig.append(safeLink(m.url,"Voir le PDF","btn primary"))}fig.append(el("figcaption","",m.title));return fig}
function renderProjects(){const grid=$(".project-grid");grid.replaceChildren();data.projects.forEach(p=>{
 const card=el("article","project"),b=el("button","project-visual "+p.theme+(p.cover?" has-cover":""));b.type="button";b.setAttribute("aria-label","Découvrir "+p.title);
 if(p.cover){const i=el("img","cover-img");i.src=p.cover;i.alt=p.title;i.loading="lazy";b.append(i)}else{const v=el("span","visual-type visual-"+({tf1:"tf1",cultiv:"cultiv",stade:"stade",mastercard:"master"}[p.theme]));v.append(el("small","",p.visualLabel),el("b","",p.visualTitle||p.title));b.append(v,el("span","visual-footer",p.subtitle.toUpperCase()))}
 if(p.result)b.append(el("span","project-win",p.result.toUpperCase()));
 const info=el("div","project-info"),titles=el("div");titles.append(el("h3","",p.title),el("p","",p.subtitle));const more=el("button","link-button","Voir le projet +");more.type="button";b.onclick=more.onclick=()=>openProject(p);info.append(titles,more);card.append(b,info);grid.append(card)
 })}
function openProject(p){
 text("#modal-category",p.category);text("#modal-title",p.title);text("#modal-result",p.result);const body=$("#modal-body");body.replaceChildren();
 const videos=p.media.filter(m=>m.type==="video");
 if(videos.length){const block=el("div","project-videos");videos.forEach(m=>block.append(mediaFigure(m,p.cover)));body.append(block)}
 p.sections.forEach(x=>{body.append(el("h3","",x.title),el("p","",x.text))});
 const others=p.media.filter(m=>m.type!=="video");if(others.length){body.append(el("h3","gallery-title","Extraits des livrables"));const gallery=el("div","media-gallery");others.forEach(m=>gallery.append(mediaFigure(m)));body.append(gallery)}
 if(p.articleUrl){const a=safeLink(p.articleUrl,p.articleLabel||"Lire l’article sur le projet","btn primary project-article");body.append(a)}
 const note=$(".modal-note");note.textContent=p.cover?"":"Projet de portfolio. Visuel de présentation recréé, non issu des livrables originaux.";note.hidden=!!p.cover;
 projectModal.showModal();
}
function renderPage(){if(!data.book.extract.length)return;const m=data.book.extract[page];image("#reader-img",m.url);$("#reader-img").alt=m.title;text("#reader-label",m.title);text("#reader-count",(page+1)+" / "+data.book.extract.length);$("#prev").disabled=page===0;$("#next").disabled=page===data.book.extract.length-1}
$("#book-open").onclick=()=>{page=0;renderPage();bookModal.showModal()};$("#prev").onclick=()=>{if(page>0){page--;renderPage()}};$("#next").onclick=()=>{if(page<data.book.extract.length-1){page++;renderPage()}};bookModal.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")$("#prev").click();if(e.key==="ArrowRight")$("#next").click()});
document.querySelectorAll("dialog").forEach(d=>{d.querySelector(".close").onclick=()=>d.close();d.addEventListener("click",e=>{if(e.target===d)d.close()});d.addEventListener("close",()=>d.querySelectorAll("video").forEach(v=>v.pause()))});
function renderAll(){
 const p=data.profile;const name=p.name.split(/\s+/);const w=$(".wordmark");w.replaceChildren(document.createTextNode((name.shift()||"Romane").toUpperCase()),el("span","",name.join(" ").toUpperCase()),el("i","","."));
 const h=$(".hero h1");h.replaceChildren(document.createTextNode(p.heroLine1),el("br"),document.createTextNode(p.heroLine2),el("br"),el("em","",p.heroLine3));text(".lead",p.intro);text(".available",p.availability);image(".hero-media img",p.heroImage);image(".about-photo img",p.photo);$(".about-photo img").alt="Portrait de "+p.name;
 const stats=$(".stats");stats.replaceChildren();data.stats.forEach(s=>{const box=el("div");box.append(el("strong","",s.number),el("span","",s.label));stats.append(box)});stats.style.gridTemplateColumns=data.stats.length===0?"none":undefined;
 renderProjects();const book=data.book;image(".book-cover",book.cover);text(".book-copy h2",book.title);text(".book-subtitle",book.subtitle);text(".book-copy > p:not(.eyebrow):not(.book-subtitle)",book.description);
 [...$(".grades").children].forEach((node,i)=>{node.querySelector("strong").textContent=[book.written,book.oral,book.pages][i]});$("#book-open").hidden=!book.extract.length;
 $("#book-file")?.remove();if(book.file){const a=safeLink(book.file,"Lire le livre blanc","btn light");a.id="book-file";$(".book-copy").append(a)}
 const pro=data.professional;text(".professional .section-heading > p",pro.subtitle);text(".professional-mark strong",pro.number);text(".professional-mark span",pro.label);text(".professional-copy h3",pro.title);text(".professional-copy p",pro.description);$(".professional-copy ul").replaceChildren(...pro.tasks.map(t=>el("li","",t)));
 const cg=$(".creative-grid");cg.replaceChildren();data.skills.forEach(x=>{const box=el("div","creative-cell");box.append(el("span","tool",x.tool),el("h3","",x.title),el("p","",x.text));cg.append(box)});
 $(".creation-gallery")?.remove();const gallery=el("div","creation-gallery");if(data.creations.length){data.creations.forEach(m=>gallery.append(mediaFigure(m)));$(".video").append(gallery)}$(".draft-note").hidden=!!data.creations.length;
 text(".about-copy > p:not(.eyebrow)",p.about);const timeline=$(".timeline");timeline.replaceChildren();data.experience.forEach(x=>{const item=el("article"),d=el("div");d.append(el("h3","",x.title),el("p","",x.text));item.append(el("span","",x.dates),d);timeline.append(item)});text(".rugby h3",data.rugby.title);text(".rugby p",data.rugby.text);
 text(".contact > div:nth-child(2) > p",p.contact);const contact=$(".contact-link");contact.textContent=p.email;contact.href="mailto:"+p.email;const linked=$(".contact .btn");linked.href=p.linkedin;linked.hidden=!p.linkedin;$(".cv-link")?.remove();if(p.cv)linked.before(safeLink(p.cv,"Voir mon CV","btn light cv-link"));text(".contact .eyebrow",p.availability);text("footer span","© 2026 "+p.name);document.title=p.name+" — Portfolio | Sport, Social Media & Entertainment";
}
fetch("./portfolio.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(payload=>{data=payload.data;renderAll();}).catch(()=>{console.warn("La version enregistrée n’a pas pu être chargée.")});
