/* BUNAVIA e-ticket design. One file is used by the e-ticket page (eticket.html)
   and, copied in, by the email function (supabase/functions/send-eticket).
   Email-safe: tables and inline styles only. */
var BunaviaETicket = (function () {
  var L = {
    en: {
      dob: 'Date of birth', bagOrShort: 'or', bagInfShort: 'By airline rules', ticket: 'E-TICKET', price: 'Price', support: 'BUNAVIA Customer Service 24/7', dear: 'Dear', intro2: 'Thank you for flying with BUNAVIA. All times are local times.', dirOut: 'Outbound flight', dirRet: 'Return flight', colPax: 'Passengers', colBag: 'Baggage', onlineCi: 'Online check-in',
      title: 'E-ticket', test: 'TEST – this is not a valid ticket',
      confirmed: 'Booking confirmed – your ticket is issued', ref: 'BUNAVIA reference', pnr: 'Airline booking code', issued: 'Issued on',
      change: 'Connection in', layover: 'waiting time',
      bagTitle: 'Baggage allowance', bagHoldN: 'Checked bag', bagCabN: 'Cabin bag', perPax: 'per passenger', bagAcc: 'According to the fare', bagInfant: 'Infants: the airline’s baggage rules for infants apply.', bagNote: 'Sizes and weights are set by the airline and may vary slightly. Please check them on the airline’s website before you travel.', bagShort: { small: 'small bag', trolley: 'cabin bag {kg} kg', hold: 'checked bag {kg} kg' },
      tkt: 'Ticket number', seat: 'Seats', adult: 'Adult', child: 'Child', infant: 'Infant',
      byAirline: 'Issued by the airline', noSeat: 'At check-in',
      total: 'Total paid', paidWith: 'Paid with', card: 'Card', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Bank transfer', office: 'Paid at our office',
      help: 'Need help?', helpTxt: 'Customer support 24/7 by live chat, WhatsApp and phone. Office: Mon–Fri 09:00–17:00, Sat 09:00–14:00 (Kosovo time).',
      view: 'View and download your e-ticket',
      checkin: 'Online check-in and baggage rules', classes: { 'Economy': 'Economy', 'Premium economy': 'Premium economy', 'Business': 'Business', 'First class': 'First class' },
      legal: 'This e-ticket was issued by BUNAVIA L.L.C., Hysni Gashi 73, Floor 3, No. 19, 10000 Prishtina, Kosovo. Unique ID 812466648. The airline’s conditions of carriage apply.',
      subject: 'Your e-ticket', days: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    },
    de: {
      dob: 'Geburtsdatum', bagOrShort: 'oder', bagInfShort: 'Laut Airline', ticket: 'E-TICKET', price: 'Preis', support: 'BUNAVIA-Kundenservice 24/7', dear: 'Guten Tag', intro2: 'Vielen Dank, dass Sie mit BUNAVIA fliegen. Alle Zeiten sind Ortszeiten.', dirOut: 'Hinflug', dirRet: 'Rückflug', colPax: 'Passagiere', colBag: 'Gepäck', onlineCi: 'Online-Check-in',
      title: 'E-Ticket', test: 'TEST – dies ist kein gültiges Ticket',
      confirmed: 'Buchung bestätigt – Ihr Ticket ist ausgestellt', ref: 'BUNAVIA-Buchungsnummer', pnr: 'Buchungscode der Airline', issued: 'Ausgestellt am',
      change: 'Umsteigen in', layover: 'Wartezeit',
      bagTitle: 'Freigepäck', bagHoldN: 'Aufgabegepäck', bagCabN: 'Handgepäck', perPax: 'pro Passagier', bagAcc: 'Laut Tarif', bagInfant: 'Kleinkinder: Es gelten die Gepäckregeln der Airline für Kleinkinder.', bagNote: 'Maße und Gewichte legt die Airline fest; sie können leicht abweichen. Prüfen Sie sie vor der Reise auf der Website der Airline.', bagShort: { small: 'kleine Tasche', trolley: 'Handgepäck {kg} kg', hold: 'Aufgabegepäck {kg} kg' },
      tkt: 'Ticketnummer', seat: 'Sitzplätze', adult: 'Erwachsener', child: 'Kind', infant: 'Kleinkind',
      byAirline: 'Von der Airline ausgestellt', noSeat: 'Beim Check-in',
      total: 'Gesamtbetrag bezahlt', paidWith: 'Bezahlt mit', card: 'Karte', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Banküberweisung', office: 'Im Büro bezahlt',
      help: 'Brauchen Sie Hilfe?', helpTxt: 'Kundenservice rund um die Uhr per Live-Chat, WhatsApp und Telefon. Büro: Mo–Fr 09:00–17:00, Sa 09:00–14:00 (Ortszeit Kosovo).',
      view: 'E-Ticket ansehen und herunterladen',
      checkin: 'Online-Check-in und Gepäckregeln', classes: { 'Economy': 'Economy', 'Premium economy': 'Premium Economy', 'Business': 'Business', 'First class': 'First Class' },
      legal: 'Dieses E-Ticket wurde von BUNAVIA L.L.C., Hysni Gashi 73, 3. Stock, Nr. 19, 10000 Pristina, Kosovo, ausgestellt. Unternehmens-ID (Unique ID) 812466648. Es gelten die Beförderungsbedingungen der Airline.',
      subject: 'Ihr E-Ticket', days: ['So','Mo','Di','Mi','Do','Fr','Sa'], months: ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sep.','Okt.','Nov.','Dez.']
    },
    fr: {
      dob: 'Date de naissance', bagOrShort: 'ou', bagInfShort: 'Selon la compagnie', ticket: 'BILLET ÉLECTRONIQUE', price: 'Prix', support: 'Service client BUNAVIA 24 h/24, 7 j/7', dear: 'Bonjour', intro2: 'Merci de voyager avec BUNAVIA. Toutes les heures sont des heures locales.', dirOut: 'Vol aller', dirRet: 'Vol retour', colPax: 'Passagers', colBag: 'Bagages', onlineCi: 'Enregistrement en ligne',
      title: 'Billet électronique', test: 'TEST – ce billet n’est pas valable',
      confirmed: 'Réservation confirmée – votre billet est émis', ref: 'Référence BUNAVIA', pnr: 'Code de réservation de la compagnie', issued: 'Émis le',
      change: 'Correspondance à', layover: 'attente',
      bagTitle: 'Franchise bagages', bagHoldN: 'Bagage en soute', bagCabN: 'Bagage cabine', perPax: 'par passager', bagAcc: 'Selon le tarif', bagInfant: 'Bébés : les règles bagages de la compagnie pour les bébés s’appliquent.', bagNote: 'Les dimensions et poids sont fixés par la compagnie et peuvent varier légèrement. Vérifiez-les sur le site de la compagnie avant le voyage.', bagShort: { small: 'petit sac', trolley: 'bagage cabine {kg} kg', hold: 'bagage en soute {kg} kg' },
      tkt: 'Numéro de billet', seat: 'Sièges', adult: 'Adulte', child: 'Enfant', infant: 'Bébé',
      byAirline: 'Émis par la compagnie', noSeat: 'À l’enregistrement',
      total: 'Total payé', paidWith: 'Payé par', card: 'Carte', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Virement bancaire', office: 'Payé à notre agence',
      help: 'Besoin d’aide ?', helpTxt: 'Service client 24 h/24, 7 j/7 par chat en direct, WhatsApp et téléphone. Agence : du lundi au vendredi de 9 h à 17 h, le samedi de 9 h à 14 h (heure du Kosovo).',
      view: 'Voir et télécharger votre billet',
      checkin: 'Enregistrement en ligne et règles bagages', classes: { 'Economy': 'Économique', 'Premium economy': 'Premium économique', 'Business': 'Affaires', 'First class': 'Première' },
      legal: 'Ce billet électronique a été émis par BUNAVIA L.L.C., Hysni Gashi 73, 3e étage, n° 19, 10000 Pristina, Kosovo. Numéro d’identification unique (Unique ID) 812466648. Les conditions de transport de la compagnie s’appliquent.',
      subject: 'Votre billet électronique', days: ['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'], months: ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']
    },
    sq: {
      dob: 'Datëlindja', bagOrShort: 'ose', bagInfShort: 'Sipas kompanisë', ticket: 'BILETË ELEKTRONIKE', price: 'Çmimi', support: 'Shërbimi i klientit BUNAVIA 24/7', dear: 'I/E nderuar', intro2: 'Faleminderit që fluturoni me BUNAVIA. Të gjitha oraret janë sipas kohës lokale.', dirOut: 'Fluturimi i vajtjes', dirRet: 'Fluturimi i kthimit', colPax: 'Pasagjerët', colBag: 'Bagazhi', onlineCi: 'Check-in online',
      title: 'Biletë elektronike', test: 'TEST – kjo nuk është biletë e vlefshme',
      confirmed: 'Rezervimi u konfirmua – bileta juaj është lëshuar', ref: 'Referenca BUNAVIA', pnr: 'Kodi i rezervimit i kompanisë ajrore', issued: 'Lëshuar më',
      change: 'Ndalesë në', layover: 'pritje',
      bagTitle: 'Bagazhi i lejuar', bagHoldN: 'Bagazh i regjistruar', bagCabN: 'Bagazh dore', perPax: 'për pasagjer', bagAcc: 'Sipas tarifës', bagInfant: 'Foshnjat: vlejnë rregullat e kompanisë ajrore për bagazhin e foshnjave.', bagNote: 'Përmasat dhe peshat i cakton kompania ajrore dhe mund të ndryshojnë pak. Kontrollojini në faqen e kompanisë para udhëtimit.', bagShort: { small: 'çantë e vogël', trolley: 'bagazh dore {kg} kg', hold: 'bagazh i regjistruar {kg} kg' },
      tkt: 'Numri i biletës', seat: 'Ulëset', adult: 'I rritur', child: 'Fëmijë', infant: 'Foshnjë',
      byAirline: 'Lëshohet nga kompania ajrore', noSeat: 'Në check-in',
      total: 'Totali i paguar', paidWith: 'Paguar me', card: 'Kartelë', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Transfer bankar', office: 'Paguar në zyrë',
      help: 'Keni nevojë për ndihmë?', helpTxt: 'Mbështetje për klientët 24/7 përmes chat-it live, WhatsApp-it dhe telefonit. Zyra: e hënë–e premte 09:00–17:00, e shtunë 09:00–14:00 (ora e Kosovës).',
      view: 'Shikoni dhe shkarkoni biletën',
      checkin: 'Check-in online dhe rregullat e bagazhit', classes: { 'Economy': 'Ekonomike', 'Premium economy': 'Ekonomike premium', 'Business': 'Biznes', 'First class': 'Klasa e parë' },
      legal: 'Kjo biletë elektronike u lëshua nga BUNAVIA L.L.C., Hysni Gashi 73, Kati 3, Nr. 19, 10000 Prishtinë, Kosovë. Numri unik identifikues 812466648. Zbatohen kushtet e transportit të kompanisë ajrore.',
      subject: 'Bileta juaj elektronike', days: ['Die','Hën','Mar','Mër','Enj','Pre','Sht'], months: ['jan','shk','mar','pri','maj','qer','korr','gush','sht','tet','nën','dhj']
    }
  };
  // Official websites of the airlines we show (check-in and baggage rules are there)
  var SITES = { LX: 'swiss.com', WK: 'flyedelweiss.com', GM: 'chair.ch', U2: 'easyjet.com', LH: 'lufthansa.com', EW: 'eurowings.com', DE: 'condor.com', OS: 'austrian.com', TK: 'turkishairlines.com', PC: 'flypgs.com', EK: 'emirates.com', FZ: 'flydubai.com', W6: 'wizzair.com', FR: 'ryanair.com', AF: 'airfrance.com', KL: 'klm.com', BA: 'britishairways.com', JU: 'airserbia.com' };
  function site(fn) { var c = String(fn || '').split(' ')[0].toUpperCase(); return SITES[c] || ''; }
  var NAVY = '#0B1730', BLUE = '#1D6FD8', INK = '#0F1C2E', MUTED = '#5A6B80', LINE = '#E3E9F1', FONT = 'Roboto,Arial,Helvetica,sans-serif';

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lng(b, o) { var l = (o && o.lang) || (b && b.language) || 'en'; l = String(l).slice(0, 2); return L[l] ? l : 'en'; }
  function day(iso, t) {
    if (!iso) return '';
    var p = String(iso).slice(0, 10).split('-'); if (p.length < 3) return esc(iso);
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    return t.days[d.getUTCDay()] + ', ' + (+p[2]) + ' ' + t.months[+p[1] - 1] + ' ' + p[0];
  }
  function money(v) { var n = Math.round(Number(v || 0) * 100) / 100; return '€' + n.toFixed(n % 1 ? 2 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function mins(a, b) { var x = new Date(a.replace(' ', 'T') + ':00Z'), y = new Date(b.replace(' ', 'T') + ':00Z'); return Math.round((y - x) / 60000); }
  function hm(m) { return Math.floor(m / 60) + 'h ' + ('0' + (m % 60)).slice(-2) + 'm'; }
  function tickets(s) { return String(s || '').split(/[\n,;]+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function nameOf(p) { return (String(p.last || '').toUpperCase() + ' / ' + String(p.first || '').toUpperCase()).trim(); }

  // Older bookings did not save each flight. Build a simple list from what they have.
  function segments(trip) {
    if (trip.segments && trip.segments.length) return trip.segments;
    var f = String(trip.flights || '').split(/\s*\+\s*/).filter(Boolean);
    return [{ fn: f.join(' + '), a: trip.from, b: trip.to, ac: trip.from, bc: trip.to, dep: (trip.dep || '') + ' ' + (trip.time || ''), arr: '', dur: trip.duration || '', dir: 'out', al: trip.airline || '' }];
  }

  // What baggage each passenger has. New bookings save extras.bag; older ones only extras.baggage ('cabin' or 'checked').
  function bagInfo(ex) {
    var b = ex.bag || null;
    if (b) return { small: b.small_item === null ? null : b.small_item !== false, size: b.small_size || '', one: b.cabin === 'one',
      trolley: b.cabin === 'trolley' || b.cabin === 'added' || b.cabin === 'one' ? true : b.cabin === 'small' ? false : null, cabAdded: b.cabin === 'added', cabUnit: Number(b.cabin_per_pax_eur || 0),
      kg: 'cabin_kg' in b ? b.cabin_kg : 8, hold: b.checked === 'airline' ? 'unknown' : (b.checked || 'none'), hk: 'kg' in b ? b.kg : 23, unit: Number(b.per_pax_eur || 0) };
    return { small: true, trolley: null, kg: 8, hold: ex.baggage === 'checked' ? 'added' : 'unknown', hk: 23, unit: 0 };
  }
  function kgT(s, kg, plain) { return kg ? s.replace('{kg}', kg) : plain; }
  function bagLine(ex, t) {
    var g = bagInfo(ex), a = [];
    if (g.small) a.push(t.bagShort.small + (g.size ? ' ' + g.size : ''));
    if (g.trolley) a.push((g.one ? '/ ' : '') + kgT(t.bagShort.trolley, g.kg, t.bagCabN.toLowerCase()));
    if (g.hold === 'included' || g.hold === 'added') a.push(kgT(t.bagShort.hold, g.hk, t.bagHoldN.toLowerCase()));
    if (g.trolley === null && g.hold === 'unknown' && !g.small) return t.bagAcc;
    return a.join(' + ').replace(' + / ', ' / ') + (g.trolley === null || g.hold === 'unknown' ? ' · ' + t.bagAcc : '') + ' (' + t.perPax + ')';
  }
  // Layout like a classic travel-agency ticket: one page, white, flight boxes, one passenger table, notice, banner.
  function flightBox(s, t) {
    var dTime = String(s.dep || '').slice(11, 16), aTime = String(s.arr || '').slice(11, 16), plus = '';
    if (s.arr && s.dep && s.arr.slice(0, 10) !== s.dep.slice(0, 10)) {
      var dd = Math.round((Date.parse(s.arr.slice(0, 10)) - Date.parse(s.dep.slice(0, 10))) / 864e5); if (dd > 0) plus = '<sup style="color:#B42318;font-size:12px"> +' + dd + '</sup>';
    }
    var big = 'font:700 26px ' + FONT + ';color:' + INK + ';line-height:1.15', small = 'font:400 14px ' + FONT + ';color:#33475C;padding-top:4px';
    var dash = '<td valign="middle" style="padding:0"><div style="border-top:2px dashed #9FB3C8;height:0;font-size:0;line-height:0"></div></td>';
    return '<table class="et-fb" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF3FA;border-radius:8px;border-left:4px solid ' + BLUE + ';border-collapse:separate"><tr>' +
      '<td class="et-c1" width="25%" valign="top" style="padding:12px 14px"><div class="et-time" style="' + big + '">' + esc(dTime) + '</div><div style="' + small + '">' + esc(s.ac || s.a) + ' (' + esc(s.a) + ')</div></td>' +
      '<td class="et-c2" width="22%" valign="middle" style="padding:12px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' + dash +
        '<td width="34" align="center" valign="middle" style="font:400 22px/22px ' + FONT + ';color:' + BLUE + ';padding:0 6px;height:22px">✈</td>' + dash + '</tr></table></td>' +
      '<td class="et-c1" width="25%" valign="top" align="right" style="padding:12px 14px;text-align:right"><div class="et-time" style="' + big + '">' + esc(aTime) + plus + '</div><div style="' + small + '">' + esc(s.bc || s.b) + ' (' + esc(s.b) + ')</div></td>' +
      '<td class="et-c3" width="28%" valign="top" style="padding:12px 14px 12px 18px;border-left:1px solid #D5DEE9"><div class="et-time" style="' + big + ';white-space:nowrap">' + esc(s.fn) + '</div><div style="' + small + '">' + esc(s.al || '') + (s.dur ? ' · ' + esc(s.dur) : '') + '</div></td>' +
      '</tr></table>';
  }

  // Baggage of one passenger, one item per line (for the passenger table)
  function bagCell(ex, t) {
    var g = bagInfo(ex), a = [];
    if (g.small) a.push(t.bagShort.small + (g.size ? ' ' + g.size : ''));
    if (g.trolley) a.push((g.one ? t.bagOrShort + ' ' : '') + kgT(t.bagShort.trolley, g.kg, t.bagCabN.toLowerCase()));
    if (g.hold === 'included' || g.hold === 'added') a.push(kgT(t.bagShort.hold, g.hk, t.bagHoldN.toLowerCase()));
    if (!a.length) return '—';
    return a.map(function (x) { return esc(x.charAt(0).toUpperCase() + x.slice(1)); }).join('<span class="et-sep" style="display:none">, </span><br class="et-br">');
  }
  function dobTxt(d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(d || '')); return m ? m[3] + '.' + m[2] + '.' + m[1] : '—'; }

  function render(b, o) {
    o = o || {}; var l = lng(b, o), t = L[l], trip = b.trip || {}, segs = segments(trip), pax = b.passengers || [], tk = tickets(b.ticket_numbers);
    var ex = trip.extras || {}, seats = ex.seats || [], logo = o.logo || 'https://bunavia.com/eticket-logo.png', banner = o.banner || 'https://bunavia.com/eticket-banner.jpg';
    var cab = t.classes[trip.cabin] || trip.cabin || t.classes.Economy, lab = 'font:700 13px ' + FONT + ';color:' + INK + ';padding:2px 14px 2px 0;white-space:nowrap', val = 'font:400 13px ' + FONT + ';color:' + INK + ';padding:2px 0;white-space:nowrap';
    var h = '<style>@media (max-width:560px){.et-st{display:block!important;width:auto!important;text-align:left!important;padding:6px 0!important}' +
      '.et-c2{display:none!important}.et-c1,.et-c3{padding:10px 8px!important}.et-c3{border-left:0!important}.et-st{border-left:0!important}.et-time{font-size:18px!important}.et-h1{font-size:21px!important}.et-p tr{display:block!important;border-bottom:1px solid #E3E9F1;padding:8px 0}.et-p th{display:none!important}.et-p td{display:block!important;border-bottom:0!important;padding:2px 0!important;font-size:13px!important;white-space:normal!important}.et-lb{display:inline!important;color:#5A6B80}.et-br{display:none}.et-sep{display:inline!important}.et-hide{display:none!important}.et-wrap{padding:0!important}.et-in>tbody>tr>td{padding-left:14px!important;padding-right:14px!important}.et-fx td{white-space:normal!important;padding:2px 8px 2px 0!important;vertical-align:top}.et-fx td+td{padding:2px 0!important}.et-p td.et-i{display:inline-block!important;margin-right:16px}.et-fb,.et-fb>tbody,.et-fb>tbody>tr{display:block!important;width:100%!important}.et-fb td.et-c1{display:inline-block!important;width:50%!important;box-sizing:border-box;vertical-align:top}.et-fb td.et-c3{display:block!important;width:auto!important;border-top:1px solid #D5DEE9!important;padding:8px!important}.et-c3 .et-time{white-space:normal!important}}@media (max-width:380px){.et-h1{font-size:18px!important}.et-bdg{padding:4px 8px 4px 6px!important}.et-bdg img{width:26px!important;height:24px!important}.et-bdg span{font-size:13px!important;letter-spacing:.1em!important;margin-left:6px!important}}</style>';
    h += '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF2F7"><tr><td class="et-wrap" align="center" style="padding:24px 10px">';
    h += '<table class="et-in" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:720px;background:#ffffff;border-collapse:separate;border-radius:14px;overflow:hidden;border:1px solid #DCE5F0;font-family:' + FONT + '">';
    h += '<tr><td style="height:6px;line-height:6px;font-size:0;background:' + NAVY + ';background-image:linear-gradient(90deg,' + NAVY + ' 0%,' + BLUE + ' 60%,#F5A524 100%)">&nbsp;</td></tr>';
    if (o.test) h += '<tr><td style="background:#B42318;color:#ffffff;text-align:center;font:700 13px ' + FONT + ';letter-spacing:.08em;padding:8px">' + esc(t.test) + '</td></tr>';
    // title + logo
    h += '<tr><td style="padding:22px 28px 18px;background:#F3F7FC;border-bottom:1px solid #E3EAF3"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
      '<td class="et-h1" valign="middle" style="font:700 30px ' + FONT + ';color:' + INK + ';letter-spacing:.02em">' + esc(t.ticket) + '</td>' +
      '<td valign="middle" align="right"><span class="et-bdg" style="display:inline-block;white-space:nowrap;background:' + NAVY + ';border-radius:8px;padding:6px 12px 6px 8px"><img src="' + esc(logo) + '" width="34" height="32" alt="" style="display:inline-block;vertical-align:middle;border:0">' +
      '<span style="display:inline-block;vertical-align:middle;margin-left:8px;font:700 17px ' + FONT + ';letter-spacing:.14em;color:#ffffff">BUNAVIA</span></span></td></tr></table></td></tr>';
    // booking facts + customer service
    var facts = [[t.ref, '<b style="letter-spacing:.04em">' + esc(b.reference) + '</b>'], [t.pnr, '<b style="letter-spacing:.06em">' + esc(b.airline_pnr || '—') + '</b>'], [t.price, esc(money(b.total_eur)) + (t[b.payment_method] ? ' · ' + esc(t.paidWith) + ' ' + esc(t[b.payment_method]) : '')], [t.issued, esc(day(String(b.ticketed_at || '').slice(0, 10), t))]];
    h += '<tr><td style="padding:18px 28px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAFBFD;border:1px solid #E3EAF3;border-radius:10px;border-collapse:separate"><tr>' +
      '<td class="et-st" valign="top" width="62%" style="padding:12px 14px"><table class="et-fx" role="presentation" cellpadding="0" cellspacing="0">' + facts.map(function (f) { return '<tr><td style="' + lab + '">' + esc(f[0]) + ':</td><td style="' + val + '">' + f[1] + '</td></tr>'; }).join('') + '</table></td>' +
      '<td class="et-st" valign="top" width="38%" style="padding:12px 14px;border-left:1px dashed #C9D6E5;font:400 13px/1.6 ' + FONT + ';color:' + INK + '"><b>' + esc(t.support) + '</b><br>' +
        'Tel./WhatsApp <a href="tel:+38346100031" style="color:' + INK + ';text-decoration:none">+383 46 100 031</a><br>' +
        '<a href="mailto:info@bunavia.com" style="color:' + BLUE + ';text-decoration:none">info@bunavia.com</a></td>' +
      '</tr></table></td></tr>';
    // greeting
    var lead = pax[0] ? String((pax[0].first || '') + ' ' + (pax[0].last || '')).trim().toUpperCase() : '';
    h += '<tr><td style="padding:16px 28px 4px;font:400 14px/1.6 ' + FONT + ';color:' + INK + '">' + esc(t.dear) + (lead ? ' ' + esc(lead) : '') + ',<br>' + esc(t.intro2) + '</td></tr>';
    if (o.link) h += '<tr><td style="padding:10px 28px 0"><a href="' + esc(o.link) + '" style="display:inline-block;background:' + BLUE + ';color:#ffffff;text-decoration:none;font:700 14px ' + FONT + ';padding:10px 16px;border-radius:8px">' + esc(t.view) + '</a></td></tr>';
    // flights
    ['out', 'ret'].forEach(function (dir) {
      var list = segs.filter(function (s) { return (s.dir || 'out') === dir; }); if (!list.length) return;
      h += '<tr><td style="padding:20px 28px 6px;font:700 14px ' + FONT + ';color:' + INK + '">' + esc(dir === 'ret' ? t.dirRet : t.dirOut) + ': ' + esc(day(list[0].dep, t)) + ' (' + esc(cab) + ')</td></tr>';
      list.forEach(function (s, i) {
        h += '<tr><td style="padding:0 28px 6px">' + flightBox(s, t) + '</td></tr>';
        var n = list[i + 1];
        if (n && s.arr && n.dep) h += '<tr><td style="padding:0 28px 6px;font:400 13px ' + FONT + ';color:#8A5A00">⏱ ' + esc(t.change) + ' ' + esc(s.bc || s.b) + ' · ' + esc(hm(mins(s.arr, n.dep))) + ' ' + esc(t.layover) + '</td></tr>';
      });
    });
    // passengers
    var th = 'font:700 12px ' + FONT + ';color:#33475C;padding:9px 10px;text-align:left;background:#EEF3FA;text-transform:uppercase;letter-spacing:.03em', td = 'font:400 13px ' + FONT + ';color:' + INK + ';padding:9px 10px;vertical-align:top;border-bottom:1px solid ' + LINE;
    h += '<tr><td style="padding:12px 28px 0"><table class="et-p" role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
      '<th style="' + th + '">' + esc(t.colPax) + '</th><th style="' + th + '">' + esc(t.dob) + '</th><th style="' + th + '">' + esc(t.seat) + '</th><th style="' + th + '">' + esc(t.tkt) + '</th></tr>';
    pax.forEach(function (p, i) {
      var mine = seats.filter(function (s) { return s.pi === i || (s.pi == null && s.passenger && (s.passenger.toLowerCase() === ((p.first || '') + ' ' + (p.last || '')).trim().toLowerCase())); });
      var st = p.type === 'infant' ? '—' : (mine.length ? mine.map(function (s) { return '<span style="white-space:nowrap"><b>' + esc(s.seat) + '</b> <span style="color:' + MUTED + ';font-size:12px">' + esc(s.flight) + '</span></span>'; }).join('<br>') : '<span style="color:' + MUTED + '">' + esc(t.noSeat) + '</span>');
      h += '<tr><td style="' + td + '"><b>' + esc(String((p.last || '') + ' ' + (p.first || '')).trim().toUpperCase()) + '</b><div style="font-size:12px;color:' + MUTED + '">' + esc(t[p.type] || p.type || '') + '</div></td>' +
        '<td class="et-i" style="' + td + ';white-space:nowrap">' + '<span class="et-lb" style="display:none">' + esc(t.dob) + ': </span>' + esc(dobTxt(p.dob)) + '</td>' +
        '<td class="et-i" style="' + td + '">' + '<span class="et-lb" style="display:none">' + esc(t.seat) + ': </span>' + st + '</td>' +
        '<td style="' + td + ';white-space:nowrap">' + '<span class="et-lb" style="display:none">' + esc(t.tkt) + ': </span>' + (tk[i] ? '<b class="et-tk" style="letter-spacing:.03em">' + esc(tk[i]) + '</b>' : '<span style="color:' + MUTED + '">' + esc(t.byAirline) + '</span>') + '</td>' +
        '</tr>';
    });
    var hasInf = pax.some(function (p) { return p.type === 'infant'; });
    var bi = bagItems(ex, t);
    h += '</table><div style="font:400 13px/1.6 ' + FONT + ';color:' + INK + ';padding:12px 0 0"><b>' + esc(t.colBag) + ' ' + esc(t.perPax) + ':</b> ' + (bi.length ? bi.map(esc).join(' · ') : '—') + '</div>' +
      '<div style="font:400 12px/1.5 ' + FONT + ';color:' + MUTED + ';padding:4px 0 0">' + (hasInf ? esc(t.bagInfant) + ' ' : '') + esc(t.bagNote) + '</div></td></tr>';
    // online check-in links (one per airline)
    var seen = {}, ci = segs.map(function (s) { return site(s.fn); }).filter(function (x) { if (!x || seen[x]) return false; seen[x] = 1; return true; });
    if (ci.length) h += '<tr><td style="padding:10px 28px 0;font:400 13px ' + FONT + ';color:' + INK + '"><b>' + esc(t.onlineCi) + ':</b> ' + ci.map(function (x) { return '<a href="https://www.' + x + '" style="color:' + BLUE + ';text-decoration:none">' + esc(x) + '</a>'; }).join(' · ') + '</td></tr>';
    // bottom: the BUNAVIA logo only
    h += '<tr><td style="padding:22px 0 0"></td></tr><tr><td align="center" style="padding:20px 28px;background:#F3F7FC;border-top:1px solid #E3EAF3"><a href="https://bunavia.com" style="text-decoration:none"><span style="display:inline-block;white-space:nowrap;background:' + NAVY + ';border-radius:10px;padding:8px 16px 8px 10px"><img src="' + esc(logo) + '" width="40" height="38" alt="" style="display:inline-block;vertical-align:middle;border:0">' +
      '<span style="display:inline-block;vertical-align:middle;margin-left:10px;font:700 20px ' + FONT + ';letter-spacing:.16em;color:#ffffff">BUNAVIA</span></span></a></td></tr>';
    h += '</table></td></tr></table>';
    return h;
  }

  // Calendar file (.ics) with one event per flight. Times are the local times at the airports
  // (no time zone in the file), so the phone shows them as printed on the ticket.
  function ics(b, o) {
    var t = L[lng(b, o)], trip = b.trip || {}, segs = segments(trip).filter(function (s) { return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(String(s.dep || '')); });
    function dt(x) { return String(x).slice(0, 16).replace(/[-: ]/g, '').replace(/^(\d{8})(\d{4})$/, '$1T$200'); }
    function tx(x) { return String(x == null ? '' : x).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1'); }
    function plus(x, m) { var d = new Date(String(x).slice(0, 16).replace(' ', 'T') + ':00Z'); d.setUTCMinutes(d.getUTCMinutes() + m); return d.toISOString().slice(0, 16).replace('T', ' '); }
    var now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BUNAVIA//E-ticket//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    segs.forEach(function (s, i) {
      var end = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(String(s.arr || '')) && String(s.arr) > String(s.dep) ? s.arr : plus(s.dep, 120);
      var site = (function () { var c = String(s.fn || '').split(' ')[0].toUpperCase(); return SITES[c] || ''; })();
      out.push('BEGIN:VEVENT', 'UID:' + tx(b.reference) + '-' + i + '@bunavia.com', 'DTSTAMP:' + now,
        'DTSTART:' + dt(s.dep), 'DTEND:' + dt(end),
        'SUMMARY:' + tx('✈ ' + s.fn + ' ' + (s.ac || s.a) + ' → ' + (s.bc || s.b)),
        'LOCATION:' + tx((s.an || s.ac || s.a) + ' (' + s.a + ')'),
        'DESCRIPTION:' + tx(t.ref + ': ' + b.reference + (b.airline_pnr ? '\n' + t.pnr + ': ' + b.airline_pnr : '') + (site ? '\n' + t.checkin + ': https://www.' + site : '') + '\nBUNAVIA · +383 46 100 031 · info@bunavia.com'),
        'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:' + tx('✈ ' + s.fn), 'END:VALARM', 'END:VEVENT');
    });
    out.push('END:VCALENDAR');
    return segs.length ? out.join('\r\n') + '\r\n' : '';
  }

  function subject(b, o) { var t = L[lng(b, o)], trip = b.trip || {}; return (o && o.test ? '[TEST] ' : '') + t.subject + ' · ' + b.reference + ' · ' + (trip.from || '') + ' → ' + (trip.to || ''); }

  function text(b, o) {
    var t = L[lng(b, o)], trip = b.trip || {}, tk = tickets(b.ticket_numbers), out = [];
    out.push('BUNAVIA – ' + t.title, t.confirmed, '', t.ref + ': ' + b.reference, t.pnr + ': ' + (b.airline_pnr || '-'), '');
    segments(trip).forEach(function (s) { out.push((s.dir === 'ret' ? t.dirRet : t.dirOut) + ': ' + s.fn + ' ' + (s.ac || s.a) + ' (' + s.a + ') ' + s.dep + ' → ' + (s.bc || s.b) + ' (' + s.b + ') ' + (s.arr || '')); });
    out.push('', t.colPax + ':');
    (b.passengers || []).forEach(function (p, i) { out.push('- ' + nameOf(p) + (tk[i] ? ' · ' + t.tkt + ' ' + tk[i] : '')); });
    out.push('', t.bagTitle + ': ' + bagLine(trip.extras || {}, t));
    out.push('', t.total + ': ' + money(b.total_eur));
    if (o && o.link) out.push('', t.view + ': ' + o.link);
    out.push('', t.help + ' ' + t.helpTxt, 'Tel./WhatsApp +383 46 100 031 · info@bunavia.com');
    return out.join('\n');
  }

  // Sample booking for tests (clearly marked TEST when shown)
  function demo() {
    return {
      reference: 'BNVTEST26', airline_pnr: '6XK2PL', ticket_numbers: '724-2401234567, 724-2401234568, 724-2401234569',
      ticketed_at: '2026-11-25T09:30:00Z', total_eur: 693, payment_method: 'card', language: 'sq',
      passengers: [{ type: 'adult', first: 'Arta', last: 'Krasniqi', dob: '1988-03-02' }, { type: 'adult', first: 'Blerim', last: 'Krasniqi', dob: '1985-07-11' }, { type: 'child', first: 'Era', last: 'Krasniqi', dob: '2018-05-20' }],
      trip: {
        from: 'PRN', to: 'ZRH', trip: 'Return', dep: '2026-12-08', ret: '2026-12-15', cabin: 'Economy', fare_eur: 216,
        segments: [
          { fn: 'LX 1871', a: 'PRN', b: 'ZRH', ac: 'Prishtina', an: 'Prishtina International Adem Jashari', bc: 'Zurich', bn: 'Zurich Airport', al: 'Swiss', dep: '2026-12-08 06:20', arr: '2026-12-08 08:25', dur: '2h 05m', dir: 'out' },
          { fn: 'LH 1285', a: 'ZRH', b: 'MUC', ac: 'Zurich', an: 'Zurich Airport', bc: 'Munich', bn: 'Munich Airport', al: 'Lufthansa', dep: '2026-12-15 17:10', arr: '2026-12-15 18:05', dur: '0h 55m', dir: 'ret' },
          { fn: 'LH 1484', a: 'MUC', b: 'PRN', ac: 'Munich', an: 'Munich Airport', bc: 'Prishtina', bn: 'Prishtina International Adem Jashari', al: 'Lufthansa', dep: '2026-12-15 19:15', arr: '2026-12-15 21:05', dur: '1h 50m', dir: 'ret' }
        ],
        extras: { baggage: 'checked', bag_total_eur: 210, bag: { cabin: 'trolley', checked: 'added', kg: 23, per_pax_eur: 70, dirs: 2 }, seat_total_eur: 45, seats: [
          { flight: 'LX 1871', pi: 0, seat: '3A', eur: 15 }, { flight: 'LX 1871', pi: 1, seat: '3B', eur: 15 }, { flight: 'LX 1871', pi: 2, seat: '3C', eur: 15 }
        ] }
      }
    };
  }

  // Plain baggage items of one passenger (used by the PDF e-ticket)
  function bagItems(ex, t) {
    var g = bagInfo(ex), a = [];
    if (g.small) a.push(t.bagShort.small + (g.size ? ' ' + g.size : ''));
    if (g.trolley) a.push((g.one ? t.bagOrShort + ' ' : '') + kgT(t.bagShort.trolley, g.kg, t.bagCabN.toLowerCase()));
    if (g.hold === 'included' || g.hold === 'added') a.push(kgT(t.bagShort.hold, g.hk, t.bagHoldN.toLowerCase()));
    return a.map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1); });
  }
  return { render: render, subject: subject, text: text, demo: demo, site: site, bagLine: bagLine, ics: ics, langs: Object.keys(L),
    labels: function (b, o) { return L[lng(b, o)]; }, lang: lng, day: day, money: money, segments: segments, tickets: tickets, bagItems: bagItems, dobTxt: dobTxt, hm: hm, mins: mins };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = BunaviaETicket;
