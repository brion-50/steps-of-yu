/* Steps of Yu — shared core */
const IMG={
  'pigment':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABwBACdASoYAA4APtFUo0uoJKMhsAgBABoJYwCdOUAKiHUXSXZjypT3E6nXgAD8wYl1PS+dTDiBDegNFICmHMElOieRo3Mqlpk42h5av8/9LBbXnMmwpzzEGtEOX/XqdgvsbrYmlwisktZNmKItLhV9IGTSqvrrB8AAAA==',c:["#aa8e7e", "#c0a993", "#b49785", "#cfbca2", "#856559", "#d8c7ac"]},
  'glyph':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAABQBACdASoYAA4APtFUo0uoJKMhsAgBABoJaQAD4zGBrewy8oqubFgZsq/gAPv7EVGwg8VqDdHjF0+DG7Z2bmqLV+bXcFV8PMcJzn+cRONwFfquTbUEqmsBjulKGyyDR2g8UwkN/vqfgPfu3O77pt3uV3qYzOgO9pEY+Jr5T184x7Qio1GReEKL59kD/wavW9Wqs6tinUx7afRPsmWA3hCdRuq53rekdKLk8Te+HF/oNUcAAAA=',c:["#828282", "#352d2d", "#797879", "#d4d9d9", "#635e5e", "#959696"]},
  'lumen':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRu4AAABXRUJQVlA4IOIAAACwBACdASoYAA4APtFUo0uoJKMhsAgBABoJQBdgNO4zw0Yx3Z7gX0Qhy6BfsMQgAP7wi9sNz99LXmFn1Ivbehw1bNlEbyaHA8fn23W/CQtC3CxrtTtcGaGrGq098BhgYoMmXGkQ0swzvhdV9+m/1nNee5T42uqeUIHbkS7hfB1VLXiw+CgCcEfxQJ9LLjNB0XxJcFYCbMf9DyG9R1X4bWPmL/LI+86WQ9pTGkOvYpGb68S5ZIiFT/BOfjRVMpondw/m4HI1N/q8GbYn5WUOimKbwX9tWrdrVulmULJNPCUCSAAA',c:["#5c6f6c", "#161a1d", "#fffff8", "#f4faef", "#9ab3aa", "#d8e3d4"]},
  'process':{w:1920,h:1080,s:[800, 1400, 1920],q:'data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAADQBACdASoYAA4APtFUo0uoJKMhsAgBABoJZQC7AdwLegZGRBzHcTvz5scWwNboEAD+3gSBx2dJ6UFIQSTR38MZTCzPYxO76f2RrBiL0jK+nodJt3GgR+BHcp6kcaPkm5NnPi/mpx1iFDg6KLQckOdpMVaVs609633AtL+bnoH34geuY/7Z37Q69Ew60JBz7dWJXNftS5FT4GXiD5+f46PBlcM2z9Va8sNLt4xk+G0SgUXcgAA=',c:["#100b09", "#4a423d", "#5d5856", "#836e66", "#eeebe8", "#ab9f9c"]},
  'perf-rust':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAAAQBACdASoYAA4APtFUo0uoJKMhsAgBABoJYwDE2CFScLkKGKutqSVLYAD+93mOF/su7eVS4XMFVE+x0jZyRAjq7GvLqfTM5Fl+qIiS/9VEQxpIORi63uBF7XmMC3yEbF32dWvOMdf6F8Ef/uiLtGy/u1XFesXPsZh4LWxZuE8guG+h5kbGWqzMA6kiDKrXoAA=',c:["#000000", "#666252", "#201a0f", "#9faa9f", "#020000", "#000001"]},
  'perf-bloom':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACQBACdASoYAA4APtFUo0uoJKMhsAgBABoJQBdgMYOcEwQS0NxsEZzVJ6M5cQAA/vd5niz/H3rHB+rR2k29Tx3+00xUfIHaMFpt8/Qj51EJEL11qpsS0beYWHcjQxWz4/lavL+/Tz7ZvfSMync/f0C8Ea7gqpfDogAzTNtlt3/EH5suSrzAU6/4yEx1Zo0qAAA=',c:["#000000", "#8099b1", "#231f1f", "#020101", "#000102", "#000001"]},
  'perf-wide':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAACQBACdASoYAA4APtFWo0uoJKMhsAgBABoJYwDA3aennrt+y2FgpC2/U6LLAgAA/vd3xz2XmkZzQaX9ly7tRwsfoCijcOJScnG1XGbiCZzSQi9GpuvteR7T43C71XX/i6OrpzpE3RZP+FfOTumbWw/N+hY/z5FiXBFYyZr9Dx9jFqivxBT5g4vkqb+lWgixIK3TXcoOXhqLKLS7m73GJGEw4OkcO195KrK2gAAA',c:["#000000", "#252123", "#8ea5be", "#050406", "#000003", "#000208"]},
  'perf-cosmos':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoYAA4APtFWpEuoJKOhsAgBABoJZQC+SCFV6XPTYLwJwGAA/vd4pWwiGtod4uYK9W3ylhEbTaaPXp1HNiXBhfmFZhVHnAyOsGkFvzIWHG6ZPy1cH1XVVUYG0daRBmnHBMnWmUr8AAA=',c:["#000000", "#514443", "#1c130f", "#70727b", "#030000", "#000001"]},
  'portrait':{w:2000,h:1333,s:[800, 1400, 2000],q:'data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAACwBACdASoYABAAPtFUo0uoJKMhsAgBABoJYgCw7Yv036oFzup4JkXJieyCz/dAAP7x0Am4CnZCrEMJ4BVspFmO7+t2q+Y/DOUOK45wJvmI2ZlxjFc9e9XC0ZZIVrMXE815VAkGUz3WgS9cJ9lkQmq8iReow5gjTK6onjF+NGtMCao/H6u7UzgRzOuAAA==',c:["#d8d2c8", "#9a7560", "#d2c5b5", "#e4dfd8", "#c8c0b6", "#eeebe4"]}
};

