const $=s=>document.querySelector(s),tx=$('#tx'),D={'Design Grafis':tx.innerHTML,'Video Editor':'<b>Video editing</b> adalah proses memilih, memotong, dan menyusun rekaman, suara, serta teks menjadi cerita yang utuh dan menarik.','Social Media Specialist':'<b>Social media specialist</b> merencanakan konten, mengelola akun, berinteraksi dengan audiens, dan menganalisis performa unggahan.','Beginner Developer':'<b>Developer pemula</b> yang sedang belajar membangun halaman web sederhana, rapi, dan mudah digunakan.'};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelector('.tabs .on')?.classList.remove('on');b.className='on';$('#box').style.display='';$('#bt').textContent=b.textContent;tx.innerHTML=D[b.textContent]});
$('#sel').onchange=e=>{for(const i of ['feed','story'])$('#'+i).style.display=i==e.target.value?'block':'none'};
const EX={feed:['assets/img/d-feed-01.jpg','assets/img/d-feed-02.jpg','assets/img/d-feed-03.jpg','assets/img/d-feed-04.jpg','assets/img/d-feed-05.jpg','assets/img/d-feed-06.jpg','assets/img/d-feed-07.jpg','assets/img/d-feed-08.jpg'],story:['assets/img/d-story-01.jpg','assets/img/d-story-02.jpg','assets/img/d-story-03.jpg']};
document.querySelectorAll('.stage').forEach(st=>{const c=[...st.querySelectorAll('.card')],m=st.querySelector('.main'),list=[...[2,3,4].slice(0,st.id=='feed'?3:2).map(i=>c[i].src),...EX[st.id]],n=list.length;(window.GAL=window.GAL||[]).push(...list);let k=0;
const at=i=>list[((i%n)+n)%n];
const show=()=>{m.src=at(k);c.forEach((e,i)=>e.src=at(k+i-2))};
c.forEach((e,i)=>{const d=i-2,a=Math.abs(d),g=Math.sign(d);e.style.zIndex=3-a;e.style.visibility=d?'visible':'hidden';
e.style.transform=`translate(-50%,-50%) translateX(calc(${g*(a==1?315:485)}*var(--u))) rotateY(${-g*(a==1?24:34)}deg) scale(${a==1?1:.86})`;
e.onclick=()=>{k+=d;show()}});
st.querySelectorAll('.nav').forEach(b=>b.onclick=()=>{k+=+b.dataset.s;show()});show()});
const P={'Social Media Specialist':'p-smm','Beginner Developer':'p-dev','Video Editor':'p-vid'};
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{const t=b.textContent,g=t=='Design Grafis';
for(const id of Object.values(P))$('#'+id).style.display=P[t]==id?'flex':'none';
$('#sel').style.display=g?'':'none';for(const i of ['feed','story'])$('#'+i).style.display=g&&$('#sel').value==i?'block':'none'}));
let blocked=false,SND=true,need=false,inView=false;
const fit=()=>document.querySelectorAll('.scr').forEach(s=>{const f=s.querySelector('iframe');if(f&&s.clientWidth)f.style.transform=`scale(${s.clientWidth/390})`});
addEventListener('resize',fit);
addEventListener('securitypolicyviolation',e=>{if(/frame|child/.test(e.effectiveDirective)){blocked=true;document.querySelectorAll('.scr iframe').forEach(f=>f.remove())}});
const hv=$('#hero'),top_=$('#top'),low=$('#low');hv.muted=true;
/* tanpa intro layar penuh: header langsung tampil, video header diputar berulang, kolom profil naik ke atas */
hv.loop=true;
const playHero=()=>hv.play().catch(()=>{['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>hv.play().catch(()=>{}),{once:true,passive:true}))});
playHero();
/* video header berhenti saat tidak terlihat supaya tidak membebani halaman */
new IntersectionObserver(([e])=>{e.isIntersecting?hv.play().catch(()=>{}):hv.pause()},{threshold:.05}).observe(hv);
setTimeout(()=>{low.classList.add('up');[...low.querySelectorAll('.m')].forEach((e,i)=>{e.style.animationDelay=(.4+i*.15)+'s';e.classList.add('rise')})},300);
const sites=[...document.querySelectorAll('.site')],N=sites.length;let cur=0;
/* matikan autoplay semua video kartu: nanti hanya kartu tengah dan tetangganya yang diputar */
sites.forEach(s=>{const v=s.querySelector('video.clip');if(v){v.removeAttribute('autoplay');v.preload='metadata';v.pause()}});
const place=()=>{const on=$('#p-dev').style.display=='flex';sites.forEach((s,i)=>{let d=((i-cur)%N+N)%N;if(d>N/2)d-=N;const a=Math.abs(d),g=Math.sign(d);
s.classList.toggle('mid',!d);
const vd=s.querySelector('video.clip');if(vd){const w=on&&!d&&SND&&vd.hasAttribute('data-aud');vd.muted=!w;if(on&&a<2){vd.play().catch(()=>{vd.muted=true;if(w)need=true;vd.play().catch(()=>{})})}else vd.pause()}
s.style.zIndex=5-Math.min(a,4);s.style.opacity=a>2?0:1;s.style.pointerEvents=a>2?'none':'';s.tabIndex=d?-1:0;
s.style.transform=`translateX(calc(-50% + ${g*[0,350,540,600][Math.min(a,3)]}*var(--u))) rotateY(${-g*(a?a==1?24:34:0)}deg) scale(${[1,.82,.68,.6][Math.min(a,3)]})`;
/* iframe demo hanya dimuat untuk kartu tengah, dikosongkan lagi saat kartu bergeser */
const f=s.querySelector('iframe');if(f){const u=f.dataset.src,cs=f.getAttribute('src');if(on&&!blocked&&!d){if(cs!==u)f.src=u}else if(cs&&cs!=='about:blank')f.src='about:blank'}});fit()};
sites.forEach((s,i)=>s.addEventListener('click',e=>{if(i!=cur){e.preventDefault();cur=i;place()}}));
document.querySelectorAll('#p-dev .nav').forEach(b=>b.onclick=()=>{cur=(cur+ +b.dataset.s+N)%N;place()});
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',place));place();
{const G=window.GAL||[];[7,3,10].forEach((j,i)=>{const im=document.querySelectorAll('#fd-gal .pv img')[i];if(im&&G[j])im.src=G[j]});
const ab=$('#alb'),lb=$('#lb');
$('#fd-foto').onclick=()=>{ab.hidden=!ab.hidden;if(!ab.hidden)ab.scrollIntoView({behavior:'smooth',block:'center'})};
ab.querySelectorAll('.ag img').forEach(i=>i.onclick=()=>{lb.querySelector('img').src=i.src;lb.hidden=false});
$('#lbx').onclick=()=>lb.hidden=true;lb.onclick=e=>{if(e.target==lb)lb.hidden=true};
addEventListener('keydown',e=>{if(e.key=='Escape')lb.hidden=true})}
const ct=$('#ct');[...ct.querySelectorAll('.chip')].forEach((c,i)=>{if([1,2,5].includes(i))c.classList.add('r');c.style.transitionDelay=i*.12+'s'});
new IntersectionObserver(([e])=>ct.classList.toggle('in',e.isIntersecting),{threshold:.35}).observe(ct);
const IGP='DgCwW7WB9GD DfwuwWahanv DfetS_EhGd0 DfpAleChlgD DfFEfzazoNo De6qHY2Bt8u DfW-2tFhAFo Dd83CyVhdvB DeO4panhMJe Dd8KRi8Pvki DbsxBvRRbdD Db0Y3mTxcCK DakvJJuOmX- DakyUwrxiBG',IGL='DXfsbvEzUMN DVlZtkvkpnF DcWP5SAxDDo',YT='XTj8h-yW4rs J6_ZkTAhGFQ uqhyqQMLD5M ZWpc_3gvA-4 QM4qLe9X9F8 EWRdskXXIQ0 XAcnE5Wcq_o';
const ig=(id,w)=>({ig:1,w:w?520:430,fw:360,fh:w?430:745,l:'Reels '+(w?'landscape':'portrait'),url:`https://www.instagram.com/reel/${id}/`,src:`https://www.instagram.com/reel/${id}/embed/`});
const FP=["assets/vidio/video-13.mp4", "assets/vidio/video-14.mp4", "assets/vidio/video-15.mp4", "assets/vidio/video-16.mp4", "assets/vidio/video-17.mp4", "assets/vidio/video-18.mp4", "assets/vidio/video-19.mp4", "assets/vidio/video-20.mp4", "assets/vidio/video-21.mp4", "assets/vidio/video-22.mp4", "assets/vidio/video-23.mp4", "assets/vidio/video-24.mp4"],FL=["assets/vidio/v1.mp4", "assets/vidio/v2.mp4", "assets/vidio/v3.mp4", "assets/vidio/v4.mp4", "assets/vidio/v5.mp4", "assets/vidio/v6.mp4", "assets/vidio/v7.mp4", "assets/vidio/v8.mp4", "assets/vidio/v9.mp4", "assets/vidio/v10.mp4", "assets/vidio/v11.mp4", "assets/vidio/v12.mp4"];
const NP=['assets/vidio/new-p13.mp4','assets/vidio/new-p15.mp4','assets/vidio/new-p16.mp4'];
const igc=(id,f,w)=>({file:f,w:w?720:430,fw:w?640:360,fh:w?360:745,l:'Reels',ig:1,aud:w?1:0,url:`https://www.instagram.com/reel/${id}/`,src:`https://www.instagram.com/reel/${id}/embed/`});
const yt=(i,f)=>({file:f,w:720,fw:f?16:640,fh:f?9:360,l:'YouTube',ig:1,aud:1,url:'https://youtu.be/'+i,src:`https://www.youtube.com/embed/${i}?autoplay=1&mute=1&loop=1&playlist=${i}&playsinline=1`,img:f?0:`https://i.ytimg.com/vi/${i}/hqdefault.jpg`});
const VID={'v-ig':(a=>[a[3],...a.slice(0,3),...a.slice(4)])('DfetS_EhGd0 Dd8KRi8Pvki DeO4panhMJe DgCwW7WB9GD - DakvJJuOmX- DfW-2tFhAFo Dd83CyVhdvB DfwuwWahanv DakyUwrxiBG DfFEfzazoNo - DfpAleChlgD DbsxBvRRbdD Db0Y3mTxcCK'.split(' ').map((id,i)=>{const f=i<12?FP[i]:NP[i-12];return Object.assign(id=='-'?{file:f,w:430,fw:9,fh:16,l:'Video',ig:1}:igc(id,f),{aud:i!=4&&i!=11})})),'v-yt':[yt('XTj8h-yW4rs',FL[0]),yt('J6_ZkTAhGFQ',FL[1]),yt('uqhyqQMLD5M',FL[2]),yt('QM4qLe9X9F8',FL[3]),yt('EWRdskXXIQ0',FL[4]),yt('XAcnE5Wcq_o',FL[5]),igc('DXfsbvEzUMN',FL[6],1),igc('DVlZtkvkpnF',FL[7],1),igc('DZcwz_ZPk1x',FL[8],1),igc('DZKTQTXP5VP',FL[9],1),igc('DY6ib_iP-qy',FL[10],1),igc('DYD1asgvOQU',FL[11],1)]};
const paint=[];
const big=src=>{const d=document.createElement('div');d.className='zoom';d.innerHTML=`<video src="${src}" controls autoplay loop playsinline></video><button>✕ Tutup</button>`;d.querySelector('button').onclick=()=>d.remove();document.body.append(d)};
const SH=[];
for(const id in VID){const L=VID[id],n=L.length,st=document.createElement('div');st.id=id;st.className='vs';st.style.display=id=='v-yt'?'none':'block';
st.innerHTML=L.map((v,i)=>`<div class="vc" style="width:calc(${v.w}*var(--u));aspect-ratio:${v.fw}/${v.fh}"><em>▶ ${v.ig?v.l:'YouTube'} ${i+1}</em>${v.file?`<video src="${v.file}" muted loop playsinline onerror="VIDEO_FALLBACK(this)"></video>`:''}${v.img?`<img src="${v.img}" alt="" loading="lazy" onerror="this.remove()">`:''}</div>`).join('')+'<button class="nav" style="left:1%" aria-label="Sebelumnya">‹</button><button class="nav" style="right:1%" aria-label="Berikutnya">›</button><div class="ask" hidden><div><p>Mau lihat video ini?</p><a class="btn yes" target="_blank" rel="noopener">Ya, lihat</a><button class="no">Engga</button></div></div>';
$('#p-vid').append(st);const c=[...st.querySelectorAll('.vc')],q=st.querySelector('.ask'),y=q.querySelector('.yes');let k=0;c.forEach((e,i)=>e._v=L[i]);
const show=()=>{const on=$('#p-vid').style.display=='flex'&&st.style.display!='none'&&inView;c.forEach((e,i)=>{let d=((i-k)%n+n)%n;if(d>n/2)d-=n;const a=Math.abs(d),g=Math.sign(d),v=L[i];
e.classList.toggle('mid',!d);e.style.zIndex=5-Math.min(a,4);e.style.opacity=a>2?0:1;e.style.pointerEvents=a>2?'none':'';
const x=id=='v-yt'?[0,430,600,640]:[0,330,500,560];
e.style.transform=`translate(-50%,-50%) translateX(calc(${g*x[Math.min(a,3)]}*var(--u))) rotateY(${-g*(a?a==1?24:34:0)}deg) scale(${[1,.72,.6,.5][Math.min(a,3)]})`;
let f=e.querySelector('iframe');
const vd=e.querySelector('video');if(vd){vd.muted=!(SND&&v.aud&&!d&&on);on&&a<3?vd.play().catch(()=>{vd.muted=true;need=true;vd.play().catch(()=>{})}):vd.pause()}
if(!v.file&&v.src&&on&&!blocked&&!f&&(id=='v-yt'?!d:a<2)){f=document.createElement('iframe');f.src=v.src;f.title=v.l;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.style.width=v.fw+'px';f.style.height=v.fh+'px';e.append(f)}
else if(f&&d&&(id=='v-yt'||a>1||!on))f.remove();
else if(f&&!on)f.remove();
if(f&&e.clientWidth)f.style.transform=`scale(${e.clientWidth/v.fw})`});
q.hidden=true};SH.push(show);
q.querySelector('.no').onclick=()=>q.hidden=true;
c.forEach((e,i)=>e.onclick=()=>{if(!e.classList.contains('mid')){k=i;show()}else{const v=L[i];v.url?y.href=v.url:y.removeAttribute('href');y.onclick=()=>{q.hidden=true;if(!v.url&&v.file)big(v.file)};q.hidden=false}});
st.querySelectorAll('.nav').forEach((b,j)=>b.onclick=()=>{k=(k+(j?1:-1)+n)%n;show()});paint.push(show);show()}
const tip=document.createElement('button');
tip.textContent='🔊 Ketuk untuk suara';
tip.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;padding:10px 18px;border-radius:999px;border:1px solid #ff6f91;background:#ffe9ee;color:#4a0a1e;font:inherit;cursor:pointer;display:none;box-shadow:0 6px 20px rgba(0,0,0,.2)';
document.body.append(tip);
const chk=()=>{tip.style.display=need&&inView?'block':'none'};
const all=()=>{paint.forEach(f=>f());setTimeout(chk,300)};
tip.onclick=()=>{need=false;all();place();tip.style.display='none'};
new IntersectionObserver(([e])=>{inView=e.isIntersecting;all()},{threshold:.35}).observe($('#p-vid'));
/* file video lokal tidak ada / gagal dimuat -> tile otomatis memakai embed YouTube/Instagram dari link */
/* tulis alasan di kartu kalau video lokal gagal: tidak ditemukan atau codec tidak didukung */
const noteMissing=async(tile,orig)=>{if(tile.querySelector('.vmiss'))return;const nm=orig.split('/').pop(),d=document.createElement('div');d.className='vmiss';d.textContent='⚠ '+nm+' belum bisa dimuat';tile.append(d);
 if(location.protocol==='file:'){d.textContent='⚠ '+nm+' tidak ditemukan / tidak bisa diputar. Buka lewat localhost, jangan klik dua kali file-nya';return}
 const c=[orig,...(window.VID_ALT?VID_ALT(orig):[])];let hit='';
 await Promise.all(c.map(u=>fetch(u,{method:'HEAD'}).then(r=>{if(r.ok&&!hit)hit=u}).catch(()=>{})));
 d.textContent=hit?'⚠ '+hit.split('/').slice(-2).join('/')+' ada, tapi browser tidak bisa memutarnya (codec). Ubah ke MP4 H.264':'⚠ '+nm+' tidak ditemukan di assets/vidio maupun assets/video'};
window.VIDEO_FALLBACK=vd=>{const tile=vd.closest&&vd.closest('.vc');if(!tile||!tile._v)return;const v=tile._v;noteMissing(tile,vd._o||vd.getAttribute('src')||'');vd.remove();v.file=null;if(v.img&&!tile.querySelector('img')){const im=new Image();im.alt='';im.src=v.img;im.onerror=()=>im.remove();tile.append(im)}all()};
addEventListener('resize',all);document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',all));
addEventListener('securitypolicyviolation',()=>{if(blocked)document.querySelectorAll('.vc iframe').forEach(f=>f.remove())});
$('#vsel').onchange=e=>{for(const id in VID)$('#'+id).style.display=id==e.target.value?'block':'none';all()};
document.querySelectorAll('.tray b').forEach(b=>{b.addEventListener('pointerdown',()=>b.classList.add('hit'));['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>setTimeout(()=>b.classList.remove('hit'),120)))});

['pointerup','click','keydown','touchend'].forEach(ev=>addEventListener(ev,()=>{if(need){need=false;all();place();tip.style.display='none'}},{passive:true}));

/* saat halaman dibuka, langsung pilih tab Video Editor (seperti referensi pertama) */
[...document.querySelectorAll('.tabs button')].find(b=>b.textContent.trim()=='Video Editor')?.click();