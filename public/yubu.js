/* Steps of Yu — flood page core */
const IMG={
  'pigment':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAABwBACdASoYAA4APtFUo0uoJKMhsAgBABoJYwCdOUAKiHUXSXZjypT3E6nXgAD8wYl1PS+dTDiBDegNFICmHMElOieRo3Mqlpk42h5av8/9LBbXnMmwpzzEGtEOX/XqdgvsbrYmlwisktZNmKItLhV9IGTSqvrrB8AAAA==',c:["#aa8e7e", "#c0a993", "#b49785", "#cfbca2", "#856559", "#d8c7ac"]},
  'glyph':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAABQBACdASoYAA4APtFUo0uoJKMhsAgBABoJaQAD4zGBrewy8oqubFgZsq/gAPv7EVGwg8VqDdHjF0+DG7Z2bmqLV+bXcFV8PMcJzn+cRONwFfquTbUEqmsBjulKGyyDR2g8UwkN/vqfgPfu3O77pt3uV3qYzOgO9pEY+Jr5T184x7Qio1GReEKL59kD/wavW9Wqs6tinUx7afRPsmWA3hCdRuq53rekdKLk8Te+HF/oNUcAAAA=',c:["#828282", "#352d2d", "#797879", "#d4d9d9", "#635e5e", "#959696"]},
  'lumen':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRu4AAABXRUJQVlA4IOIAAACwBACdASoYAA4APtFUo0uoJKMhsAgBABoJQBdgNO4zw0Yx3Z7gX0Qhy6BfsMQgAP7wi9sNz99LXmFn1Ivbehw1bNlEbyaHA8fn23W/CQtC3CxrtTtcGaGrGq098BhgYoMmXGkQ0swzvhdV9+m/1nNee5T42uqeUIHbkS7hfB1VLXiw+CgCcEfxQJ9LLjNB0XxJcFYCbMf9DyG9R1X4bWPmL/LI+86WQ9pTGkOvYpGb68S5ZIiFT/BOfjRVMpondw/m4HI1N/q8GbYn5WUOimKbwX9tWrdrVulmULJNPCUCSAAA',c:["#5c6f6c", "#161a1d", "#fffff8", "#f4faef", "#9ab3aa", "#d8e3d4"]},
  'process':{w:1920,h:1080,s:[800, 1400, 1920],q:'data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAADQBACdASoYAA4APtFUo0uoJKMhsAgBABoJZQC7AdwLegZGRBzHcTvz5scWwNboEAD+3gSBx2dJ6UFIQSTR38MZTCzPYxO76f2RrBiL0jK+nodJt3GgR+BHcp6kcaPkm5NnPi/mpx1iFDg6KLQckOdpMVaVs609633AtL+bnoH34geuY/7Z37Q69Ew60JBz7dWJXNftS5FT4GXiD5+f46PBlcM2z9Va8sNLt4xk+G0SgUXcgAA=',c:["#100b09", "#4a423d", "#5d5856", "#836e66", "#eeebe8", "#ab9f9c"]},
  'perf-rust':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAAAQBACdASoYAA4APtFUo0uoJKMhsAgBABoJYwDE2CFScLkKGKutqSVLYAD+93mOF/su7eVS4XMFVE+x0jZyRAjq7GvLqfTM5Fl+qIiS/9VEQxpIORi63uBF7XmMC3yEbF32dWvOMdf6F8Ef/uiLtGy/u1XFesXPsZh4LWxZuE8guG+h5kbGWqzMA6kiDKrXoAA=',c:["#000000", "#666252", "#201a0f", "#9faa9f", "#020000", "#000001"]},
  'perf-bloom':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACQBACdASoYAA4APtFUo0uoJKMhsAgBABoJQBdgMYOcEwQS0NxsEZzVJ6M5cQAA/vd5niz/H3rHB+rR2k29Tx3+00xUfIHaMFpt8/Qj51EJEL11qpsS0beYWHcjQxWz4/lavL+/Tz7ZvfSMync/f0C8Ea7gqpfDogAzTNtlt3/EH5suSrzAU6/4yEx1Zo0qAAA=',c:["#000000", "#8099b1", "#231f1f", "#020101", "#000102", "#000001"]},
  'perf-wide':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRrgAAABXRUJQVlA4IKwAAACQBACdASoYAA4APtFWo0uoJKMhsAgBABoJYwDA3aennrt+y2FgpC2/U6LLAgAA/vd3xz2XmkZzQaX9ly7tRwsfoCijcOJScnG1XGbiCZzSQi9GpuvteR7T43C71XX/i6OrpzpE3RZP+FfOTumbWw/N+hY/z5FiXBFYyZr9Dx9jFqivxBT5g4vkqb+lWgixIK3TXcoOXhqLKLS7m73GJGEw4OkcO195KrK2gAAA',c:["#000000", "#252123", "#8ea5be", "#050406", "#000003", "#000208"]},
  'perf-cosmos':{w:3840,h:2160,s:[800, 1400, 2200],q:'data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoYAA4APtFWpEuoJKOhsAgBABoJZQC+SCFV6XPTYLwJwGAA/vd4pWwiGtod4uYK9W3ylhEbTaaPXp1HNiXBhfmFZhVHnAyOsGkFvzIWHG6ZPy1cH1XVVUYG0daRBmnHBMnWmUr8AAA=',c:["#000000", "#514443", "#1c130f", "#70727b", "#030000", "#000001"]},
  'portrait':{w:2000,h:1333,s:[800, 1400, 2000],q:'data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAACwBACdASoYABAAPtFUo0uoJKMhsAgBABoJYgCw7Yv036oFzup4JkXJieyCz/dAAP7x0Am4CnZCrEMJ4BVspFmO7+t2q+Y/DOUOK45wJvmI2ZlxjFc9e9XC0ZZIVrMXE815VAkGUz3WgS9cJ9lkQmq8iReow5gjTK6onjF+NGtMCao/H6u7UzgRzOuAAA==',c:["#d8d2c8", "#9a7560", "#d2c5b5", "#e4dfd8", "#c8c0b6", "#eeebe4"]},
  'portrait-clean':{w:2000,h:1333,s:[800,1400,2000],q:'data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAACQBACdASoYABAAPtFWpUwoJKOiMAgBABoJYgCsAYwc36BkX7XWAdvWHmVJMwAA/vHQCbgSBofCp8JNlvJ7+WcxJ+piG9VwztgPgVl328YrXt2E+jEtmpwIHgQlAzlBoK/l9M7H7WNvcV+OBUW8RIAC58AsPv26Q9ECG0/1qUwCQPuXM86sgAAA',c:[]}
};

/* the words of the piece */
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


