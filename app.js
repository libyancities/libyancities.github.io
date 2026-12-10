/* app.js — موسوعة المدن الليبية */
const $=id=>document.getElementById(id);
const grid=$('cityGrid'),search=$('searchInput'),dialog=$('cityDialog'),content=$('dialogContent'),foodDialog=$('foodDialog'),foodContent=$('foodContent');
let language='ar',dataMissing=false;
if(typeof CITIES==='undefined'){window.CITIES=[];dataMissing=true;console.error('cities.js لم يُحمَّل: تأكد أنه موجود بجانب index.html بنفس الاسم.')}
const FOOD_EN=window.FOOD_EN||{},NAME_EN=window.NAME_EN||{};

/* إحداثيات تقريبية للمدن التي ليس لها إحداثيات في cities.js */
const COORD_FALLBACK={'al-asabaa':[32.0333,12.8667],'zintan':[31.9316,12.2529]};
CITIES.forEach(c=>{if(!c.coordinates&&COORD_FALLBACK[c.id])c.coordinates={latitude:COORD_FALLBACK[c.id][0],longitude:COORD_FALLBACK[c.id][1],precision:'إحداثيات تقريبية لمركز المدينة'}});
const xyOf=c=>c.coordinates?[c.coordinates.latitude,c.coordinates.longitude]:null;

/* ===== النصوص ===== */
const UI={
ar:{basmala:'أعوذ بالله من الشيطان الرجيم',motto:'ماضي عريق.. تاريخ مشرف.. عبق وتخليد',heroTitle:'الموسوعة الشاملة للمدن الليبية',placeholder:'ابحث عن مدينة ليبية...',search:'بحث',citiesTitle:'المدن',citiesSub:'اختر المدينة لفتح ملفها التعريفي.',foodTitle:'الأكلات الشعبية للمدن الليبية',foodSub:'اختر المدينة لعرض أشهر أكلاتها.',mapSmall:'من الساحل إلى عمق الصحراء',mapTitle:'مواقع المدن الليبية',mapText:'خريطة تفاعلية لمواقع المدن: اضغط على أي علامة لعرض اسم المدينة وفتح ملفها التعريفي. الإحداثيات تقريبية لمراكز المدن.',aboutLink:'حول الموسوعة',cityIndex:'فهرس المدن',themeDark:'الوضع الليلي',themeLight:'الوضع العادي',rights:'© جميع الحقوق محفوظة',menu:'القائمة',title:'موسوعة المدن الليبية'},
en:{basmala:'I seek refuge in Allah from Satan, the accursed',motto:'A proud past • An honourable history • A lasting legacy',heroTitle:'The Comprehensive Encyclopedia of Libyan Cities',placeholder:'Search for a Libyan city...',search:'Search',citiesTitle:'Cities',citiesSub:'Select a city to open its profile.',foodTitle:'Traditional Foods of Libyan Cities',foodSub:'Select a city to see its best-known dishes.',mapSmall:'From the coast to the deep Sahara',mapTitle:'Locations of Libyan Cities',mapText:'An interactive map of the cities: tap a marker to see the city name and open its profile. Coordinates are approximate city-centre points.',aboutLink:'About the Encyclopedia',cityIndex:'City index',themeDark:'Night mode',themeLight:'Normal mode',rights:'© All rights reserved',menu:'Menu',title:'Encyclopedia of Libyan Cities'}};
const LBL={
ar:{open:'افتح الملف التعريفي ←',noPhoto:'صورة المدينة قيد الإضافة',photoUnavailable:'تعذر تحميل الصورة حالياً',imageSource:'مصدر الصورة:',gallery:'صور ومعالم من المدينة',sources:'المراجع والمصادر',earth:'افتح الموقع في Google Earth ↗',approx:'الموقع تقريبي لمركز المدينة.',noCoords:'لا تتوفر إحداثيات لهذه المدينة بعد.',note:'تُميز الموسوعة بين المعلومات العامة والروايات المحلية، ولا تدرج أنساباً أو أسماء مجاهدين أو وقائع تفصيلية دون توثيق.',notFound:'لم نعثر على مدينة بهذا الاسم.',foodsOf:'أشهر الأكلات الشعبية في',dataMissing:'تعذر تحميل بيانات المدن. تأكد أن الملف cities.js موجود بجانب index.html بنفس الاسم.',count:n=>n+' مدينة'},
en:{open:'Open city profile →',noPhoto:'City photo to be added',photoUnavailable:'Image could not be loaded',imageSource:'Image source:',gallery:'City photographs and landmarks',sources:'References and sources',earth:'Open location in Google Earth ↗',approx:'Approximate location of the city centre.',noCoords:'Coordinates for this city are not available yet.',note:'The encyclopedia distinguishes general information from local accounts. Genealogies, resistance fighters’ names and detailed events are included only with documentation.',notFound:'No city with that name was found.',foodsOf:'Best-known traditional foods of',dataMissing:'City data could not be loaded. Make sure cities.js is next to index.html with the same name.',count:n=>n+' cities'}};
const W={
ar:{weather:'درجة حرارة المدينة الآن',loading:'جارٍ جلب حالة الطقس...',fail:'تعذر جلب الطقس حالياً. حاول لاحقاً.',updated:'آخر تحديث:',wind:'سرعة الرياح',feels:'المحسوسة',humidity:'الرطوبة',precip:'الهطول الحالي',source:'البيانات: Open-Meteo'},
en:{weather:'Current city temperature',loading:'Loading weather...',fail:'Weather is temporarily unavailable. Please try again later.',updated:'Last updated:',wind:'Wind speed',feels:'Feels like',humidity:'Humidity',precip:'Current precipitation',source:'Data: Open-Meteo'}};