/* ---------- the words of the piece (shared by all demos) ---------- */
const T={
  zh:'禹步',title:'Steps of Yu',fr:'Les Pas de Yu',
  by:'Fili 周 Gibbons',
  with:'with animations and live water-paintings by Paloma Dawkins',
  kind:'A ritual performance-installation for cello, voice, body, water-painting and four-channel sound.',
  facts:[['50 min','or a 25 min simplified version'],['4.0 · 5.1 · Atmos','four-channel sound, adaptable to the room'],['1 + 1','one performer, one live visual technician'],['OBORO','first shown at Festival Accès Asie, May 5, 2024']],
  /* draft letter in Fili's voice — to rewrite freely */
  letter:[
    'this piece starts with a flood.',
    'in the oldest chinese stories, the waters rose and would not go down.',
    'yu’s father built walls. the walls broke.',
    'yu listened to the land instead, and dug channels with many hands.',
    'he walked so long in the mud that he limped,',
    'and the limp became a dance. people still walk it in ritual: 禹步, the steps of yu.',
    'i walk it here with cello, voice and body, inside a square of light.',
    'water-paintings, made live on glass, flow over the floor and over me.',
    'it doesn’t have to be grim. it can be clear and beautiful, a point of alignment.',
    'what is essential? what can last? what can we save together?'
  ],
  sign:'— Fili',
  about:'Loosely inspired by flood myths and 洛書 Luoshu, the nine-square grid of early proto-Chinese cosmology, Yubu is a 50-minute immersive performance. Post-classical cello, voice and movement weave through tape, field recordings and live electronics, spread across four speakers around the audience. Projections draw live composites and water-paintings over the ritual space and the body of the performer. Slow and spacious, it unfolds as a sequence of steps, loosely based on traditional ritual walking: a reflection on how ancient peoples built new systems through displacement and hard conditions, and on ancestry, migration and resilience today.',
  steps:[
    {zh:'水',n:'Water',img:'pigment',t:'Live water-painting',d:'Paint and water are moved by hand on tempered glass, filmed from below, and projected onto the wall and the floor as it happens. Nothing is pre-rendered. Every night the flood looks different.'},
    {zh:'洛',n:'The square',img:'perf-wide',t:'A floor of nine squares',d:'The floor projection is a square ritual ground, after the Luoshu, the nine-square diagram that, in legend, a turtle carried out of the Luo river for Yu. The performer walks it like a map.'},
    {zh:'聲',n:'Sound',img:'perf-cosmos',t:'Old tunings, four speakers',d:'The music was built note by note from pitched sound banks in non-Western tunings, from research into 十二律 shí’èr lǜ and the frequencies of bronze bells from the Shang and Zhou periods. Cello, voice, tape and field recordings move around the audience in four channels.'},
    {zh:'身',n:'Body',img:'perf-rust',t:'Gestures that hold memory',d:'Movements are folded into simple gestures, drawn from ritual walking and internal arts, with spoken narration in French and English along ancient waterways.'},
    {zh:'規矩',n:'Ancestors',img:'glyph',t:'Compass and set square',d:'In old paintings, Nüwa holds a compass and Fu Xi a set square: heaven round, earth square, care and engineering held together. The piece asks how cosmology, engineering and nature can live in harmony instead of being opposed.'}
  ],
  formats:[
    ['Performance','50 min, or 25 min. Cello, voice, body, live projection, quad sound.'],
    ['Sound + image installation','The four-channel sound and the water films can run as a looping room, between or without performances.'],
    ['Film','A single-screen version from the performance documentation.']
  ],
  tech:{
    crew:['1 performer — Fili 周 Gibbons','1 live visual technician — Najeeba Ahmed'],
    bring:['cello','computer + interface (live audio processing and diffusion)','computer + live capture camera (live visuals)','tempered glass panel + paint'],
    need:['1 floor projection, light floor or paper roll','1 back projection (optional)','sound system, ideally 5.1 or quad (stereo possible) + monitor','1 pencil condenser + 1 dynamic mic (optional, can be brought)','1 small mic stand, 1 armless chair or stool','2 large sidelights, 1 LED panel + softbox','3 apple boxes or plinths'],
    floor:'Floor projection about 9′10″ × 9′10″ (3 × 3 m), projector about 12′ (3.7 m) high.'
  },
  news:[
    ['Fall 2026','French and English narrations recorded.'],
    ['Fall 2026','Stems upmixed to Dolby Atmos. A 5.1 version shown at OBORO for Journées de la Culture.'],
    ['Fall 2026','Sound, image and movement language grown in residencies at SuddenlyListen! and Studio 303, through the related work 7.stars (CINARS showcase).'],
    ['Next','A media arts festival in Caen, France. Dates to be announced.']
  ],
  bio:'Fili 周 Gibbons (we / you / they) are an artist of Taiwanese-Canadian ancestry, based in Tiohtià:ke / Montréal. A third-culture musician turned interdisciplinary artist, they make rituals, spaces and sound-cycles about the so-called intangible: intimate archives, queer embodiments and ancestral fragments. Their installation-performances have been shown at Centre PHI, Sight+Sound, OBORO, HTMLLES, ISO Mexico City and WHYNoT Manila. They are a member of the Future Ancestors Collective (Montréal × Philippines).',
  credits:[
    ['Concept, cello, voice, movement, sound','Fili 周 Gibbons'],
    ['Animation and live water-painting','Paloma Dawkins'],
    ['Live visuals','Najeeba Ahmed'],
    ['Sound consultant, recording, live diffusion','Stéphane Claude'],
    ['Projection consultant','Aaron Pollard'],
    ['Installation','Audrey Bilodeau-Fontaine'],
    ['360 sound and video recording','Ricardo Morejon'],
    ['Videography','Dov Houle'],
    ['Text editing','Nayla Naoufal, Sarah-Yang Baud'],
    ['Residency and support','OBORO, Festival Accès Asie']
  ],
  ai:'No generative AI was used to make the images or sound of this piece. Images on this page are not offered for AI training.'
};