/* ================= helpers ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
const ALT={pigment:'Red-brown and teal pigment moving in water on glass',glyph:'A white brush pictogram over layered water textures and leaves',lumen:'A body made of leaves and light dissolving into white water-paint',process:'Hands drop paint into water on a glass table, a camera filming from below','perf-rust':'Fili plays cello barefoot under a projection of rust and teal water','perf-bloom':'Fili plays cello while Paloma paints live at a glass table; pale flowers bloom on the screen','perf-wide':'Wide view of the stage: the glass table, the light square on the floor, cello and screen','perf-cosmos':'Fili bows the cello under a projection like a night sky of pigment',portrait:'Portrait of Fili with cello and the character 禹 in blue water-texture','portrait-clean':'Portrait of Fili holding a cello and bow against a pale cloud pattern'};
const PHOTOS=['pigment','lumen','glyph','process','perf-bloom','perf-wide','perf-cosmos','perf-rust','portrait'];
function pic(k,sizes='100vw',cls='',eager=false){const m=IMG[k]||IMG.pigment;
  const set=m.s.map(w=>`img/${k}-${w}.webp ${w}w`).join(',');
  return `<div class="ph ${cls}" style="background-image:url(${m.q})"><img class="media" src="img/${k}-${m.s[1]||m.s[0]}.webp" srcset="${set}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(ALT[k]||'')}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async"></div>`}

/* ================= settings: shared in the page when possible ================= */
const DEF={cfgv:2,video:'https://www.youtube.com/watch?v=FOhMcdtq3lA',follow:'',play:'auto',hero:'portrait',fill:'water',tone:'',
  grain:.4,motion:1,light:1,warm:0,text:1,speed:1,slides:{},text:{},del:{},edge:'smooth',style:{},styles:{},pos:{},extra:{},type:null,typesets:{},versions:[],frames:null,font:null};
const LKEY='yubu.flood.v2';
/* settings saved before the video could play in the page kept the old default ('link'); move them to the new one once */
function upgrade(c){if(!c.cfgv||c.cfgv<2){if(c.play==='link')c.play='auto';c.cfgv=2}return c}
let C=structuredClone(DEF);
try{const raw=JSON.parse(localStorage.getItem(LKEY)||'null');if(raw)Object.assign(C,upgrade(raw))}catch(e){}
/* where saving goes: inside Claude (the page's own store), on the Cloudflare site (the Worker), or only this browser */
const MODE=window.claude&&window.claude.use?'claude':/^https?:/.test(location.protocol)?'site':'local';
const blobURL=id=>(MODE==='claude'?'/_blob/':'/blob/')+encodeURIComponent(id);
const Store={doc:null,assets:null,shared:false,ready:false,rev:0,editor:false,status:'Saved in this browser',
  async init(onLoad){
    try{
      if(MODE==='claude'){
        this.assets=await wait(claude.use('assets').catch(()=>null),15000);
        const db=await wait(claude.use('db').catch(()=>null),15000);
        if(db){this.doc=db.doc('site/config');const snap=await wait(this.doc.get(),10000);
          if(snap&&!(snap.metadata&&snap.metadata.fromCache&&!snap.exists)){this.shared=true;this.editor=true;this.status='Saved in the page, for everyone';
            if(snap.exists&&snap.data()){C=Object.assign(structuredClone(DEF),upgrade(JSON.parse(JSON.stringify(snap.data()))));onLoad&&onLoad()}}}}
      else if(MODE==='site'){
        const r=await wait(fetch('/api/config',{cache:'no-store',credentials:'same-origin'}),10000);
        if(r&&r.ok){const j=await r.json();this.rev=j.rev|0;this.editor=!!j.editor;this.shared=this.editor;
          this.status=this.editor?'Saved on the site, for everyone':'Changes stay in this browser. Log in to save them for everyone.';
          if(j.data){C=Object.assign(structuredClone(DEF),upgrade(j.data));onLoad&&onLoad()}}}
    }catch(e){}
    this.ready=true;statusLine()},
  canUpload(){return this.shared&&(MODE==='site'||!!this.assets)},
  async upload(file){
    if(MODE==='claude'){const a=await this.assets.upload(file);return a.id}
    const id=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
    const r=await fetch('/api/blob?id='+id,{method:'PUT',body:file,headers:{'content-type':file.type||'application/octet-stream'},credentials:'same-origin'});
    if(!r.ok)throw new Error('upload '+r.status);return id},
  t:0,
  save(){try{localStorage.setItem(LKEY,JSON.stringify(C))}catch(e){}
    if(!this.shared||!this.ready)return statusLine();
    clearTimeout(this.t);this.t=setTimeout(async()=>{
      try{
        if(MODE==='claude'){await this.doc.set(JSON.parse(JSON.stringify(C)));this.status='Saved in the page, for everyone'}
        else{const r=await fetch('/api/config',{method:'PUT',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({base:this.rev,data:C})});
          const j=await r.json().catch(()=>({}));
          if(r.ok){this.rev=j.rev;this.status='Saved on the site, for everyone'}
          else if(r.status===409){this.status='The site was changed somewhere else. Reload to get the newest version, then edit again.'}
          else if(r.status===401){this.shared=false;this.editor=false;this.status='Logged out. Changes stay in this browser.'}
          else this.status='Could not save to the site. Saved in this browser.'}
      }catch(e){this.status=MODE==='claude'?'Could not save for everyone (only editors can). Saved in this browser.':'Could not reach the site. Saved in this browser.'}
      statusLine()},MODE==='site'?1500:700)}
};
function statusLine(){$$('.save-status').forEach(e=>e.textContent=Store.ready?Store.status:'Connecting…')}
const tx=(k,d)=>C.text&&C.text[k]!=null?C.text[k]:d;
/* an editable text element */
const E=(tag,k,d,cls='')=>C.del&&C.del[k]?'':`<${tag} data-e="${k}" class="${cls}">${esc(tx(k,d))}</${tag}>`;
const slideCfg=(id,def)=>Object.assign({on:true,img:def.img,amp:def.amp??1,dim:def.dim??1},C.slides[id]||{});
function applyVars(){const r=document.documentElement.style;
  ['grain','motion','light','warm'].forEach(k=>r.setProperty('--'+k,C[k]));r.setProperty('--text',1);
  const t=typeof typeNow==='function'?typeNow():{display:'Instrument Serif',body:'Inter',kd:1,kb:1};
  r.setProperty('--f-display',FONTS[t.display]||FONTS['Instrument Serif']);r.setProperty('--f-body',FONTS[t.body]||FONTS.Inter);
  r.setProperty('--kd',t.kd||1);r.setProperty('--kb',t.kb||1);}