/* عناوين أقسام المقال (عربي / إنجليزي) */
const SLOT={
general:{ar:'معلومة عامة عن المدينة',en:'General information about the city'},
jihad:{ar:'تاريخ المدينة الجهادي',en:'Jihad history of the city'},
islamic:{ar:'التاريخ الجهادي الإسلامي',en:'Jihad history — Islamic period'},
ottoman:{ar:'التاريخ الجهادي العثماني',en:'Jihad history — Ottoman period'},
libyan:{ar:'التاريخ الجهادي الليبي',en:'Jihad history — Libyan resistance period'},
companions:{ar:'أسماء الصحابة الذين زاروا المدينة أو دُفنوا فيها',en:'Companions who visited or are buried in the city'},
people:{ar:'أسماء المجاهدين من المدينة',en:'Resistance fighters from the city'},
story:{ar:'قصة من الموروث الشعبي للمدينة',en:'A story from the city’s folk heritage'},
food:{ar:'أشهر الأكلات الشعبية للمدينة',en:'Famous traditional foods of the city'},
gallery:{ar:'صور ومعالم من المدينة',en:'City photographs and landmarks'},
location:{ar:'موقع المدينة ودرجة حرارتها',en:'City location and temperature'}};
const EMPTY={
islamic:{ar:'لم يُدرج بعد نص موثّق عن تاريخ المدينة الجهادي في الفترة الإسلامية، ويُستكمل من المصادر المعتمدة.',en:'No documented text on the city’s struggle in the Islamic period has been added yet; it will be completed from approved sources.'},
ottoman:{ar:'لم يُدرج بعد نص موثّق عن تاريخ المدينة الجهادي في العهد العثماني، ويُستكمل من المصادر المعتمدة.',en:'No documented text on the city’s struggle in the Ottoman period has been added yet; it will be completed from approved sources.'},
libyan:{ar:'لم يُدرج بعد نص موثّق عن تاريخ المدينة الجهادي زمن الاحتلال الإيطالي، ويُستكمل من المصادر المعتمدة.',en:'No documented text on the city’s resistance during the Italian occupation has been added yet; it will be completed from approved sources.'},
companions:{ar:'لم تتوفر في المصادر المعتمدة للموسوعة أسماء موثقة لصحابة زاروا هذه المدينة أو دُفنوا فيها.',en:'The encyclopedia’s approved sources do not yet provide documented names of Companions who visited or are buried in this city.'},
people:{ar:'تُدرج أسماء المجاهدين عند توثيقها.',en:'The names of resistance fighters will be added once documented.'},
story:{ar:'تُضاف قصة من الموروث الشعبي للمدينة عند توثيقها.',en:'A story from the city’s folk heritage will be added once documented.'},
food:{ar:'تُضاف الأكلات الشعبية للمدينة عند إدراجها.',en:'The city’s traditional foods will be added once listed.'},
general:{ar:'تُستكمل المعلومات العامة عن المدينة.',en:'General information about the city will be completed.'}};
/* الصحابة: ما ورد في نص صاحب الموسوعة فقط */
const COMPANIONS={derna:{
ar:'ترتبط درنة في الذاكرة المحلية بمسجد الصحابة ومقبرتهم، وتذكر الرواية المحلية دفن عدد من الصحابة والتابعين فيها، ومنهم زهير بن قيس البلوي بحسب ما أورده صاحب الموسوعة. ولا يصح الجزم بصحبة كل اسم دون تحقيق تراجم مستقل.',
en:'Derna is associated in local memory with the Sahaba Mosque and its cemetery. A local tradition holds that a number of Companions and Followers are buried there, including Zuhayr ibn Qays al-Balawi according to the encyclopedia’s editor. The status of each name requires separate biographical verification.'}};

