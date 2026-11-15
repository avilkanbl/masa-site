/* ISDAMBUL çerez onayı + Google Analytics (Google etiketi GTM-NSKJ6X7L).
   İstatistik çerezleri yalnızca ziyaretçi "Kabul et" dediğinde yüklenir (KVKK açık rıza). */
(function () {
  var TAG = 'GTM-NSKJ6X7L', KEY = 'ck2';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  var loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + TAG;
    document.head.appendChild(s);
  }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); localStorage.setItem('ck1', '1'); } catch (e) {} }
  if (get() === 'all') load();

  function bar() {
    var old = document.getElementById('ckbar'); if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'ckbar'; d.className = 'ckbar'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Çerez tercihleri');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:40;background:#0b0b0b;color:#efe9de;border:1px solid #3a352d;border-radius:12px;padding:12px 16px;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:space-between;max-width:760px;margin:0 auto;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)';
    if (window.matchMedia && matchMedia('(max-width:820px)').matches && document.getElementById('tabbar')) d.style.bottom = 'calc(76px + env(safe-area-inset-bottom))';
    d.innerHTML = '<p style="margin:0;flex:1 1 260px">Siteyi geliştirmek için ziyaret istatistiklerini (Google Analytics) yalnızca onay verirsen kullanırız. Zorunlu çerezler her zaman açıktır. <a href="/cerez-politikasi.html" style="color:#d9b26a">Ayrıntılar</a></p>' +
      '<span style="display:flex;gap:8px"><button type="button" data-ck="nec" style="background:transparent;color:#efe9de;border:1px solid #6b6357;border-radius:999px;padding:8px 14px;font:inherit;cursor:pointer">Reddet</button>' +
      '<button type="button" data-ck="all" style="background:#d9b26a;color:#1a1408;border:0;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer">Kabul et</button></span>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ck]'); if (!b) return;
      var v = b.getAttribute('data-ck'); set(v); d.remove();
      if (v === 'all') load();
      else if (loaded) { gtag('consent', 'update', { analytics_storage: 'denied' }); }
    });
    (document.body || document.documentElement).appendChild(d);
  }
  window.isdCookiePrefs = bar;
  if (!get()) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bar); else bar();
  }
})();