/* ================= video ================= */
function vidInfo(u){u=String(u||'').trim();let m;
  if(m=u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/))return{href:`https://www.youtube.com/watch?v=${m[1]}`,embed:`https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`};
  if(m=u.match(/vimeo\.com\/(?:video\/)?(\d+)/))return{href:`https://vimeo.com/${m[1]}`,embed:`https://player.vimeo.com/video/${m[1]}?autoplay=1`};
  return{href:/^https:\/\//.test(u)?u:'#',embed:''}}
function film(img,label){const v=vidInfo(C.video);
  const inner=`${pic(img,'(max-width:900px) 100vw, 60vw')}<span class="play"><i></i><span>${esc(label)}</span></span>`;
  const embed=v.embed&&(C.play==='embed'||(C.play==='auto'&&MODE==='site'));
  return embed?`<button class="film" type="button" data-embed="${esc(v.embed)}">${inner}</button>`:`<a class="film" href="${esc(v.href)}" target="_blank" rel="noopener">${inner}</a>`}
document.addEventListener('click',e=>{const b=e.target.closest('button.film');if(b&&!document.body.classList.contains('editing'))b.innerHTML=`<iframe src="${esc(b.dataset.embed)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Steps of Yu video"></iframe>`});

/* ================= the pictogram ================= */
const FR={sprite:null,frames:null,animImg:null,tex:null,subs:new Set()};
function idb(){return new Promise((res,rej)=>{if(!window.indexedDB)return rej();const q=indexedDB.open('yubu',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
async function idbGet(k){try{const db=await idb();return await new Promise(r=>{const q=db.transaction('f').objectStore('f').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)})}catch(e){return null}}
async function idbSet(k,v){try{const db=await idb();await new Promise(r=>{const t=db.transaction('f','readwrite');v==null?t.objectStore('f').delete(k):t.objectStore('f').put(v,k);t.oncomplete=r;t.onerror=r})}catch(e){}}
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function loadFrames(){
  FR.frames=null;FR.animImg=null;let blobs=null,animated=false;
  if(C.frames&&C.frames.ids&&C.frames.ids.length){animated=C.frames.animated;
    blobs=(await Promise.all(C.frames.ids.map(id=>fetch(blobURL(id)).then(r=>r.ok?r.blob():null).catch(()=>null)))).filter(Boolean)}
  else{const up=await idbGet('frames2');if(up&&up.blobs){blobs=up.blobs;animated=up.animated}}
  if(blobs&&blobs.length){
    if(animated){FR.animImg=await loadImg(URL.createObjectURL(blobs[0]))}
    else{try{FR.frames=await Promise.all(blobs.map(b=>createImageBitmap(b)))}catch(e){FR.frames=null}}}
  if(!FR.sprite)FR.sprite=await loadImg('img/river-sprite.webp');
  if(!FR.tex)FR.tex=await loadImg('img/water-tex.webp');
  FR.subs.forEach(f=>f())}
const frameCount=()=>FR.frames?FR.frames.length:56;
class Glyph{
  constructor(c,{color='#fff',mode='loop',fps=9,fill=null}={}){Object.assign(this,{c,color,mode,fps,fill,p:0,f:-1,t0:performance.now()});
    this.x=c.getContext('2d');this.off=document.createElement('canvas');this.ox=this.off.getContext('2d');
    new ResizeObserver(()=>this.size()).observe(c);this.size();const sub=()=>{if(!this.c.isConnected)return FR.subs.delete(sub);this.f=-1;this.draw()};FR.subs.add(sub);
    if(mode==='loop'){const tick=t=>{if(this.c.isConnected){if(C.motion>0||this.f<0||FR.animImg){const f=Math.floor((t-this.t0)/1000*this.fps*C.speed)%frameCount();if(f!==this.f||FR.animImg)this.draw(f)}requestAnimationFrame(tick)}};requestAnimationFrame(tick)}}
  size(){const r=this.c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);this.c.width=Math.max(1,r.width*d|0);this.c.height=Math.max(1,r.height*d|0);this.off.width=this.c.width;this.off.height=this.c.height;this.f=-1;this.draw(this.mode==='loop'?0:undefined)}
  set(p){this.p=clamp(p);this.draw()}
  draw(f){const n=frameCount();if(f===undefined)f=Math.min(n-1,Math.floor(this.p*(n-1)+1e-4));
    const W=this.c.width,H=this.c.height,s=Math.min(W,H),ox=(W-s)/2,oy=(H-s)/2,o=this.ox;
    o.globalCompositeOperation='source-over';o.clearRect(0,0,W,H);
    if(FR.animImg){const i=FR.animImg,k=s/Math.max(i.naturalWidth,i.naturalHeight);o.drawImage(i,(W-i.naturalWidth*k)/2,(H-i.naturalHeight*k)/2,i.naturalWidth*k,i.naturalHeight*k)}
    else if(FR.frames){const b=FR.frames[f%FR.frames.length],k=s/Math.max(b.width,b.height);o.drawImage(b,(W-b.width*k)/2,(H-b.height*k)/2,b.width*k,b.height*k)}
    else if(FR.sprite){o.drawImage(FR.sprite,(f%8)*384,(f/8|0)*384,384,384,ox,oy,s,s)}else return;
    o.globalCompositeOperation='source-in';
    const useTex=this.fill==='tex'&&C.fill==='water'&&FR.tex&&!C.tone;
    if(useTex){o.drawImage(FR.tex,0,0,W,H)}else{o.fillStyle=C.tone||this.color;o.fillRect(0,0,W,H)}
    this.x.clearRect(0,0,W,H);this.x.drawImage(this.off,0,0);this.f=f}
}

/* ================= ancient-script font (optional upload) ================= */
async function loadFont(){let url=null;
  if(C.font)url=blobURL(C.font);else{const b=await idbGet('font2');if(b)url=URL.createObjectURL(b)}
  if(!url){document.documentElement.style.removeProperty('--zh-big');return}
  try{const ff=new FontFace('YubuAncient',`url(${url})`);await ff.load();document.fonts.add(ff);document.documentElement.style.setProperty('--zh-big','"YubuAncient","Noto Serif TC",serif')}catch(e){}}

/* ================= grain + reveal ================= */
function grain(){const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d'),d=x.createImageData(180,180);
  for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}
  x.putImageData(d,0,0);const g=document.createElement('div');g.className='grain';g.style.backgroundImage=`url(${c.toDataURL()})`;document.body.appendChild(g)}
const rvIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(root=document){$$('.rv:not(.in)',root).forEach(el=>rvIO?rvIO.observe(el):el.classList.add('in'))}

/* ================= type: fonts, page-wide type sets, named text styles ================= */
const FONTS={'Instrument Serif':'"Instrument Serif",serif','Inter':'Inter,system-ui,sans-serif','EB Garamond':'"EB Garamond",Georgia,serif','Cormorant Garamond':'"Cormorant Garamond",Georgia,serif','IBM Plex Sans':'"IBM Plex Sans",system-ui,sans-serif','IBM Plex Mono':'"IBM Plex Mono",ui-monospace,monospace','Hanken Grotesk':'"Hanken Grotesk",system-ui,sans-serif','Noto Serif TC':'"Noto Serif TC",serif','Ancient (uploaded font)':'"YubuAncient","Noto Serif TC",serif'};
const TYPESETS={'Cinema':{display:'Instrument Serif',body:'Inter',kd:1,kb:1},'Letter':{display:'Cormorant Garamond',body:'EB Garamond',kd:1.05,kb:1.06},'Drafting':{display:'IBM Plex Sans',body:'IBM Plex Sans',kd:.82,kb:.98},'Almanac':{display:'EB Garamond',body:'Hanken Grotesk',kd:.95,kb:1},'Ancient':{display:'Noto Serif TC',body:'Inter',kd:.85,kb:1}};
const allSets=()=>Object.assign({},TYPESETS,C.typesets||{});
const typeNow=()=>Object.assign({},TYPESETS.Cinema,C.type||{});
/* the look of one text or element: its own settings, on top of a named style if it uses one */
function styleOf(k){const own=(C.style||{})[k]||{};const base=own.ref&&C.styles&&C.styles[own.ref]?C.styles[own.ref]:{};return Object.assign({},base,own)}
/* apply fonts, sizes, colours and moves to everything on the page */
function applyLayout(){const wide=innerWidth>900;
  $$('[data-e],[data-m]').forEach(el=>{const k=el.dataset.e||el.dataset.m,st=styleOf(k),pos=(C.pos||{})[k];
    if(el.dataset.e){el.style.fontFamily=el.style.fontSize=el.style.fontWeight=el.style.fontStyle=el.style.textAlign=el.style.color='';
      if(st.f&&FONTS[st.f])el.style.fontFamily=FONTS[st.f];
      if(st.s&&st.s!==100){const base=parseFloat(getComputedStyle(el).fontSize)||16;el.style.fontSize=(base*st.s/100).toFixed(1)+'px'}
      if(st.w)el.style.fontWeight=st.w;if(st.i)el.style.fontStyle='italic';if(st.a)el.style.textAlign=st.a;if(st.c)el.style.color=st.c}
    else el.style.display=C.del&&C.del[k]?'none':'';
    el.style.transform=wide&&pos&&(pos.x||pos.y)?`translate(${pos.x.toFixed(2)}vw,${pos.y.toFixed(2)}vh)`:''})}
/* your own text boxes, added to a section */
function renderExtras(){$$('[data-slide]').forEach(sec=>{const L=(C.extra||{})[sec.dataset.slide];if(!L||!L.length)return;
  sec.insertAdjacentHTML('beforeend',L.map(x=>`<div class="xbox" data-e="${esc(x.k)}" style="left:${+x.x||8}%;top:${+x.y||40}%">${esc(tx(x.k,'New text'))}</div>`).join(''))})}

/* ================= edit mode ================= */
const editing=()=>document.body.classList.contains('editing');
function setEditing(on,fromBuild){
  if(!fromBuild){document.body.classList.toggle('editing',on);if(!on){tbHide();hdHide();editOff()}window.build&&build();return}
  $$('[data-e]').forEach(el=>{try{el.contentEditable='plaintext-only'}catch(e){el.contentEditable='true'}if(el.contentEditable!=='plaintext-only')el.contentEditable='true';el.spellcheck=true});
  $$('.ed-x').forEach(b=>b.remove());
  $$('[data-slide]').forEach(sec=>{const id=sec.dataset.slide,ctl=document.createElement('div');ctl.className='ed-x ed-ctl';
    ctl.innerHTML=`<button type="button" data-a="hide">Hide</button><button type="button" data-a="up" aria-label="Move section up" title="Move section up">↑</button><button type="button" data-a="down" aria-label="Move section down" title="Move section down">↓</button><button type="button" data-a="add">+ Text</button>`;
    ctl.onclick=e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;
      if(a==='hide'){const prev=C.slides[id]?{...C.slides[id]}:null;C.slides[id]={...(C.slides[id]||{}),on:false};commit('Section hidden',()=>{if(prev)C.slides[id]=prev;else delete C.slides[id]})}
      if(a==='up'||a==='down'){if(!window.moveSlide(id,a==='up'?-1:1))return;Store.save();build();const again=$(`[data-slide="${id}"]`);again&&again.scrollIntoView({block:'start'})}
      if(a==='add'){const r=sec.getBoundingClientRect(),y=clamp((innerHeight*.45-r.top)/r.height*100,3,92),k='x'+Date.now().toString(36);
        C.extra=C.extra||{};(C.extra[id]=C.extra[id]||[]).push({k,x:8,y:+y.toFixed(1)});C.text=C.text||{};C.text[k]='New text';Store.save();build();
        const el=$(`[data-e="${k}"]`);if(el){el.focus();const rg=document.createRange();rg.selectNodeContents(el);const sl=getSelection();sl.removeAllRanges();sl.addRange(rg)}}};
    sec.appendChild(ctl)});
  $$('[data-show]').forEach(b=>b.onclick=()=>{const id=b.dataset.show;C.slides[id]={...(C.slides[id]||{}),on:true};Store.save();build()});
  $$('[data-gal]').forEach(ph=>{const b=document.createElement('button');b.type='button';b.className='ed-x ed-img';b.textContent='×';b.setAttribute('aria-label','Remove this photo');
    b.onclick=()=>{const list=window.galleryList(),i=+ph.dataset.gal,before=list.slice();list.splice(i,1);C.slides.behind={...(C.slides.behind||{}),gallery:list};
      commit('Photo removed',()=>{C.slides.behind.gallery=before})};ph.appendChild(b)});
  let bar=$('#editbar');
  if(!bar){bar=document.createElement('div');bar.id='editbar';bar.innerHTML=`<b>Editing</b><span class="save-status"></span><button type="button" id="edone">Done</button>`;document.body.appendChild(bar);$('#edone').onclick=()=>setEditing(false);statusLine()}
  if(tb&&tb._el&&!tb._el.isConnected)tbHide();}
function editOff(){const bar=$('#editbar');bar&&bar.remove()}
/* remove, then offer undo */
function commit(msg,undo){Store.save();applyVars();window.build&&build();
  let t=$('#edtoast');if(!t){t=document.createElement('div');t.id='edtoast';document.body.appendChild(t)}
  t.innerHTML=`<span>${esc(msg)}. You can bring it back in settings.</span><button type="button">Undo</button>`;t.classList.add('on');
  clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),7000);
  $('button',t).onclick=()=>{undo();Store.save();applyVars();window.build&&build();t.classList.remove('on')}}
