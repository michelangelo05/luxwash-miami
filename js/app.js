/* ═══════════ LUXWASH MIAMI — APP ═══════════ */
(function () {
  "use strict";

  var WA_NUMBER = "16452342592";

  /* ── i18n ─────────────────────────────────
     Spanish lives in the HTML (source of truth).
     On load we capture it as the "es" dictionary;
     "en" is defined below. */
  var EN = {
    "nav.services": "Services",
    "nav.process": "How it works",
    "nav.quote": "Get a quote",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.book": "Book now",

    "hero.kicker": "Luxury mobile car wash · Miami",
    "hero.title": "The detailing your car deserves, wherever you are.",
    "hero.sub": "Premium at-home service for luxury and exotic cars across Miami. We come to you: home, office or marina.",
    "hero.cta1": "Book on WhatsApp",
    "hero.cta2": "Get an instant quote",
    "hero.stat1": "cars detailed",
    "hero.stat2": "average rating",
    "hero.stat3": "mobile service",

    "sv.kicker": "Our packages",
    "sv.title": "Detailing worthy of your car",
    "sv.sub": "Base prices for sedans. SUVs and exotics are calculated in the quote builder.",
    "sv.from": " / from",
    "sv.popular": "Most popular",
    "sv.book": "Book now",
    "sv.p1.tag": "Weekly maintenance",
    "sv.p1.f1": "100% hand wash exterior",
    "sv.p1.f2": "Premium microfiber drying",
    "sv.p1.f3": "Tires, rims and trim",
    "sv.p1.f4": "Express wax, wet-gloss finish",
    "sv.p1.f5": "Interior and exterior glass",
    "sv.p2.tag": "Full exterior + interior",
    "sv.p2.f1": "Everything in Essential Shine",
    "sv.p2.f2": "Full interior: deep vacuum",
    "sv.p2.f3": "Leather cleaned and conditioned",
    "sv.p2.f4": "Clay bar decontamination",
    "sv.p2.f5": "Sealant with 3-month protection",
    "sv.p3.tag": "The complete experience",
    "sv.p3.f1": "Everything in Executive Detail",
    "sv.p3.f2": "1-step polish (removes micro-scratches)",
    "sv.p3.f3": "6-month ceramic sealant",
    "sv.p3.f4": "Engine bay detailing",
    "sv.p3.f5": "Premium leather treatment",

    "pr.kicker": "How it works",
    "pr.title": "Luxury without lifting a finger, in 4 steps",
    "pr.s1.t": "Book in 1 minute",
    "pr.s1.d": "Message us on WhatsApp or use the quote builder. Pick your package, date and location.",
    "pr.s2.t": "We come to you",
    "pr.s2.d": "We arrive on time with our own water, power and premium products. You need nothing.",
    "pr.s3.t": "Precision detailing",
    "pr.s3.d": "21-point process with pH-neutral products, safe for ceramic coatings and PPF.",
    "pr.s4.t": "Flawless result",
    "pr.s4.d": "Final walkaround with you and a satisfaction guarantee. Your car, showroom-fresh.",

    "ba.title": "Slide to see the difference",
    "ba.before": "BEFORE",
    "ba.after": "AFTER",

    "qt.kicker": "Instant quote",
    "qt.title": "Build your service and see the price instantly",
    "qt.vehicle": "1 · Vehicle type",
    "qt.v1": "Sedan / Coupe",
    "qt.v2": "SUV / Pickup",
    "qt.v3": "Exotic / Sports car",
    "qt.package": "2 · Package",
    "qt.extras": "3 · Optional add-ons",
    "qt.e1": "Express ceramic +$99",
    "qt.e2": "Deep interior +$59",
    "qt.e3": "Pet hair removal +$49",
    "qt.e4": "Headlight restoration +$45",
    "qt.e5": "Engine bay detail +$39",
    "qt.total": "Your estimated price",
    "qt.note": "Final price confirmed on WhatsApp based on vehicle condition.",
    "qt.cta": "Book this package →",

    "zn.kicker": "Coverage",
    "zn.title": "We cover all of Miami",

    "ts.kicker": "Happy clients",
    "ts.title": "What people say about us",
    "ts.t1": "“Flawless. They came to my office in Brickell and the 911 looks showroom-new. The ceramic is next level.”",
    "ts.t2": "“The best mobile detailing in Miami. Punctual, professional, top-tier products. It's my weekly service now.”",
    "ts.t3": "“They cared for every detail of my Tesla's white interior. You can tell they know delicate cars. 100% recommended.”",

    "fq.kicker": "Frequently asked questions",
    "fq.title": "Everything you need to know",
    "fq.q1": "Do I need to provide water or electricity?",
    "fq.a1": "No. Our mobile unit is 100% self-contained: we bring purified water, a generator and all products. We only need space next to your car.",
    "fq.q2": "How long does the service take?",
    "fq.a2": "Essential Shine: 45–60 min. Executive Detail: 1.5–2 hours. Signature Luxury: 2.5–3 hours. We confirm the exact duration when you book.",
    "fq.q3": "What payment methods do you accept?",
    "fq.a3": "Cash, Zelle, credit/debit cards and Apple Pay. You pay at the end, once you're happy with the result.",
    "fq.q4": "Do you service condos and offices?",
    "fq.a4": "Yes. We work daily in towers across Brickell, Miami Beach and Aventura. We coordinate with security or valet if needed.",
    "fq.q5": "What if it rains?",
    "fq.a5": "We reschedule at no cost to the next date that works for you. We can also work in covered parking areas.",
    "fq.q6": "Are your products safe for ceramic coatings and PPF?",
    "fq.a6": "Absolutely. We use pH-neutral soaps and minimal-contact techniques, safe for ceramic coatings, PPF and delicate paint.",

    "bk.kicker": "Book your appointment",
    "bk.title": "Your car could shine today",
    "bk.sub": "Fill out the form and we'll confirm on WhatsApp within 15 minutes.",
    "bk.name": "Name",
    "bk.name.ph": "Michel Garcia",
    "bk.phone": "WhatsApp",
    "bk.phone.ph": "(305) 555-0123",
    "bk.car": "Make and model",
    "bk.car.ph": "Porsche Cayenne 2023",
    "bk.zone": "Area",
    "bk.zone.ph": "Brickell",
    "bk.package": "Package",
    "bk.notsure": "Not sure yet, I'd like advice",
    "bk.date": "Preferred date",
    "bk.cta": "Send booking via WhatsApp",

    "ft.tag": "Luxury mobile detailing. Your car flawless, without leaving home.",
    "ft.contact": "Contact",
    "ft.hours": "Hours",
    "ft.hours1": "Monday to Sunday",
    "ft.zones": "Areas",
    "ft.links": "Links",
    "ft.rights": "All rights reserved.",
    "ft.made": "Made with ♥ in Miami"
  };

  var ES = {}; // captured from the DOM on load
  var currentLang = localStorage.getItem("lw-lang") || "es";

  var i18nEls = document.querySelectorAll("[data-i18n]");
  var i18nPh = document.querySelectorAll("[data-i18n-ph]");

  i18nEls.forEach(function (el) { ES[el.getAttribute("data-i18n")] = el.textContent; });
  i18nPh.forEach(function (el) { ES[el.getAttribute("data-i18n-ph")] = el.getAttribute("placeholder"); });

  var langBtn = document.getElementById("langBtn");

  function applyLang(lang) {
    var dict = lang === "en" ? EN : ES;
    i18nEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    i18nPh.forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    document.documentElement.lang = lang;
    langBtn.textContent = lang === "es" ? "EN" : "ES";
    currentLang = lang;
    localStorage.setItem("lw-lang", lang);
  }

  langBtn.addEventListener("click", function () {
    applyLang(currentLang === "es" ? "en" : "es");
  });

  if (currentLang === "en") applyLang("en");

  /* ── Navbar scroll state ── */
  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  /* ── Mobile menu ── */
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      burger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  /* ── Reveal on scroll ── */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

  /* ── Animated counters ── */
  var counterObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var target = parseInt(el.getAttribute("data-count"), 10);
      var start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1600, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".counter").forEach(function (el) { counterObs.observe(el); });

  /* ── Before/After slider ── */
  var ba = document.getElementById("ba");
  var baRange = document.getElementById("baRange");
  if (ba && baRange) {
    baRange.addEventListener("input", function () {
      ba.style.setProperty("--pos", baRange.value + "%");
    });
  }

  /* ── Quote calculator ── */
  var qVehicle = document.getElementById("qVehicle");
  var qPackage = document.getElementById("qPackage");
  var qExtras = document.getElementById("qExtras");
  var qTotal = document.getElementById("qTotal");
  var qBook = document.getElementById("qBook");

  function setupPills(group) {
    group.querySelectorAll(".pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        group.querySelectorAll(".pill").forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");
        updateQuote();
      });
    });
  }

  function updateQuote() {
    var mult = parseFloat(qVehicle.querySelector(".pill.active").getAttribute("data-mult"));
    var pkgEl = qPackage.querySelector(".pill.active");
    var base = parseFloat(pkgEl.getAttribute("data-price"));
    var pkgName = pkgEl.getAttribute("data-name");
    var vehicleName = qVehicle.querySelector(".pill.active").textContent.trim();

    var extrasTotal = 0;
    var extrasNames = [];
    qExtras.querySelectorAll("input:checked").forEach(function (cb) {
      extrasTotal += parseFloat(cb.value);
      extrasNames.push(cb.getAttribute("data-name"));
    });

    var total = Math.round(base * mult) + extrasTotal;
    qTotal.textContent = "$" + total;
    qTotal.classList.remove("bump");
    void qTotal.offsetWidth;
    qTotal.classList.add("bump");

    var msg = currentLang === "en"
      ? "Hello LuxWash Miami! I'd like to book:\n• Package: " + pkgName + "\n• Vehicle: " + vehicleName + (extrasNames.length ? "\n• Add-ons: " + extrasNames.join(", ") : "") + "\n• Estimated total: $" + total
      : "¡Hola LuxWash Miami! Quiero reservar:\n• Paquete: " + pkgName + "\n• Vehículo: " + vehicleName + (extrasNames.length ? "\n• Extras: " + extrasNames.join(", ") : "") + "\n• Total estimado: $" + total;

    qBook.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  if (qVehicle && qPackage && qExtras) {
    setupPills(qVehicle);
    setupPills(qPackage);
    qExtras.querySelectorAll("input").forEach(function (cb) {
      cb.addEventListener("change", updateQuote);
    });
    updateQuote();
  }

  /* ── Booking form → WhatsApp ── */
  var bookForm = document.getElementById("bookForm");
  if (bookForm) {
    bookForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = document.getElementById("fName").value.trim();
      var phone = document.getElementById("fPhone").value.trim();
      var car = document.getElementById("fCar").value.trim();
      var zone = document.getElementById("fZone").value.trim();
      var pkg = document.getElementById("fPackage").value;
      var date = document.getElementById("fDate").value;

      var msg = currentLang === "en"
        ? "Hello LuxWash Miami! New booking:\n• Name: " + name + "\n• WhatsApp: " + phone + "\n• Vehicle: " + car + "\n• Area: " + zone + "\n• Package: " + pkg + "\n• Preferred date: " + date
        : "¡Hola LuxWash Miami! Nueva reserva:\n• Nombre: " + name + "\n• WhatsApp: " + phone + "\n• Vehículo: " + car + "\n• Zona: " + zone + "\n• Paquete: " + pkg + "\n• Fecha preferida: " + date;

      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
    });
  }

  /* ── Footer year ── */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