/* ---------- settings (kept in this browser only) ---------- */
const DEF={video:'https://www.youtube.com/watch?v=FOhMcdtq3lA',follow:'',play:'link',grain:.5,motion:1,light:1,warm:0,text:1,speed:1,tone:'',volume:.5,sw:true};
const KEY='yubu.settings.v1';
let S={...DEF};
try{S={...DEF,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
function saveS(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}applyS();dispatchEvent(new CustomEvent('yubu:settings',{detail:S}))}
function applyS(){
  const r=document.documentElement.style;
  r.setProperty('--grain',S.grain);r.setProperty('--motion',S.motion);r.setProperty('--light',S.light);
  r.setProperty('--warm',S.warm);r.setProperty('--text',S.text);
  document.body&&document.body.classList.toggle('no-sw',!S.sw);
  document.querySelectorAll('[data-film]').forEach(fillFilm);
}

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ALT={pigment:'Red-brown and teal pigment moving in water on glass',glyph:'A white brush pictogram over layered water textures and leaves',lumen:'A body made of leaves and light dissolving into white water-paint',process:'Hands drop paint into water on a glass table, a camera filming from below','perf-rust':'Fili plays cello barefoot under a projection of rust and teal water','perf-bloom':'Fili plays cello while Paloma paints live at a glass table; pale flowers bloom on the screen','perf-wide':'Wide view of the stage: the glass table, the light square on the floor, cello and screen','perf-cosmos':'Fili bows the cello under a projection like a night sky of pigment',portrait:'Portrait of Fili with cello and the character 禹 in blue water-texture'};
/* responsive picture with a tiny blurred placeholder underneath */
function pic(k,sizes='100vw',cls='',eager=false){const m=IMG[k];
  const set=m.s.map(w=>`img/${k}-${w}.webp ${w}w`).join(',');
  return `<div class="ph ${cls}" style="background-image:url(${m.q})"><img class="media" src="img/${k}-${m.s[1]||m.s[0]}.webp" srcset="${set}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(ALT[k]||'')}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"></div>`}

function vidInfo(u){u=String(u||'').trim();let m;
  if(m=u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/))return{href:`https://www.youtube.com/watch?v=${m[1]}`,embed:`https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`};
  if(m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))return{href:`https://vimeo.com/${m[1]}`,embed:`https://player.vimeo.com/video/${m[1]}?autoplay=1`};
  return{href:u,embed:''}}
