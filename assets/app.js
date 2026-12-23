/* =========================================================
   Mario Autokary — logika strony głównej (index.html)
   WSZYSTKIE USTAWIENIA FIRMY SĄ W OBIEKCIE CONFIG PONIŻEJ.
   Menu, cookies i Google Analytics są w assets/wspolne.js (wszystkie strony).
   Na stronie NIE pokazujemy cen – wycena tylko na zapytanie.
   ========================================================= */
const CONFIG = {
  firma: 'Mario Autokary',
  telefon: '+48531270001',
  telefonTekst: '531 270 001',
  email: 'mariusz.osk@gmail.com',          // docelowo: biuro@marioautokary.pl (skrzynka współdzielona)
  messenger: 'AutobusyMario',               // m.me/<nazwa>
  whatsapp: '48531270001',                  // numer z kodem kraju, bez „+” (wa.me/<numer>); puste = ukryj wysyłkę przez WhatsApp

  // Osoba zastępcza, gdy właściciel jest niedostępny (urlop, choroba).
  // Wpisz dane, a pojawią się w kontakcie i w czacie. null = ukryte.
  zastepca: null, // { imie: 'Anna (biuro)', telefon: '+48600000000', telefonTekst: '600 000 000' }

  // Wysyłka formularza. Najprościej: darmowe konto na https://web3forms.com
  // (klucz przychodzi e-mailem, zgłoszenia trafiają na skrzynkę). Puste = otwiera program pocztowy.
  web3formsKey: '',

  // Czat na żywo z człowiekiem: darmowe https://www.tawk.to (aplikacja na telefon dla kilku osób).
  // Wpisz identyfikatory z panelu Tawk (Administration → Chat Widget). Puste = tylko asystent FAQ.
  tawkPropertyId: '',
  tawkWidgetId: '',

  // Popularne kierunki: podpowiedzi w polu „Dokąd” i lista w sekcji „Skąd i dokąd jeździmy”
  // (odległość drogowa z Bełku w jedną stronę, km, orientacyjnie)
  kierunki: {
    'Rybnik': 15, 'Gliwice': 30, 'Katowice': 42, 'Oświęcim': 55, 'Ostrawa (CZ)': 60, 'Ustroń': 65, 'Wisła': 75, 'Szczyrk': 75,
    'Lotnisko Katowice-Pyrzowice': 75, 'Energylandia (Zator)': 80, 'Wadowice': 85, 'Kraków': 110, 'Lotnisko Kraków-Balice': 110,
    'Wieliczka': 120, 'Częstochowa': 120, 'Ojców': 125, 'Zakopane': 190, 'Wrocław': 200, 'Bratysława (SK)': 360,
    'Wiedeń (AT)': 380, 'Budapeszt (HU)': 430, 'Praga (CZ)': 450, 'Warszawa': 330, 'Berlin (DE)': 520, 'Gdańsk': 560,
    'Monachium (DE)': 750, 'Hanower (DE)': 770, 'Kolonia (DE)': 1000, 'Eindhoven (NL)': 1130, 'Amsterdam (NL)': 1140, 'Rotterdam (NL)': 1180,
    'Split (HR)': 1100, 'Makarska (HR)': 1160, 'Dubrownik (HR)': 1330, 'Budva (ME)': 1420
  },

  // Baza wiedzy asystenta czatu: słowa kluczowe → odpowiedź (bez kwot – ceny tylko w ofercie)
  wiedza: [
    // Licencja musi być pierwsza: w słowie „licencja” jest „cen”, więc inaczej odpowiadałby wpis o cenie
    { k: ['licencj', 'uprawnien', 'legaln', 'nazwa firmy', 'dane firmy', 'regon'],
      o: 'Tak, mamy licencję na międzynarodowy przewóz osób. Dane firmy (pełna nazwa, NIP, REGON) są na dole każdej strony.' },
    { k: ['cen', 'koszt', 'ile kosztuje', 'drogo', 'wycen', 'cennik', 'stawk', 'tanio', 'tani'],
      o: 'Każdy przejazd wyceniamy indywidualnie i bezpłatnie – cena zależy od trasy, czasu wynajmu, wielkości pojazdu i terminu. <a href="#zapytanie" data-close-chat>Wyślij zapytanie</a> albo zadzwoń: <a href="tel:+48531270001">531 270 001</a>. <a href="#wycena" data-close-chat>Od czego zależy cena?</a>' },
    { k: ['ile osób', 'ile osob', 'ilu osób', 'taksówk', 'taksowk', 'taxi', 'uber', 'bolt', 'mała grup', 'kilka osób', 'duża grup', 'ile miejsc'],
      o: 'Zabierzemy każdą grupę, która nie mieści się w taksówce. Bus ma 9–19 miejsc, midi 20–35, autokar 36–63, a przy większej grupie podstawiamy kilka pojazdów. Ile osób jedzie? Zadzwoń: <a href="tel:+48531270001">531 270 001</a> albo <a href="#zapytanie" data-close-chat>wyślij zapytanie</a>.' },
    { k: ['pracown', 'do pracy', 'rekrut', 'agencj', 'brygad', 'kontrakt'],
      o: 'Wozimy grupy pracowników do pracy za granicę, np. do Niemiec i Holandii, na zlecenie firm i agencji, które rekrutują w Polsce. Podaj liczbę osób, miejsca zbiórki, adres docelowy i datę. <a href="przewoz-pracownikow-za-granice.html">Przewóz pracowników za granicę</a>. Nie sprzedajemy pojedynczych biletów.' },
    { k: ['wliczon', 'opłat', 'winiet', 'autostrad', 'parking'],
      o: 'Oferta obejmuje przejazd, pracę kierowcy, paliwo, ubezpieczenie i krajowy e-TOLL. Autostrady koncesyjne (np. A4 Katowice–Kraków), winiety za granicą, parkingi i nocleg kierowcy przy wyjazdach wielodniowych podajemy w ofercie osobno.' },
    { k: ['rezerw', 'termin', 'wolny', 'dostępn', 'zarezerw', 'wolne'],
      o: 'Dostępność sprawdzamy dla każdego zapytania. Wyślij <a href="#zapytanie" data-close-chat>formularz</a> z datą i liczbą osób – dostaniesz numer zgłoszenia i odpowiedź z ofertą.' },
    { k: ['zaliczk', 'płatno', 'przelew', 'faktur', 'vat', 'nip', 'netto', 'brutto'],
      o: 'Dane do faktury (nazwa, NIP, adres) wpisz w polu „Uwagi” w formularzu. Warunki płatności podajemy w ofercie; firmom podajemy cenę netto i brutto.' },
    { k: ['szkoł', 'szkol', 'dzieci', 'klas', 'kontrol', 'policj', 'itd', 'witd', 'kolon', 'zielon'],
      o: 'Przewozimy wycieczki szkolne. Przed wyjazdem możesz zgłosić bezpłatną kontrolę autokaru na Policji lub w ITD. Zobacz <a href="wycieczki-szkolne-autokarem.html">informacje i listę kontrolną dla szkół</a>.' },
    { k: ['kierowc', 'godzin', 'czas pracy', 'przerw', 'drugi kierowca', 'nocleg'],
      o: 'Kierowca może prowadzić do 9 h dziennie i robi 45 min przerwy po 4,5 h jazdy. Przy dłuższych trasach potrzebny jest drugi kierowca lub nocleg – uwzględniamy to w ofercie.' },
    { k: ['wc', 'toalet', 'wifi', 'wi-fi', 'klimatyz', 'usb', 'wyposaż', 'bagaż', 'dvd', 'telewiz'],
      o: 'Wszystkie pojazdy mają klimatyzację i pasy. Toaletę, WiFi, USB i audio-video ma część autokarów. Napisz w zapytaniu, czego potrzebujesz, a potwierdzimy to w ofercie.' },
    { k: ['euro 6', 'euro6', 'euro vi', 'spalin', 'emisj', 'ekolog'],
      o: 'Tak, nasze autokary spełniają normę spalin EURO 6. Jeśli jedziecie do miasta ze strefą czystego transportu, napisz to w zapytaniu.' },
    { k: ['jaki pojazd', 'jaki autokar', 'jakim autokar', 'zdjęci', 'scania', 'mercedes', 'tourismo', 'irizar', 'marka', 'partner', 'podwykonaw', 'flota', 'bus 9', 'minibus'],
      o: 'Jeździmy własnymi autokarami (m.in. Scania Irizar i6s, Mercedes-Benz Tourismo) i pojazdami zaufanych przewoźników w tym samym standardzie – podstawimy bus, midi albo kilka autokarów naraz. W ofercie podajemy klasę i wyposażenie pojazdu, a na życzenie zdjęcia. <a href="#nasze-autokary" data-close-chat>Zobacz nasze autokary</a>.' },
    { k: ['zagranic', 'za granic', 'niemc', 'niemie', 'holand', 'holend', 'niderland', 'czech', 'austri', 'włoch', 'europ', 'chorwac', 'bałkan', 'czarnog', 'adriaty', 'słowac', 'węgr', 'francj', 'hiszpan'],
      o: 'Tak, jeździmy po całej Europie – także do Chorwacji i na Bałkany. W formularzu zaznacz „Wycieczka za granicę” i wpisz cel – w ofercie podamy też winiety i opłaty drogowe na trasie.' },
    { k: ['lotnisk', 'pyrzowic', 'balic', 'transfer'],
      o: 'Robimy transfery na lotniska Katowice-Pyrzowice i Kraków-Balice. Dla małych grup najlepszy będzie bus 9–19 miejsc. W zapytaniu podaj godzinę lotu i liczbę walizek.' },
    { k: ['wesel', 'ślub', 'komuni', 'pielgrzym', 'koncert', 'mecz', 'event', 'imprez', 'urodzin', 'kawaler', 'panień'],
      o: 'Wozimy gości weselnych, grupy na koncerty, mecze, eventy i imprezy oraz pielgrzymki. Podaj w formularzu godziny kursów i liczbę osób – przygotujemy ofertę.' },
    { k: ['gdzie', 'adres', 'baza', 'skąd', 'bełk', 'dojazd'],
      o: 'Nasza baza: ul. Dworcowa 10, 44-237 Bełk (koło Rybnika i Czerwionki-Leszczyn). Podstawiamy pojazd pod wskazany adres.' },
    { k: ['kierowca do', 'zatrudn', 'kat. d', 'kategori', 'szukam pracy', 'praca dla', 'oferta pracy', 'oferty pracy'],
      o: 'Szukamy kierowców kat. D do współpracy. Napisz na <a href="mailto:' + 'mariusz.osk@gmail.com' + '">mariusz.osk@gmail.com</a> z tematem „Kierowca”.' },
    { k: ['anul', 'rezygn', 'odwoł', 'zmian'],
      o: 'Zmiany terminu i rezygnację ustalamy indywidualnie – warunki są opisane w ofercie. Napisz z numerem zgłoszenia, a odezwiemy się.' }
  ]
};

