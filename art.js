/* Services Amzil — drawn art (car, service icons, key, slots). See DESIGN.md « Illustration ».
   Every piece is inline SVG built from the same tokens, so it stays sharp and on-brand.
   Usage: <span data-art="car"></span>, <span data-art="icon" data-name="battery"></span> */
(function (global) {
  var n = 0;
  var C = {
    ink: '#0D1133', brand: '#2B3FE0', deep: '#1B28A3', tint: '#E7EAFF',
    sun: '#FFC83D', sunDeep: '#D99A00', rose: '#E5484D', white: '#FFFFFF', paper: '#F3EFE6'
  };

  /* Side view of a compact SUV, facing right, Majorelle livery stripe. */
  function car(opts) {
    opts = opts || {};
    var id = 'amz' + (n++);
    var label = opts.label || 'Voiture';
    return '' +
      '<svg class="car" viewBox="0 0 320 132" role="img" aria-label="' + label + '">' +
      '<defs>' +
        '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#EEF0F7"/><stop offset="1" stop-color="#C3C9DB"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="#4B56A8"/><stop offset="1" stop-color="#0D1133"/>' +
        '</linearGradient>' +
        '<radialGradient id="' + id + 'r" cx=".4" cy=".35" r=".7">' +
          '<stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#8E96B0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<ellipse cx="164" cy="125" rx="142" ry="6" fill="' + C.ink + '" opacity=".28"/>' +
      '<path fill="url(#' + id + 'b)" stroke="#A9B0C6" stroke-width="1" d="M20 96C20 82 28 74 44 72L70 70L98 42C101 38 106 36 112 36L206 34C214 34 220 36 226 41L258 66L292 72C302 74 306 82 306 92L306 98C306 102 303 104 299 104L28 104C23 104 20 101 20 96Z"/>' +
      '<path d="M84 66L104 44C106 42 108 41 112 41L152 40L152 66Z" fill="url(#' + id + 'w)"/>' +
      '<path d="M160 40L204 39C210 39 214 41 218 44L242 66L160 66Z" fill="url(#' + id + 'w)"/>' +
      '<path d="M170 41L186 41L170 64L160 64Z" fill="#FFFFFF" opacity=".22"/>' +
      '<path d="M112 42L124 42L104 64L94 64Z" fill="#FFFFFF" opacity=".18"/>' +
      '<path d="M40 90L298 90" stroke="' + C.brand + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M156 68L156 100M246 68L248 100M92 72L94 100" stroke="#AEB5CA" stroke-width="1.4" fill="none"/>' +
      '<rect x="164" y="74" width="12" height="3.5" rx="1.75" fill="#8E96B0"/>' +
      '<rect x="252" y="74" width="12" height="3.5" rx="1.75" fill="#8E96B0"/>' +
      '<path d="M234 58L246 56L248 63L236 64Z" fill="' + C.ink + '"/>' +
      '<path d="M289 74L302 77C304.5 78 305.5 80 305.5 83L291 82Z" fill="' + C.sun + '"/>' +
      '<rect x="21" y="74" width="7" height="11" rx="3" fill="' + C.rose + '"/>' +
      wheel(78, id) + wheel(252, id) +
      '</svg>';
  }
  function wheel(cx, id) {
    var spokes = '';
    for (var i = 0; i < 5; i++) {
      var a = i * 72 * Math.PI / 180;
      spokes += '<path d="M' + cx + ' 104L' + (cx + Math.cos(a) * 11).toFixed(1) + ' ' + (104 + Math.sin(a) * 11).toFixed(1) + '"/>';
    }
    return '' +
      '<circle cx="' + cx + '" cy="102" r="27" fill="' + C.ink + '"/>' +
      '<g class="wheel" style="transform-origin:' + cx + 'px 104px">' +
        '<circle cx="' + cx + '" cy="104" r="21" fill="#1E2350"/>' +
        '<circle cx="' + cx + '" cy="104" r="13" fill="url(#' + id + 'r)"/>' +
        '<g stroke="#5D6585" stroke-width="2.4" stroke-linecap="round">' + spokes + '</g>' +
        '<circle cx="' + cx + '" cy="104" r="3.2" fill="' + C.brand + '"/>' +
      '</g>';
  }

  /* Service icons: 48 grid, ink outline, Majorelle fill, one saffron detail. */
  var S = 'fill="none" stroke="' + C.ink + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    visite:
      '<rect x="11" y="8" width="26" height="34" rx="5" fill="' + C.tint + '" ' + S + '/>' +
      '<rect x="18" y="5" width="12" height="7" rx="2.5" fill="' + C.sun + '" ' + S + '/>' +
      '<path d="M17 26l5 5 9-11" stroke="' + C.brand + '" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    battery:
      '<rect x="7" y="14" width="34" height="26" rx="5" fill="' + C.tint + '" ' + S + '/>' +
      '<path d="M13 14v-4h7v4M28 14v-4h7v4" ' + S + '/>' +
      '<path d="M26 18l-6 10h7l-5 9" stroke="' + C.brand + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="35" cy="22" r="2.5" fill="' + C.sun + '"/>',
    brakes:
      '<circle cx="22" cy="26" r="15" fill="' + C.tint + '" ' + S + '/>' +
      '<circle cx="22" cy="26" r="5" fill="' + C.brand + '"/>' +
      '<g fill="' + C.ink + '"><circle cx="22" cy="15.5" r="1.6"/><circle cx="32" cy="23" r="1.6"/><circle cx="28" cy="35" r="1.6"/><circle cx="15.5" cy="34.5" r="1.6"/><circle cx="12" cy="22" r="1.6"/></g>' +
      '<path d="M33 10c5 3 8 8 8 14v6h-6v-5c0-4-2-7-5-9z" fill="' + C.sun + '" ' + S + '/>',
    wipers:
      '<path d="M5 34C10 18 38 18 43 34Z" fill="' + C.tint + '" ' + S + '/>' +
      '<path d="M24 34L13 19" stroke="' + C.brand + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M24 34L36 21" stroke="' + C.ink + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="24" cy="34" r="3" fill="' + C.sun + '" ' + S + '/>',
    glass:
      '<path d="M8 36L12 14C12.5 12 14 11 16 11H32C34 11 35.5 12 36 14L40 36Z" fill="' + C.tint + '" ' + S + '/>' +
      '<path d="M26 18l-3 6 5 2-4 7M23 24l-6-2M28 26l5 3" stroke="' + C.brand + '" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="23" cy="24" r="2.6" fill="' + C.sun + '"/>',
    reminders:
      '<rect x="7" y="11" width="34" height="30" rx="6" fill="' + C.tint + '" ' + S + '/>' +
      '<path d="M7 20h34" ' + S + '/><path d="M16 7v8M32 7v8" ' + S + '/>' +
      '<rect x="14" y="25" width="8" height="8" rx="2" fill="' + C.brand + '"/>' +
      '<circle cx="31" cy="29" r="4" fill="' + C.sun + '" ' + S + '/>'
  };
  function icon(name) {
    return '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">' + (ICONS[name] || ICONS.visite) + '</svg>';
  }

  /* Time-of-day glyphs for the slot picker. */
  var SLOTS = {
    matin:
      '<path d="M8 32h32" ' + S + '/>' +
      '<path d="M15 32a9 9 0 0 1 18 0Z" fill="' + C.sun + '" ' + S + '/>' +
      '<path d="M24 12v5M11 19l3 3M37 19l-3 3" ' + S + '/>',
    aprem:
      '<circle cx="24" cy="24" r="8" fill="' + C.sun + '" ' + S + '/>' +
      '<path d="M24 7v4M24 37v4M7 24h4M37 24h4M12 12l3 3M33 33l3 3M36 12l-3 3M15 33l-3 3" ' + S + '/>',
    soir:
      '<path d="M8 33h32" ' + S + '/>' +
      '<path d="M16 33a8 8 0 0 1 16 0Z" fill="#FF9F43" ' + S + '/>' +
      '<path d="M31 9a7 7 0 1 0 8 9 6 6 0 0 1-8-9Z" fill="' + C.tint + '" ' + S + '/>'
  };
  function slot(name) {
    return '<svg class="icon" viewBox="0 0 48 48" aria-hidden="true">' + (SLOTS[name] || '') + '</svg>';
  }

  /* The key handover: a car key on a Majorelle leather tag stamped with the plate. */
  function key() {
    return '' +
      '<svg class="keytag" viewBox="0 0 120 200" aria-hidden="true">' +
        '<circle cx="60" cy="16" r="11" fill="none" stroke="' + C.sun + '" stroke-width="5"/>' +
        '<path d="M60 27v10" stroke="' + C.sun + '" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="22" y="36" width="76" height="98" rx="18" fill="#FFFFFF"/>' +
        '<rect x="22" y="36" width="76" height="98" rx="18" fill="none" stroke="' + C.ink + '" stroke-width="3"/>' +
        '<circle cx="60" cy="50" r="5" fill="' + C.paper + '" stroke="' + C.ink + '" stroke-width="3"/>' +
        '<rect x="32" y="68" width="56" height="26" rx="5" fill="#FFFFFF" stroke="' + C.ink + '" stroke-width="3"/>' +
        '<text x="60" y="87" text-anchor="middle" font-family="Gabarito, sans-serif" font-weight="800" font-size="15" fill="' + C.ink + '">AMZIL</text>' +
        '<rect x="34" y="104" width="52" height="16" rx="8" fill="' + C.brand + '"/>' +
        '<path d="M50 134v40l8 8 8-8v-6h-6v-6h6v-6h-6v-22" fill="#C9CEDD" stroke="' + C.ink + '" stroke-width="3" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function hydrate(root) {
    (root || document).querySelectorAll('[data-art]').forEach(function (el) {
      if (el.getAttribute('data-drawn')) return;
      var kind = el.getAttribute('data-art');
      var name = el.getAttribute('data-name');
      el.innerHTML = kind === 'car' ? car({ label: el.getAttribute('data-label') || 'Voiture' })
        : kind === 'icon' ? icon(name)
        : kind === 'slot' ? slot(name)
        : kind === 'key' ? key() : '';
      el.setAttribute('data-drawn', '1');
    });
  }

  document.addEventListener('DOMContentLoaded', function () { hydrate(); });
  global.AmzilArt = { car: car, icon: icon, slot: slot, key: key, hydrate: hydrate };
})(window);