/* a film block: <div data-film data-img="perf-bloom" data-label="..."></div> */
function film(img='perf-bloom',label='Watch the performance extract'){return `<div class="filmwrap" data-film data-img="${img}" data-label="${esc(label)}"></div>`}
function fillFilm(el){const v=vidInfo(S.video),img=el.dataset.img;
  const inner=`${pic(img,'(max-width:900px) 100vw, 70vw')}<span class="play"><i></i>${esc(el.dataset.label)}</span>`;
  if(S.play==='embed'&&v.embed){el.innerHTML=`<button class="film" type="button" aria-label="Play video">${inner}</button>`;
    $('.film',el).onclick=e=>{e.currentTarget.innerHTML=`<iframe src="${esc(v.embed)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Steps of Yu video"></iframe>`}}
  else el.innerHTML=`<a class="film" href="${esc(v.href)}" target="_blank" rel="noopener">${inner}</a>`}

/* reveal on scroll */
const rvIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(root=document){$$('.rv',root).forEach(el=>rvIO?rvIO.observe(el):el.classList.add('in'))}

/* grain tile made once in the page: no download */
function grain(){const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d'),d=x.createImageData(180,180);
  for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}
  x.putImageData(d,0,0);const g=document.createElement('div');g.className='grain';g.style.backgroundImage=`url(${c.toDataURL()})`;document.body.appendChild(g)}

/* scroll progress of an element: 0 when its top meets the bottom of the screen, 1 when its bottom meets the top */
function prog(el,mode='through'){const r=el.getBoundingClientRect(),h=innerHeight;
  if(mode==='pin')return clamp(-r.top/Math.max(1,r.height-h));
  return clamp((h-r.top)/(r.height+h))}

