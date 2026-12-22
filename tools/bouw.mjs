// Bouwt landing/index.html ("binnenkort"), nieuw/index.html (de volledige site, noindex tot de livegang), juridisch.html en 404.html.
// Adressen (tools/nginx.conf): / toont de landing, /?pagina=nieuw de nieuwe site. Zonder cookie. Livegang: in nginx.conf de standaard op nieuw zetten en hier noindex weg.
// node tools/bouw.mjs   — teksten staan hier; stijl in assets/style.css, uren ook in assets/site.js (HOURS).
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const R = new URL("..", import.meta.url).pathname, lees = (f) => readFileSync(R + f, "utf8"), V = (f) => createHash("sha1").update(readFileSync(R + f)).digest("hex").slice(0, 8);
const TEL = `<a href="tel:+32485085082">0485 08 50 82</a>`, AGENDA = "https://voetatelierlieven.posworld.be/#/listws", WA = "https://wa.me/32485085082", KAART = "https://www.google.com/maps/search/?api=1&amp;query=Derbylaan+7+8400+Oostende", MAIL = "voetatelierlieven@icloud.com";
const merk = (h = "/", wit = false) => `<a class="merk" href="${h}" aria-label="Alinea Premium Foot Care, startpagina"><img src="/assets/logo/woordmerk${wit ? "-wit" : ""}.svg" width="200" height="60" alt=""><span>Premium Foot Care</span></a>`;
const foto = (id, alt, w, h, maten, sizes, prio = false) => `<img src="/assets/foto/${id}-${maten.at(-1)}.webp"${maten.length > 1 ? ` srcset="${maten.map((m) => `/assets/foto/${id}-${m}.webp ${m}w`).join(", ")}" sizes="${sizes}"` : ""} width="${w}" height="${h}" alt="${alt}"${prio ? ` fetchpriority="high"` : ` loading="lazy" decoding="async"`}>`;
const zaak = (extra = {}) => ({ "@type": "HealthAndBeautyBusiness", "@id": "https://www.alineafootcare.be/#zaak", name: "ALINEA Premium Foot Care", alternateName: "Voetatelier Lieven", url: "https://www.alineafootcare.be/", image: "https://www.alineafootcare.be/og-image.jpg", logo: "https://www.alineafootcare.be/icon-512.png", telephone: "+32485085082", email: MAIL, taxID: "BE0766247540", priceRange: "€25–€60", hasMap: KAART.replace("&amp;", "&"), areaServed: "Oostende",
  address: { "@type": "PostalAddress", streetAddress: "Derbylaan 7", postalCode: "8400", addressLocality: "Oostende", addressRegion: "West-Vlaanderen", addressCountry: "BE" },
  openingHoursSpecification: [[["Monday", "Tuesday", "Thursday"], "08:00", "12:30"], [["Monday", "Tuesday", "Thursday"], "13:00", "18:00"], [["Wednesday"], "08:00", "12:30"], [["Wednesday"], "13:00", "16:00"], [["Saturday"], "14:00", "18:00"]].map(([d, o, c]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: d, opens: o, closes: c })), ...extra });
