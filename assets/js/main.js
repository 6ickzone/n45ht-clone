(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ---------- Preloader ---------- */
  var preloader = document.getElementById("preloader");
  function hidePreloader() {
    if (preloader && !preloader.classList.contains("loaded")) {
      preloader.classList.add("loaded");
    }
  }
  window.addEventListener("load", function () {
    setTimeout(hidePreloader, 500);
  });
  setTimeout(hidePreloader, 2500); // fallback

  /* ---------- Sticky navbar ---------- */
  var navbar = document.getElementById("navbar");
  function onScroll() {
    if (window.scrollY > 10) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggler = document.getElementById("navToggler");
  var collapse = document.getElementById("navCollapse");
  toggler.addEventListener("click", function () {
    var open = collapse.classList.toggle("open");
    toggler.classList.toggle("active", open);
    toggler.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* ---------- Dropdown ---------- */
  document.querySelectorAll(".menu .has-dropdown").forEach(function (item) {
    var link = item.querySelector(".nav-link");
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".menu .has-dropdown.open").forEach(function (o) {
        o.classList.remove("open");
      });
      if (!isOpen) item.classList.add("open");
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".menu .has-dropdown")) {
      document.querySelectorAll(".menu .has-dropdown.open").forEach(function (o) {
        o.classList.remove("open");
      });
    }
  });

  /* ---------- Dark mode ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  function syncThemeToggle() {
    var dark = root.classList.contains("dark");
    var label = dark ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }
  themeToggle.addEventListener("click", function () {
    var dark = root.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
    syncThemeToggle();
  });
  syncThemeToggle();

  /* ---------- Testimonials data ---------- */
  var testimonials = [
    { q: "Terima kasih buat bantuannya, DomaiNesians. \uD83D\uDE01", img: "domainesia.jpg", name: "DomaiNesia", role: "Indonesian web hosting company" },
    { q: "Thank you very much", img: "iwantmyname.png", name: "iwantmyname", role: "Domain Registrar" },
    { q: "Excellent! Thank you!", img: "chess.png", name: "Chess.com", role: "world's largest online chess platform" },
    { q: "Thank you for your report!", img: "cloudflare.png", name: "Cloudflare", role: "Global cloud services provider" },
    { q: "The safety of our users is of utmost importance to us, so we thank you for your report and dedication to keeping our eBay community safe.", img: "ebay.jpg", name: "eBay", role: "American multinational e-commerce corporation" },
    { q: "Thank you for all your efforts!", img: "httpstatusio.jpg", name: "httpstatus.io", role: "Web debugging tool" },
    { q: "Kami ucapkan terima kasih atas partisipasi Anda karena telah menemukan Bug yang terdapat di KASKUS.", img: "kaskus.jpg", name: "KASKUS", role: "Indonesian online forum" },
    { q: "Thank you very much for your report.", img: "bandicam.jpg", name: "Bandicam", role: "Screen recording software company" },
    { q: "Thank you for helping keep xiaomi secure!", img: "xiaomi-logo.png", name: "Xiaomi", role: "Chinese multinational corporation and technology company" },
    { q: "Your hard work is both appreciated and valued, thank you once again for reporting your findings!", img: "new-work-se-logo.png", name: "New Work SE", role: "Hamburg, Germany" },
    { q: "This is very helpful.", img: "httpstatusio.jpg", name: "httpstatus.io", role: "Web debugging tool" },
    { q: "Thanks very much for participating in the Alibaba Vulnerability Reward Program!", img: "alibaba.jpg", name: "Alibaba", role: "Chinese multinational technology company" },
    { q: "Thank you for your submission!", img: "att.png", name: "AT&T", role: "Telecommunications company" },
    { q: "We look forward to your continuous support in future.", img: "samsung.jpg", name: "Samsung", role: "South Korean multinational electronics corporation" },
    { q: "Thanks for thinking of Zoho's security!", img: "zoho-logo.png", name: "Zoho", role: "Software company" },
    { q: "Greetings! Thank you for being part of the security community and for your responsible disclosure of this vulnerability.", img: "shutterfly.jpg", name: "Shutterfly", role: "American photography and image sharing company" },
    { q: "Thank you again for the report!", img: "cargurus.png", name: "CarGurus", role: "Automotive research and shopping platform" },
    { q: "Terimakasih atas laporannya, sekali lagi kami ucapkan terimakasih.", img: "rumahweb.jpg", name: "Rumahweb", role: "Indonesian web hosting company" },
    { q: "We are deeply grateful for the security issue you shared with us.", img: "olx-main.png", name: "OLX", role: "Global online marketplace" },
    { q: "Thank you very much.", img: "chess24.jpg", name: "Chess24.com", role: "online chess platform" },
    { q: "Thank you for helping Razer secure its customers' information.", img: "razer-logo.png", name: "Razer Inc.", role: "American-Singaporean multinational corporation and technology company" },
    { q: "Your effort has been acknowledged on our program page and we hope to have the opportunity to collaborate with you again in the future.", img: "toyota-logo.png", name: "Toyota", role: "Japanese multinational automotive manufacturer" },
    { q: "Again thank you and we wish you the best of luck with your hunting!", img: "vercel-logo.png", name: "Vercel", role: "American cloud application company" },
    { q: "Thank you for your trust and support for ASRC.", img: "asrc.png", name: "ASRC", role: "Alibaba Security Response Center" },
    { q: "Thank you for your kind report!", img: "unblockvpn.jpg", name: "UnblockVPN", role: "VPN service provider" }
  ];

  var starSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var track = document.getElementById("testiTrack");
  var dotsWrap = document.getElementById("testiDots");
  var prevBtn = document.getElementById("testiPrev");
  var nextBtn = document.getElementById("testiNext");

  track.innerHTML = testimonials.map(function (t) {
    return (
      '<div class="testi_slide">' +
        '<div class="testi_card">' +
          '<div class="t_logo"><div class="ratting">' + starSvg + starSvg + starSvg + starSvg + starSvg + '</div></div>' +
          '<p>\u201C' + esc(t.q) + '\u201D</p>' +
          '<div class="client_info">' +
            '<img src="assets/img/testimonials/' + t.img + '" alt="' + esc(t.name) + ' logo">' +
            '<div class="text"><h5>' + esc(t.name) + '</h5><h6>' + esc(t.role) + '</h6></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }).join("");

  var index = 0;
  function perView() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 992) return 2;
    return 3;
  }
  function maxIndex() {
    return Math.max(0, testimonials.length - perView());
  }
  function render() {
    var pv = perView();
    if (index > maxIndex()) index = maxIndex();
    track.style.transform = "translateX(-" + (index * (100 / pv)) + "%)";
    var pages = maxIndex() + 1;
    if (dotsWrap.children.length !== pages) {
      var html = "";
      for (var i = 0; i < pages; i++) html += '<button type="button" aria-label="Go to slide ' + (i + 1) + '"></button>';
      dotsWrap.innerHTML = html;
      Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
        dot.addEventListener("click", function () { index = i; render(); });
      });
    }
    Array.prototype.forEach.call(dotsWrap.children, function (dot, i) {
      dot.classList.toggle("active", i === index);
    });
  }
  function go(step) {
    index += step;
    if (index > maxIndex()) index = 0;
    if (index < 0) index = maxIndex();
    render();
  }
  prevBtn.addEventListener("click", function () { go(-1); });
  nextBtn.addEventListener("click", function () { go(1); });
  window.addEventListener("resize", render);
  render();

  /* Auto advance (pauses on hover) */
  var slider = document.querySelector(".testimonial_slider_two");
  var timer = setInterval(function () { go(1); }, 4500);
  slider.addEventListener("mouseenter", function () { clearInterval(timer); });
  slider.addEventListener("mouseleave", function () {
    clearInterval(timer);
    timer = setInterval(function () { go(1); }, 4500);
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq_inner .accordion-item").forEach(function (item) {
    var btn = item.querySelector(".accordion-button");
    var panel = item.querySelector(".accordion-collapse");
    btn.addEventListener("click", function () {
      var isOpen = panel.classList.contains("open");
      document.querySelectorAll(".faq_inner .accordion-collapse.open").forEach(function (p) {
        p.classList.remove("open");
        p.previousElementSibling.querySelector(".accordion-button").classList.add("collapsed");
        p.previousElementSibling.querySelector(".accordion-button").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        panel.classList.add("open");
        btn.classList.remove("collapsed");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -20px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Newsletter (demo only) ---------- */
  var form = document.querySelector(".newsletter_form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button");
      btn.textContent = "Subscribed \u2713";
      form.reset();
      setTimeout(function () { btn.textContent = "Subscribe"; }, 2500);
    });
  }
})();