/* ---------- Narzędzia ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const track = (name, params) => { if (window.track) window.track(name, params); }; // z wspolne.js
const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

/* ---------- Kontakt zastępczy ---------- */
(() => {
  const z = CONFIG.zastepca, li = $('#backupContact');
  if (!z || !li) return;
  li.hidden = false;
  const a = $('a', li);
  a.href = 'tel:' + z.telefon; a.textContent = z.telefonTekst;
  $('small', li).textContent = z.imie + ' – kontakt zastępczy';
})();

/* ---------- Popularne kierunki: podpowiedzi w polach „Dokąd” i lista w sekcji zasięgu (od najbliższych) ---------- */
(() => {
  const dl = $('#destList'), list = $('#destChips');
  const all = Object.entries(CONFIG.kierunki).sort((a, b) => a[1] - b[1]);
  all.forEach(([n, km]) => {
    dl?.insertAdjacentHTML('beforeend', `<option value="${n}">`);
    list?.insertAdjacentHTML('beforeend', `<li><span>${n}</span><span>${km} km</span></li>`);
  });
})();

/* ---------- Wypełnianie formularza zapytania (z karty w hero i z kart floty) ---------- */
function pickChip(name, value) { const i = document.querySelector(`#inqForm input[name=${name}][value="${value}"]`); if (i) i.checked = true; }
function fillForm({ pax, from, dest, date }) {
  pax = +pax || 0;
  if (pax) {
    $('#fPax').value = pax;
    pickChip('grupa', pax <= 19 ? 'do 19 osób (bus)' : pax <= 35 ? '20–35 osób (midi)' : pax <= 51 ? '36–51 osób (autokar)' : pax <= 63 ? '52–63 osoby (duży autokar)' : 'ponad 63 osoby (kilka pojazdów)');
  }
  if (from) $('#fFrom').value = from;
  if (dest) $('#fTo').value = dest;
  if (date) $('#fDate').value = date;
}