const oud = lees("landing/index.html"), UM = `<script defer src="https://stats.havenlicht.be/script.js" data-website-id="5608a2b8-8600-407c-8f38-4f717c710b03" data-domains="alineafootcare.be,www.alineafootcare.be"></script>\n` + oud.match(/<script>document\.addEventListener[\s\S]*?<\/script>/)[0];
const kop = ({ titel, oms, pad = "/", noindex = false, ld = null, canon = true }) => `<!doctype html>
<html lang="nl-BE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titel}</title>
<meta name="description" content="${oms}">
${noindex ? '<meta name="robots" content="noindex, nofollow">\n' : ""}${canon ? `<link rel="canonical" href="https://www.alineafootcare.be${pad}">\n` : ""}<meta property="og:type" content="website">
<meta property="og:locale" content="nl_BE">
<meta property="og:url" content="https://www.alineafootcare.be${pad}">
<meta property="og:title" content="${titel}">
<meta property="og:description" content="${oms}">
<meta property="og:image" content="https://www.alineafootcare.be/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Justine en Lieven in de praktijk in Oostende">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F8D8CE">
<link rel="icon" href="/favicon.ico" sizes="32x32 48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/atkinson-next.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/style.css?v=${V("assets/style.css")}">
<script src="/assets/site.js?v=${V("assets/site.js")}" defer></script>
${ld ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld })}</script>\n` : ""}<!-- Bezoekersstatistieken: Umami (stats.havenlicht.be), anoniem en zonder cookies -->
${UM}
</head>`;
const credit = lees("tools/bron/credit.html");
const wet = `<p class="wet">© <span id="yr">2026</span> ALINEA Premium Foot Care, Derbylaan 7, 8400 Oostende. Ondernemingsnummer BE 0766.247.540. <a href="/juridisch.html#privacy">Privacy</a>, <a href="/juridisch.html#cookies">cookies</a> en <a href="/juridisch.html#voorwaarden">voorwaarden</a>.</p>`;
const UREN = [[1, "Maandag", "8.00–12.30 en 13.00–18.00"], [2, "Dinsdag", "8.00–12.30 en 13.00–18.00"], [3, "Woensdag", "8.00–12.30 en 13.00–16.00"], [4, "Donderdag", "8.00–12.30 en 13.00–18.00"], [5, "Vrijdag", "gesloten"], [6, "Zaterdag", "14.00–18.00"], [0, "Zondag", "gesloten"]];
const nu = `<p class="nu" data-nu><strong>Open op afspraak</strong> <span>maandag tot donderdag en zaterdagnamiddag</span></p>`;

// ---------- landing ----------
writeFileSync(R + "landing/index.html", `${kop({ titel: "Alinea Premium Foot Care in Oostende | Binnenkort online", oms: "Voetatelier Lieven wordt Alinea Premium Foot Care: 25 jaar professionele voetverzorging in Oostende. Boek online of bel 0485 08 50 82.", ld: [zaak()] })}
<body class="landing">
<main id="main" class="land">
  <div class="land__tekst">
    ${merk("/")}
    <div class="land__kern">
      <h1>Voetatelier Lieven begint een nieuwe alinea.</h1>
      <p class="intro">Een nieuwe naam, dezelfde handen en dezelfde zorg. Onze nieuwe website is bijna klaar. Een afspraak maken kan nu al.</p>
      <p class="knoppen"><a class="knop" href="${AGENDA}" rel="noopener">Online afspraak boeken</a><a class="knop knop--lijn" href="tel:+32485085082">Bel 0485 08 50 82</a><a class="knop knop--lijn" href="${WA}" rel="noopener">WhatsApp</a></p>
    </div>
    <div class="land__feiten">
      ${nu}
      <p><a href="${KAART}" rel="noopener">Derbylaan 7, 8400 Oostende</a><br>Maandag, dinsdag en donderdag 8–18 uur, woensdag 8–16 uur, zaterdag 14–18 uur<br><a href="mailto:${MAIL}">${MAIL}</a></p>
      ${wet}
    </div>
  </div>
  <div class="land__foto">${foto("praktijk-hoog", "Justine en Lieven in de behandelruimte van de praktijk in Oostende", 1040, 1380, [700, 1040], "(max-width: 860px) 100vw, 50vw", true)}</div>
