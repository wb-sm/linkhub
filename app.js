/* Memuat data/site.json (ditulis oleh tombol "Terbitkan") lalu menggambar halaman. */
(function () {
  var root = document.getElementById('app');
  var slug = (new URLSearchParams(location.search).get('p') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
  var key = 'lh_site:' + location.pathname, shown = '', viewed = false;

  function cached() { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }

  function send(site, data) {
    if (!site.api || site.api.indexOf('https://script.google.com/') !== 0) return;
    var body = JSON.stringify(data);
    if (navigator.sendBeacon && navigator.sendBeacon(site.api, body)) return;
    try { fetch(site.api, { method: 'POST', mode: 'no-cors', body: body, keepalive: true }); } catch (e) {}
  }

  function message(title, text) {
    var box = document.createElement('div'), b = document.createElement('b'), s = document.createElement('span');
    box.className = 'msg'; b.textContent = title; s.textContent = text;
    box.appendChild(b); box.appendChild(s);
    root.className = ''; root.removeAttribute('style');
    while (root.firstChild) root.removeChild(root.firstChild);
    root.appendChild(box);
    document.body.removeAttribute('style');
  }

  function show(site) {
    if (!site || site.v !== 1 || !site.pages || site.published === shown) return;
    shown = site.published;
    var s = slug || site['default'];
    var entry = Object.prototype.hasOwnProperty.call(site.pages, s) ? site.pages[s] : null;
    if (!entry) { message('Halaman tidak ditemukan', 'Halaman ini tidak tersedia atau sedang dinonaktifkan.'); return; }
    var now = Date.now();
    var links = entry.links.filter(function (l) { return !l.endMs || l.endMs > now; });
    document.title = entry.page.title || 'Link Hub';
    lhRender(root, entry.page, links, {
      fullpage: true,
      shareUrl: entry.page.shortlink || location.href,
      onClick: function (l) { send(site, { t: 'click', id: l.id }); }
    });
    if (!viewed) { viewed = true; send(site, { t: 'view', s: s }); }
  }

  var old = cached();
  if (old) show(old);                      // tampil seketika dari kunjungan sebelumnya
  fetch('data/site.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
    .then(function (site) {
      try { localStorage.setItem(key, JSON.stringify(site)); } catch (e) {}
      show(site);
    })
    .catch(function (e) {
      if (shown) return;
      if (e === 404) message('Belum diterbitkan', 'Buka panel admin lalu tekan tombol Terbitkan.');
      else message('Tidak dapat memuat', 'Periksa koneksi internet, lalu muat ulang halaman.');
    });
})();
