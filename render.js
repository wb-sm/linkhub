/* Link Hub 2.1 - penggambar halaman publik. Semua teks dimasukkan lewat textContent. */
var LH_THEMES = {
  korporat: {label:'Korporat',      bg:'#f3f5f9', text:'#14213d', accent:'#0b3a75', accent2:'#d7262b', surface:'#ffffff'},
  malam:    {label:'Malam',         bg:'#0d1524', text:'#eef3f9', accent:'#35d0ba', accent2:'#f2b544', surface:'#141f34'},
  blok:     {label:'Blok',          bg:'#e8edf3', text:'#111827', accent:'#1d4ed8', accent2:'#f5b531', surface:'#ffffff'},
  terang:   {label:'Terang',        bg:'#f4f6fb', text:'#0a2540', accent:'#0a6ea3', accent2:'#f2b544', surface:'#ffffff'},
  gelap:    {label:'Gelap',         bg:'#0f1420', text:'#eef2f8', accent:'#4cc3ff', accent2:'#f2b544', surface:'#1a2233'},
  wika:     {label:'Biru korporat', bg:'linear-gradient(160deg,#0a2540 0%,#0a6ea3 100%)', text:'#ffffff', accent:'#ffffff', accent2:'#f2b544', surface:'#ffffff', surfaceText:'#0a2540'},
  senja:    {label:'Senja',         bg:'linear-gradient(160deg,#ff9966 0%,#ff5e62 55%,#8e2de2 130%)', text:'#ffffff', accent:'#ffffff', accent2:'#ffd36e', surface:'#ffffff', surfaceText:'#3b1140'},
  hutan:    {label:'Hutan',         bg:'linear-gradient(160deg,#0f3d2e 0%,#1f7a5a 100%)', text:'#f2fff9', accent:'#baf5d8', accent2:'#f2b544', surface:'#ffffff', surfaceText:'#0f3d2e'},
  putih:    {label:'Putih minimal', bg:'#ffffff', text:'#111111', accent:'#111111', accent2:'#d7262b', surface:'#f2f3f5'}
};
var LH_FONTS = ['Plus Jakarta Sans','Sora','Space Grotesk','Inter','Poppins','Montserrat','Playfair Display','Roboto Mono'];
var LH_HOVERS = [['angkat','Angkat'],['besar','Membesar'],['kilau','Kilau'],['geser','Geser'],['cahaya','Cahaya'],['tanpa','Tanpa']];
var LH_TEMPLATES = [['a','Korporat'],['b','Malam'],['c','Blok']];
var LH_PATTERNS = [['garis','Garis'],['titik','Titik'],['gelombang','Gelombang'],['kotak','Kotak']];

var LH_ICONS = {
  globe:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  mail:'M3 6h18v12H3zM3 7l9 6 9-6',
  phone:'M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z',
  chat:'M4 5h16v11H9l-5 4z',
  video:'M3 6h18v12H3zM10 9l5 3-5 3z',
  camera:'M4 7h4l2-3h4l2 3h4v13H4zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z',
  pin:'M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
  doc:'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6',
  share:'M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.6 10.6l6.8-4.2M8.6 13.4l6.8 4.2',
  chev:'M9 5l7 7-7 7'
};

function lhIconFor(url){
  url=String(url||'').toLowerCase();
  if(/^mailto:/.test(url)) return 'mail';
  if(/^tel:/.test(url)) return 'phone';
  if(/(wa\.me|whatsapp\.com|\/\/t\.me)/.test(url)) return 'chat';
  if(/(youtube\.com|youtu\.be|tiktok\.com|vimeo\.com)/.test(url)) return 'video';
  if(/instagram\.com/.test(url)) return 'camera';
  if(/(maps\.google|maps\.app\.goo\.gl|goo\.gl\/maps|google\.[a-z.]+\/maps)/.test(url)) return 'pin';
  if(/(drive\.google|docs\.google|\.pdf($|\?))/.test(url)) return 'doc';
  return 'globe';
}