</main>
</body>
</html>
`);

// ---------- volledige site ----------
const PRIJZEN = [
  ["Gespecialiseerde voetverzorging", "Complete verzorging van voeten en nagels, inclusief eelt, likdoorns en veelvoorkomende nagelproblemen.", "€ 45"],
  ["Voetverzorging met gelpolish", "De volledige voetverzorging, afgewerkt met gelpolish: mooi en langdurig.", "€ 60"],
  ["Uitgebreide voetverzorging", "Voor voeten die door meerdere of complexere problemen extra zorg en tijd nodig hebben.", "€ 55"],
  ["Deelbehandeling", "Gerichte behandeling van één klacht, zoals een likdoorn of een ingroeiende nagel.", "€ 35"],
  ["Cryotherapie", "Gerichte behandeling van wratten door bevriezing.", "€ 30"],
  ["Aanvullende technieken", "Zoals orthoplastie, nagelreconstructie of een andere aanvullende behandeling.", "vanaf € 25"],
];
const KLACHTEN = [
  ["Eelt en ruwe huid", "Eelt is een verdikking van de opperhuid op plekken met veel wrijving of druk. Het beschermt de huid, maar te veel eelt kan pijn doen. We nemen het zorgvuldig weg en bekijken waar de druk vandaan komt.", "Zit in de gespecialiseerde voetverzorging, € 45"],
  ["Likdoorns", "Een likdoorn of eksteroog is een vaak pijnlijke eeltplek die naar binnen groeit, op plaatsen waar druk of wrijving op de huid zit. Tussen de tenen is ze meestal zacht: een weke likdoorn.", "Deelbehandeling € 35, of samen met een volledige verzorging € 45"],
  ["Een ingroeiende of pijnlijke nagel", "Meestal gaat het om de grote teen. De rand van de nagel groeit in de huid en geeft irritatie, pijn of een ontsteking. Ook verdikte en beschadigde nagels verzorgen we.", "Deelbehandeling € 35, of samen met een volledige verzorging € 45"],
  ["Een beschadigde of ontbrekende nagel", "We herstellen beschadigde of gedeeltelijk ontbrekende teennagels, voor een verzorgd en natuurlijk resultaat.", "Nagelreconstructie, vanaf € 25"],
  ["Wratten", "We behandelen wratten door ze te bevriezen. Afhankelijk van de aard en de grootte zijn soms meerdere behandelingen nodig.", "Cryotherapie, € 30"],
  ["Druk en wrijving tussen de tenen", "We maken zelf kleine orthesen in siliconen, op maat van uw voet. Ze beschermen en ontlasten de plekken waar het wringt.", "Orthoplastie, vanaf € 25"],
  ["Diabetes", "Met diabetes laat u uw voeten best regelmatig verzorgen, ook zonder klachten. Kloven, eelt, blaren of wondjes behandelt u beter nooit zelf.", "Vertel het ons als u uw afspraak maakt"],
];
const STEM = [
  ["Zwevend naar buiten gaan, je voeten niet meer voelen? Dat was mijn gevoel na de heerlijke en deskundige behandeling …", "Marleen De Jaegher, juli 2022"],
  ["Vandaag mijn eerste afspraak en dit was fantastisch. De jonge dame genaamd Justine was zeer behulpzaam en vriendelijk.", "Ohh Cedi, november 2022"],
];
writeFileSync(R + "nieuw/index.html", `${kop({ titel: "Voetverzorging in Oostende | Alinea Premium Foot Care", oms: "Professionele voetverzorging in Oostende: eelt, likdoorns, ingroeiende nagels, wratten en orthesen op maat. 25 jaar ervaring. Boek online of bel 0485 08 50 82.", noindex: true,
  ld: [zaak({ hasOfferCatalog: { "@type": "OfferCatalog", name: "Behandelingen", itemListElement: PRIJZEN.map(([n, o, p]) => ({ "@type": "Offer", priceCurrency: "EUR", ...(p.startsWith("vanaf") ? { priceSpecification: { "@type": "PriceSpecification", minPrice: 25, priceCurrency: "EUR" } } : { price: p.replace("€ ", "") }), itemOffered: { "@type": "Service", name: n, description: o } })) } }), { "@type": "FAQPage", mainEntity: KLACHTEN.map(([v, a, p]) => ({ "@type": "Question", name: v, acceptedAnswer: { "@type": "Answer", text: `${a} ${p}.` } })) }] })}
<body>
<a class="skip" href="#main">Naar de inhoud</a>
<header class="kop">
  ${merk("#main")}
  <button class="menuknop" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Hoofdmenu"><a href="#prijzen">Behandelingen en prijzen</a><a href="#klachten">Klachten</a><a href="#team">Team</a><a href="#contact">Contact</a><a class="knop" href="${AGENDA}" rel="noopener">Afspraak boeken</a></nav>
