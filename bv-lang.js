/* BUNAVIA: which language to open a page in, when the visitor has not chosen one.
   Order: 1) the visitor's own choice (saved), 2) ?lang= in the link, 3) a phone/browser set to Albanian,
   4) the country, read from the device time zone (no IP lookup, nothing is sent anywhere), 5) browser language, 6) English.
   bvPickLang(['en','de',...]) returns one of the given languages. */
(function () {
  var TZ = {
    'Europe/Berlin': 'de', 'Europe/Vienna': 'de', 'Europe/Zurich': 'de', 'Europe/Vaduz': 'de', 'Europe/Busingen': 'de',
    'Europe/Paris': 'fr', 'Europe/Monaco': 'fr', 'Europe/Brussels': 'fr', 'Europe/Luxembourg': 'fr',
    'Europe/Belgrade': 'sq', 'Europe/Tirane': 'sq', 'Europe/Skopje': 'sq',
    'Europe/London': 'en', 'Europe/Dublin': 'en'
  };
  var TWO = /Zurich|Brussels|Luxembourg/; // countries with German and French: a de/fr browser decides
  window.bvPickLang = function (ok) {
    function has(l) { return ok.indexOf(l) >= 0; }
    var s = null; try { s = localStorage.getItem('bv_lang'); } catch (e) {}
    var q = (location.search.match(/[?&]lang=([a-z]{2})(&|$)/) || [])[1];
    if (q && has(q)) return q;
    if (s && has(s)) return s;
    if (s === 'fr' && !has('fr')) return 'en';
    var n = (navigator.language || '').slice(0, 2).toLowerCase(), tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (n === 'sq' && has('sq')) return 'sq';
    var c = TZ[tz];
    if (c && TWO.test(tz) && (n === 'de' || n === 'fr') && has(n)) return n;
    if (c && has(c)) return c;
    if (has(n)) return n;
    return has('en') ? 'en' : ok[0];
  };
})();