/* Karta „Zapytaj o termin i cenę” w hero */
$('#quickForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $('#' + id).value.trim();
  fillForm({ pax: v('qPax'), from: v('qFrom'), dest: v('qTo'), date: v('qDate') });
  $('#zapytanie').scrollIntoView({ behavior: smooth() });
  setTimeout(() => $('#inqForm input[name=rodzaj]')?.focus({ preventScroll: true }), 400);
  track('quick_form_used');
});

/* Przyciski „Zapytaj o bus / midi / autokar” w sekcji floty zaznaczają wielkość grupy */
$$('[data-group]').forEach(a => a.addEventListener('click', () => pickChip('grupa', a.dataset.group)));
/* Usługa bez własnej podstrony (np. pielgrzymki) prowadzi do formularza i zaznacza rodzaj wyjazdu */
$$('[data-kind]').forEach(a => a.addEventListener('click', () => pickChip('rodzaj', a.dataset.kind)));

/* ---------- Pojazdy i linia trasy ruszają raz, gdy sekcja pojawi się na ekranie (animacje w style.css) ---------- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(items => items.forEach(i => {
    if (i.isIntersecting) { i.target.classList.remove('wait'); io.unobserve(i.target); }
  }), { rootMargin: '0px 0px -15% 0px' });
  $$('.veh, .route').forEach(x => { x.classList.add('wait'); io.observe(x); });
}

/* ---------- Wysyłka zgłoszeń ---------- */
const refNo = () => {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `MA-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
};

// Treść zgłoszenia jako czytelny tekst (e-mail awaryjny, WhatsApp i Messenger)
const LEAD_LABELS = { rodzaj: 'Rodzaj', grupa: 'Grupa', liczba_osob: 'Liczba osób', skad: 'Skąd', dokad: 'Dokąd', przejazd: 'Przejazd',
  data_wyjazdu: 'Data wyjazdu', godzina: 'Godzina', data_powrotu: 'Data powrotu', dodatkowo: 'Dodatkowo', uwagi: 'Uwagi', nazwa: 'Kto',
  telefon: 'Telefon', email: 'E-mail', odpowiedz_przez: 'Odpowiedź przez', zrodlo: 'Skąd o nas wie' };
const leadText = (data, ref) => `Zapytanie o wycenę – ${ref}\n\n` +
  Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${LEAD_LABELS[k] || k.replace(/_/g, ' ')}: ${v}`).join('\n');

