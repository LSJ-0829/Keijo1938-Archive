
function kmap(cfg){
  const m = L.map(cfg.el, {scrollWheelZoom: cfg.wheel !== false, zoomSnap: 0.25, zoomControl: !cfg.mini});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(m);
  if (cfg.walls) L.geoJSON(cfg.walls, {style: {color: '#7A5300', weight: 2, opacity: .7, dashArray: '4 3'},
    pointToLayer: (f, ll) => L.circleMarker(ll, {radius: 4, color: '#7A5300', weight: 1.5, fillColor: '#F3E9D2', fillOpacity: 1}),
    onEachFeature: (f, l) => l.bindTooltip('한양도성 · ' + (f.properties.name || ''))}).addTo(m);
  if (cfg.polys) L.geoJSON(cfg.polys, {style: f => ({color: '#1F4E79', weight: 1, fillOpacity: .18, opacity: .6})}).addTo(m);
  const layer = L.featureGroup().addTo(m);
  const marks = [];
  cfg.points.forEach(p => {
    const mk = L.circleMarker([p.lat, p.lon], {radius: p.r || 6, color: '#fff', weight: 1.5, fillColor: p.color, fillOpacity: .95});
    mk.bindPopup('<div class="pop"><b>' + p.name + '</b><span class="rec">' + p.sub + '</span>' +
      (p.href ? '<a href="' + p.href + '">자료 ' + p.n + '건 보기 →</a>' : '') + '</div>');
    mk.bindTooltip(p.name);
    mk.addTo(layer); marks.push([mk, p]);
  });
  if (cfg.points.length) m.fitBounds(layer.getBounds().pad(cfg.points.length > 1 ? 0.15 : 0), {maxZoom: 17});
  else m.setView([37.5665, 126.978], 14);
  if (cfg.search) {
    const box = document.querySelector(cfg.search), cnt = document.querySelector(cfg.count);
    const run = () => { const q = box.value.trim().toLowerCase(); let n = 0;
      marks.forEach(([mk, p]) => { const ok = !q || (p.name + ' ' + p.sub).toLowerCase().includes(q);
        if (ok) { mk.addTo(layer); n++; } else layer.removeLayer(mk); });
      if (cnt) cnt.textContent = n; };
    box.addEventListener('input', run); run();
  }
  return m;
}
