const totalPosters=33;
const grid=document.getElementById('posterGrid');
const search=document.getElementById('posterSearch');
const noResults=document.getElementById('noResults');
const modal=document.getElementById('posterModal');
const modalImage=document.getElementById('modalImage');
const modalTitle=document.getElementById('modalTitle');
const modalEnquiry=document.getElementById('modalEnquiry');
let activePoster=1;
const pad=n=>String(n).padStart(2,'0');
const posterPath=n=>`assets/posters/poster-${pad(n)}.jpg`;
function enquiryLink(n){return `https://wa.me/919736968800?text=${encodeURIComponent(`Hello Birbal ji, I saw Poster ${pad(n)} on your website. Please share more information about this plan, its current availability and official policy details.`)}`}
function renderPosters(){const term=search.value.trim().toLowerCase();let visible=0;grid.innerHTML='';for(let n=1;n<=totalPosters;n++){const label=`Poster ${pad(n)}`;if(term&&!label.toLowerCase().includes(term)&&!String(n).includes(term.replace(/^0+/,'')))continue;visible++;const card=document.createElement('article');card.className='poster-card';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label',`Open ${label}`);card.innerHTML=`<div class="poster-thumb"><img loading="lazy" src="${posterPath(n)}" alt="${label} from the supplied insurance poster collection"></div><div class="poster-meta"><b>${label}</b><span>View poster ↗</span></div>`;card.addEventListener('click',()=>openPoster(n));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPoster(n)}});grid.appendChild(card)}noResults.hidden=visible!==0}
function openPoster(n){activePoster=n;modalImage.src=posterPath(n);modalImage.alt=`Poster ${pad(n)} of ${totalPosters}`;modalTitle.textContent=`Poster ${pad(n)} of ${totalPosters}`;modalEnquiry.href=enquiryLink(n);modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closePoster(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
function movePoster(step){openPoster(((activePoster-1+step+totalPosters)%totalPosters)+1)}
search.addEventListener('input',renderPosters);
document.querySelector('.modal-close').addEventListener('click',closePoster);
document.querySelector('.modal-arrow.prev').addEventListener('click',()=>movePoster(-1));
document.querySelector('.modal-arrow.next').addEventListener('click',()=>movePoster(1));
modal.addEventListener('click',e=>{if(e.target===modal)closePoster()});
document.addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape')closePoster();if(e.key==='ArrowLeft')movePoster(-1);if(e.key==='ArrowRight')movePoster(1)});
document.querySelector('.menu-toggle').addEventListener('click',e=>{const nav=document.querySelector('.nav');const open=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open))});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')}));
document.getElementById('enquiryForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const msg=`Hello Birbal ji, I would like to make an enquiry.\nName: ${f.get('name')}\nMobile: ${f.get('mobile')}\nInterested in: ${f.get('interest')}\nQuestion: ${f.get('message')||'Please contact me with more information.'}`;window.open(`https://wa.me/919736968800?text=${encodeURIComponent(msg)}`,'_blank','noopener')});
document.getElementById('year').textContent=new Date().getFullYear();
renderPosters();
