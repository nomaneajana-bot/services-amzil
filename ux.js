(function (global) {
  var toastTimer = null;
  var BOOKING_KEY = 'amzil.booking';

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

  function saveBooking(service, price) {
    try {
      sessionStorage.setItem(
        BOOKING_KEY,
        JSON.stringify({ service: service, price: price, ts: Date.now() })
      );
    } catch (e) {}
  }

  function loadBooking() {
    try {
      var raw = sessionStorage.getItem(BOOKING_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  /* Client-facing names for the booking ids sent to WhatsApp. */
  var LABELS = {
    'Visite Technique VIP': 'Visite technique',
    'Remplacement Batterie': 'Batterie',
    'Plaquettes de frein': 'Plaquettes de frein',
    "Balais d'essuie-glaces": 'Essuie-glaces',
    'Vitrage & Pare-brise': 'Pare-brise & vitrage',
    'Veille Vignette & Échéances': 'Veille des échéances'
  };
  function labelFor(service) { return LABELS[service] || service; }

  /* Error state: offline banner, shared by every screen. */
  function setupOffline() {
    var banner = document.createElement('div');
    banner.className = 'banner-offline';
    banner.setAttribute('role', 'alert');
    banner.innerHTML =
      '<span class="material-symbols-outlined" aria-hidden="true">cloud_off</span>' +
      '<span>Hors ligne. On garde la mission à jour, elle se rafraîchit dès le retour du réseau.</span>';
    document.body.appendChild(banner);
    function sync() { banner.classList.toggle('is-on', navigator.onLine === false); }
    global.addEventListener('online', function () {
      sync();
      showToast('Réseau retrouvé. Tout est à jour.');
    });
    global.addEventListener('offline', sync);
    sync();
  }

  document.addEventListener('DOMContentLoaded', setupOffline);

  global.AmzilUX = {
    showToast: showToast,
    saveBooking: saveBooking,
    loadBooking: loadBooking,
    labelFor: labelFor
  };
})(window);
