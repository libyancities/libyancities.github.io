/* map.js — خرائط تفاعلية (Leaflet + OpenStreetMap): خريطة عامة للمدن + خريطة داخل كل مقال */
(function(){
  if(typeof L==='undefined'){console.warn('Leaflet لم يُحمَّل؛ تأكد من اتصال الإنترنت وسطر leaflet.js في index.html');return}

  // إحداثيات تقريبية للمدن التي لا توجد لها إحداثيات في cities.js (المصدر: GeoNames)
  const EXTRA={'al-asabaa':[32.0333,12.8667],'zintan':[31.9316,12.2529]};
  const NOTE_AR='إحداثيات تقريبية لمركز المدينة.';
  CITIES.forEach(c=>{
    if(!c.coordinates&&EXTRA[c.id]){
      c.coordinates={latitude:EXTRA[c.id][0],longitude:EXTRA[c.id][1],precision:NOTE_AR};
    }
  });
  const xyOf=c=>c.coordinates?[c.coordinates.latitude,c.coordinates.longitude]:null;

  const OSM_URL='https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const SAT_URL='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
  const OSM_ATTR='© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  const SAT_ATTR='Tiles © Esri';
  const layers=()=>({
    'خريطة / Map':L.tileLayer(OSM_URL,{maxZoom:18,attribution:OSM_ATTR}),
    'قمر صناعي / Satellite':L.tileLayer(SAT_URL,{maxZoom:17,attribution:SAT_ATTR})
  });
  const dot=(xy)=>L.circleMarker(xy,{radius:8,fillColor:'#34451f',color:'#ffffff',weight:2,fillOpacity:.95});
  const ar=()=>language==='ar';

  /* ===== الخريطة العامة في الصفحة الرئيسية ===== */
  let map=null; const markers={};
  const popupHtml=c=>{const d=current(c);return `<div class="map-pop"><b>${d.name}</b><br><small>${d.region} • ${d.kind}</small><br><button type="button" class="map-pop-btn" data-open="${c.id}">${ar()?'افتح الملف التعريفي':'Open profile'}</button></div>`};

  function buildHomeMap(){
    const el=document.getElementById('libyaMap'); if(!el)return;
    map=L.map(el,{scrollWheelZoom:false,minZoom:4,zoomControl:true});
    const base=layers(); base['خريطة / Map'].addTo(map);
    L.control.layers(base,null,{collapsed:true}).addTo(map);
    map.fitBounds([[19.5,9.3],[33.3,25.2]]);
    map.on('click',()=>map.scrollWheelZoom.enable());
    map.on('mouseout',()=>map.scrollWheelZoom.disable());
    CITIES.forEach(c=>{
      const xy=xyOf(c); if(!xy)return;
      const d=current(c);
      markers[c.id]=dot(xy).addTo(map).bindTooltip(d.name,{direction:'top',offset:[0,-6]}).bindPopup(popupHtml(c));
    });
    map.on('popupopen',e=>{
      const b=e.popup.getElement()&&e.popup.getElement().querySelector('[data-open]');
      if(b)b.onclick=()=>openCity(b.dataset.open);
    });
    setTimeout(()=>map.invalidateSize(),300);
  }

  function refreshMap(){
    if(!map)return;
    CITIES.forEach(c=>{
      const m=markers[c.id]; if(!m)return;
      m.setTooltipContent(current(c).name);
      m.setPopupContent(popupHtml(c));
    });
    const chips=document.getElementById('mapChips'); if(!chips)return;
    chips.innerHTML=CITIES.filter(c=>markers[c.id]).map(c=>`<button type="button" data-fly="${c.id}">${current(c).name}</button>`).join('');
    chips.querySelectorAll('[data-fly]').forEach(b=>b.addEventListener('click',()=>{
      const c=CITIES.find(x=>x.id===b.dataset.fly), xy=c&&xyOf(c); if(!xy)return;
      document.getElementById('libyaMap').scrollIntoView({behavior:'smooth',block:'center'});
      map.flyTo(xy,10,{duration:1.2});
      setTimeout(()=>markers[c.id].openPopup(),1300);
    }));
  }

  /* ===== خريطة داخل مقال المدينة ===== */
  let cityMap=null;
  const baseOpen=openCity;
  openCity=function(id){
    try{if(cityMap)cityMap.remove()}catch(e){} cityMap=null;
    baseOpen(id);
    const c=CITIES.find(x=>x.id===id), xy=c&&xyOf(c); if(!xy)return;
    const anchor=content.querySelector('.article-map'); if(!anchor)return;
    const box=document.createElement('div'); box.className='city-map-wrap';
    box.innerHTML=`<h3>${ar()?'الموقع على الخريطة':'Location on the map'}</h3><div id="cityMap" class="city-map"></div><span class="city-map-note">${ar()?'الموقع تقريبي لمركز المدينة.':'Approximate location of the city centre.'}</span>`;
    anchor.parentNode.insertBefore(box,anchor);
    cityMap=L.map('cityMap',{scrollWheelZoom:false}).setView(xy,10);
    const base=layers(); base['خريطة / Map'].addTo(cityMap);
    L.control.layers(base,null,{collapsed:true}).addTo(cityMap);
    cityMap.on('click',()=>cityMap&&cityMap.scrollWheelZoom.enable());
    dot(xy).addTo(cityMap).bindTooltip(current(c).name,{permanent:true,direction:'top',offset:[0,-6]});
    setTimeout(()=>{if(cityMap)cityMap.invalidateSize()},250);
  };

  // إعادة تحديث نصوص الخريطة عند تبديل اللغة
  const prevRender=render;
  render=function(){prevRender();try{refreshMap()}catch(e){console.warn(e)}};

  buildHomeMap(); refreshMap();
})();