/* ===== أدوات ===== */
const norm=s=>String(s||'').toLocaleLowerCase(language==='ar'?'ar':'en').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');
function current(c){return language==='en'?(c.en||c):c}
const h3=o=>language==='en'?`<h3>${o.en}</h3>`:`<h3>${o.ar}<small class="en-title" dir="ltr" lang="en">${o.en}</small></h3>`;
const h4=o=>language==='en'?`<h4>${o.en}</h4>`:`<h4>${o.ar}<small class="en-title" dir="ltr" lang="en">${o.en}</small></h4>`;
function biPara(ar,en){
  if(language==='en'){const t=en||ar;return t?`<p lang="en" dir="auto">${t}</p>`:''}
  return (ar?`<p>${ar}</p>`:'')+(en?`<p class="en-text" lang="en" dir="ltr">${en}</p>`:'');
}
const emptyBi=k=>`<div class="empty-note">${biPara(EMPTY[k].ar,EMPTY[k].en)}</div>`;
const chips=(list,en)=>list.length?`<ul class="chips${en?' en-chips':''}"${en?' dir="ltr" lang="en"':''}>${list.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';

/* ===== تصنيف أقسام المدينة ===== */
const RX={story:/حكاية/,food:/الأكلات|المأكولات/,people:/أبناء المدينة|المجاهدون/,jihad:/الجهاد|المقاومة|الحرب العالمية|معتقل/,islamic:/الفتح الإسلامي|التاريخ الإسلامي|العصور اللاحقة/};
function buildItems(c){
  const ar=c.sections||[],en=(c.en&&c.en.sections)||[],seen=new Set(),items=[];
  ar.forEach((s,i)=>{
    const t=s[0],x=s[1];if(!x||/^تُدرج الأسماء والنصوص/.test(x)||seen.has(x))return;seen.add(x);
    const e=en[i]||[];items.push({t,x,te:e[0]||'',xe:e[1]||''});
  });
  return items;
}
function classify(items){
  const s={islamic:[],jihad:[],people:[],story:[],food:[],other:[]};
  items.forEach(it=>{let k='other';for(const key of ['story','food','people','jihad','islamic'])if(RX[key].test(it.t)){k=key;break}s[k].push(it)});
  return s;
}
const splitS=t=>(String(t).match(/[^.؟!]+[.؟!]?/g)||[String(t)]).map(x=>x.trim()).filter(Boolean);
function extractOttoman(list){
  const ar=[],en=[];
  list.forEach(it=>{
    const ka=[];splitS(it.x).forEach(s=>/العثماني/.test(s)?ar.push(s):ka.push(s));it.x=ka.join(' ');
    if(it.xe){const ke=[];splitS(it.xe).forEach(s=>/Ottoman/.test(s)?en.push(s):ke.push(s));it.xe=ke.join(' ')}
  });
  return {ar:ar.join(' '),en:en.join(' ')};
}
const keep=it=>!!(it.x||it.xe);
function parseFoods(text){const i=text.lastIndexOf(':'),p=i>=0?text.slice(i+1):text;return p.split(/،|,/).map(s=>s.trim().replace(/\.$/,'')).filter(Boolean)}
function foodNames(c){const f=classify(buildItems(c)).food;return f.length?parseFoods(f[0].x):[]}
function namesHtml(items){
  const names=[];items.forEach(it=>it.x.split(/،|,/).map(s=>s.trim()).filter(Boolean).forEach(n=>names.push(n)));
  if(!names.length)return emptyBi('people');
  const en=names.map(n=>NAME_EN[n]).filter(Boolean);
  return language==='en'?chips(names.map(n=>NAME_EN[n]||n),true):chips(names)+chips(en,true);
}
function foodsHtml(names){
  if(!names.length)return emptyBi('food');
  const en=names.map(n=>FOOD_EN[n]).filter(Boolean);
  return language==='en'?chips(names.map(n=>FOOD_EN[n]||n),true):chips(names)+chips(en,true);
}
function itemHtml(it,withTitle){
  const title=language==='en'?(it.te||it.t):it.t;
  const hh=withTitle?`<h5>${title}${language==='ar'&&it.te?`<small class="en-title" dir="ltr" lang="en">${it.te}</small>`:''}</h5>`:'';
  return `<div class="item">${hh}${biPara(it.x,it.xe)}</div>`;
}
function partHtml(k,items,extra){
  const body=items.map(it=>itemHtml(it,items.length>1)).join('')+(extra&&(extra.ar||extra.en)?biPara(extra.ar,extra.en):'');
  return `<div class="part">${h4(SLOT[k])}${body||emptyBi(k)}</div>`;
}

/* ===== البطاقات والقوائم ===== */
function render(){
  const q=norm(search.value.trim());
  const list=CITIES.filter(c=>{const d=current(c);return !q||norm([c.name,c.summary,c.region,d.name,d.summary,d.region].join(' ')).includes(q)});
  grid.innerHTML=dataMissing?`<p class="load-error">${LBL[language].dataMissing}</p>`:list.map(c=>{const d=current(c);return `<article class="city" tabindex="0" role="button" data-id="${c.id}"><div class="visual">${c.image?`<img src="${c.image}" alt="${c.imageAlt||c.name}" loading="lazy">`:`<div class="no-photo">${LBL[language].noPhoto}</div>`}</div><div class="city-body"><small>${d.region} • ${d.kind}</small><h3>${d.name}</h3><p>${d.summary}</p><span class="more">${LBL[language].open}</span></div></article>`}).join('');
  $('cityCount').textContent=LBL[language].count(CITIES.length);
  $('emptyState').hidden=list.length>0||dataMissing;$('emptyState').textContent=LBL[language].notFound;
  $('cityIndexList').innerHTML=CITIES.map(c=>`<button type="button" data-city="${c.id}">${current(c).name}</button>`).join('');
  $('foodGrid').innerHTML=CITIES.map(c=>`<button type="button" class="food-card" data-food="${c.id}">${current(c).name}</button>`).join('');
}
function openFood(id){
  const c=CITIES.find(x=>x.id===id);if(!c)return;const d=current(c);
  foodContent.innerHTML=`<h2>${LBL[language].foodsOf} ${d.name}</h2>${foodsHtml(foodNames(c))}<button type="button" class="food-open-city" data-open="${c.id}">${LBL[language].open}</button>`;
  foodDialog.showModal();
}

/* ===== الطقس ===== */
function weatherInfo(code,temp){if(temp>=38)return ['🔥','Extreme heat','hot'];if(temp<=8)return ['🥶','Cold','cold'];if(code===0)return ['☀️','Clear sky','sunny'];if([1,2].includes(code))return ['🌤️','Partly cloudy','cloudy'];if(code===3)return ['☁️','Overcast','cloudy'];if([45,48].includes(code))return ['🌫️','Fog','dust'];if([51,53,55,56,57].includes(code))return ['🌦️','Drizzle','rain'];if([61,63,65,66,67,80,81,82,85,86].includes(code))return ['🌧️','Rain','rain'];if([71,73,75,77].includes(code))return ['❄️','Snow','cold'];if([95,96,99].includes(code))return ['⛈️','Thunderstorm','rain'];return ['🌡️','Variable conditions','mild']}
async function loadWeather(c){
 const box=$('weatherBox');if(!box)return;const w=W[language],xy=xyOf(c);
 if(!xy){box.innerHTML=`<b>${w.weather}</b><p>${w.fail}</p>`;return}
 box.innerHTML=`<b>${w.weather}</b><p>${w.loading}</p>`;
 try{
  const url=`https://api.open-meteo.com/v1/forecast?latitude=${xy[0]}&longitude=${xy[1]}&current=temperature_2m,apparent_temperature,relative_humidity_2m,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;
  const r=await fetch(url);if(!r.ok)throw new Error('weather');
  const j=await r.json(),v=j.current,[emoji,condition,tone]=weatherInfo(v.weather_code,v.temperature_2m),ar=language==='ar';
  const labels={sunny:ar?'صافٍ':'Clear',cloudy:ar?'غائم جزئياً أو كلياً':'Cloudy',dust:ar?'ضباب أو غشاوة':'Fog or haze',rain:ar?'أمطار أو عواصف':'Rain or storms',cold:ar?'بارد':'Cold',hot:ar?'حرارة شديدة':'Extreme heat',mild:ar?'أحوال متغيرة':'Variable conditions'};
  const stamp=(()=>{try{return new Intl.DateTimeFormat(ar?'ar-LY':'en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:j.timezone}).format(new Date(v.time))}catch(_){return String(v.time).replace('T',' ')}})();
  const val=(n,d=0)=>Number.isFinite(Number(n))?Number(n).toFixed(d):'—';
  box.className='weather-box '+tone;
  box.innerHTML=`<div class="weather-top"><b>${w.weather}</b><span>${emoji} ${labels[tone]||condition}</span></div>
  <div class="weather-main"><strong>${Math.round(v.temperature_2m)}°C</strong><div>${labels[tone]||condition}<small>${w.feels}: ${Math.round(v.apparent_temperature)}°C</small></div></div>
  <div class="weather-meta"><span>${w.humidity}: ${val(v.relative_humidity_2m)}%</span><span>${w.wind}: ${val(v.wind_speed_10m,1)} km/h</span><span>${w.precip}: ${val(v.precipitation,1)} mm</span></div>
  <small class="weather-updated">${w.updated} ${stamp} · ${w.source}</small>`;
 }catch(e){box.className='weather-box unavailable';box.innerHTML=`<b>${w.weather}</b><p>${w.fail}</p>`}
}

/* ===== مقال المدينة ===== */
function galleryHtml(c){
  if(!(c.gallery&&c.gallery.length))return '';
  return `<section class="slot photo-gallery">${h3(SLOT.gallery)}<div class="photo-grid">${c.gallery.map(g=>`<figure><img src="${g.url}" alt="${g.alt}" loading="lazy"><figcaption><b>${language==='en'?(g.title_en||g.title):g.title}</b><span>${language==='en'?(g.caption_en||g.caption):g.caption}</span><small>${LBL[language].imageSource} ${g.source}</small></figcaption></figure>`).join('')}</div></section>`;
}
function locationHtml(c){
  const xy=xyOf(c),L=language;
  const earth=xy?`<a class="earth-link" href="https://earth.google.com/web/@${xy[0]},${xy[1]},0a,9000d,35y,0h,0t,0r" target="_blank" rel="noopener">${LBL[L].earth}</a>`:'';
  return `<section class="slot location-card">${h3(SLOT.location)}<div class="location-grid"><div class="loc-map">${xy?'<div id="cityMap" class="city-map"></div>':`<p class="empty-note">${LBL[L].noCoords}</p>`}${earth}<span class="city-map-note">${LBL[L].approx}</span></div><div id="weatherBox" class="weather-box unavailable"><b>${W[L].weather}</b><p>${W[L].loading}</p></div></div></section>`;
}
function sourcesHtml(c){
  return c.sources&&c.sources.length?`<section class="slot sources"><h3>${language==='ar'?'المراجع والمصادر':'References and sources'}</h3><ul>${c.sources.map(x=>`<li><a href="${x.url}" target="_blank" rel="noopener noreferrer">${x.title} ↗</a></li>`).join('')}</ul></section>`:'';
}
function openCity(id){
  const c=CITIES.find(x=>x.id===id);if(!c)return;
  const d=current(c),L=language,items=buildItems(c),s=classify(items);
  const ott=extractOttoman(s.islamic.concat(s.jihad));
  s.islamic=s.islamic.filter(keep);s.jihad=s.jihad.filter(keep);
  const generalBody=biPara(c.intro,c.en&&c.en.intro)+s.other.map(it=>itemHtml(it,true)).join('');
  const comp=COMPANIONS[c.id];
  content.innerHTML=
   `<header class="article-head"><small>${d.region} • ${d.kind}</small><h2>${d.name}</h2>${L==='ar'&&c.en?`<span class="en-name" dir="ltr" lang="en">${c.en.name}</span>`:''}</header>
   <div class="article-body">
   <section class="slot">${h3(SLOT.general)}${generalBody||emptyBi('general')}</section>
   <section class="slot">${h3(SLOT.jihad)}${partHtml('islamic',s.islamic)}${partHtml('ottoman',[],ott)}${partHtml('libyan',s.jihad)}</section>
   <section class="slot">${h3(SLOT.companions)}${comp?biPara(comp.ar,comp.en):emptyBi('companions')}</section>
   <section class="slot">${h3(SLOT.people)}${namesHtml(s.people)}</section>
   <section class="slot">${h3(SLOT.story)}${s.story.length?s.story.map(it=>itemHtml(it,false)).join(''):emptyBi('story')}</section>
   <section class="slot">${h3(SLOT.food)}${foodsHtml(s.food.length?parseFoods(s.food[0].x):[])}</section>
   ${galleryHtml(c)}${locationHtml(c)}${sourcesHtml(c)}
   <p class="note">${LBL[L].note}</p></div>`;
  dialog.showModal();dialog.scrollTop=0;loadWeather(c);
  if(window.__weatherRefresh)clearInterval(window.__weatherRefresh);
  window.__weatherRefresh=setInterval(()=>{if(dialog.open)loadWeather(c)},600000);
}

/* ===== معالجة أخطاء الصور: امتدادات بديلة + تقرير بالمفقود ===== */
const IMG_EXTS=['webp','jpg','jpeg','png'],MISSING_IMAGES=new Set();
document.addEventListener('error',e=>{
  const img=e.target;if(!(img instanceof HTMLImageElement))return;
  const src=img.getAttribute('src')||'';if(!src||src.startsWith('data:'))return;
  const m=src.match(/^(.*)\.(\w+)$/);if(!img.dataset.orig)img.dataset.orig=src;
  const tried=(img.dataset.tried||'').split(',').filter(Boolean);
  if(m){const cur=m[2].toLowerCase();if(!tried.includes(cur))tried.push(cur);const next=IMG_EXTS.find(x=>!tried.includes(x));if(next){img.dataset.tried=tried.join(',');img.src=m[1]+'.'+next;return}}
  MISSING_IMAGES.add(img.dataset.orig);console.warn('صورة مفقودة:',img.dataset.orig);
  const d=document.createElement('div');
  if(img.closest('.visual')){d.className='no-photo';d.textContent=LBL[language].photoUnavailable;img.replaceWith(d)}
  else if(img.closest('.photo-grid')){d.className='gallery-image-fallback';d.textContent=language==='ar'?'الصورة غير متاحة حالياً':'Image currently unavailable';img.replaceWith(d)}
  else img.style.display='none';
},true);

/* ===== القائمة والتفاعل ===== */
const menuToggle=$('menuToggle'),navLinks=$('navLinks'),menuBackdrop=$('menuBackdrop');
function setMenu(open){
  navLinks.classList.toggle('open',open);menuBackdrop.classList.toggle('show',open);document.body.classList.toggle('menu-open',open);
  menuToggle.setAttribute('aria-expanded',String(open));navLinks.setAttribute('aria-hidden',String(!open));menuBackdrop.setAttribute('aria-hidden',String(!open));
  if(!open){$('cityIndexList').hidden=true;$('cityIndexToggle').setAttribute('aria-expanded','false')}
}
menuToggle.addEventListener('click',()=>setMenu(!navLinks.classList.contains('open')));
menuBackdrop.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navLinks.classList.contains('open'))setMenu(false)});
$('cityIndexToggle').addEventListener('click',()=>{const l=$('cityIndexList'),open=l.hidden;l.hidden=!open;$('cityIndexToggle').setAttribute('aria-expanded',String(open))});
$('cityIndexList').addEventListener('click',e=>{const b=e.target.closest('[data-city]');if(b){setMenu(false);openCity(b.dataset.city)}});
grid.addEventListener('click',e=>{const c=e.target.closest('.city');if(c)openCity(c.dataset.id)});
grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('city')){e.preventDefault();openCity(e.target.dataset.id)}});
$('foodGrid').addEventListener('click',e=>{const b=e.target.closest('[data-food]');if(b)openFood(b.dataset.food)});
foodContent.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b){foodDialog.close();openCity(b.dataset.open)}});
search.addEventListener('input',render);
$('searchForm').addEventListener('submit',e=>{e.preventDefault();$('cities').scrollIntoView({behavior:'smooth'})});
$('dialogClose').addEventListener('click',()=>dialog.close());
$('foodClose').addEventListener('click',()=>foodDialog.close());
[dialog,foodDialog].forEach(dl=>dl.addEventListener('click',e=>{if(e.target===dl)dl.close()}));

