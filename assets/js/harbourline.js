(function () {
  "use strict";
  var brand = "Harbourline Dental Studio";

  function setTextNodes() {
    var replacements = [
      ["Westside Dentist", brand], ["Mola Dental", brand], ["Mola", "Harbourline"], ["Lumora", "Harbourline"],
      ["Westside", "Harbourline"], ["0114 317 7002", "(02) 5550 0148"],
      ["hello@moladental.com", "hello@harbourlinedental.com.au"],
      ["Get Appointment", "Book an appointment"], ["Get Appointments", "Book an appointment"],
      ["Get appointment", "Book an appointment"], ["Book Appointment", "Book an appointment"],
      ["Trusted Dental Care for Every Generation", "Modern dentistry. A gentler experience."],
      ["We combine modern technology with heartfelt service to ensure every generation.", "Preventive, cosmetic and restorative care in a calm Sydney studio."],
      ["What We Provide For Every Generation", "Care, thoughtfully considered"],
      ["Preventive dentistry", "General Dentistry"], ["Cosmetic dentistry", "Cosmetic Dentistry"],
      ["Restorative treatments", "Restorative Dentistry"], ["Restorative dentistry", "Restorative Dentistry"],
      ["Preventive Care", "General Dentistry"],
      ["Preventive care", "General Dentistry"],
      ["Routine dental examinations", "Routine dental examinations"],
      ["Professional cleaning", "Professional cleaning"],
      ["Teeth Whitening", "Teeth whitening"],
      ["Dental Veneers", "Cosmetic treatment planning"],
      ["Smile Makeover", "Smile consultations"],
      ["Cosmetic Bonding", "Cosmetic dentistry"],
      ["Checkups", "Examinations"],
      ["Cleanings", "Professional cleaning"],
      ["Whitening", "Teeth whitening"],
      ["What We Provide", "Our Clinical Care"],
      ["Get An Appointment", "Book an Appointment"],
      ["Get a callback within 10 minutes", "Fictional enquiry demonstration"],
      ["Request a callback", "Send Enquiry"],
      ["No spam. A real person calls you back, fast.", "This form is for portfolio demonstration."],
      ["Our team will call you within 10 minutes.", "Your enquiry has been recorded for this demonstration."],
      ["I’ve always been nervous", "A calm, considered experience"],
      ["Our Services", "Dental Services"], ["About Us", "Our Studio"], ["About ", "Our Studio"],
      ["Blog", "Journal"], ["Blogs", "Journal"]
    ];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      for (var i = 0; i < replacements.length; i++) {
        if (node.nodeValue.indexOf(replacements[i][0]) !== -1) {
          node.nodeValue = node.nodeValue.split(replacements[i][0]).join(replacements[i][1]);
        }
      }
    }
    document.querySelectorAll("a[href*='cal.com']").forEach(function (link) {
      link.removeAttribute("href");
      link.setAttribute("href", "#appointment");
      link.setAttribute("role", "button");
    });
    document.querySelectorAll("a[href^='tel:']").forEach(function (link) { link.setAttribute("href", "tel:+61255500148"); });
    document.querySelectorAll("a[href^='mailto:']").forEach(function (link) { link.setAttribute("href", "mailto:hello@harbourlinedental.com.au"); });
  }

  function hideFabricatedSections() {
    [".section_team", ".section_testimonial", ".section_success", ".success_card", ".section_awards", ".awards_section", ".section_team.is-home"].forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (element) {
        element.setAttribute("hidden", "");
        element.style.display = "none";
      });
    });
  }

  function addFictionLabel() {
    if (!document.querySelector(".fiction-badge")) {
      var hero = document.querySelector(".home-hero_content, .about-hero_content, .blog_header, .service_header");
      if (hero) {
        var badge = document.createElement("div");
        badge.className = "fiction-badge";
        badge.textContent = "Fictional portfolio concept";
        hero.appendChild(badge);
      }
    }
    var footer = document.querySelector(".section_footer");
    if (footer && !footer.querySelector(".footer-fiction")) {
      var footerBadge = document.createElement("div");
      footerBadge.className = "fiction-badge footer-fiction";
      footerBadge.textContent = "Fictional Australian dental studio concept";
      var footerContainer = footer.querySelector(".container");
      if (footerContainer) footerContainer.appendChild(footerBadge);
    }
  }

  function buildApproachGrid() {
    var story = document.querySelector("#approach");
    if (!story || story.querySelector(".approach-grid")) return;
    var container = story.querySelector(".container");
    if (!container) return;
    var grid = document.createElement("div");
    grid.className = "approach-grid";
    grid.innerHTML =
      '<article class="approach-card"><span class="approach-card_number">01 / Listen</span><div><h3>Personalised consultations</h3><p>Appointments begin by understanding your needs, priorities and comfort.</p></div></article>' +
      '<article class="approach-card"><span class="approach-card_number">02 / Consider</span><div><h3>Thoughtful treatment planning</h3><p>Clear options and considered recommendations guide each next step.</p></div></article>' +
      '<article class="approach-card"><span class="approach-card_number">03 / Feel at ease</span><div><h3>A calm studio experience</h3><p>Modern interiors and a measured pace create a more comfortable visit.</p></div></article>';
    container.appendChild(grid);
  }

  function buildModal() {
    if (document.querySelector(".appointment-modal")) return;
    var modal = document.createElement("div");
    modal.className = "appointment-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "appointment-title");
    modal.innerHTML =
      '<div class="appointment-dialog">' +
      '<button class="appointment-close" type="button" aria-label="Close appointment form">&times;</button>' +
      '<h2 id="appointment-title">Book an appointment</h2>' +
      '<p class="modal-copy">Send an enquiry to Harbourline Dental Studio.</p>' +
      '<form class="appointment-form" novalidate>' +
      '<label>Full name<input name="name" type="text" autocomplete="name" required></label>' +
      '<label>Phone<input name="phone" type="tel" autocomplete="tel" required></label>' +
      '<label class="full">Email<input name="email" type="email" autocomplete="email" required></label>' +
      '<label>Preferred service<select name="service" required><option value="">Select a service</option><option>General Dentistry</option><option>Cosmetic Dentistry</option><option>Restorative Dentistry</option><option>General enquiry</option></select></label>' +
      '<label>Preferred date<input name="date" type="date" required></label>' +
      '<label class="full">Message<textarea name="message" placeholder="Tell us how we can help"></textarea></label>' +
      '<div class="submit-wrap"><button type="submit">Send enquiry</button></div>' +
      '<div class="form-status" role="status" aria-live="polite"></div>' +
      '</form></div>';
    document.body.appendChild(modal);

    var close = modal.querySelector(".appointment-close");
    var form = modal.querySelector(".appointment-form");
    var status = modal.querySelector(".form-status");
    var date = form.querySelector('input[name="date"]');
    if (date) date.min = new Date().toISOString().slice(0, 10);
    function closeModal() { modal.classList.remove("is-open"); document.body.style.overflow = ""; }
    close.addEventListener("click", closeModal);
    modal.addEventListener("click", function (event) { if (event.target === modal) closeModal(); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeModal(); });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      status.textContent = "";
      var required = Array.prototype.slice.call(form.querySelectorAll("[required]"));
      var invalid = required.filter(function (field) { return !field.checkValidity(); });
      if (invalid.length) {
        invalid[0].focus();
        status.textContent = "Please complete the required fields correctly.";
        return;
      }
      status.textContent = "Thank you. Your enquiry is ready for follow-up.";
      form.reset();
    });
    document.querySelectorAll("a").forEach(function (link) {
      var text = (link.textContent || "").toLowerCase();
      var isBook = text.indexOf("book") !== -1 || text.indexOf("appointment") !== -1 || text.indexOf("contact us") !== -1 || link.getAttribute("href") === "#appointment";
      if (isBook) {
        link.setAttribute("href", "#appointment");
        link.addEventListener("click", function (event) {
          event.preventDefault();
          modal.classList.add("is-open");
          document.body.style.overflow = "hidden";
          var first = modal.querySelector("input");
          if (first) first.focus();
        });
      }
    });
  }

  function updateDocument() {
    var title = document.title;
    if (/Westside|Lumora|Mola/i.test(title)) {
      var pageName = title.split("|")[0].trim();
      document.title = pageName === "Page not found" ? "Page not found | Harbourline Dental Studio" : pageName + " | Harbourline Dental Studio";
    }
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", "Fictional premium dental studio concept in Sydney, Australia.");
  }

  function init() {
    setTextNodes();
    hideFabricatedSections();
    addFictionLabel();
    buildApproachGrid();
    buildModal();
    updateDocument();
    document.querySelectorAll('a[href^="#"]:not([href="#appointment"])').forEach(function (link) {
      link.addEventListener("click", function (event) {
        var target = document.querySelector(link.getAttribute("href"));
        if (target) { event.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
