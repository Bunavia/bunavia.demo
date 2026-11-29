/* BUNAVIA e-ticket design. One file is used by the e-ticket page (eticket.html)
   and, copied in, by the email function (supabase/functions/send-eticket).
   Email-safe: tables and inline styles only. */
var BunaviaETicket = (function () {
  var L = {
    en: {
      ticket: 'E-TICKET', price: 'Price', support: 'BUNAVIA Customer Service 24/7', dear: 'Dear', intro2: 'Thank you for flying with BUNAVIA. All times are local times.', wish: 'BUNAVIA wishes you a pleasant flight.', dirOut: 'Outbound flight', dirRet: 'Return flight', colPax: 'Passengers', colBag: 'Baggage', notice: 'Important notice', noticeTxt: 'Changes to the booking cost extra fees and any fare difference, according to the airline’s fare rules. Tickets cannot be transferred to another person. Bring a valid passport or ID card; the name must match this ticket. The conditions of BUNAVIA and of the airline apply.', onlineCi: 'Online check-in',
      title: 'E-ticket', receipt: 'Itinerary receipt', test: 'TEST – this is not a valid ticket',
      confirmed: 'Booking confirmed – your ticket is issued', ref: 'BUNAVIA reference', pnr: 'Airline booking code', issued: 'Issued on',
      hello: 'Hello', intro: 'Thank you for booking with BUNAVIA. Your ticket is issued. Please keep this e-ticket with you when you travel.',
      out: 'Outbound', ret: 'Return', flight: 'Flight', leg: 'Flight', dur: 'Duration', direct: 'Direct', change: 'Change in', layover: 'waiting time',
      bagTitle: 'Baggage allowance', bagSub: 'Per passenger (adults and children), on every flight of this booking.', bagSmall: 'Small bag under the seat', bagTrolley: 'Cabin bag up to {kg} kg', bagHold: 'Checked bag up to {kg} kg', bagHoldN: 'Checked bag', bagCabN: 'Cabin bag', bagOr: 'Instead of the small bag', inc: 'Included', notInc: 'Not included', incFare: 'Included in the fare', added: 'Added · {p} per passenger', perPax: 'per passenger', bagAcc: 'According to the fare', bagInfant: 'Infants: the airline’s baggage rules for infants apply.', bagNote: 'Sizes and weights are set by the airline and can differ slightly. Check them on the airline website before you travel.', bagShort: { small: 'small bag', trolley: 'cabin bag {kg} kg', hold: 'checked bag {kg} kg' },
      cabin: 'Cabin', bag: 'Baggage', bagCabin: 'As included in the fare', bagChecked: '1 checked bag (23 kg) per passenger',
      pax: 'Passengers', name: 'Name', type: 'Type', tkt: 'Ticket number', seat: 'Seats', adult: 'Adult', child: 'Child', infant: 'Infant',
      byAirline: 'Issued by the airline', noSeat: 'At check-in',
      pay: 'Payment', fare: 'Flight fare', seats: 'Seats', bags: 'Checked bags', cabs: 'Cabin bags', total: 'Total paid', paidWith: 'Paid with', card: 'Card', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Bank transfer', office: 'Paid at our office',
      info: 'Before you fly',
      i1: 'Check in online on the airline website 24 to 48 hours before departure. Use the airline booking code above.',
      i2: 'Be at the airport at least 2 hours before departure, or 3 hours for long-haul flights.',
      i3: 'Bring a valid passport or ID card. The name must match the name on this ticket.',
      i4: 'Baggage rules, check-in times and terminals are set by the airline. Check them before you travel.',
      help: 'Need help?', helpTxt: 'Customer support 24/7 by live chat, WhatsApp and phone. Office: Mon–Fri 09:00–17:00, Sat 09:00–14:00 (Kosovo time).',
      view: 'View and download your e-ticket', print: 'Print or save as PDF',
      checkin: 'Online check-in and baggage rules', opBy: 'Airline', classes: { 'Economy': 'Economy', 'Premium economy': 'Premium economy', 'Business': 'Business', 'First class': 'First class' },
      legal: 'This e-ticket was issued by BUNAVIA L.L.C., Hysni Gashi 73, Floor 3, No. 19, 10000 Prishtina, Kosovo. Unique ID 812466648. The airline’s conditions of carriage apply.',
      subject: 'Your e-ticket', days: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    },
    de: {
      ticket: 'E-TICKET', price: 'Preis', support: 'BUNAVIA Kundenservice 24/7', dear: 'Guten Tag', intro2: 'Vielen Dank, dass Sie mit BUNAVIA fliegen. Alle Zeiten sind Ortszeiten.', wish: 'BUNAVIA wünscht Ihnen einen angenehmen Flug.', dirOut: 'Hinflug', dirRet: 'Rückflug', colPax: 'Passagiere', colBag: 'Gepäck', notice: 'Wichtiger Hinweis', noticeTxt: 'Änderungen der Buchung kosten Gebühren und eine allfällige Tarifdifferenz, gemäß den Tarifregeln der Airline. Tickets sind nicht auf andere Personen übertragbar. Nehmen Sie einen gültigen Reisepass oder Ausweis mit; der Name muss mit diesem Ticket übereinstimmen. Es gelten die Bedingungen von BUNAVIA und der Airline.', onlineCi: 'Online-Check-in',
      title: 'E-Ticket', receipt: 'Reisebestätigung', test: 'TEST – dies ist kein gültiges Ticket',
      confirmed: 'Buchung bestätigt – Ihr Ticket ist ausgestellt', ref: 'BUNAVIA-Buchungsnummer', pnr: 'Buchungscode der Airline', issued: 'Ausgestellt am',
      hello: 'Hallo', intro: 'Vielen Dank für Ihre Buchung bei BUNAVIA. Ihr Ticket ist ausgestellt. Bitte führen Sie dieses E-Ticket auf Ihrer Reise mit.',
      out: 'Hinflug', ret: 'Rückflug', flight: 'Flug', leg: 'Flug', dur: 'Dauer', direct: 'Direkt', change: 'Umsteigen in', layover: 'Wartezeit',
      bagTitle: 'Freigepäck', bagSub: 'Pro Passagier (Erwachsene und Kinder), auf jedem Flug dieser Buchung.', bagSmall: 'Kleine Tasche unter dem Sitz', bagTrolley: 'Handgepäck bis {kg} kg', bagHold: 'Aufgabegepäck bis {kg} kg', bagHoldN: 'Aufgabegepäck', bagCabN: 'Handgepäck', bagOr: 'Statt der kleinen Tasche', inc: 'Inklusive', notInc: 'Nicht inklusive', incFare: 'Im Tarif inklusive', added: 'Hinzugebucht · {p} pro Passagier', perPax: 'pro Passagier', bagAcc: 'Laut Tarif', bagInfant: 'Babys: Es gelten die Gepäckregeln der Airline für Babys.', bagNote: 'Maße und Gewichte legt die Airline fest; sie können leicht abweichen. Prüfen Sie sie vor der Reise auf der Website der Airline.', bagShort: { small: 'kleine Tasche', trolley: 'Handgepäck {kg} kg', hold: 'Aufgabegepäck {kg} kg' },
      cabin: 'Klasse', bag: 'Gepäck', bagCabin: 'Wie im Tarif enthalten', bagChecked: '1 Aufgabegepäck (23 kg) pro Passagier',
      pax: 'Passagiere', name: 'Name', type: 'Art', tkt: 'Ticketnummer', seat: 'Sitzplätze', adult: 'Erwachsener', child: 'Kind', infant: 'Kleinkind',
      byAirline: 'Von der Airline ausgestellt', noSeat: 'Beim Check-in',
      pay: 'Zahlung', fare: 'Flugpreis', seats: 'Sitzplätze', bags: 'Aufgabegepäck', cabs: 'Handgepäck', total: 'Bezahlt gesamt', paidWith: 'Bezahlt mit', card: 'Karte', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Banküberweisung', office: 'Im Büro bezahlt',
      info: 'Vor dem Abflug',
      i1: 'Checken Sie 24 bis 48 Stunden vor Abflug online auf der Website der Airline ein. Verwenden Sie den Buchungscode der Airline oben.',
      i2: 'Seien Sie mindestens 2 Stunden vor Abflug am Flughafen, bei Langstreckenflügen 3 Stunden.',
      i3: 'Nehmen Sie einen gültigen Reisepass oder Ausweis mit. Der Name muss mit dem Namen auf diesem Ticket übereinstimmen.',
      i4: 'Gepäckregeln, Check-in-Zeiten und Terminals legt die Airline fest. Prüfen Sie diese vor der Reise.',
      help: 'Brauchen Sie Hilfe?', helpTxt: 'Kundenservice rund um die Uhr per Live-Chat, WhatsApp und Telefon. Büro: Mo–Fr 09:00–17:00, Sa 09:00–14:00 (Ortszeit Kosovo).',
      view: 'E-Ticket ansehen und herunterladen', print: 'Drucken oder als PDF speichern',
      checkin: 'Online-Check-in und Gepäckregeln', opBy: 'Airline', classes: { 'Economy': 'Economy', 'Premium economy': 'Premium Economy', 'Business': 'Business', 'First class': 'First Class' },
      legal: 'Dieses E-Ticket wurde von BUNAVIA L.L.C., Hysni Gashi 73, 3. Stock, Nr. 19, 10000 Prishtina, Kosovo, ausgestellt. Unique ID 812466648. Es gelten die Beförderungsbedingungen der Airline.',
      subject: 'Ihr E-Ticket', days: ['So','Mo','Di','Mi','Do','Fr','Sa'], months: ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sep.','Okt.','Nov.','Dez.']
    },
    fr: {
      ticket: 'BILLET ÉLECTRONIQUE', price: 'Prix', support: 'Service client BUNAVIA 24h/24', dear: 'Bonjour', intro2: 'Merci de voyager avec BUNAVIA. Toutes les heures sont des heures locales.', wish: 'BUNAVIA vous souhaite un agréable vol.', dirOut: 'Vol aller', dirRet: 'Vol retour', colPax: 'Passagers', colBag: 'Bagages', notice: 'Information importante', noticeTxt: 'Toute modification de la réservation entraîne des frais et une éventuelle différence tarifaire, selon les règles tarifaires de la compagnie. Les billets ne peuvent pas être cédés à une autre personne. Munissez-vous d’un passeport ou d’une carte d’identité valide ; le nom doit correspondre à ce billet. Les conditions de BUNAVIA et de la compagnie s’appliquent.', onlineCi: 'Enregistrement en ligne',
      title: 'Billet électronique', receipt: 'Reçu d’itinéraire', test: 'TEST – ce billet n’est pas valable',
      confirmed: 'Réservation confirmée – votre billet est émis', ref: 'Référence BUNAVIA', pnr: 'Code de réservation de la compagnie', issued: 'Émis le',
      hello: 'Bonjour', intro: 'Merci d’avoir réservé avec BUNAVIA. Votre billet est émis. Gardez ce billet électronique avec vous pendant votre voyage.',
      out: 'Aller', ret: 'Retour', flight: 'Vol', leg: 'Vol', dur: 'Durée', direct: 'Direct', change: 'Correspondance à', layover: 'attente',
      bagTitle: 'Bagages autorisés', bagSub: 'Par passager (adultes et enfants), sur chaque vol de cette réservation.', bagSmall: 'Petit sac sous le siège', bagTrolley: 'Bagage cabine jusqu’à {kg} kg', bagHold: 'Bagage en soute jusqu’à {kg} kg', bagHoldN: 'Bagage en soute', bagCabN: 'Bagage cabine', bagOr: 'Au lieu du petit sac', inc: 'Inclus', notInc: 'Non inclus', incFare: 'Inclus dans le tarif', added: 'Ajouté · {p} par passager', perPax: 'par passager', bagAcc: 'Selon le tarif', bagInfant: 'Bébés : les règles bagages de la compagnie pour les bébés s’appliquent.', bagNote: 'Les dimensions et poids sont fixés par la compagnie et peuvent varier légèrement. Vérifiez-les sur le site de la compagnie avant le voyage.', bagShort: { small: 'petit sac', trolley: 'bagage cabine {kg} kg', hold: 'bagage en soute {kg} kg' },
      cabin: 'Classe', bag: 'Bagages', bagCabin: 'Inclus dans le tarif', bagChecked: '1 bagage en soute (23 kg) par passager',
      pax: 'Passagers', name: 'Nom', type: 'Type', tkt: 'Numéro de billet', seat: 'Sièges', adult: 'Adulte', child: 'Enfant', infant: 'Bébé',
      byAirline: 'Émis par la compagnie', noSeat: 'À l’enregistrement',
      pay: 'Paiement', fare: 'Tarif du vol', seats: 'Sièges', bags: 'Bagages en soute', cabs: 'Bagages cabine', total: 'Total payé', paidWith: 'Payé par', card: 'Carte', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Virement bancaire', office: 'Payé à notre agence',
      info: 'Avant votre vol',
      i1: 'Enregistrez-vous en ligne sur le site de la compagnie 24 à 48 heures avant le départ, avec le code de réservation de la compagnie ci-dessus.',
      i2: 'Soyez à l’aéroport au moins 2 heures avant le départ, ou 3 heures pour les vols long-courriers.',
      i3: 'Munissez-vous d’un passeport ou d’une carte d’identité valide. Le nom doit correspondre à celui du billet.',
      i4: 'Les règles de bagages, les heures d’enregistrement et les terminaux sont fixés par la compagnie. Vérifiez-les avant le voyage.',
      help: 'Besoin d’aide ?', helpTxt: 'Service client 24h/24, 7j/7 par chat en direct, WhatsApp et téléphone. Bureau : lun.–ven. 09h00–17h00, sam. 09h00–14h00 (heure du Kosovo).',
      view: 'Voir et télécharger votre billet', print: 'Imprimer ou enregistrer en PDF',
      checkin: 'Enregistrement en ligne et règles bagages', opBy: 'Compagnie', classes: { 'Economy': 'Économique', 'Premium economy': 'Premium économique', 'Business': 'Affaires', 'First class': 'Première' },
      legal: 'Ce billet électronique a été émis par BUNAVIA L.L.C., Hysni Gashi 73, 3e étage, n° 19, 10000 Prishtina, Kosovo. Unique ID 812466648. Les conditions de transport de la compagnie s’appliquent.',
      subject: 'Votre billet électronique', days: ['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'], months: ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']
    },
    sq: {
      ticket: 'BILETË ELEKTRONIKE', price: 'Çmimi', support: 'Shërbimi për klientë BUNAVIA 24/7', dear: 'I/E nderuar', intro2: 'Faleminderit që fluturoni me BUNAVIA. Të gjitha oraret janë sipas kohës lokale.', wish: 'BUNAVIA ju uron fluturim të këndshëm.', dirOut: 'Fluturimi vajtje', dirRet: 'Fluturimi kthim', colPax: 'Pasagjerët', colBag: 'Bagazhi', notice: 'Njoftim i rëndësishëm', noticeTxt: 'Çdo ndryshim i rezervimit kushton tarifë dhe diferencën e çmimit, sipas rregullave të tarifës së kompanisë ajrore. Bileta nuk mund të kalohet te një person tjetër. Merrni me vete pasaportë ose letërnjoftim të vlefshëm; emri duhet të jetë i njëjtë me këtë biletë. Zbatohen kushtet e BUNAVIA dhe të kompanisë ajrore.', onlineCi: 'Check-in online',
      title: 'Biletë elektronike', receipt: 'Konfirmimi i udhëtimit', test: 'TEST – kjo nuk është biletë e vlefshme',
      confirmed: 'Rezervimi u konfirmua – bileta juaj është lëshuar', ref: 'Referenca BUNAVIA', pnr: 'Kodi i rezervimit i kompanisë ajrore', issued: 'Lëshuar më',
      hello: 'Përshëndetje', intro: 'Faleminderit që rezervuat me BUNAVIA. Bileta juaj është lëshuar. Mbajeni këtë biletë elektronike me vete gjatë udhëtimit.',
      out: 'Vajtja', ret: 'Kthimi', flight: 'Fluturimi', leg: 'Fluturimi', dur: 'Kohëzgjatja', direct: 'Direkt', change: 'Ndërrim në', layover: 'pritje',
      bagTitle: 'Bagazhi i lejuar', bagSub: 'Për çdo pasagjer (të rritur dhe fëmijë), në çdo fluturim të këtij rezervimi.', bagSmall: 'Çantë e vogël nën ulëse', bagTrolley: 'Bagazh dore deri në {kg} kg', bagHold: 'Bagazh i regjistruar deri në {kg} kg', bagHoldN: 'Bagazh i regjistruar', bagCabN: 'Bagazh dore', bagOr: 'Në vend të çantës së vogël', inc: 'I përfshirë', notInc: 'Nuk përfshihet', incFare: 'I përfshirë në tarifë', added: 'I shtuar · {p} për pasagjer', perPax: 'për pasagjer', bagAcc: 'Sipas tarifës', bagInfant: 'Foshnjat: vlejnë rregullat e kompanisë ajrore për bagazhin e foshnjave.', bagNote: 'Përmasat dhe peshat i cakton kompania ajrore dhe mund të ndryshojnë pak. Kontrollojini në faqen e kompanisë para udhëtimit.', bagShort: { small: 'çantë e vogël', trolley: 'bagazh dore {kg} kg', hold: 'bagazh i regjistruar {kg} kg' },
      cabin: 'Klasa', bag: 'Bagazhi', bagCabin: 'Siç përfshihet në tarifë', bagChecked: '1 bagazh i regjistruar (23 kg) për pasagjer',
      pax: 'Pasagjerët', name: 'Emri', type: 'Lloji', tkt: 'Numri i biletës', seat: 'Ulëset', adult: 'I rritur', child: 'Fëmijë', infant: 'Foshnjë',
      byAirline: 'Lëshohet nga kompania ajrore', noSeat: 'Në check-in',
      pay: 'Pagesa', fare: 'Çmimi i fluturimit', seats: 'Ulëset', bags: 'Bagazhet e regjistruara', cabs: 'Bagazhet e dorës', total: 'Totali i paguar', paidWith: 'Paguar me', card: 'Kartelë', apple_pay: 'Apple Pay', google_pay: 'Google Pay', bank_transfer: 'Transfer bankar', office: 'Paguar në zyrë',
      info: 'Para fluturimit',
      i1: 'Bëni check-in online në faqen e kompanisë ajrore 24 deri në 48 orë para nisjes. Përdorni kodin e rezervimit të kompanisë ajrore më lart.',
      i2: 'Jini në aeroport të paktën 2 orë para nisjes, ose 3 orë për fluturimet e gjata.',
      i3: 'Merrni me vete pasaportë ose letërnjoftim të vlefshëm. Emri duhet të jetë i njëjtë me emrin në këtë biletë.',
      i4: 'Rregullat e bagazhit, oraret e check-in dhe terminalet i cakton kompania ajrore. Kontrollojini para udhëtimit.',
      help: 'Keni nevojë për ndihmë?', helpTxt: 'Mbështetja për klientë 24/7 me live chat, WhatsApp dhe telefon. Zyra: Hën–Pre 09:00–17:00, Sht 09:00–14:00.',
      view: 'Shikoni dhe shkarkoni biletën', print: 'Printo ose ruaj si PDF',
      checkin: 'Check-in online dhe rregullat e bagazhit', opBy: 'Kompania', classes: { 'Economy': 'Ekonomike', 'Premium economy': 'Ekonomike premium', 'Business': 'Biznes', 'First class': 'Klasi i parë' },
      legal: 'Kjo biletë elektronike u lëshua nga BUNAVIA L.L.C., Hysni Gashi 73, Kati 3, Nr. 19, 10000 Prishtinë, Kosovë. Numri unik 812466648. Zbatohen kushtet e transportit të kompanisë ajrore.',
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
  function bagTable(ex, t, pax) {
    var g = bagInfo(ex), OK = '#14663D', NO = '#8A5A00';
    function st(on, txt) { return '<span style="display:inline-block;font:700 12px ' + FONT + ';padding:3px 9px;border-radius:999px;display:inline-block;text-align:center;background:' + (on === true ? '#E7F6EE' : on === false ? '#FFF4E0' : '#EEF2F7') + ';color:' + (on === true ? OK : on === false ? NO : MUTED) + '">' + (on === true ? '✓ ' : on === false ? '✕ ' : '') + esc(txt) + '</span>'; }
    function row(icon, label, status, first) {
      return '<tr><td style="padding:11px 14px;' + (first ? '' : 'border-top:1px solid ' + LINE + ';') + 'font:400 14px ' + FONT + ';color:' + INK + '"><span style="display:inline-block;width:26px">' + icon + '</span>' + esc(label) + '</td>' +
        '<td align="right" style="padding:11px 14px;' + (first ? '' : 'border-top:1px solid ' + LINE + ';') + '">' + status + '</td></tr>';
    }
    var hold = g.hold === 'included' ? st(true, t.incFare) : g.hold === 'added' ? st(true, g.unit ? t.added.replace('{p}', money(g.unit)) : t.inc) : g.hold === 'none' ? st(false, t.notInc) : st(null, t.bagAcc);
    var h = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ' + LINE + ';border-radius:12px;border-collapse:separate">' +
      row('👜', t.bagSmall + (g.size ? ' (' + g.size + ')' : ''), g.small === null ? st(null, t.bagAcc) : st(g.small, g.small ? t.inc : t.notInc), true) +
      row('🧳', kgT(t.bagTrolley, g.kg, t.bagCabN), g.trolley === null ? st(null, t.bagAcc) : g.one ? st(null, t.bagOr) : g.cabAdded ? st(true, g.cabUnit ? t.added.replace('{p}', money(g.cabUnit)) : t.inc) : st(g.trolley, g.trolley ? t.inc : t.notInc)) +
      row('🛄', g.hold === 'unknown' ? t.bagHoldN : kgT(t.bagHold, g.hk, t.bagHoldN), hold) + '</table>';
    var hasInf = (pax || []).some(function (p) { return p.type === 'infant'; });
    h += '<div style="font:400 13px/1.5 ' + FONT + ';color:' + MUTED + ';padding:8px 2px 0">' + (hasInf ? esc(t.bagInfant) + ' ' : '') + esc(t.bagNote) + '</div>';
    return h;
  }

  // Layout like a classic travel-agency ticket: one page, white, flight boxes, one passenger table, notice, banner.
  function flightBox(s, t) {
    var dTime = String(s.dep || '').slice(11, 16), aTime = String(s.arr || '').slice(11, 16), plus = '';
    if (s.arr && s.dep && s.arr.slice(0, 10) !== s.dep.slice(0, 10)) {
      var dd = Math.round((Date.parse(s.arr.slice(0, 10)) - Date.parse(s.dep.slice(0, 10))) / 864e5); if (dd > 0) plus = '<sup style="color:#B42318;font-size:12px"> +' + dd + '</sup>';
    }
    var big = 'font:700 26px ' + FONT + ';color:' + INK + ';line-height:1.15', small = 'font:400 14px ' + FONT + ';color:#33475C;padding-top:4px';
    return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF1F5;border-radius:6px;border-collapse:separate"><tr>' +
      '<td class="et-c1" width="34%" valign="top" style="padding:12px 14px"><div class="et-time" style="' + big + '">' + esc(dTime) + '</div><div style="' + small + '">' + esc(s.ac || s.a) + ' (' + esc(s.a) + ')</div></td>' +
      '<td class="et-c2" width="8%" valign="middle" align="center" style="padding:12px 0;font:400 22px ' + FONT + ';color:' + INK + '">✈</td>' +
      '<td class="et-c1" width="30%" valign="top" style="padding:12px 14px"><div class="et-time" style="' + big + '">' + esc(aTime) + plus + '</div><div style="' + small + '">' + esc(s.bc || s.b) + ' (' + esc(s.b) + ')</div></td>' +
      '<td class="et-c3" width="28%" valign="top" style="padding:12px 14px"><div class="et-time" style="' + big + ';white-space:nowrap">' + esc(s.fn) + '</div><div style="' + small + '">' + esc(s.al || '') + (s.dur ? ' · ' + esc(s.dur) : '') + '</div></td>' +
      '</tr></table>';
  }

  function render(b, o) {
    o = o || {}; var l = lng(b, o), t = L[l], trip = b.trip || {}, segs = segments(trip), pax = b.passengers || [], tk = tickets(b.ticket_numbers);
    var ex = trip.extras || {}, seats = ex.seats || [], logo = o.logo || 'https://bunavia.com/eticket-logo.png', banner = o.banner || 'https://bunavia.com/eticket-banner.jpg';
    var cab = t.classes[trip.cabin] || trip.cabin || t.classes.Economy, lab = 'font:700 13px ' + FONT + ';color:' + INK + ';padding:2px 14px 2px 0;white-space:nowrap', val = 'font:400 13px ' + FONT + ';color:' + INK + ';padding:2px 0';
    var h = '<style>@media (max-width:560px){.et-st{display:block!important;width:auto!important;text-align:left!important;padding:6px 0!important}' +
      '.et-c2{display:none!important}.et-c1,.et-c3{padding:10px 8px!important}.et-time{font-size:18px!important}.et-h1{font-size:21px!important}.et-p td{padding:6px 6px!important;font-size:12.5px!important}.et-hide{display:none!important}.et-wrap{padding:0!important}}</style>';
    h += '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF2F7"><tr><td class="et-wrap" align="center" style="padding:24px 10px">';
    h += '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:720px;background:#ffffff;border-collapse:separate;font-family:' + FONT + '">';
    if (o.test) h += '<tr><td style="background:#B42318;color:#ffffff;text-align:center;font:700 13px ' + FONT + ';letter-spacing:.08em;padding:8px">' + esc(t.test) + '</td></tr>';
    // title + logo
    h += '<tr><td style="padding:26px 28px 10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
      '<td class="et-h1" valign="middle" style="font:700 30px ' + FONT + ';color:' + INK + ';letter-spacing:.02em">' + esc(t.ticket) + '</td>' +
      '<td valign="middle" align="right"><span style="display:inline-block;white-space:nowrap;background:' + NAVY + ';border-radius:8px;padding:6px 12px 6px 8px"><img src="' + esc(logo) + '" width="34" height="32" alt="" style="display:inline-block;vertical-align:middle;border:0">' +
      '<span style="display:inline-block;vertical-align:middle;margin-left:8px;font:700 17px ' + FONT + ';letter-spacing:.14em;color:#ffffff">BUNAVIA</span></span></td></tr></table></td></tr>';
    // booking facts + customer service
    var facts = [[t.ref, '<b style="letter-spacing:.04em">' + esc(b.reference) + '</b>'], [t.pnr, '<b style="letter-spacing:.06em">' + esc(b.airline_pnr || '—') + '</b>'], [t.price, esc(money(b.total_eur)) + (t[b.payment_method] ? ' · ' + esc(t.paidWith) + ' ' + esc(t[b.payment_method]) : '')], [t.issued, esc(day(String(b.ticketed_at || '').slice(0, 10), t))]];
    h += '<tr><td style="padding:8px 28px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
      '<td class="et-st" valign="top" width="58%"><table role="presentation" cellpadding="0" cellspacing="0">' + facts.map(function (f) { return '<tr><td style="' + lab + '">' + esc(f[0]) + ':</td><td style="' + val + '">' + f[1] + '</td></tr>'; }).join('') + '</table></td>' +
      '<td class="et-st" valign="top" width="42%" style="font:400 13px/1.6 ' + FONT + ';color:' + INK + '"><b>' + esc(t.support) + '</b><br>' +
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
    var th = 'font:700 13px ' + FONT + ';color:' + INK + ';padding:12px 10px 8px 0;text-align:left;border-bottom:1px solid ' + LINE, td = 'font:400 13px ' + FONT + ';color:' + INK + ';padding:8px 10px 8px 0;vertical-align:top';
    var bagS = bagLine(ex, t).replace(/\s*\([^)]*\)\s*$/, '');
    h += '<tr><td style="padding:12px 28px 0"><table class="et-p" role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>' +
      '<th style="' + th + '">' + esc(t.colPax) + '</th><th style="' + th + '">' + esc(t.seat) + '</th><th style="' + th + '">' + esc(t.tkt) + '</th></tr>';
    pax.forEach(function (p, i) {
      var mine = seats.filter(function (s) { return s.pi === i || (s.pi == null && s.passenger && (s.passenger.toLowerCase() === ((p.first || '') + ' ' + (p.last || '')).trim().toLowerCase())); });
      var st = p.type === 'infant' ? '—' : (mine.length ? mine.map(function (s) { return '<span style="white-space:nowrap"><b>' + esc(s.seat) + '</b> <span style="color:' + MUTED + ';font-size:12px">' + esc(s.flight) + '</span></span>'; }).join('<br>') : '<span style="color:' + MUTED + '">' + esc(t.noSeat) + '</span>');
      h += '<tr><td style="' + td + '"><b>' + esc(String((p.last || '') + ' ' + (p.first || '')).trim().toUpperCase()) + '</b><div style="font-size:12px;color:' + MUTED + '">' + esc(t[p.type] || p.type || '') + '</div></td>' +
        '<td style="' + td + '">' + st + '</td>' +
        '<td style="' + td + ';white-space:nowrap">' + (tk[i] ? '<b class="et-tk" style="letter-spacing:.03em">' + esc(tk[i]) + '</b>' : '<span style="color:' + MUTED + '">' + esc(t.byAirline) + '</span>') + '</td>' +
        '</tr>';
    });
    var hasInf = pax.some(function (p) { return p.type === 'infant'; });
    h += '</table><div style="font:400 13px/1.55 ' + FONT + ';color:' + INK + ';padding:10px 0 0"><b>' + esc(t.colBag) + ' (' + esc(t.perPax) + '):</b> ' + esc(bagS) + '<div style="font-size:12px;color:' + MUTED + '">' + (hasInf ? esc(t.bagInfant) + ' ' : '') + esc(t.bagNote) + '</div></div></td></tr>';
    // online check-in links (one per airline)
    var seen = {}, ci = segs.map(function (s) { return site(s.fn); }).filter(function (x) { if (!x || seen[x]) return false; seen[x] = 1; return true; });
    if (ci.length) h += '<tr><td style="padding:10px 28px 0;font:400 13px ' + FONT + ';color:' + INK + '"><b>' + esc(t.onlineCi) + ':</b> ' + ci.map(function (x) { return '<a href="https://www.' + x + '" style="color:' + BLUE + ';text-decoration:none">' + esc(x) + '</a>'; }).join(' · ') + '</td></tr>';
    // banner + legal
    h += '<tr><td style="padding:20px 28px 0"><div style="border-top:1px solid ' + LINE + ';margin:0 auto 14px;width:40%"></div><a href="https://bunavia.com" style="display:block;text-decoration:none"><img src="' + esc(banner) + '" width="664" alt="BUNAVIA – bunavia.com" class="et-ban" style="display:block;width:100%;max-width:664px;height:auto;border:0;border-radius:8px"></a></td></tr>';
    h += '<tr><td style="padding:12px 28px 24px;font:400 11px/1.5 ' + FONT + ';color:' + MUTED + '">' + esc(t.legal) + '</td></tr>';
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
    segments(trip).forEach(function (s) { out.push((s.dir === 'ret' ? t.ret : t.out) + ': ' + s.fn + ' ' + (s.ac || s.a) + ' (' + s.a + ') ' + s.dep + ' → ' + (s.bc || s.b) + ' (' + s.b + ') ' + (s.arr || '')); });
    out.push('', t.pax + ':');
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
      passengers: [{ type: 'adult', first: 'Arta', last: 'Krasniqi' }, { type: 'adult', first: 'Blerim', last: 'Krasniqi' }, { type: 'child', first: 'Era', last: 'Krasniqi' }],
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

  return { render: render, subject: subject, text: text, demo: demo, site: site, bagLine: bagLine, ics: ics, langs: Object.keys(L) };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = BunaviaETicket;