function applyUI(){
  const u=UI[language];
  document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=u[el.dataset.i18n];if(v!=null)el.textContent=v});
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.placeholder=u[el.dataset.i18nPh]||'';el.setAttribute('aria-label',el.placeholder)});
  document.title=u.title;menuToggle.setAttribute('aria-label',u.menu);
  $('langAr').classList.toggle('active',language==='ar');$('langEn').classList.toggle('active',language==='en');
  const dark=document.body.classList.contains('dark');
  $('themeDark').classList.toggle('active',dark);$('themeLight').classList.toggle('active',!dark);
}
function setLanguage(l){language=l;try{localStorage.setItem('enc-lang',l)}catch(e){}applyUI();render()}
function setTheme(dark){document.body.classList.toggle('dark',dark);try{localStorage.setItem('enc-dark',dark?'1':'0')}catch(e){}applyUI()}
$('langAr').addEventListener('click',()=>setLanguage('ar'));
$('langEn').addEventListener('click',()=>setLanguage('en'));
$('themeDark').addEventListener('click',()=>setTheme(true));
$('themeLight').addEventListener('click',()=>setTheme(false));

/* بدء التشغيل */
try{language=localStorage.getItem('enc-lang')==='en'?'en':'ar';document.body.classList.toggle('dark',localStorage.getItem('enc-dark')==='1')}catch(e){}
applyUI();render();