function removeItem(k){
  if(/^x[0-9a-z]+$/.test(k)){let where=null,before=null;for(const [id,L] of Object.entries(C.extra||{})){const i=L.findIndex(x=>x.k===k);if(i>=0){where=id;before=L.slice();L.splice(i,1)}}
    commit('Text box removed',()=>{if(where)C.extra[where]=before});return}
  C.del=C.del||{};C.del[k]=true;commit('Removed',()=>{delete C.del[k]})}

/* ---- the text toolbar: appears on the text you click ---- */
let tb=null;
function tbBuild(){tb=document.createElement('div');tb.id='ed-tb';tb.setAttribute('role','toolbar');tb.setAttribute('aria-label','Text style');document.body.appendChild(tb);
  tb.addEventListener('mousedown',e=>{if(e.target.tagName==='BUTTON')e.preventDefault()});
  tb.addEventListener('change',e=>tbAct(e.target));tb.addEventListener('input',e=>{if(e.target.type==='color')tbAct(e.target)});
  tb.addEventListener('click',e=>{const b=e.target.closest('button');if(b)tbAct(b)})}
function tbFill(){const k=tb._el.dataset.e,own=(C.style||{})[k]||{},st=styleOf(k),names=Object.keys(C.styles||{});
  const opt=(v,cur,l)=>`<option value="${esc(v)}"${v===cur?' selected':''}>${esc(l)}</option>`;
  const col=st.c||(()=>{const m=getComputedStyle(tb._el).color.match(/\d+/g)||[255,255,255];return '#'+m.slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('')})();
  tb.innerHTML=`<select data-t="ref" title="Saved text style" aria-label="Saved text style">${opt('',own.ref||'','No style')}${names.map(n=>opt(n,own.ref||'',n)).join('')}</select>
   <select data-t="f" title="Font" aria-label="Font">${opt('',st.f||'','Page font')}${Object.keys(FONTS).map(n=>opt(n,st.f||'',n)).join('')}</select>
   <span class="sz"><button type="button" data-t="s-" aria-label="Smaller">−</button><b>${st.s||100}%</b><button type="button" data-t="s+" aria-label="Bigger">+</button></span>
   <button type="button" data-t="w" aria-pressed="${st.w>=500}" title="Bold"><b>B</b></button><button type="button" data-t="i" aria-pressed="${!!st.i}" title="Italic"><i>I</i></button>
   <span class="al">${[['left','⇤'],['center','↔'],['right','⇥']].map(([a,l])=>`<button type="button" data-t="a" data-v="${a}" aria-pressed="${st.a===a}" title="Align ${a}">${l}</button>`).join('')}</span>
   <input type="color" data-t="c" value="${col}" title="Colour" aria-label="Colour">
   <button type="button" data-t="save" title="Save this look as a named style">Save style</button>${own.ref?`<button type="button" data-t="upd" title="Make the style ${esc(own.ref)} look like this">Update “${esc(own.ref)}”</button>`:''}
   <button type="button" data-t="reset" title="Back to the page default">Reset</button><button type="button" data-t="del" class="danger">× Remove</button>
   <span class="savebox" hidden><input type="text" placeholder="Style name" maxlength="40" aria-label="Style name"><button type="button" data-t="saveok">Save</button></span>`}