function lhSvg(name,size,width){
  var ns='http://www.w3.org/2000/svg', s=document.createElementNS(ns,'svg'), p=document.createElementNS(ns,'path');
  var at={viewBox:'0 0 24 24',width:size,height:size,fill:'none',stroke:'currentColor','stroke-width':width||2,
    'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true','class':'lh-ico'};
  for(var k in at) s.setAttribute(k,at[k]);
  p.setAttribute('d',LH_ICONS[name]||LH_ICONS.globe); s.appendChild(p);
  return s;
}

/* hiasan tetap (bukan data pengguna) */
function lhShape(cls,box,size,markup){
  var s=document.createElement('span'); s.className=cls; s.setAttribute('aria-hidden','true');
  s.innerHTML='<svg viewBox="0 0 '+box+' '+box+'" width="'+size+'" height="'+size+'">'+markup+'</svg>';
  return s;
}

function lhHex(c){ return typeof c==='string' && /^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(c); }
function lhRgb(c){
  c=c.replace('#',''); if(c.length===3) c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];
  return [parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];
}
function lhLum(c){
  var v=lhRgb(c).map(function(x){x/=255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4);});
  return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2];
}
function lhContrast(a,b){ var x=lhLum(a), y=lhLum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
function lhReadable(c){ return lhContrast(c,'#ffffff')>=lhContrast(c,'#0a1a30') ? '#ffffff' : '#0a1a30'; }
function lhRgba(c,a){ var r=lhRgb(c); return 'rgba('+r[0]+','+r[1]+','+r[2]+','+a+')'; }
function lhMix(a,b,t){
  var x=lhRgb(a), y=lhRgb(b);
  return '#'+[0,1,2].map(function(i){ var n=Math.round(x[i]+(y[i]-x[i])*t).toString(16); return n.length<2?'0'+n:n; }).join('');
}

function lhTheme(page){
  var base=LH_THEMES[page.theme]||LH_THEMES.terang;
  var t={bg:base.bg,text:base.text,accent:base.accent,accent2:base.accent2,surface:base.surface,surfaceText:base.surfaceText||base.text};
  if(page.theme==='custom'){
    t.bg=lhHex(page.bg)?page.bg:'#f4f6fb';
    t.text=lhHex(page.text)?page.text:lhReadable(t.bg);
    t.accent=lhHex(page.accent)?page.accent:'#0a6ea3';
    t.accent2=lhHex(page.accent)?lhMix(t.accent,t.text,.35):'#f2b544';
    t.surface=lhLum(t.bg)>0.4?'#ffffff':lhMix(t.bg,'#ffffff',.09);
    t.surfaceText=lhContrast(t.text,t.surface)>=4.5?t.text:lhReadable(t.surface);
  }
  var stops=String(t.bg).match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}/g);
  t.solidBg=stops?stops[stops.length-1]:'#ffffff';
  t.midBg=stops?stops[Math.floor((stops.length-1)/2)]:'#ffffff';
  return t;
}

function lhVars(t,variant){
  var bg=t.midBg, v={};
  var surfaceBrand=lhContrast(t.accent,t.surface)>=3?t.accent:t.surfaceText;
  var pageBrand=lhContrast(t.accent,bg)>=3?t.accent:t.text;
  var brand=variant==='solid'?surfaceBrand:pageBrand;
  if(variant==='outline'){ v.btnBg='transparent'; v.btnFg=t.text; v.btnBorder=pageBrand; }
  else if(variant==='soft'){ v.btnBg=lhRgba(pageBrand,.15); v.btnFg=t.text; v.btnBorder='transparent'; }
  else { v.btnBg=t.surface; v.btnFg=t.surfaceText; v.btnBorder=t.surface; }
  var hero=lhContrast(t.accent,bg)>=1.4?t.accent:t.surface;
  return {
    '--lh-bg':t.bg, '--lh-ink':t.solidBg, '--lh-text':t.text, '--lh-sub':lhRgba(t.text,.74), '--lh-line':lhRgba(t.text,.13),
    '--lh-accent':t.accent, '--lh-accent-fg':lhReadable(t.accent), '--lh-accent2':t.accent2, '--lh-accent2-fg':lhReadable(t.accent2),
    '--lh-surface':t.surface, '--lh-surface-text':t.surfaceText, '--lh-surface-brand':surfaceBrand,
    '--lh-brand':brand, '--lh-tint':lhRgba(brand,.13), '--lh-glow':lhRgba(pageBrand,.55),
    '--lh-btn-bg':v.btnBg, '--lh-btn-fg':v.btnFg, '--lh-btn-border':v.btnBorder,
    '--lh-hero':hero, '--lh-hero-fg':hero===t.surface?t.surfaceText:lhReadable(hero),
    '--lh-cover':(lhContrast(t.accent,bg)>=1.4 && lhLum(t.accent)<0.8)?t.accent:lhRgba(t.text,.16)
  };
}