// Wysyła przez Web3Forms albo (bez klucza) otwiera program pocztowy. Wynik pokazuje w statusie formularza.
async function sendLead({ f, st, btn, subject, data, ref, method, okText }) {
  const label = btn.innerHTML;
  if (!CONFIG.web3formsKey) {
    const body = leadText(data, ref);
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    st.className = 'form-status ok';
    st.innerHTML = `<strong>Otworzyliśmy Twój program pocztowy z gotową wiadomością.</strong><br>Kliknij „Wyślij” w poczcie. Numer zgłoszenia: <strong>${ref}</strong>.<br>Nie otworzył się? Skopiuj treść i wyślij na <a href="mailto:${CONFIG.email}">${CONFIG.email}</a> albo użyj przycisku WhatsApp.`;
    track('generate_lead', { method: method + '_mailto' });
    return;
  }
  btn.disabled = true; btn.textContent = 'Wysyłanie…';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: CONFIG.web3formsKey, subject, from_name: 'marioautokary.pl', replyto: data.email || '', numer: ref, ...data })
    });
    const j = await res.json();
    if (!j.success) throw new Error(j.message);
    st.className = 'form-status ok';
    st.innerHTML = `<strong>Dziękujemy! Zapytanie wysłane.</strong><br>Numer zgłoszenia: <strong>${ref}</strong>. ${okText}`;
    track('generate_lead', { method });
    f.reset();
  } catch (err) {
    st.className = 'form-status err';
    st.innerHTML = `Nie udało się wysłać formularza. Zadzwoń: <a href="tel:${CONFIG.telefon}">${CONFIG.telefonTekst}</a> lub napisz na <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>.`;
  } finally {
    btn.disabled = false; btn.innerHTML = label;
  }
}

