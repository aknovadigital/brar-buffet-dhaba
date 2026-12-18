(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.getElementById("siteHeader");

  /* Header turns solid once you scroll */
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Animations: GSAP + ScrollTrigger + Lenis. If any library fails to load, show everything normally. */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasLibs = window.gsap && window.ScrollTrigger;

  if (!hasLibs || reduce) {
    root.classList.remove("js-anim");
  } else {
    gsap.registerPlugin(ScrollTrigger);

    // Smooth scrolling
    if (window.Lenis) {
      var lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      // In-page links scroll smoothly and clear the fixed header
      document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          var id = a.getAttribute("href");
          if (id.length < 2) return;
          var target = document.querySelector(id);
          if (!target) return;
          e.preventDefault();
          lenis.scrollTo(target, { offset: -70 });
        });
      });
    }

    // Reveal on scroll
    gsap.utils.toArray("[data-reveal]").forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    });

    // Staggered groups (card grids)
    gsap.utils.toArray("[data-stagger]").forEach(function (group) {
      gsap.to(group.children, {
        opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: group, start: "top 85%", once: true }
      });
    });

    // Parallax on the wide dining-room banner
    gsap.utils.toArray("[data-parallax]").forEach(function (box) {
      var img = box.querySelector("img");
      if (!img) return;
      gsap.fromTo(img, { yPercent: -6 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    // Price counts up when it scrolls into view
    var price = document.getElementById("priceCount");
    if (price) {
      var to = parseInt(price.dataset.to, 10) || 378;
      var counter = { v: 0 };
      price.textContent = "0";
      ScrollTrigger.create({
        trigger: price, start: "top 85%", once: true,
        onEnter: function () {
          gsap.to(counter, {
            v: to, duration: 1.6, ease: "power2.out",
            onUpdate: function () { price.textContent = Math.round(counter.v); },
            onComplete: function () { price.textContent = to; }
          });
        }
      });
    }
  }

  /* Enquiry form -> Supabase (falls back to WhatsApp when not configured) */
  var form = document.getElementById("enquiryForm");
  var note = document.getElementById("formNote");
  var submit = document.getElementById("formSubmit");
  var cfg = window.BRAR_CONFIG || {};

  function setNote(msg, type) {
    note.textContent = msg;
    note.className = "form-note" + (type ? " " + type : "");
  }

  function whatsappLink(d) {
    var text = "Hello Brar Buffet & Dhaba, I'd like to enquire about: " + d.occasion +
      "\nOutlet: " + d.outlet + "\nGuests: " + d.guests +
      (d.visit_date ? "\nDate: " + d.visit_date : "") +
      "\nName: " + d.name + "\nPhone: " + d.phone +
      (d.message ? "\nNote: " + d.message : "");
    return "https://wa.me/" + (cfg.WHATSAPP_NUMBER || "919876512117") + "?text=" + encodeURIComponent(text);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      if (fd.get("website")) return; // honeypot: bots fill this in

      var d = {
        name: String(fd.get("name") || "").trim(),
        phone: String(fd.get("phone") || "").trim(),
        outlet: String(fd.get("outlet") || "Either"),
        occasion: String(fd.get("occasion") || "Unlimited buffet"),
        guests: parseInt(fd.get("guests"), 10) || null,
        visit_date: String(fd.get("visit_date") || "") || null,
        message: String(fd.get("message") || "").trim() || null
      };

      form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
      var phoneDigits = d.phone.replace(/\D/g, "");
      if (d.name.length < 2) {
        var n = document.getElementById("f-name"); n.setAttribute("aria-invalid", "true"); n.focus();
        return setNote("Please enter your name.", "err");
      }
      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        var p = document.getElementById("f-phone"); p.setAttribute("aria-invalid", "true"); p.focus();
        return setNote("Please enter a valid phone number.", "err");
      }

      // Not configured yet: open WhatsApp with the details filled in
      if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
        setNote("Opening WhatsApp with your details…", "ok");
        window.open(whatsappLink(d), "_blank", "noopener");
        return;
      }

      submit.disabled = true;
      setNote("Sending…");
      fetch(cfg.SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: "Bearer " + cfg.SUPABASE_ANON_KEY,
          Prefer: "return=minimal"
        },
        body: JSON.stringify(d)
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        setNote("Thank you. We have your enquiry and will call you soon.", "ok");
      }).catch(function () {
        setNote("Sorry, that didn't go through. Please tap here to send it on WhatsApp instead.", "err");
        var link = document.createElement("a");
        link.href = whatsappLink(d); link.target = "_blank"; link.rel = "noopener";
        link.textContent = " Open WhatsApp";
        note.appendChild(link);
      }).then(function () { submit.disabled = false; });
    });
  }
})();