function lhLoadFont(name){
  var id='lh-font-'+name.replace(/\s+/g,'-');
  if(document.getElementById(id)) return;
  var w=(name==='Space Grotesk'||name==='Roboto Mono')?'400;600;700':'400;600;700;800';
  var l=document.createElement('link'); l.id=id; l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(name).replace(/%20/g,'+')+':wght@'+w+'&display=swap';
  document.head.appendChild(l);
}

function lhInitials(t){
  var p=(t||'').trim().split(/\s+/).filter(function(w){ return /^[A-Za-z0-9\u00C0-\u024F]/.test(w); });
  if(!p.length) return '\u2022';
  return (p[0].charAt(0)+(p.length>1?p[1].charAt(0):'')).toUpperCase();
}

function lhEl(tag,cls,text){
  var e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e;
}
function lhImg(src,cls){
  var i=document.createElement('img'); if(cls) i.className=cls; i.alt=''; i.referrerPolicy='no-referrer'; i.src=src; return i;
}

/* latar atas. null = tidak ada (template b dan c tanpa pengaturan) */
function lhCover(c,tpl,t){
  var m=c&&c.m;
  if(m!=='warna'&&m!=='pola'&&!(m==='gambar'&&c.img)) return tpl==='a'?lhEl('div','lh-cover lh-cv-bawaan'):null;
  var box=lhEl('div','lh-cover lh-cv-'+m);
  if(m==='gambar'){
    var img=lhImg(c.img,'lh-cv-img'), veil=lhEl('span','lh-cv-veil');
    img.style.objectPosition='50% '+Math.min(100,Math.max(0,c.y==null?50:Number(c.y)||0))+'%';
    veil.style.background='rgba(0,0,0,'+Math.min(80,Math.max(0,Number(c.dk)||0))/100+')';
    img.onerror=function(){ if(img.parentNode){ box.removeChild(img); box.removeChild(veil); } };
    box.appendChild(img); box.appendChild(veil);
    return box;
  }
  var c1=lhHex(c.c1)?c.c1:'', c2=lhHex(c.c2)?c.c2:'', base=c1||c2;
  if(base){
    box.style.backgroundColor=base;
    if(c1&&c2) box.style.backgroundImage='linear-gradient(135deg,'+c1+','+c2+')';
  }
  if(m==='pola'){
    var p=LH_PATTERNS.some(function(x){return x[0]===c.p;})?c.p:'garis';
    var light=lhLum(base||(lhHex(t.accent)?t.accent:'#000000'))>0.55;
    var layer=lhEl('span','lh-pat lh-pat-'+p); layer.style.color=light?'rgba(0,0,0,.13)':'rgba(255,255,255,.16)';
    box.appendChild(layer);
  }
  return box;
}

/* isi kotak ikon: gambar > emoji > ikon otomatis sesuai alamat */
function lhFillIcon(box,l,size){
  function fallback(){ while(box.firstChild) box.removeChild(box.firstChild); if(l.icon) box.textContent=l.icon; else box.appendChild(lhSvg(lhIconFor(l.url),size)); }
  if(l.image){ var i=lhImg(l.image); i.onerror=fallback; box.appendChild(i); } else fallback();
  return box;
}