</header>
<main id="main">
  <section class="open">
    <div class="open__tekst"><h1>Uw voeten dragen u elke dag. Verzorg ze zo.</h1>
      <p class="intro">Professionele voetverzorging in Oostende, met 25 jaar ervaring en de tijd die uw voeten vragen.</p>
      <p class="knoppen"><a class="knop" href="${AGENDA}" rel="noopener">Online afspraak boeken</a><a class="knop knop--lijn" href="tel:+32485085082">Bel 0485 08 50 82</a></p></div>
    <figure class="open__foto">${foto("praktijk", "Justine en Lieven in de praktijk, naast de behandelstoel", 1800, 1125, [900, 1800], "(max-width: 860px) 100vw, 1240px", true)}<figcaption>${nu}<p><a href="${KAART}" rel="noopener">Derbylaan 7, Oostende</a></p></figcaption></figure>
  </section>

  <section class="al" id="prijzen"><h2>Behandelingen en prijzen</h2>
    <div class="al__in"><p class="eerste">Geen twee voeten zijn hetzelfde. We stemmen elke behandeling af op uw voeten en uw klachten. Twijfelt u welke u nodig hebt? Dat bekijken we samen tijdens de afspraak.</p>
      <ul class="prijzen">${PRIJZEN.map(([n, o, p]) => `<li><h3>${n}</h3><b>${p.replace("€ ", "€ ")}</b><p>${o}</p></li>`).join("")}</ul>
      <p class="klein">Dit zijn richtprijzen. De definitieve prijs hangt af van de uitgevoerde behandeling.</p></div></section>

  <section class="al al--zalm" id="klachten"><h2>Waar hebt u last van?</h2>
    <div class="al__in"><div class="klachten">${KLACHTEN.map(([v, a, p]) => `<details name="klacht"><summary>${v}</summary><p>${a}</p><p class="welke">${p}</p></details>`).join("")}</div>
      <p class="klein">Bij medische twijfel of aanhoudende klachten verwijzen we u door naar een arts of specialist.</p></div></section>

  <section class="duo"><figure>${foto("orthese", "Een siliconen orthese op maat tussen de tenen van een voet", 1280, 854, [640, 1280], "(max-width: 860px) 100vw, 50vw")}</figure>
    <div><h2>Op maat gemaakt, in de praktijk</h2><p class="eerste">Een orthese in siliconen haalt de druk weg waar het wringt. We vormen ze zelf, op uw voet.</p><p>Zo wrijven tenen niet meer tegen elkaar en krijgt een pijnlijke plek rust.</p></div></section>

  <section class="al" id="thuis"><h2>Verzorgen, ook thuis</h2>
    <div class="al__in"><p class="eerste">Goede voetzorg stopt niet aan onze deur. Na uw behandeling geven we u advies voor thuis en, als het nodig is, een product dat bij uw voeten past.</p>
      <p>We hebben verzorging voor droge en gevoelige voeten, eelt en ruwe huid, kloven, zweetvoeten, probleemnagels en plekken met druk of wrijving. De producten vindt u in de praktijk. U krijgt er altijd uitleg bij: geen product zonder advies.</p></div></section>

  <section class="team" id="team"><h2>Uw voeten in ervaren handen</h2>
    <div class="team__in">
      <article>${foto("lieven", "Lieven verzorgt de voet van een klant onder een loeplamp", 420, 453, [420], "")}<h3>Lieven</h3><p class="rol">Zaakvoerder en gespecialiseerd voetverzorger</p><p>Lieven richtte de praktijk op en heeft 25 jaar ervaring. Wat begon als Voetatelier Lieven, groeide uit tot Alinea.</p></article>
      <article>${foto("justine", "Justine verzorgt de voeten van een klant", 837, 1282, [420, 837], "(max-width: 700px) 100vw, 420px")}<h3>Justine</h3><p class="rol">Gespecialiseerd voetverzorger</p><p>Justine helpt u zorgvuldig en persoonlijk, bij een gewone verzorging en bij specifieke voet- en nagelproblemen.</p></article>
    </div>
    <p class="team__groei">Ons team groeit. Binnenkort stellen we hier een nieuwe collega voor.</p></section>

  <section class="stemmen" aria-label="Wat klanten zeggen"><div>${STEM.map(([q, n]) => `<figure><blockquote><p>“${q}”</p></blockquote><figcaption>${n}</figcaption></figure>`).join("")}</div></section>

  <section class="al" id="over"><h2>Een nieuwe alinea</h2>
    <div class="al__in"><p class="eerste">Ons verhaal begon 25 jaar geleden als Voetatelier Lieven, een persoonlijke praktijk. Onze ervaring groeide, onze kennis werd breder, en vandaag staan er meerdere voetverzorgers voor u klaar.</p>
      <p>Voetzorg gaat voor ons verder dan een klacht behandelen. Voorkomen, goed advies en de juiste verzorging thuis zijn minstens even belangrijk. Daarom was het tijd voor een naam die met de praktijk kan meegroeien.</p><p>Alinea dus. Een nieuwe naam, dezelfde zorg.</p></div></section>

  <section class="contact" id="contact"><div class="contact__in"><div><h2>Maak een afspraak</h2><p class="intro">Online kan dag en nacht. Liever iemand aan de lijn? Bel bij voorkeur na 18 uur, of stuur een bericht.</p>
      <p class="knoppen"><a class="knop knop--zalm" href="${AGENDA}" rel="noopener">Online afspraak boeken</a><a class="knop knop--lijn" href="${WA}" rel="noopener">WhatsApp</a></p>
      <dl><div><dt>Telefoon</dt><dd>${TEL}</dd></div><div><dt>E-mail</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div><div><dt>Praktijk</dt><dd><a href="${KAART}" rel="noopener">Derbylaan 7, 8400 Oostende</a></dd></div></dl></div>
    <div><h3>Openingsuren</h3><table><caption class="vh">Openingsuren per dag</caption><tbody>${UREN.map(([d, n, u]) => `<tr data-day="${d}"><th scope="row">${n}</th><td>${u}</td></tr>`).join("")}</tbody></table><p class="klein">Verzetten of annuleren kan gratis tot 24 uur vooraf.</p></div></div></section>
