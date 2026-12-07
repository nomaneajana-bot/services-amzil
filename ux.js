(function (global) {
  var toastTimer = null;
  var hideTimer = null;
  var BOOKING_KEY = 'amzil.booking';

  var TOAST_CLASS =
    'fixed bottom-24 left-1/2 z-50 max-w-[20rem] -translate-x-1/2 rounded-2xl bg-slate-950 px-4 py-2.5 text-center text-[13px] font-medium leading-snug text-white shadow-lg transition-all duration-200 opacity-0 translate-y-2 pointer-events-none';

  function ensureToast() {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('p');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.className = TOAST_CLASS;
      el.hidden = true;
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(message, ms) {
    var el = ensureToast();
    clearTimeout(toastTimer);
    clearTimeout(hideTimer);
    el.textContent = message;
    el.hidden = false;
    el.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');
    el.classList.add('opacity-100', 'translate-y-0');
    toastTimer = setTimeout(function () {
      el.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
      el.classList.remove('opacity-100', 'translate-y-0');
      hideTimer = setTimeout(function () {
        el.hidden = true;
      }, 200);
    }, ms || 2600);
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

  global.AmzilUX = {
    showToast: showToast,
    saveBooking: saveBooking,
    loadBooking: loadBooking
  };
})(window);
