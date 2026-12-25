/* =========================================================
   Mario Autokary — skrypt wspólny dla WSZYSTKICH stron
   (strona główna i podstrony): menu mobilne, rok w stopce,
   baner zgody na cookies i Google Analytics (tylko po zgodzie).
   Ładuj przed app.js:  <script src="assets/wspolne.js" defer></script>
   ========================================================= */
(() => {
  const GA_ID = '';          // Google Analytics 4
  const KEY = 'ma_cookie_consent';       // zapamiętana decyzja: 'yes' / 'no'
  const $ = s => document.querySelector(s);

  /* ---------- Menu mobilne ---------- */
  const btn = $('.nav-toggle'), nav = $('#nav');
  if (btn && nav) {
    const set = open => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    };
    btn.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
    // Zamyka się też klawiszem Esc i dotknięciem obok menu
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
    document.addEventListener('click', e => { if (nav.classList.contains('open') && !e.target.closest('.header')) set(false); });
  }

  /* ---------- Suwak: jasny / ciemny wygląd ----------
     Domyślnie jasny. Wybór zapisujemy tylko w przeglądarce (ma_motyw), a krótki skrypt w <head>
     każdej strony włącza go przed narysowaniem strony, żeby nic nie mignęło. */
  const root = document.documentElement, sw = $('.theme-switch');
  if (sw) {
    const show = dark => {
      if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
      sw.setAttribute('aria-checked', dark);
      $('meta[name=theme-color]')?.setAttribute('content', dark ? '#182240' : '#ffffff');
    };
    show(root.dataset.theme === 'dark');
    sw.addEventListener('click', () => {
      const dark = root.dataset.theme !== 'dark';
      // Bez tego przyciski i linki zmieniałyby kolor z opóźnieniem i na chwilę znikał ich napis
      const apply = () => { root.classList.add('no-trans'); show(dark); void root.offsetWidth; root.classList.remove('no-trans'); };
      /* łagodne przejście całej strony; starsze przeglądarki i „ogranicz ruch” przełączają od razu */
      if (document.startViewTransition && matchMedia('(prefers-reduced-motion: no-preference)').matches) document.startViewTransition(apply);
      else apply();
      try { localStorage.setItem('ma_motyw', dark ? 'dark' : 'light'); } catch (e) { /* wybór tylko do zamknięcia strony */ }
    });
  }

  /* ---------- Rok w stopce ---------- */
  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Statystyki (zdarzenia GA; bez zgody nic nie wysyłają) ---------- */
  window.track = (name, params) => { if (window.gtag) window.gtag('event', name, params || {}); };

  const loadGA = () => {
    // Tylko na prawdziwej domenie: podgląd lokalny i adresy *.pages.dev nie psują statystyk
    if (!GA_ID || !/(^|\.)marioautokary\.pl$/.test(location.hostname)) return;
    window['ga-disable-' + GA_ID] = false;
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    // Kliknięcia w telefon, e-mail, WhatsApp i Messenger (na każdej stronie)
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="tel:"], a[href^="mailto:"], a[href*="m.me/"], a[href*="wa.me/"]');
      if (a) window.track('contact_click', { type: /wa\.me/.test(a.href) ? 'whatsapp' : /m\.me/.test(a.href) ? 'messenger' : a.href.split(':')[0] });
    });
  };

  // Cofnięcie zgody działa od razu: zatrzymuje pomiar i usuwa cookies Google Analytics (_ga…)
  const stopGA = () => {
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^_ga/.test(n)).forEach(n =>
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(d => { document.cookie = n + '=; Max-Age=0; path=/' + d; }));
  };

  /* ---------- Baner cookies ---------- */
  const bar = document.createElement('div');
  bar.className = 'cookies'; bar.id = 'cookies';
  bar.setAttribute('role', 'dialog'); bar.setAttribute('aria-label', 'Zgoda na cookies');
  // Baner jest niski, żeby na telefonie nie zasłaniał przycisku „Zadzwoń”
  bar.innerHTML = '<p>Statystyki Google Analytics włączymy tylko za Twoją zgodą. <a href="polityka-prywatnosci">Więcej o cookies</a></p>' +
    // Oba przyciski tak samo widoczne – odmowa ma być równie łatwa jak zgoda (wytyczne EROD/UODO)
    '<div class="actions"><button class="btn btn-navy" type="button" data-ck="yes">Akceptuję</button>' +
    '<button class="btn btn-navy" type="button" data-ck="no">Tylko niezbędne</button></div>';
  document.body.appendChild(bar);

  let choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) { /* tryb prywatny bez localStorage */ }
  if (choice === 'yes') loadGA(); else if (!choice) bar.classList.add('show');

  bar.addEventListener('click', e => {
    const b = e.target.closest('[data-ck]'); if (!b) return;
    try { localStorage.setItem(KEY, b.dataset.ck); } catch (err) { /* brak zapisu – zapytamy ponownie */ }
    bar.classList.remove('show');
    if (b.dataset.ck === 'yes') loadGA(); else stopGA();
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#cookieSettings')) return;
    e.preventDefault();
    try { localStorage.removeItem(KEY); } catch (err) { /* ignoruj */ }
    bar.classList.add('show');
  });
})();