/* ---------- the river pictogram animation ---------- */
const FR={sprite:null,frames:null,anim:null,ready:null,listeners:new Set()};
function idb(){return new Promise((res,rej)=>{if(!window.indexedDB)return rej();const q=indexedDB.open('yubu',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
async function idbGet(k){try{const db=await idb();return await new Promise(r=>{const q=db.transaction('f').objectStore('f').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)})}catch(e){return null}}
async function idbSet(k,v){try{const db=await idb();await new Promise(r=>{const t=db.transaction('f','readwrite');v==null?t.objectStore('f').delete(k):t.objectStore('f').put(v,k);t.oncomplete=r;t.onerror=r})}catch(e){}}
async function loadFrames(){
  const up=await idbGet('frames');
  FR.frames=null;FR.anim=null;FR.animImg=null;
  const bl=up&&up.blobs;
  if(bl&&up.animated){FR.anim=URL.createObjectURL(bl[0]);FR.animImg=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=FR.anim})}
  else if(bl&&bl.length){try{FR.frames=await Promise.all(bl.map(b=>createImageBitmap(b,{resizeWidth:512,resizeQuality:'high'})))}catch(e){FR.frames=null}}
  if(!FR.frames&&!FR.sprite){FR.sprite=await new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='img/river-sprite.webp'})}
  FR.listeners.forEach(f=>f());
}
function frameCount(){return FR.frames?FR.frames.length:56}
/* Glyph: draws one frame, tinted, into a canvas. mode 'loop' plays by itself; otherwise call .set(0..1) */
class Glyph{
  constructor(canvas,{color='#fff',mode='loop',fps=10}={}){this.c=canvas;this.x=canvas.getContext('2d');this.color=color;this.mode=mode;this.fps=fps;this.p=0;this.f=-1;this.t0=performance.now();
    this.off=document.createElement('canvas');this.ox=this.off.getContext('2d');
    this.ro=new ResizeObserver(()=>this.size());this.ro.observe(canvas);this.size();
    FR.listeners.add(()=>{this.f=-1;this.draw()});
    if(mode==='loop'){const tick=t=>{{if(S.motion>0||this.f<0){const f=Math.floor((t-this.t0)/1000*this.fps*S.speed)%frameCount();if(f!==this.f||FR.animImg)this.draw(f)}}requestAnimationFrame(tick)};requestAnimationFrame(tick)}}
  size(){const r=this.c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);this.c.width=Math.max(1,r.width*d|0);this.c.height=Math.max(1,r.height*d|0);this.off.width=this.c.width;this.off.height=this.c.height;this.f=-1;this.draw(this.mode==='loop'?0:undefined)}
  set(p){this.p=clamp(p);this.draw()}
  draw(f){const n=frameCount();if(f===undefined)f=Math.min(n-1,Math.floor(this.p*(n-1)*1+.0001));
    const W=this.c.width,H=this.c.height,s=Math.min(W,H),ox=(W-s)/2,oy=(H-s)/2,o=this.ox;
    o.globalCompositeOperation='source-over';o.clearRect(0,0,W,H);
    if(FR.animImg){const i=FR.animImg,k=s/Math.max(i.naturalWidth,i.naturalHeight);o.drawImage(i,(W-i.naturalWidth*k)/2,(H-i.naturalHeight*k)/2,i.naturalWidth*k,i.naturalHeight*k)}
    else if(FR.frames){o.drawImage(FR.frames[f%FR.frames.length],ox,oy,s,s)}
    else if(FR.sprite){const z=384,c=8;o.drawImage(FR.sprite,(f%c)*z,(f/c|0)*z,z,z,ox,oy,s,s)}
    else return;
    o.globalCompositeOperation='source-in';o.fillStyle=S.tone||this.color;o.fillRect(0,0,W,H);
    this.x.clearRect(0,0,W,H);this.x.drawImage(this.off,0,0);this.f=f}
}

