(function (global) {
  /* ------------------------------------------------------------------
     PILOT CONFIG — the only place contact details live.
     whatsapp: international format, digits only (no +, no spaces).
     ------------------------------------------------------------------ */
  var CONFIG = {
    whatsapp: '212600000000',          // TODO: Amzil's real WhatsApp number
    phone: '+212522000000',            // TODO: Amzil's real phone number
    phoneDisplay: '05 22 00 00 00'     // how the phone number is written in the app
  };

  var toastTimer = null;
  var BOOKING_KEY = 'amzil.booking';
  var PROFILE_KEY = 'amzil.profile';
  var REQUESTS_KEY = 'amzil.requests';

  /* ---------- Toast ---------- */
  function ensureToast() {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('p');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.className = 'toast' + (el.classList.contains('is-on') ? ' is-on' : '');
    return el;
  }

  function showToast(message, ms) {
    var el = ensureToast();
    clearTimeout(toastTimer);
    el.textContent = message;
    requestAnimationFrame(function () { el.classList.add('is-on'); });
    toastTimer = setTimeout(function () {
      el.classList.remove('is-on');
    }, ms || 2800);
  }

  /* ---------- Storage ---------- */
  function readJSON(store, key, fallback) {
    try {
      var raw = store.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeJSON(store, key, value) {
    try { store.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function saveBooking(service, price) {
    writeJSON(sessionStorage, BOOKING_KEY, { service: service, price: price, ts: Date.now() });
  }
  function loadBooking() { return readJSON(sessionStorage, BOOKING_KEY, null); }

  function loadProfile() { return readJSON(localStorage, PROFILE_KEY, null); }
  function saveProfile(profile) { writeJSON(localStorage, PROFILE_KEY, profile); }

  function loadRequests() { return readJSON(localStorage, REQUESTS_KEY, []); }
  function addRequest(req) {
    var list = loadRequests();
    list.unshift(req);
    writeJSON(localStorage, REQUESTS_KEY, list.slice(0, 20));
  }
  function removeRequest(ref) {
    writeJSON(localStorage, REQUESTS_KEY, loadRequests().filter(function (r) { return r.ref !== ref; }));
  }

  /* ---------- Labels and formatting ---------- */
  var LABELS = {
    'Visite Technique VIP': 'Visite technique',
    'Remplacement Batterie': 'SOS batterie',
    'Plaquettes de frein': 'Freins',
    "Balais d'essuie-glaces": 'Essuie-glaces',
    'Vitrage & Pare-brise': 'Pare-brise & vitrage',
    'Veille Vignette & Échéances': 'Veille des échéances'
  };
  function labelFor(service) { return LABELS[service] || service; }

  var ICONS = {
    'Visite Technique VIP': 'visite',
    'Remplacement Batterie': 'battery',
    'Plaquettes de frein': 'brakes',
    "Balais d'essuie-glaces": 'wipers',
    'Vitrage & Pare-brise': 'glass',
    'Veille Vignette & Échéances': 'reminders'
  };
  function iconFor(service) { return ICONS[service] || 'visite'; }

  /* Three ways to ask Amzil for help:
     visite = book a slot at a fixed price; sos = the car won't start, come now;
     devis = tell us the car and when, we reply with a price before coming. */
  var FLOWS = {
    'Visite Technique VIP': 'visite',
    'Remplacement Batterie': 'sos',
    'Plaquettes de frein': 'devis',
    'Vitrage & Pare-brise': 'devis'
  };
  function flowFor(service) { return FLOWS[service] || 'visite'; }
  function whenText(req) {
    return (req.flow === 'sos') ? 'dès que possible' : formatSlot(req);
  }

  var SLOTS = {
    matin: 'matin (8h–12h)',
    aprem: 'après-midi (12h–16h)',
    soir: 'fin de journée (16h–19h)'
  };
  function formatDay(iso) {
    if (!iso) return '';
    var d = new Date(iso + 'T12:00:00');
    var today = new Date(); today.setHours(12, 0, 0, 0);
    var diff = Math.round((d - today) / 86400000);
    if (diff === 0) return "aujourd'hui";
    if (diff === 1) return 'demain';
    return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  function formatSlot(req) {
    return formatDay(req.day) + ', ' + (SLOTS[req.slot] || req.slot);
  }

  /* Keep Moroccan plates in reading order (Arabic letter between digits). */
  function plate(text) {
    return (text || '').replace(/([\u0600-\u06FF]+)/g, '\u200E$1\u200E');
  }

  function waLink(text) {
    return 'https://wa.me/' + CONFIG.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  /* ---------- Contact links: data-contact="tel" | "wa", data-contact-label ---------- */
  function wireContacts() {
    document.querySelectorAll('[data-contact="tel"]').forEach(function (a) { a.href = 'tel:' + CONFIG.phone; });
    document.querySelectorAll('[data-contact="wa"]').forEach(function (a) {
      a.href = waLink(a.getAttribute('data-wa-text') || '');
    });
    document.querySelectorAll('[data-contact-label]').forEach(function (el) { el.textContent = CONFIG.phoneDisplay; });
  }

  /* ---------- Error state: offline banner, shared by every screen ---------- */
  function setupOffline() {
    var banner = document.createElement('div');
    banner.className = 'banner-offline';
    banner.setAttribute('role', 'alert');
    banner.innerHTML =
      '<span class="material-symbols-outlined ms" aria-hidden="true">cloud_off</span>' +
      '<span>Hors ligne. Votre demande partira dès le retour du réseau, rien n\'est perdu.</span>';
    document.body.appendChild(banner);
    function sync() { banner.classList.toggle('is-on', navigator.onLine === false); }
    global.addEventListener('online', function () {
      sync();
      showToast('Réseau retrouvé.');
    });
    global.addEventListener('offline', sync);
    sync();
  }

  document.addEventListener('DOMContentLoaded', function () {
    wireContacts();
    setupOffline();
  });

  global.AmzilUX = {
    config: CONFIG,
    showToast: showToast,
    saveBooking: saveBooking,
    loadBooking: loadBooking,
    loadProfile: loadProfile,
    saveProfile: saveProfile,
    loadRequests: loadRequests,
    addRequest: addRequest,
    removeRequest: removeRequest,
    labelFor: labelFor,
    iconFor: iconFor,
    flowFor: flowFor,
    whenText: whenText,
    formatDay: formatDay,
    formatSlot: formatSlot,
    waLink: waLink,
    plate: plate
  };
})(window);