function lhToast(root,msg){
  var old=root.querySelector('.lh-toast'); if(old) root.removeChild(old);
  var t=lhEl('div','lh-toast',msg); t.setAttribute('role','status'); root.appendChild(t);
  setTimeout(function(){ if(t.parentNode) t.parentNode.removeChild(t); },2200);
}
function lhCopy(text){
  function old(){
    return new Promise(function(res,rej){
      var ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select();
      var ok=false; try{ ok=document.execCommand('copy'); }catch(e){} document.body.removeChild(ta); ok?res():rej();
    });
  }
  if(navigator.clipboard&&navigator.clipboard.writeText) return navigator.clipboard.writeText(text).catch(old);
  return old();
}
function lhShare(root,title,url){
  function copy(){ lhCopy(url).then(function(){ lhToast(root,'Link tersalin'); },function(){ lhToast(root,url); }); }
  if(navigator.share){
    try{ navigator.share({title:title,url:url}).catch(function(e){ if(!e||e.name!=='AbortError') copy(); }); }catch(e){ copy(); }
  } else copy();
}

/* root: penampung; page/links: data; opts: {preview, fullpage, shareUrl, onClick(link)} */
function lhRender(root,page,links,opts){
  opts=opts||{}; page=page||{}; links=links||[];
  var tpl=(page.template==='b'||page.template==='c')?page.template:'a';
  var variant=(page.variant==='outline'||page.variant==='soft')?page.variant:'solid';
  var shape=(page.shape==='pill'||page.shape==='square')?page.shape:'rounded';
  var hover=LH_HOVERS.some(function(h){return h[0]===page.hover;})?page.hover:'angkat';
  var t=lhTheme(page), vars=lhVars(t,variant);
  while(root.firstChild) root.removeChild(root.firstChild);
  var logoShape=(page.logoshape==='bulat'||page.logoshape==='kotak'||page.logoshape==='utuh')?page.logoshape:'';
  var logoSize=(page.logosize==='kecil'||page.logosize==='besar')?page.logosize:'';
  var cover=lhCover(page.cover,tpl,t);
  root.className='lh lh-t-'+tpl+' lh-v-'+variant+' lh-'+shape+' lh-h-'+hover+(page.anim==='off'?' still':'')+
    (cover?' lh-has-cover':'')+(logoShape?' lh-shape-'+logoShape:'')+(logoSize?' lh-sz-'+logoSize:'');
  for(var k in vars) root.style.setProperty(k,vars[k]);
  var font=LH_FONTS.indexOf(page.font)>=0?page.font:'Plus Jakarta Sans';
  lhLoadFont(font);
  root.style.fontFamily="'"+font+"',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif";
  if(opts.fullpage){
    document.body.style.margin='0'; document.body.style.background=t.solidBg;
    root.style.minHeight='100vh';
  }

  var order=0;
  function step(el,gap){
    if(opts.preview||page.anim==='off') return el;
    el.classList.add('lh-in'); el.style.animationDelay=(order*(gap||0.07)).toFixed(2)+'s'; order++;
    el.addEventListener('animationend',function(ev){
      if(ev.target===el && /^lh(Rise|Left|Right|Pop)$/.test(ev.animationName)){ el.classList.remove('lh-in'); el.style.animationDelay=''; }
    });
    return el;
  }

  /* ---- tombol bagikan ---- */
  var share=lhEl('button','lh-share'); share.type='button'; share.setAttribute('aria-label','Bagikan halaman');
  share.appendChild(lhSvg('share',20));
  share.addEventListener('click',function(){ if(!opts.preview) lhShare(root,page.title||'Link',opts.shareUrl||location.href); });

  /* ---- bagian atas tiap template ---- */
  if(tpl==='c' && page.announce){
    var tick=lhEl('div','lh-ticker'), run=lhEl('div','lh-ticker-run');
    var unit=page.announce+' \u00b7 ', half=unit; while(half.length<70) half+=unit;
    run.appendChild(lhEl('span','',half)); var twin=lhEl('span','',half); twin.setAttribute('aria-hidden','true'); run.appendChild(twin);
    run.style.animationDuration=Math.max(14,Math.round(half.length*0.22))+'s';
    tick.appendChild(run); root.appendChild(tick);
  }
  if(tpl==='a'){ root.appendChild(cover); root.appendChild(share); }
  if(tpl==='b'){ if(cover) root.appendChild(cover); for(var f=1;f<=3;f++){ var fl=lhEl('span','lh-float lh-float-'+f); fl.setAttribute('aria-hidden','true'); root.appendChild(fl); } root.appendChild(share); }

  var wrap=lhEl('div','lh-wrap'); root.appendChild(wrap);
  if(tpl==='c' && cover) wrap.appendChild(step(cover));
  var profile=lhEl('div','lh-profile'); wrap.appendChild(profile);

  var mark=lhEl('div',tpl==='a'?'lh-ring':tpl==='b'?'lh-halo':'lh-mark');
  if(tpl==='a') mark.innerHTML='<svg viewBox="0 0 112 112" width="100%" height="100%" aria-hidden="true"><circle cx="56" cy="56" r="53" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="70 40 20 40" stroke-linecap="round"/></svg>';
  if(tpl==='b') for(var r=0;r<3;r++) mark.appendChild(lhEl('span','lh-pulse'));
  function initials(){ return lhEl('div','lh-avatar lh-initial',lhInitials(page.title)); }
  if(page.avatar){
    var img=lhImg(page.avatar,logoShape==='utuh'?'lh-logo':'lh-avatar');
    if(logoShape==='utuh') mark.classList.add('lh-wide');
    img.onload=function(){
      if(!logoShape && img.naturalWidth && img.naturalHeight && img.naturalWidth/img.naturalHeight>1.25){ img.className='lh-logo'; mark.classList.add('lh-wide'); }
    };
    img.onerror=function(){ if(img.parentNode) img.parentNode.replaceChild(initials(),img); };
    mark.appendChild(img);
  } else mark.appendChild(initials());

  var title=lhEl('h1','lh-title',page.title||''), bio=page.bio?lhEl('p','lh-bio',page.bio):null;
  if(tpl==='c'){
    profile.appendChild(step(mark));
    var head=lhEl('div',''); head.appendChild(title); if(bio) head.appendChild(bio); profile.appendChild(step(head));
    profile.appendChild(share);
  } else {
    profile.appendChild(step(mark)); profile.appendChild(step(title)); if(bio) profile.appendChild(step(bio));
    if(page.announce){
      var an=lhEl('div','lh-announce'); an.appendChild(lhEl('span','lh-dot')); an.appendChild(lhEl('span','',page.announce)); profile.appendChild(step(an));
    }
  }

  /* ---- tautan ---- */
  function anchor(l,cls){
    var a=lhEl('a','lh-btn '+cls); a.href=l.url||'#';
    a.target=/^https?:/i.test(l.url||'')?'_blank':'_top'; a.rel='noopener noreferrer';
    a.addEventListener('click',function(ev){
      if(opts.preview){ ev.preventDefault(); return; }
      if(opts.onClick && l.id){ try{ opts.onClick(l); }catch(e){} }
    });
    return a;
  }
  function textBlock(l,kicker){
    var tx=lhEl('span','lh-text');
    if(kicker) tx.appendChild(lhEl('span','lh-kicker',kicker));
    tx.appendChild(lhEl('span','lh-label',l.label));
    if(l.desc) tx.appendChild(lhEl('span','lh-desc',l.desc));
    return tx;
  }
  function featured(l){
    var a=anchor(l,'lh-feat');
    if(tpl==='c'){
      if(l.image){
        a.classList.add('lh-has-img');
        var bgImg=lhImg(l.image,'lh-cover-img'); bgImg.onerror=function(){ a.classList.remove('lh-has-img'); a.removeChild(bgImg); };
        a.appendChild(bgImg); a.appendChild(lhEl('span','lh-veil'));
      } else {
        a.appendChild(lhShape('lh-deco',150,150,'<g fill="none" stroke="currentColor" stroke-width="10"><rect x="35" y="35" width="80" height="80" rx="10"/><rect x="35" y="35" width="80" height="80" rx="10" transform="rotate(45 75 75)"/></g>'));
        if(l.icon) a.appendChild(lhEl('span','lh-feat-emoji',l.icon));
      }
      a.appendChild(lhEl('span','lh-kicker','Unggulan'));
      a.appendChild(lhEl('span','lh-label',l.label));
      if(l.desc) a.appendChild(lhEl('span','lh-desc',l.desc));
    } else {
      a.appendChild(lhEl('span','lh-shine'));
      a.appendChild(lhFillIcon(lhEl('span','lh-thumb'),l,30));
      a.appendChild(textBlock(l,'Unggulan'));
      var ch=lhEl('span','lh-chev'); ch.appendChild(lhSvg('chev',20,2.4)); a.appendChild(ch);
    }
    return a;
  }
  function row(l){
    var a=anchor(l,'lh-row');
    a.appendChild(lhFillIcon(lhEl('span','lh-ibox'),l,20));
    a.appendChild(textBlock(l));
    var ch=lhEl('span','lh-chev'); ch.appendChild(lhSvg('chev',17,2.4)); a.appendChild(ch);
    return a;
  }

  /* ---- banner promo ---- */
  var bn=page.banner;
  if(bn && bn.img){
    var go=/^https?:\/\//i.test(bn.url||'');
    var box=lhEl(go?'a':'div','lh-banner'), pic=lhImg(bn.img);
    pic.alt='Banner';
    if(go){
      box.href=bn.url; box.target='_blank'; box.rel='noopener noreferrer';
      box.addEventListener('click',function(ev){ if(opts.preview) ev.preventDefault(); });
    }
    pic.onerror=function(){ if(box.parentNode) box.parentNode.removeChild(box); };
    box.appendChild(pic); wrap.appendChild(step(box));
  }

  var socials=links.filter(function(l){ return l.type==='social'; });
  var main=links.filter(function(l){ return l.type!=='social'; });
  var list=lhEl('div','lh-list'); wrap.appendChild(list);
  if(!links.length) list.appendChild(lhEl('div','lh-empty','Belum ada tautan.'));

  var tiles=0, run_=[], n=0;
  function closeTiles(){ if(run_.length%2===1) run_[run_.length-1].classList.add('lh-span2'); run_=[]; }
  main.forEach(function(l){
    var el;
    if(l.type==='header'){ closeTiles(); el=lhEl('div','lh-head',l.label); }
    else if(l.featured){ closeTiles(); el=featured(l); }
    else if(tpl==='c' && tiles<4){
      el=anchor(l,'lh-tile'+['',' lh-c1',' lh-c2',''][tiles]);
      var box=lhFillIcon(lhEl('span','lh-ibox'),l,32); box.style.animationDelay=(tiles*0.4)+'s';
      el.appendChild(box); el.appendChild(textBlock(l));
      tiles++; run_.push(el);
    } else { closeTiles(); el=row(l); }
    el.classList.add(n%2?'lh-even':'lh-odd'); n++;
    list.appendChild(step(el,0.08));
  });
  closeTiles();

  if(socials.length){
    var bar=lhEl('div','lh-social');
    socials.forEach(function(l){
      var a=anchor(l,'lh-soc'); a.setAttribute('aria-label',l.label); a.title=l.label;
      lhFillIcon(a,l,21);
      var im=a.querySelector('img'); if(im){ im.style.width='26px'; im.style.height='26px'; im.style.borderRadius='6px'; }
      bar.appendChild(a);
    });
    wrap.appendChild(step(bar,0.07));
  }
  if(page.footer) wrap.appendChild(step(lhEl('div','lh-foot',page.footer)));
}