function tbShow(el){if(!tb)tbBuild();tb._el=el;tbFill();tb.style.display='flex';tbPlace()}
function tbHide(){if(tb)tb.style.display='none'}
function tbPlace(){if(!tb||tb.style.display==='none'||!tb._el)return;const r=tb._el.getBoundingClientRect(),h=tb.offsetHeight;
  tb.style.top=Math.max(8,r.top-h-10>8?r.top-h-10:r.bottom+10)+'px';tb.style.left=Math.max(8,Math.min(innerWidth-tb.offsetWidth-8,r.left))+'px'}
function tbAct(t){const k=tb._el.dataset.e,a=t.dataset.t;if(!a)return;C.style=C.style||{};const own=C.style[k]=Object.assign({},C.style[k]||{}),st=styleOf(k);
  if(a==='ref'){if(t.value){C.style[k]={ref:t.value}}else{const cur=styleOf(k);delete cur.ref;C.style[k]=cur}}
  if(a==='f')own.f=t.value||undefined;
  if(a==='s-'||a==='s+')own.s=Math.max(40,Math.min(400,(st.s||100)+(a==='s+'?10:-10)));
  if(a==='w')own.w=st.w>=500?undefined:600;
  if(a==='i')own.i=!st.i;
  if(a==='a')own.a=st.a===t.dataset.v?undefined:t.dataset.v;
  if(a==='c')own.c=t.value;
  if(a==='reset'){delete C.style[k]}
  if(a==='del'){tbHide();return removeItem(k)}
  if(a==='save'){const sb=$('.savebox',tb);sb.hidden=false;$('input',sb).focus();tbPlace();return}
  if(a==='saveok'){const n=$('.savebox input',tb).value.trim();if(!n)return;C.styles=C.styles||{};const cur=styleOf(k);delete cur.ref;C.styles[n]=cur;C.style[k]={ref:n}}
  if(a==='upd'&&own.ref){const cur=styleOf(k);delete cur.ref;C.styles[own.ref]=cur;C.style[k]={ref:own.ref}}
  Object.keys(C.style[k]||{}).forEach(x=>C.style[k][x]===undefined&&delete C.style[k][x]);
  applyLayout();Store.save();tbFill();tbPlace()}
document.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('[data-e]');if(el&&editing())tbShow(el)});
document.addEventListener('pointerdown',e=>{if(!tb||!editing())return;if(e.target.closest('#ed-tb,[data-e],#yubu-menu,#ed-hd,#edtoast'))return;tbHide()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest&&e.target.closest('.savebox')){e.preventDefault();tbAct({dataset:{t:'saveok'}})}});

/* ---- move handle: hover any text or element, drag the handle ---- */
let hd=null,drag=null;
function hdHide(){if(hd)hd.style.display='none'}
function hdPlace(){if(!hd||!hd._el||hd.style.display==='none')return;const r=hd._el.getBoundingClientRect();hd.style.top=Math.max(4,r.top)+'px';hd.style.left=Math.max(4,r.left-hd.offsetWidth-6)+'px'}
document.addEventListener('pointerover',e=>{if(!editing()||drag||innerWidth<=900)return;const el=e.target.closest&&e.target.closest('[data-e],[data-m]');if(!el)return;
  if(!hd){hd=document.createElement('div');hd.id='ed-hd';hd.innerHTML=`<button type="button" class="mv" title="Drag to move · double-click to put back" aria-label="Move">✥</button><button type="button" class="rm" title="Remove" aria-label="Remove">×</button>`;document.body.appendChild(hd);
    const mv=$('.mv',hd);
    mv.addEventListener('pointerdown',ev=>{ev.preventDefault();const k=hd._el.dataset.e||hd._el.dataset.m,p=(C.pos||{})[k]||{x:0,y:0};drag={k,el:hd._el,sx:ev.clientX,sy:ev.clientY,ox:p.x,oy:p.y};mv.setPointerCapture(ev.pointerId);document.body.classList.add('dragging')});
    mv.addEventListener('pointermove',ev=>{if(!drag)return;const x=drag.ox+(ev.clientX-drag.sx)/innerWidth*100,y=drag.oy+(ev.clientY-drag.sy)/innerHeight*100;
      C.pos=C.pos||{};C.pos[drag.k]={x,y};drag.el.style.transform=`translate(${x.toFixed(2)}vw,${y.toFixed(2)}vh)`;hdPlace();tbPlace()});
    const end=()=>{if(!drag)return;drag=null;document.body.classList.remove('dragging');Store.save()};
    mv.addEventListener('pointerup',end);mv.addEventListener('pointercancel',end);
    mv.addEventListener('dblclick',()=>{const k=hd._el.dataset.e||hd._el.dataset.m;if(C.pos)delete C.pos[k];applyLayout();Store.save();hdPlace()});
    $('.rm',hd).onclick=()=>{const k=hd._el.dataset.e||hd._el.dataset.m;hdHide();tbHide();removeItem(k)}}
  hd._el=el;hd.style.display='flex';hdPlace()});