</main>
<footer class="voet">${merk("#main", true)}${wet}${credit}</footer>
</body>
</html>
`);

// ---------- juridisch en 404 ----------
const klein = (h) => `<header class="kop">${merk("/")}<nav class="kop__kort" aria-label="Snel naar"><a class="knop" href="${AGENDA}" rel="noopener">Afspraak boeken</a></nav></header>`;
writeFileSync(R + "juridisch.html", `${kop({ titel: "Privacy, cookies en voorwaarden | Alinea Premium Foot Care", oms: "Hoe Alinea Premium Foot Care in Oostende omgaat met uw gegevens, waarom deze site geen cookies plaatst en welke voorwaarden gelden voor uw afspraak.", pad: "/juridisch.html" })}
<body>
<a class="skip" href="#main">Naar de inhoud</a>
${klein()}
${lees("tools/bron/juridisch-inhoud.html").replace(/<main[^>]*>/, '<main id="main" class="doc">')}
<footer class="voet">${merk("/", true)}${wet}${credit}</footer>
</body>
</html>
`);
writeFileSync(R + "404.html", `${kop({ titel: "Pagina niet gevonden | Alinea Premium Foot Care", oms: "Deze pagina bestaat niet. Ga naar de startpagina of bel de praktijk in Oostende op 0485 08 50 82.", noindex: true, canon: false })}
<body>
${klein()}
<main id="main" class="doc"><h1>Deze pagina bestaat niet</h1><p class="intro">Misschien is de link verouderd. Op de startpagina vindt u hoe u een afspraak maakt.</p><p class="knoppen"><a class="knop" href="/">Naar de startpagina</a><a class="knop knop--lijn" href="tel:+32485085082">Bel 0485 08 50 82</a></p></main>
</body>
</html>
`);
console.log("gebouwd");
