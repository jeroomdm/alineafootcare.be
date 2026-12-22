// ALINEA — menu, "vandaag" en jaartal. Geen cookies, geen externe scripts.
(function () {
  // Openingsuren (0 = zondag). Gelijk houden met UREN in tools/bouw.mjs.
  var HOURS = {
    0: [],
    1: [["08:00", "12:30"], ["13:00", "18:00"]],
    2: [["08:00", "12:30"], ["13:00", "18:00"]],
    3: [["08:00", "12:30"], ["13:00", "16:00"]],
    4: [["08:00", "12:30"], ["13:00", "18:00"]],
    5: [],
    6: [["14:00", "18:00"]],
  };
  var DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];

  function belgiumNow() {
    // Tijd in Oostende, ook als de bezoeker in een andere tijdzone zit.
    var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Brussels", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    var get = function (t) { return parts.filter(function (p) { return p.type === t; })[0].value; };
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day: day, time: get("hour") + ":" + get("minute") };
  }
  function uur(t) { return t.replace(/^0/, "").replace(":", "."); }

  function renderToday() {
    var now = belgiumNow();
    document.querySelectorAll("[data-day]").forEach(function (row) { row.classList.toggle("is-today", Number(row.getAttribute("data-day")) === now.day); });
    var today = HOURS[now.day], kop, rest = "";
    var current = today.filter(function (s) { return now.time >= s[0] && now.time < s[1]; })[0];
    var later = today.filter(function (s) { return now.time < s[0]; })[0];
    if (current) { kop = "Nu open"; rest = "tot " + uur(current[1]) + " uur"; }
    else if (later) { kop = "Nu gesloten"; rest = "vandaag weer open om " + uur(later[0]) + " uur"; }
    else for (var i = 1; i <= 7; i++) { var d = (now.day + i) % 7; if (HOURS[d].length) { kop = "Nu gesloten"; rest = (i === 1 ? "morgen" : DAYS[d]) + " open om " + uur(HOURS[d][0][0]) + " uur"; break; } }
    document.querySelectorAll("[data-nu]").forEach(function (box) {
      box.classList.toggle("is-open", !!current);
      box.querySelector("strong").textContent = kop; box.querySelector("span").textContent = rest;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var yr = document.getElementById("yr");
    if (yr) yr.textContent = new Date().getFullYear();

    var toggle = document.querySelector(".menuknop"), nav = document.getElementById("nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.textContent = open ? "Sluiten" : "Menu";
      });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A" && nav.classList.contains("open")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "Menu"; }
      });
    }

    renderToday();
    setInterval(renderToday, 60000);
  });
})();