addEventListener('scroll',()=>{tbPlace();hdPlace()},{passive:true});
addEventListener('resize',()=>{applyLayout();tbPlace();hdPlace()});

let editT=0;
document.addEventListener('input',e=>{const el=e.target.closest&&e.target.closest('[data-e]');if(!el||!editing())return;
  clearTimeout(editT);editT=setTimeout(()=>{C.text=C.text||{};C.text[el.dataset.e]=el.innerText.replace(/\n{3,}/g,'\n\n').trim();Store.save();tbPlace()},500)});
document.addEventListener('click',e=>{if(editing()&&e.target.closest('a,button.film'))e.preventDefault()},true);
document.addEventListener('paste',e=>{const el=e.target.closest&&e.target.closest('[data-e]');if(!el)return;e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))});

/* ================= menu ================= */
const RANGES=[['grain','Paper grain',0,1,.05],['motion','Motion',0,1,.05],['light','Image brightness',.6,1.4,.02],['warm','Warmth (cool ← → warm)',-1,1,.05],['speed','Pictogram speed',.25,3,.05]];
function openMenu(){let d=$('#yubu-menu');if(!d){d=document.createElement('dialog');d.id='yubu-menu';document.body.appendChild(d)}
  const opt=(v,cur,l)=>`<option value="${v}"${v===cur?' selected':''}>${esc(l)}</option>`;
  d.innerHTML=`<form method="dialog">
   <h2>Page settings <button class="x" value="close" aria-label="Close">×</button></h2>
   <p class="note save-status"></p>
   ${MODE==='site'?`<p class="note">${Store.editor?'<a href="/logout">Log out</a>':'<a href="/login">Log in to save for everyone</a>'}</p>`:''}
   <h3>Video</h3>
   <label>Video link (YouTube or Vimeo)<input type="url" name="video" value="${esc(C.video)}"></label>
   <label>When someone clicks the video<select name="play">${opt('auto',C.play,'Play inside the page on your own site, open on YouTube elsewhere')}${opt('embed',C.play,'Always play inside the page')}${opt('link',C.play,'Always open it on YouTube / Vimeo')}</select></label>
   <label>Follow / contact link (optional)<input type="url" name="follow" value="${esc(C.follow)}" placeholder="https://"></label>
   <h3>Opening</h3>
   <label>First screen<select name="hero">${opt('portrait',C.hero,'Portrait with cello, white background')}${opt('water',C.hero,'Water title (the earlier first page)')}</select></label>
   <h3>Slides</h3>
   <p class="note">Show or hide each slide, move it up or down, change its photo, and how much the water ripples over it.</p>
   <label>Between scenes (page default)<select name="edge">${opt('smooth',C.edge||'smooth','Smooth fade')}${opt('cut',C.edge,'Hard cut')}${opt('line',C.edge,'Hard cut with a thin line')}</select></label>
   <div class="btns"><button type="button" id="unorder">Back to the original order</button></div>
   <div class="slides">${(window.slideOrder?window.slideOrder().map(id=>SLIDES.find(x=>x.id===id)).filter(Boolean):SLIDES).map(s=>{const c=slideCfg(s.id,s);return `<fieldset data-sid="${s.id}"><legend><label class="chk"><input type="checkbox" data-k="on" ${c.on?'checked':''}> ${esc(s.label)}</label><span class="mv"><button type="button" data-mv="-1" aria-label="Move up">↑</button><button type="button" data-mv="1" aria-label="Move down">↓</button></span></legend>
     ${s.id==='hero'?'':`<label>How it meets the scene above<select data-k="edge">${opt('',c.edge||'','Page default')}${opt('smooth',c.edge,'Smooth fade')}${opt('cut',c.edge,'Hard cut')}${opt('line',c.edge,'Hard cut with a thin line')}</select></label>`}
     ${s.fixedImg?'':`<label>Key photo<select data-k="img">${PHOTOS.map(p=>opt(p,c.img,p)).join('')}</select></label>`}
     ${s.id==='behind'?`<label>Gallery photos, in order (names separated by commas)<input type="text" data-k="gallery" value="${esc((c.gallery||['process','pigment','perf-wide','glyph','lumen','perf-bloom']).join(', '))}"></label><p class="note">Choose from: ${PHOTOS.join(', ')}</p>`:''}
     ${s.noWater?'':`<label>Ripple<span class="row"><input type="range" data-k="amp" min="0" max="2.5" step=".05" value="${c.amp}"><output>${(+c.amp).toFixed(2)}</output></span></label>
     <label>Brightness<span class="row"><input type="range" data-k="dim" min=".3" max="1.4" step=".02" value="${c.dim}"><output>${(+c.dim).toFixed(2)}</output></span></label>`}</fieldset>`}).join('')}</div>
   <h3>Pictogram animation</h3>
   <div class="drop" id="drop"><div class="row"><span>Drop a sequence of frames (PNG with transparency), or one GIF</span><canvas id="prev"></canvas></div>
     <div class="btns"><label class="filebtn"><input type="file" id="ff" accept="image/png,image/webp,image/gif,image/jpeg" multiple class="vh"><span>Choose files</span></label><button type="button" id="orig">Use the original</button></div>
     <p class="note" id="fnote">${FR.frames?FR.frames.length+' uploaded frames in use':FR.animImg?'Uploaded GIF in use':'Original river pictogram in use (56 frames)'}</p></div>
   <label>Fill of the pictogram on the portrait<select name="fill">${opt('water',C.fill,'Blue water texture, like the original 禹')}${opt('ink',C.fill,'Plain ink')}</select></label>
   <label class="row"><span>Pictogram colour override (empty = page default)</span><input type="text" name="tone" value="${esc(C.tone)}" placeholder="#ffffff" style="width:110px"></label>
   <h3>Large Chinese characters</h3>
   <p class="note">Upload an ancient-script font (.woff2, .ttf or .otf) that you have a web licence for. It replaces the outlined characters only.</p>
   <div class="btns"><label class="filebtn"><input type="file" id="fontf" accept=".woff2,.woff,.ttf,.otf,font/*" class="vh"><span>Upload font</span></label><button type="button" id="fontx">Use the default</button></div>
   <h3>Typography</h3>
   <label>Type set<select data-ty="set">${opt('',C.type&&C.type.set||'','(your own mix)')}${Object.keys(allSets()).map(n=>opt(n,C.type&&C.type.set||(C.type?'':'Cinema'),n+(TYPESETS[n]?'':' · saved'))).join('')}</select></label>
   <label>Headings font<select data-ty="display">${Object.keys(FONTS).map(n=>opt(n,typeNow().display,n)).join('')}</select></label>
   <label>Text font<select data-ty="body">${Object.keys(FONTS).map(n=>opt(n,typeNow().body,n)).join('')}</select></label>
   <label>Headings size<span class="row"><input type="range" data-ty="kd" min=".6" max="1.6" step=".02" value="${typeNow().kd}"><output>${(+typeNow().kd).toFixed(2)}</output></span></label>
   <label>Text size<span class="row"><input type="range" data-ty="kb" min=".8" max="1.35" step=".01" value="${typeNow().kb}"><output>${(+typeNow().kb).toFixed(2)}</output></span></label>
   <div class="row"><input type="text" id="tsname" placeholder="Name this type set" maxlength="40"><button type="button" id="tssave">Save set</button></div>
   ${Object.keys(C.typesets||{}).length?`<p class="note">Saved sets: ${Object.keys(C.typesets).map(n=>`${esc(n)} <button type="button" class="mini" data-tsdel="${esc(n)}" aria-label="Delete ${esc(n)}">×</button>`).join(' ')}</p>`:''}
   ${Object.keys(C.styles||{}).length?`<p class="note">Text styles (made with “Save style” on any text): ${Object.keys(C.styles).map(n=>`${esc(n)} <button type="button" class="mini" data-stdel="${esc(n)}" aria-label="Delete ${esc(n)}">×</button>`).join(' ')}</p>`:'<p class="note">In edit mode, click any text to change its font, size and colour, and “Save style” to reuse that look.</p>'}
   <h3>Save and export</h3>
   <p class="note">Versions are kept with the page, so you can go back to any of them. Export makes a file you can keep, send, or load on another copy of the site.</p>
   <div class="row"><input type="text" id="vname" placeholder="Name this version" maxlength="60"><button type="button" id="vsave">Save version</button></div>
   ${(C.versions||[]).length?`<ul class="vers">${C.versions.map((v,i)=>`<li><span><b>${esc(v.name)}</b> <small>${esc(new Date(v.at).toLocaleString('en-CA',{dateStyle:'medium',timeStyle:'short'}))}</small></span><span><button type="button" data-vres="${i}">Restore</button><button type="button" class="mini" data-vdel="${i}" aria-label="Delete version ${esc(v.name)}">×</button></span></li>`).join('')}</ul>`:''}
   <div class="btns"><button type="button" id="vexp">Export file</button><label class="filebtn"><input type="file" id="vimp" accept=".json,application/json" class="vh"><span>Import file</span></label></div>
   <p class="note" id="vnote"></p>
   <h3>Display</h3>
   ${RANGES.map(([k,l,a,b,st])=>`<label>${l}<span class="row"><input type="range" name="${k}" min="${a}" max="${b}" step="${st}" value="${C[k]}"><output>${(+C[k]).toFixed(2)}</output></span></label>`).join('')}
   <h3>Text</h3>
   <div class="btns"><button type="button" id="edit">Edit text on the page</button><button type="button" id="untext">Undo all text edits</button><button type="button" id="undel">Bring back removed items${C.del&&Object.keys(C.del).length?' ('+Object.keys(C.del).length+')':''}</button><button type="button" id="unmove">Put everything back in place</button></div>
   <p class="note">Hidden sections show as thin bars in edit mode, with a Show button, or come back with their checkbox under Slides. Removed photos come back by adding their names to the gallery list. Moving things applies on screens wider than 900 px; phones keep the tidy layout.</p>
   <div class="btns"><button type="button" id="copy">Copy settings</button><button type="button" id="reset">Reset everything</button></div>
   <p class="note">Shortcuts: Cmd/Ctrl + Shift + M for this panel, Cmd/Ctrl + Shift + E to edit text. You can also hold the small square in the corner.</p>
   <p class="note">Earlier sketches: <a href="handscroll.html">handscroll</a> · <a href="squares.html">nine squares</a> · <a href="compass.html">compass</a> · <a href="almanac.html">almanac</a></p>
  </form>`;
  statusLine();
  const f=$('form',d),rebuild=()=>{Store.save();applyVars();window.build&&build()};
  f.addEventListener('input',e=>{const t=e.target;
    if(t.dataset.ty){const k=t.dataset.ty;
      if(k==='set'){if(!t.value)return;C.type=Object.assign({set:t.value},allSets()[t.value]);applyVars();applyLayout();Store.save();const top=d.scrollTop;openMenu();$('#yubu-menu').scrollTop=top;return}
      C.type=Object.assign(typeNow(),C.type||{});C.type[k]=t.type==='range'?+t.value:t.value;delete C.type.set;
      if(t.type==='range')t.nextElementSibling.value=(+t.value).toFixed(2);else{const sel=$('select[data-ty=set]',d);sel&&(sel.value='')}
      applyVars();applyLayout();Store.save();return}
    if(t.dataset.k){const sid=t.closest('fieldset').dataset.sid;C.slides[sid]=C.slides[sid]||{};
      if(t.dataset.k==='gallery'){const g=t.value.split(/[\s,]+/).filter(x=>PHOTOS.includes(x));if(!g.length)return;C.slides[sid].gallery=g;return rebuild()}
      if(t.dataset.k==='edge'&&!t.value){delete C.slides[sid].edge;return rebuild()}
      C.slides[sid][t.dataset.k]=t.type==='checkbox'?t.checked:t.type==='range'?+t.value:t.value;
      if(t.type==='range'){t.nextElementSibling.value=(+t.value).toFixed(2);Store.save();return}
      return rebuild()}
    if(!t.name)return;C[t.name]=t.type==='range'?+t.value:t.value;
    if(t.type==='range'){t.nextElementSibling.value=(+t.value).toFixed(2);applyVars();Store.save();return}
    if(t.name==='tone'||t.name==='fill'){Store.save();FR.subs.forEach(x=>x());return}
    rebuild()});
  new Glyph($('#prev',d),{color:'#ece7df'});
  const take=async files=>{files=[...files].filter(x=>x.type.startsWith('image/'));if(!files.length)return;
    files.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));const animated=files.length===1&&/gif/.test(files[0].type);
    $('#fnote',d).textContent='Saving…';
    if(Store.canUpload()){try{const ids=[];for(const x of files){ids.push(await Store.upload(x))}C.frames={ids,animated};Store.save()}catch(e){C.frames=null;await idbSet('frames2',{blobs:files.map(x=>new Blob([x],{type:x.type})),animated})}}
    else await idbSet('frames2',{blobs:files.map(x=>new Blob([x],{type:x.type})),animated});
    await loadFrames();$('#fnote',d).textContent=FR.frames?FR.frames.length+' uploaded frames in use':FR.animImg?'Uploaded GIF in use':'Could not read those files'};
  $('#ff',d).onchange=e=>take(e.target.files);
  const dr=$('#drop',d);dr.ondragover=e=>{e.preventDefault();dr.classList.add('over')};dr.ondragleave=()=>dr.classList.remove('over');dr.ondrop=e=>{e.preventDefault();dr.classList.remove('over');take(e.dataTransfer.files)};
  $('#orig',d).onclick=async()=>{C.frames=null;Store.save();await idbSet('frames2',null);await loadFrames();$('#fnote',d).textContent='Original river pictogram in use (56 frames)'};
  $('#fontf',d).onchange=async e=>{const x=e.target.files[0];if(!x)return;
    if(Store.canUpload()){try{C.font=await Store.upload(x);Store.save()}catch(_){await idbSet('font2',x)}}else await idbSet('font2',x);loadFont()};
  $('#fontx',d).onclick=async()=>{C.font=null;Store.save();await idbSet('font2',null);loadFont()};
  $('#edit',d).onclick=()=>{d.close();setEditing(true)};
  $$('[data-mv]',d).forEach(b=>b.onclick=()=>{const sid=b.closest('fieldset').dataset.sid,top=d.scrollTop;if(window.moveSlide(sid,+b.dataset.mv)){Store.save();window.build&&build();openMenu();$('#yubu-menu').scrollTop=top}});
  $('#unorder',d).onclick=()=>{delete C.order;Store.save();window.build&&build();const top=d.scrollTop;openMenu();$('#yubu-menu').scrollTop=top};
  $('#tssave',d).onclick=()=>{const n=$('#tsname',d).value.trim();if(!n)return;C.typesets=C.typesets||{};const t=typeNow();delete t.set;C.typesets[n]=t;C.type={...t,set:n};Store.save();const top=d.scrollTop;openMenu();$('#yubu-menu').scrollTop=top};
  $$('[data-tsdel]',d).forEach(b=>b.onclick=()=>{delete C.typesets[b.dataset.tsdel];if(C.type&&C.type.set===b.dataset.tsdel)delete C.type.set;Store.save();const top=d.scrollTop;openMenu();$('#yubu-menu').scrollTop=top});
  $$('[data-stdel]',d).forEach(b=>b.onclick=()=>{const n=b.dataset.stdel;Object.keys(C.style||{}).forEach(k=>{if(C.style[k].ref===n){const c={...C.styles[n],...C.style[k]};delete c.ref;C.style[k]=c}});delete C.styles[n];applyLayout();Store.save();const top=d.scrollTop;openMenu();$('#yubu-menu').scrollTop=top});
  const reopen=()=>{const top=d.scrollTop;openMenu();$('#yubu-menu').scrollTop=top};
  const snap=()=>{const c=JSON.parse(JSON.stringify(C));delete c.versions;return c};
  const keep=(name)=>{C.versions=C.versions||[];C.versions.unshift({name,at:Date.now(),data:snap()});if(C.versions.length>15)C.versions.length=15};
  const loadState=(data)=>{const vs=C.versions;C=Object.assign(structuredClone(DEF),upgrade(JSON.parse(JSON.stringify(data))));C.versions=vs;delete C.versions_;
    Store.save();applyVars();window.build&&build();loadFrames();loadFont()};
  $('#vsave',d).onclick=()=>{const n=$('#vname',d).value.trim()||new Date().toLocaleString('en-CA',{dateStyle:'medium',timeStyle:'short'});keep(n);Store.save();reopen()};
  $$('[data-vres]',d).forEach(b=>b.onclick=()=>{const v=C.versions[+b.dataset.vres];if(!v)return;keep('Before restoring “'+v.name+'”');loadState(v.data);reopen();$('#vnote').textContent='Restored “'+v.name+'”. The page as it was just before is saved as a version too.'});
  $$('[data-vdel]',d).forEach(b=>b.onclick=()=>{C.versions.splice(+b.dataset.vdel,1);Store.save();reopen()});
  $('#vexp',d).onclick=async()=>{const day=new Date().toLocaleDateString('en-CA'),filename=`steps-of-yu-page-${day}.json`;
    const data=JSON.stringify({app:'steps-of-yu',exported:new Date().toISOString(),page:snap(),versions:C.versions||[]},null,1);const note=$('#vnote',d);
    try{if(MODE==='claude'){const dl=await wait(claude.use('downloads').catch(()=>null),5000);if(!dl)throw new Error('no downloads');await dl.save({filename,data});note.textContent='Exported '+filename+'.'}
      else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=filename;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);note.textContent='Exported '+filename+'.'}}
    catch(e){try{await navigator.clipboard.writeText(data);note.textContent='This browser would not save a file here, so the page was copied to your clipboard instead.'}catch(_){note.textContent='Could not export here. Try on the Cloudflare site.'}}};
  $('#vimp',d).onchange=async e=>{const x=e.target.files[0];if(!x)return;const note=$('#vnote',d);
    try{const j=JSON.parse(await x.text()),page=j&&j.page?j.page:j;if(!page||typeof page!=='object'||Array.isArray(page))throw 0;
      keep('Before import of '+x.name);if(Array.isArray(j.versions)){const have=new Set(C.versions.map(v=>v.at+v.name));j.versions.forEach(v=>{if(v&&v.data&&!have.has(v.at+v.name))C.versions.push(v)});C.versions.sort((a,b)=>b.at-a.at);C.versions.length=Math.min(C.versions.length,15)}
      loadState(page);reopen();$('#vnote').textContent='Imported '+x.name+'. The page as it was before is saved as a version.'}
    catch(_){note.textContent='That file is not a saved Steps of Yu page.'}};
  $('#untext',d).onclick=()=>{C.text={};rebuild()};
  $('#undel',d).onclick=e=>{C.del={};rebuild();e.target.textContent='Bring back removed items'};
  $('#unmove',d).onclick=()=>{C.pos={};applyLayout();Store.save()};
  $('#copy',d).onclick=async e=>{try{await navigator.clipboard.writeText(JSON.stringify(C,null,1));e.target.textContent='Copied'}catch(_){e.target.textContent='Copy not allowed here'}};
  $('#reset',d).onclick=()=>{const keep={frames:C.frames,font:C.font};C=Object.assign(structuredClone(DEF),keep);rebuild();d.close();openMenu()};
  d.show();d.querySelector('.x').onclick=e=>{e.preventDefault();d.close()}}
addEventListener('keydown',e=>{if(e.key==='Escape'){const d=$('#yubu-menu');d&&d.open&&d.close()}
  if(!(e.metaKey||e.ctrlKey)||!e.shiftKey)return;const k=(e.key||'').toLowerCase();
  if(k==='m'){e.preventDefault();openMenu()}
  if(k==='e'){e.preventDefault();setEditing(!document.body.classList.contains('editing'))}});
