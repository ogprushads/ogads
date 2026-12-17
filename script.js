(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var PHONE = "918148142825";

  var ICONS = {
    share: '<path d="M18 8a3 3 0 10-2.8-4L8.9 7.3a3 3 0 100 4.4l6.3 3.3A3 3 0 1016 17l-6.3-3.3" fill="none" stroke="currentColor" stroke-width="2"/>',
    target: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    pen: '<path d="M4 20l1-5L17 3l4 4L9 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + "</svg>"; }

  var SERVICES = [
    ["Social Media Marketing", "Consistent, creative content that builds an audience and keeps your brand active on social platforms.", "share", "Planning and managing social media content, posting calendars and page presence for your brand."],
    ["Meta Ads & Lead Generation", "Targeted Facebook and Instagram ad campaigns designed to bring in enquiries.", "target", "Setting up and managing Meta ad campaigns aimed at relevant audiences and lead collection."],
    ["Google Ads", "Search and display campaigns that put your business in front of people actively looking for it.", "search", "Building Google Ads campaigns around the keywords and locations that matter to your business."],
    ["Website Design & Development", "Clean, responsive websites that present your business clearly on every device.", "code", "Designing and developing mobile-friendly websites that reflect your brand."],
    ["Content Creation & Poster Design", "Posters, creatives and campaign visuals that communicate your message at a glance.", "pen", "Festival posters, offer creatives, social media graphics and promotional visuals."],
    ["Digital Branding", "Logos, colours and a consistent visual identity that make your brand memorable.", "star", "Building a cohesive brand identity across your digital presence."]
  ];

  var PROJECTS = [
    { n: "Aura Institute & Technology", c: "Education Marketing", cat: ["social"], d: "Promotional creatives and ad campaigns for an education brand.", g: 0 },
    { n: "Style Me", c: "Fashion Branding", cat: ["branding", "creative"], d: "Brand look and social creatives for a fashion label.", g: 5 },
    { n: "Foodies Atti", c: "Restaurant Marketing", cat: ["social", "creative"], d: "Food-focused posts and promotional designs for a restaurant.", g: 1 },
    { n: "Infinite Watch", c: "Retail Advertising", cat: ["social", "creative"], d: "Product advertising creatives for a watch retailer.", g: 2 },
    { n: "H2O Healer", c: "Water Purifier Marketing", cat: ["social"], d: "Awareness and promotional campaigns for a water purifier brand.", g: 3 },
    { n: "Aadhavan Tech", c: "Solar Energy Branding", cat: ["branding", "web"], d: "Brand identity and web presence for a solar energy company.", g: 4 },
    { n: "FoodieRush", c: "Food Delivery App Promotion", cat: ["social", "creative"], d: "Promotional creatives for a food delivery app.", g: 0 }
  ];

  var WHY = [
    ["Creative Strategies", "Unique marketing ideas designed around business goals.", "💡"],
    ["Targeted Advertising", "Reach relevant audiences through carefully planned campaigns.", "🎯"],
    ["Professional Designs", "High-quality creative designs that communicate your brand.", "🎨"],
    ["Business-Focused Approach", "Marketing solutions built around your business objectives.", "🤝"],
    ["Transparent Communication", "Clear communication throughout the project.", "💬"],
    ["Continuous Improvement", "Focus on learning, testing, and improving marketing strategies.", "🔄"]
  ];

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function initials(n) { return n.split(/\s+/).filter(function (w) { return /^[A-Za-z0-9]/.test(w); }).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join(""); }

  /* render sections */
  $("#serviceGrid").innerHTML = SERVICES.map(function (s, i) {
    return '<article class="card reveal"><div class="vis g' + i + '">' + icon(s[2]) + '</div><div class="cb"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + '</p><button class="more" data-svc="' + i + '">Learn More</button></div></article>';
  }).join("");

  $("#projectGrid").innerHTML = PROJECTS.map(function (p, i) {
    return '<article class="card pc reveal" data-cat="' + p.cat.join(" ") + '" data-i="' + i + '" tabindex="0"><div class="vis g' + p.g + '"><span class="ini">' + initials(p.n) + '</span><span class="sample">Preview</span></div><div class="cb"><span class="tag">' + esc(p.c) + "</span><h3>" + esc(p.n) + "</h3><p>" + esc(p.d) + '</p><button class="more" data-p="' + i + '">View Project</button></div></article>';
  }).join("");

  $("#whyGrid").innerHTML = WHY.map(function (w) {
    return '<article class="why reveal"><div class="ic" aria-hidden="true">' + w[2] + "</div><h3>" + esc(w[0]) + "</h3><p>" + esc(w[1]) + "</p></article>";
  }).join("");

  var reel = "";
  for (var v = 1; v <= 10; v++) {
    var nn = (v < 10 ? "0" : "") + v;
    reel += '<video controls preload="none" playsinline muted aria-label="OGADS campaign video ' + v + '"><source src="assets/videos/work-' + nn + '.mp4" type="video/mp4"></video>';
  }
  $("#reelGrid").innerHTML = reel;

  /* nav */
  var nav = $("#nav"), burger = $("#burger"), menu = $("#menu"), topBtn = $("#top");
  function setMenu(o) { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  var links = $$("a[href^='#']", menu).filter(function (a) { return a.getAttribute("href").length > 1 && !a.classList.contains("btn"); });
  function onScroll() {
    nav.classList.toggle("stuck", scrollY > 10);
    topBtn.classList.toggle("show", scrollY > 500);
    var cur = "";
    links.forEach(function (a) { var s = $(a.getAttribute("href")); if (s && s.getBoundingClientRect().top < 140) cur = a.getAttribute("href"); });
    links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === cur); });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  topBtn.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });

  /* reveal */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12 });
    $$(".reveal").forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(el); });
  } else { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }

  /* filters */
  $$(".chip").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".chip").forEach(function (x) { x.classList.remove("active"); }); b.classList.add("active");
      var f = b.dataset.f;
      $$(".pc").forEach(function (c) { c.hidden = !(f === "all" || c.dataset.cat.split(" ").indexOf(f) > -1); });
    });
  });

  /* modal */
  var modal = $("#modal"), mBody = $("#mBody"), lastFocus;
  function openModal(html) { lastFocus = document.activeElement; mBody.innerHTML = html; modal.hidden = false; document.body.style.overflow = "hidden"; $("#mClose").focus(); }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $("#mClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  function projectModal(i) {
    var p = PROJECTS[i];
    openModal('<div class="m-vis g' + p.g + '">' + initials(p.n) + '</div><div class="m-in"><span class="tag">' + esc(p.c) + '</span><h3 id="mTitle" style="font-size:1.5rem;color:#1769FF">' + esc(p.n) + "</h3><p>" + esc(p.d) + "</p><p>Want a similar campaign for your business? Tell us about it and we will get back to you.</p>" +
      '<div class="btns"><a class="btn btn-blue" href="#contact" data-close>Start a Project</a><a class="btn btn-green" target="_blank" rel="noopener" href="https://wa.me/' + PHONE + "?text=" + encodeURIComponent("Hi OGADS, I saw your " + p.n + " project and would like to discuss a campaign.") + '">WhatsApp Us</a></div></div>');
  }
  function serviceModal(i) {
    var s = SERVICES[i];
    openModal('<div class="m-vis g' + i + '" style="color:#fff"><div style="width:84px">' + icon(s[2]) + '</div></div><div class="m-in"><h3 id="mTitle" style="font-size:1.5rem;color:#1769FF">' + esc(s[0]) + "</h3><p>" + esc(s[3]) + '</p><div class="btns"><a class="btn btn-blue" href="#contact" data-close data-pick="' + i + '">Enquire About This</a></div></div>');
  }
  function termsModal() {
    openModal('<div class="m-in"><h3 id="mTitle" style="font-size:1.5rem;color:#1769FF">Terms &amp; Conditions</h3><p>This website provides general information about OGADS and its services. Details of any engagement, including scope, timelines and fees, are agreed directly with OGADS before work begins.</p><p>Content on this site, including the OGADS name and logo, belongs to OGADS. Project previews are shown to illustrate the type of work we do.</p><p>To discuss terms for your project, call <a href="tel:+' + PHONE + '"><b>8148142825</b></a>.</p></div>');
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-p],[data-svc],[data-modal],.pc,[data-close]"); if (!t) return;
    if (t.matches("[data-close]")) {
      if (t.dataset.pick !== undefined) $("[name=service]").selectedIndex = +t.dataset.pick + 1;
      closeModal(); return;
    }
    if (t.dataset.modal === "terms") { e.preventDefault(); termsModal(); return; }
    if (t.dataset.svc !== undefined && t.tagName === "BUTTON") { serviceModal(+t.dataset.svc); return; }
    if (t.dataset.svc !== undefined) return;
    var idx = t.dataset.p !== undefined ? t.dataset.p : t.dataset.i;
    if (idx !== undefined) projectModal(+idx);
  });
  $$(".pc").forEach(function (c) { c.addEventListener("keydown", function (e) { if (e.key === "Enter") projectModal(+c.dataset.i); }); });

  /* form */
  var form = $("#form");
  function setErr(el, msg) { el.classList.toggle("bad", !!msg); el.parentNode.querySelector("small").textContent = msg || ""; return !msg; }
  function validate(el) {
    var v = el.value.trim(), n = el.name;
    if (n === "name") return setErr(el, v.length < 2 ? "Please enter your full name." : "");
    if (n === "phone") return setErr(el, /^(\+?91)?[\s-]?[6-9]\d{9}$/.test(v.replace(/\s|-/g, "")) || /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a valid 10-digit mobile number.");
    if (n === "email") return setErr(el, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email address.");
    if (n === "service") return setErr(el, v ? "" : "Please choose a service.");
    if (n === "message") return setErr(el, v.length < 10 ? "Please tell us a little more (10+ characters)." : "");
    return true;
  }
  $$("input,select,textarea", form).forEach(function (el) { el.addEventListener("blur", function () { validate(el); }); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true; $$("input,select,textarea", form).forEach(function (el) { if (!validate(el) ) ok = false; });
    var msg = $("#formMsg");
    if (!ok) { msg.textContent = "Please fix the highlighted fields."; var b = $(".bad", form); if (b) b.focus(); return; }
    var f = form.elements;
    var text = "Hi OGADS,\nName: " + f.name.value.trim() + "\nPhone: " + f.phone.value.trim() + "\nEmail: " + f.email.value.trim() + "\nBusiness: " + (f.business.value.trim() || "-") + "\nService: " + f.service.value + "\nMessage: " + f.message.value.trim();
    window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    msg.textContent = "WhatsApp has opened with your details. Please press send there to reach us.";
  });
})();