/* ---------- switcher + hidden menu ---------- */
const DEMOS=[['handscroll.html','卷','Handscroll'],['squares.html','洛','Nine squares'],['flood.html','水','Flood'],['compass.html','規','Compass & square'],['almanac.html','曆','Almanac']];
function switcher(cur){const nav=document.createElement('nav');nav.className='sw';nav.setAttribute('aria-label','Five versions of this page');
  nav.innerHTML=`<button class="seal" type="button" title="Hold to open settings" aria-label="Settings (hold, or press Cmd/Ctrl+Shift+M)">禹</button>`+
    DEMOS.map((d,i)=>`<a href="${d[0]}" ${i===cur?'aria-current="page"':''} title="${d[2]}">${d[1]}</a>`).join('')+`<span class="name">${DEMOS[cur][2]}</span>`;
  document.body.appendChild(nav);
  const seal=$('.seal',nav);let hold;
  seal.addEventListener('pointerdown',()=>{hold=setTimeout(openMenu,900)});
  ['pointerup','pointerleave','pointercancel'].forEach(e=>seal.addEventListener(e,()=>clearTimeout(hold)));
  seal.addEventListener('dblclick',openMenu);
  addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.shiftKey&&(e.key||'').toLowerCase()==='m'){e.preventDefault();openMenu()}});
}
const RANGES=[['grain','Paper grain',0,1,.05],['motion','Motion',0,1,.05],['light','Image brightness',.6,1.4,.02],['warm','Warmth',-1,1,.05],['text','Text size',.85,1.3,.01],['speed','Pictogram speed',.25,3,.05],['volume','Sound volume',0,1,.05]];
function openMenu(){let d=$('#yubu-menu');
  if(!d){d=document.createElement('dialog');d.id='yubu-menu';document.body.appendChild(d)}
  d.innerHTML=`<form method="dialog">
   <h2>Page settings <button class="x" value="close" aria-label="Close">×</button></h2>
   <p class="note">Changes are kept in this browser only. Use “Copy settings” to keep a record.</p>
   <h3>Video</h3>
   <label>Video link (YouTube or Vimeo)<input type="url" name="video" value="${esc(S.video)}"></label>
   <label>When someone clicks the video<select name="play"><option value="link"${S.play==='link'?' selected':''}>Open it on YouTube / Vimeo (works everywhere)</option><option value="embed"${S.play==='embed'?' selected':''}>Play inside the page (for your own website)</option></select></label>
   <label>Follow / contact link (optional)<input type="url" name="follow" value="${esc(S.follow)}" placeholder="https://"></label>
   <h3>Pictogram animation</h3>
   <div class="drop" id="drop"><div class="row"><span>Drop a sequence of frames (PNG with transparency), or one GIF</span><canvas id="prev"></canvas></div>
     <div class="btns" style="margin-top:10px;justify-content:center"><label style="display:inline"><input type="file" id="ff" accept="image/png,image/webp,image/gif,image/jpeg" multiple class="vh"><span class="btnlike" role="button" tabindex="0" style="display:inline-block;padding:10px 14px;border:1px solid #4a4640;border-radius:8px;cursor:pointer">Choose files</span></label><button type="button" id="orig">Use the original</button></div>
     <p class="note" id="fnote">${FR.frames?FR.frames.length+' uploaded frames in use':FR.anim?'Uploaded GIF in use':'Original river pictogram in use (56 frames)'}</p></div>
   <label class="row"><span>Pictogram colour (empty = page default)</span><input type="text" name="tone" value="${esc(S.tone)}" placeholder="#ffffff" style="width:110px"></label>
   <h3>Display</h3>
   ${RANGES.map(([k,l,a,b,st])=>`<label>${l}<span class="row"><input type="range" name="${k}" min="${a}" max="${b}" step="${st}" value="${S[k]}"><output>${(+S[k]).toFixed(2)}</output></span></label>`).join('')}
   <label class="row"><span>Show the version switcher</span><input type="checkbox" name="sw" ${S.sw?'checked':''}></label>
   <div class="btns"><button type="button" id="copy">Copy settings</button><button type="button" id="reset">Reset all</button></div>
   <p class="note">Shortcut: Cmd/Ctrl + Shift + M, or hold the 禹 seal.</p>
  </form>`;
  const f=$('form',d);
  f.addEventListener('input',e=>{const t=e.target;if(!t.name)return;
    S[t.name]=t.type==='range'?+t.value:t.type==='checkbox'?t.checked:t.value;
    if(t.type==='range')t.nextElementSibling.value=(+t.value).toFixed(2);saveS()});
  const pv=new Glyph($('#prev',d),{color:'#ece7df'});
  const take=async files=>{files=[...files].filter(x=>x.type.startsWith('image/'));if(!files.length)return;
    files.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
    const blobs=files.map(x=>new Blob([x],{type:x.type}));
    await idbSet('frames',{blobs,animated:files.length===1&&/gif/.test(files[0].type)});await loadFrames();
    $('#fnote',d).textContent=FR.frames?FR.frames.length+' uploaded frames in use':FR.anim?'Uploaded GIF saved (shown where a page uses a moving image)':'Could not read those files'};
  $('#ff',d).onchange=e=>take(e.target.files);
  $('.btnlike',d).onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#ff',d).click()}};
  const dr=$('#drop',d);dr.ondragover=e=>{e.preventDefault();dr.classList.add('over')};dr.ondragleave=()=>dr.classList.remove('over');
  dr.ondrop=e=>{e.preventDefault();dr.classList.remove('over');take(e.dataTransfer.files)};
  $('#orig',d).onclick=async()=>{await idbSet('frames',null);await loadFrames();$('#fnote',d).textContent='Original river pictogram in use (56 frames)'};
  $('#copy',d).onclick=async e=>{try{await navigator.clipboard.writeText(JSON.stringify(S,null,1));e.target.textContent='Copied'}catch(_){e.target.textContent='Copy not allowed here'}};
  $('#reset',d).onclick=()=>{S={...DEF};saveS();d.close();openMenu()};
  d.showModal();
}

/* ---------- start ---------- */
function boot(cur,{grainOn=true}={}){
  applyS();if(grainOn)grain();switcher(cur);reveal();loadFrames();
  $$('[data-film]').forEach(fillFilm);
}
