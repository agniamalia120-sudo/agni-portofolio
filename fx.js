(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* 1. Tanpa loading & tanpa animasi muncul.
   Layar loading, panel transisi halaman, kilau skeleton, teks naik per kata,
   dan chip kontak meluncur masuk semuanya dimatikan. */
$$('#ld,#pt').forEach(e=>e.remove());
const css=document.createElement('style');
css.textContent=`
#ld,#pt{display:none!important}
.sk{background:none!important;animation:none!important}figure.sk{min-height:0!important}
.mi{transform:none!important;transition:none!important}
#ct .chip,#ct .chip.r{opacity:1!important;translate:none!important;transition:scale .2s,border-color .25s!important}
`;
document.head.append(css);

/* 2. Video langsung nyala: hero (intro) dan semua video geser disiapkan lebih dulu */
const hero=document.getElementById('hero');
if(hero){hero.preload='auto';hero.muted=true;hero.play().catch(()=>{})}
/* video lokal: kalau gagal dimuat, coba folder satunya (assets/vidio <-> assets/video).
   Kalau keduanya gagal, tile di landscape/portrait pindah ke embed link (lihat window.VIDEO_FALLBACK di script.js) */
/* Cari file video di tempat lain bila yang diminta tidak ketemu:
   folder assets/vidio <-> assets/video, nama video-01 <-> vidio-01, dan huruf besar / format lain (.MP4 .mov .webm) */
const ALT=s=>{const m=s.match(/^(.*assets\/)(vidio|video)\/([^/]+)\.(mp4)$/i);if(!m)return[];
 const dirs=[m[2],m[2]=='vidio'?'video':'vidio'],base=m[3],names=[base];
 if(/^video-/i.test(base))names.push(base.replace(/^video-/i,'vidio-'));
 if(/^vidio-/i.test(base))names.push(base.replace(/^vidio-/i,'video-'));
 const r=[];for(const d of dirs)for(const n of names)for(const e of ['mp4','MP4','mov','MOV','webm'])r.push(m[1]+d+'/'+n+'.'+e);
 return r.filter(x=>x!==s)};
window.VID_ALT=ALT;
document.addEventListener('error',e=>{const v=e.target;if(!v||v.tagName!=='VIDEO')return;
 if(!v._c){v._o=v.getAttribute('src')||'';v._c=ALT(v._o)}
 const n=v._c.shift();if(n){v.src=n;v.load();return}
 console.warn('[portfolio] Video tidak ditemukan / tidak bisa diputar:',v._o,'(cek nama file & folder assets/vidio atau assets/video; kalau file ada tapi tidak jalan, kemungkinan codec HEVC/H.265, ubah ke H.264)');
 if(window.VIDEO_FALLBACK)window.VIDEO_FALLBACK(v)},true);
/* video yang sudah terlanjur gagal sebelum fx.js jalan (mis. hero) ikut dicarikan penggantinya */
document.querySelectorAll('video').forEach(v=>{if(v.error)v.dispatchEvent(new Event('error'))});
const posterOf=v=>{const m=(v.getAttribute('src')||'').match(/assets\/vidi?e?o\/([^/]+)\.mp4$/);return m?`assets/poster/${m[1]}.jpg`:''};
$$('.vc video').forEach(v=>{v.preload='metadata'});
/* muat penuh video di tengah dan 3 video di kiri/kanannya, supaya saat digeser langsung jalan */
const warm=st=>{const cs=$$('.vc',st),m=cs.findIndex(c=>c.classList.contains('mid'));if(m<0)return;
 for(let o=-3;o<=3;o++){const v=cs[(m+o+cs.length)%cs.length].querySelector('video');if(v&&v.preload!=='auto'){v.preload='auto';if(v.readyState===0)v.load()}}};
const warmAll=()=>setTimeout(()=>$$('.vs').forEach(st=>{if(st.offsetParent)warm(st)}),0);
document.addEventListener('click',warmAll);
warmAll();

/* 3. Parallax gambar */
let items=[],raf;
const tick=()=>{if(RM)return;const y=scrollY,vh=innerHeight;items.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<-300||r.top>vh+300)return;const k=el.dataset.px;
 if(k==='hero'){el.style.scale=1.12;el.style.translate='0 '+Math.min(y*.18,r.height*.055)+'px';return}
 if(k==='in'){const im=el.querySelector('img');if(!im)return;const p=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/(vh/2+r.height/2)));im.style.scale=1.16;im.style.translate='0 '+(-p*r.height*.07)+'px';return}
 const b=r.top+y-(el._y||0),v=(y+vh/2-(b+r.height/2))*+k;el._y=v;el.style.translate='0 '+v+'px'})};
const req=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)};
const scan=()=>{items=$$('[data-px]');req()};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);window.FX={refresh:scan};scan();

/* 4. Efek tekan tombol (ripple) */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.tabs button,.btn,.nav,.bar button,.ask .no');if(!b||RM)return;
 const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='rpl';
 s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.append(s);setTimeout(()=>s.remove(),700)});
})();