/* ---------- Formularz zapytania: wysyłka e-mailem, przez WhatsApp albo Messenger ---------- */
(() => {
  const f = $('#inqForm'), st = $('#fStatus'), tel = $('#fPhone'), mail = $('#fEmail');
  if (!f) return;
  const today = new Date().toISOString().slice(0, 10);
  $('#fDate').min = today; $('#fBack').min = today;
  if ($('#qDate')) $('#qDate').min = today;
  if (!CONFIG.whatsapp) $$('[data-via=whatsapp], a[href*="wa.me/"]').forEach(x => x.remove());
  [tel, mail].forEach(i => i.addEventListener('input', () => tel.setCustomValidity('')));

  f.addEventListener('submit', async e => {
    e.preventDefault();
    st.className = 'form-status';
    const via = e.submitter?.dataset.via || 'email', btn = e.submitter || $('button[type=submit]', f);
    // Wystarczy telefon albo e-mail
    tel.setCustomValidity(tel.value.trim() || mail.value.trim() ? '' : 'Podaj telefon lub e-mail – wystarczy jedno.');
    if (!f.checkValidity()) { f.reportValidity(); return; }
    if (f.botcheck.value) return; // spam

    const fd = new FormData(f), ref = refNo();
    const data = {
      rodzaj: fd.get('rodzaj'),
      grupa: fd.get('grupa'),
      liczba_osob: fd.get('liczba_osob'),
      skad: fd.get('skad'),
      dokad: fd.get('dokad'),
      przejazd: fd.get('przejazd'),
      data_wyjazdu: fd.get('data_wyjazdu'),
      godzina: fd.get('godzina'),
      data_powrotu: fd.get('data_powrotu'),
      dodatkowo: fd.getAll('potrzeby').join(', '),
      uwagi: fd.get('uwagi'),
      nazwa: fd.get('nazwa'),
      telefon: fd.get('telefon'),
      email: fd.get('email'),
      odpowiedz_przez: fd.get('odpowiedz'),
      zrodlo: fd.get('zrodlo')
    };
    const subject = `Zapytanie ${ref} – ${data.rodzaj} – ${data.dokad} – ${data.data_wyjazdu} – ${data.liczba_osob || data.grupa}`;

    if (via === 'messenger' || via === 'whatsapp') {
      // Komunikatory nie przyjmują formularzy: otwieramy czat z firmą z gotową treścią
      // (WhatsApp wstawia ją sam; dla pewności kopiujemy ją też do schowka).
      const text = leadText(data, ref), wa = via === 'whatsapp' && CONFIG.whatsapp;
      const name = wa ? 'WhatsAppa' : 'Messengera';
      let copied = false;
      try { await navigator.clipboard.writeText(text); copied = true; } catch (err) { /* brak dostępu do schowka */ }
      window.open(wa ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`
        : `https://m.me/${CONFIG.messenger}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      st.className = 'form-status ok';
      st.innerHTML = `<strong>Otworzyliśmy ${name}.</strong><br>${copied
        ? 'Treść zgłoszenia jest też w schowku. Jeśli nie pojawiła się w oknie czatu, wklej ją (Ctrl+V, na telefonie: przytrzymaj palec i „Wklej”) i kliknij „Wyślij”.'
        : 'Jeśli treść nie pojawiła się w oknie czatu, skopiuj ją poniżej, wklej i kliknij „Wyślij”.'}<br>Numer zgłoszenia: <strong>${ref}</strong>.<textarea readonly class="lead-copy">${text.replace(/</g, '&lt;')}</textarea>`;
      track('generate_lead', { method: wa ? 'whatsapp' : 'messenger' });
      return;
    }
    sendLead({ f, st, btn, subject, data, ref, method: 'formularz', okText: `Zachowaj go – przyspieszy kontakt. Odpowiemy: ${data.odpowiedz_przez}.` });
  });
})();

/* ---------- Mapa (ładowana na żądanie) ---------- */
$('#loadMap')?.addEventListener('click', () => {
  $('#map').innerHTML = '<iframe title="Mapa dojazdu – Mario Autokary, Dworcowa 10, Bełk" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Dworcowa+10,+44-237+Be%C5%82k&output=embed"></iframe>';
});

/* ---------- Czat: asystent FAQ + przekazanie do człowieka ---------- */
(() => {
  const box = $('#chat'), body = $('#chatBody'), form = $('#chatForm'), input = $('#chatText');
  if (!box) return;
  let started = false;
  const hasTawk = CONFIG.tawkPropertyId && CONFIG.tawkWidgetId;

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const add = (html, who = 'bot') => {
    const d = document.createElement('div');
    d.className = 'msg ' + who; d.innerHTML = html;
    body.appendChild(d); body.scrollTop = body.scrollHeight;
    return d;
  };
  const quick = items => {
    const d = document.createElement('div'); d.className = 'quick';
    items.forEach(([label, fn]) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
      b.addEventListener('click', () => { add(esc(label), 'user'); fn(); });
      d.appendChild(b);
    });
    body.appendChild(d); body.scrollTop = body.scrollHeight;
  };

  const human = () => {
    const opts = [];
    if (hasTawk) opts.push(`<a href="#" data-tawk>Czat z konsultantem</a>`);
    opts.push(`<a href="tel:${CONFIG.telefon}">Zadzwoń: ${CONFIG.telefonTekst}</a>`);
    if (CONFIG.zastepca) opts.push(`<a href="tel:${CONFIG.zastepca.telefon}">${CONFIG.zastepca.imie}: ${CONFIG.zastepca.telefonTekst}</a>`);
    if (CONFIG.whatsapp) opts.push(`<a href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`);
    opts.push(`<a href="https://m.me/${CONFIG.messenger}" target="_blank" rel="noopener">Messenger</a>`);
    opts.push(`<a href="#zapytanie" data-close-chat>Formularz – odpowiemy z ofertą</a>`);
    add('Połączę Cię z nami. Wybierz wygodny sposób kontaktu:<br>' + opts.join('<br>') + '<br><small>Gdy kierowcy są w trasie, najpewniejszy jest formularz – zgłoszenie nie zginie.</small>');
  };

  const menu = () => quick([
    ['Ile to kosztuje?', () => answer('cena')],
    ['Wolny termin?', () => answer('rezerw')],
    ['Ile osób zabierzecie?', () => answer('ile osób')],
    ['Rozmowa z człowiekiem', human]
  ]);

  function answer(text) {
    const t = text.toLowerCase();
    if (/człowiek|konsultant|zadzwo|telefon|kontakt|rozmow/.test(t)) return human();
    const hit = CONFIG.wiedza
      .map(w => ({ w, score: w.k.filter(k => t.includes(k)).length }))
      .filter(x => x.score > 0).sort((a, b) => b.score - a.score)[0];
    if (hit) { add(hit.w.o); setTimeout(() => quick([['Mam inne pytanie', () => add('Śmiało, napisz poniżej.')], ['Rozmowa z człowiekiem', human]]), 250); }
    else { add('Nie znam jeszcze odpowiedzi na to pytanie. Przekażę je do biura:'); human(); }
    track('chat_question', { q: t.slice(0, 80) });
  }

  function open() {
    box.classList.add('open');
    if (!started) {
      started = true;
      add(`Dzień dobry! Jestem asystentem ${CONFIG.firma}. Odpowiem od razu na najczęstsze pytania, a w innych sprawach połączę Cię z biurem.`);
      menu();
    }
    setTimeout(() => input.focus(), 50);
  }
  const close = () => box.classList.remove('open');

  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open-chat]'); if (o) { e.preventDefault(); open(); return; }
    if (e.target.closest('[data-close-chat]')) close();
    if (e.target.closest('[data-tawk]')) { e.preventDefault(); close(); window.Tawk_API?.maximize?.(); }
  });
  $('#chatClose').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const t = input.value.trim(); if (!t) return;
    add(esc(t), 'user'); input.value = '';
    setTimeout(() => answer(t), 300);
  });

  // Tawk.to – ładowany, ale ukryty; otwiera się z poziomu asystenta
  if (hasTawk) {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_API.onLoad = () => window.Tawk_API.hideWidget();
    window.Tawk_API.onChatMinimized = () => window.Tawk_API.hideWidget();
    const s = document.createElement('script');
    s.async = true; s.src = `https://embed.tawk.to/${CONFIG.tawkPropertyId}/${CONFIG.tawkWidgetId}`; s.charset = 'UTF-8'; s.setAttribute('crossorigin', '*');
    document.head.appendChild(s);
  }
})();
