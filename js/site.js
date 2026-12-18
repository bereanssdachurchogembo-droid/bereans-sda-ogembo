(function () {
  "use strict";

  const config = window.CHURCH_CONFIG || {};
  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/svg+xml";
  favicon.href = "assets/church-emblem.svg";
  document.head.append(favicon);
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navigation = [
    ["Home", "index.html"],
    ["About", "about.html"],
    ["Services", "services.html"],
    ["Sermons", "sermons.html"],
    ["Events", "events.html"],
    ["Ministries", "ministries.html"],
    ["Gallery", "gallery.html"],
    ["Giving", "giving.html"],
    ["Contact", "contact.html"]
  ];

  function createHeader() {
    const target = document.querySelector("[data-site-header]");
    if (!target) return;
    const links = navigation.map(([label, href]) =>
      `<a href="${href}"${currentPage === href ? ' aria-current="page"' : ""}>${label}</a>`
    ).join("");
    target.innerHTML = `
      <header class="site-header">
        <div class="wrap site-header__inner">
          <a class="brand" href="index.html" aria-label="Bereans SDA Church Ogembo home">
            <img src="assets/church-emblem.svg" width="48" height="48" alt="">
            <span><strong>Bereans</strong><small>SDA Church Ogembo</small></span>
          </a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
            <span class="sr-only">Toggle navigation</span><span></span><span></span><span></span>
          </button>
          <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">${links}<a class="nav-visit" href="contact.html#visit">Plan a visit <span aria-hidden="true">→</span></a></nav>
        </div>
      </header>`;

    const toggle = target.querySelector(".menu-toggle");
    const nav = target.querySelector(".primary-nav");
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  function createFooter() {
    const target = document.querySelector("[data-site-footer]");
    if (!target) return;
    target.innerHTML = `
      <footer class="site-footer">
        <div class="wrap footer-main">
          <div class="footer-brand"><a class="brand brand--footer" href="index.html"><img src="assets/church-emblem.svg" width="48" height="48" alt=""><span><strong>Bereans</strong><small>SDA Church Ogembo</small></span></a><p>A welcoming church family seeking to know Christ and make Him known in Ogembo, Kenya.</p><a class="footer-scripture" href="about.html#beliefs">“They examined the Scriptures every day.” <span>Acts 17:11</span></a></div>
          <div class="footer-links"><h2>Explore</h2><a href="about.html">About us</a><a href="pastor.html">Our pastor</a><a href="services.html">Services</a><a href="ministries.html">Ministries</a></div>
          <div class="footer-links"><h2>Connect</h2><a href="sermons.html">Sermons & live</a><a href="events.html">Events</a><a href="gallery.html">Gallery</a><a href="contact.html#prayer-name">Prayer request</a></div>
          <div class="footer-contact"><h2>Join us</h2><p>Ogembo, Kenya</p><p data-footer-phone hidden></p><a data-footer-email href="mailto:${config.contact?.email || ""}"${config.contact?.email ? "" : " hidden"}>${config.contact?.email || ""}</a><a data-youtube-channel href="${config.youtube?.channelUrl || "https://youtube.com/@bereanssdachurchogembo"}" target="_blank" rel="noopener noreferrer">YouTube channel <span aria-hidden="true">↗</span></a><a href="contact.html">Plan your visit <span aria-hidden="true">→</span></a><a href="giving.html">Giving</a></div>
        </div>
        <div class="footer-bottom"><div class="wrap"><span>© ${new Date().getFullYear()} Bereans SDA Church Ogembo</span><span>Seventh-day Adventist Christian Church · Ogembo, Kenya</span></div></div>
      </footer>`;
  }

  function setText(selector, value, fallback) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = value || fallback;
    });
  }

  function applyChurchDetails() {
    Object.entries(config.services || {}).forEach(([service, time]) => {
      setText(`[data-service-time="${service}"]`, time, "Time to be confirmed");
    });

    const phone = config.contact?.phone;
    setText('[data-contact="email"]', config.contact?.email, "Official email address to be added");
    setText("[data-footer-phone]", phone, "");
    document.querySelectorAll("[data-contact-phone]").forEach((section) => {
      section.hidden = !phone;
    });
    document.querySelectorAll("[data-footer-phone]").forEach((section) => {
      section.hidden = !phone;
    });
    document.querySelectorAll("[data-contact-whatsapp]").forEach((section) => {
      section.hidden = !config.contact?.whatsapp;
    });
    document.querySelectorAll("[data-contact-email-link], [data-footer-email]").forEach((link) => {
      if (config.contact?.email) {
        link.href = `mailto:${config.contact.email}`;
        link.textContent = config.contact.email;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    });

    if (config.contact?.email) {
      document.querySelectorAll('[data-contact="email"]').forEach((element) => {
        const link = document.createElement("a");
        link.href = `mailto:${config.contact.email}`;
        link.textContent = config.contact.email;
        element.replaceChildren(link);
      });
    }
    if (phone) {
      document.querySelectorAll('[data-contact="phone"], [data-footer-phone]').forEach((element) => {
        const link = document.createElement("a");
        link.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
        link.textContent = phone;
        element.replaceChildren(link);
      });
    }

    const mapsQuery = encodeURIComponent(config.mapsQuery || "Ogembo, Kenya");
    document.querySelectorAll("[data-maps]").forEach((link) => {
      link.href = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
    });
    const map = document.querySelector(".map-frame iframe");
    if (map) map.src = `https://maps.google.com/maps?q=${mapsQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

    if (config.contact?.whatsapp) {
      document.querySelectorAll("[data-whatsapp]").forEach((link) => {
        link.href = `https://wa.me/${config.contact.whatsapp.replace(/\D/g, "")}`;
      });
    } else {
      document.querySelectorAll("[data-whatsapp]").forEach((link) => {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
        link.addEventListener("click", (event) => event.preventDefault());
      });
    }

    const channelUrl = config.youtube?.channelUrl;
    document.querySelectorAll("[data-youtube-channel]").forEach((link) => {
      link.href = channelUrl || "https://youtube.com/@bereanssdachurchogembo";
    });
    document.querySelectorAll("[data-youtube-live]").forEach((link) => {
      link.href = `${(channelUrl || "https://youtube.com/@bereanssdachurchogembo").replace(/\/$/, "")}/live`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    const liveFrame = document.querySelector("[data-live-frame] iframe");
    if (liveFrame && config.youtube?.channelId) {
      liveFrame.src = `https://www.youtube-nocookie.com/embed/live_stream?channel=${encodeURIComponent(config.youtube.channelId)}`;
      liveFrame.hidden = false;
      liveFrame.previousElementSibling.hidden = true;
    }
  }

  function renderSermons() {
    const list = document.querySelector("[data-sermon-list]");
    if (!list || !Array.isArray(config.sermons) || !config.sermons.length) return;
    list.replaceChildren();
    config.sermons.forEach((sermon) => {
      if (!sermon.videoId || !sermon.title) return;
      const article = document.createElement("article");
      article.className = "sermon-card";
      const link = document.createElement("a");
      link.href = `https://www.youtube-nocookie.com/watch?v=${encodeURIComponent(sermon.videoId)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Watch ${sermon.title} on YouTube`);
      const image = document.createElement("img");
      image.src = `https://i.ytimg.com/vi/${encodeURIComponent(sermon.videoId)}/hqdefault.jpg`;
      image.alt = "";
      image.loading = "lazy";
      const title = document.createElement("h3");
      title.textContent = sermon.title;
      const date = document.createElement("p");
      date.textContent = sermon.date || "";
      link.append(image, title, date);
      article.append(link);
      list.append(article);
    });
  }

  function renderEvents() {
    const list = document.querySelector("[data-event-list]");
    if (!list || !Array.isArray(config.events) || !config.events.length) return;
    const cards = [];
    config.events.forEach((event) => {
      if (!event.title || !event.date || !event.description) return;
      const article = document.createElement("article");
      article.className = "event-card event-card--with-image";
      if (event.image) {
        const image = document.createElement("img");
        image.className = "event-card__image";
        image.src = event.image;
        image.alt = event.imageAlt || "";
        image.loading = "lazy";
        article.append(image);
      }
      const body = document.createElement("div");
      body.className = "event-card__body";
      const date = document.createElement("time");
      date.className = "event-card__date";
      date.textContent = event.date;
      if (event.dateTime) date.dateTime = event.dateTime;
      const title = document.createElement("h3");
      title.textContent = event.title;
      const description = document.createElement("p");
      description.textContent = event.description;
      body.append(date, title, description);
      article.append(body);
      cards.push(article);
    });
    if (cards.length) list.replaceChildren(...cards);
  }

  function setupForms() {
    document.querySelectorAll("[data-hosted-form]").forEach((form) => {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const status = form.querySelector(".form-status");
        const kind = form.dataset.hostedForm;
        const endpoint = config.forms?.[kind === "prayer" ? "prayerEndpoint" : "contactEndpoint"];
        if (!form.reportValidity()) return;
        if (form.querySelector('[name="_gotcha"]').value) return;
          if (!endpoint || !/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)) {
            status.textContent = kind === "prayer"
              ? "The private prayer form is not connected yet. Please email the church to share a request privately."
              : "This contact form is not connected yet. Please email the church using the address on this page.";
          status.classList.add("form-status--error");
          return;
        }

        const button = form.querySelector('button[type="submit"]');
        button.disabled = true;
        status.textContent = "Sending securely…";
        status.classList.remove("form-status--error");
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new FormData(form)
          });
          if (!response.ok) throw new Error(`Form service returned ${response.status}`);
          form.reset();
          status.textContent = kind === "prayer"
            ? "Your private prayer request has been sent. Thank you for trusting us."
            : "Thank you. Your message has been sent to the church.";
        } catch (error) {
          console.error("Church form submission failed:", error);
          status.textContent = "We couldn't send your message right now. Please try again later.";
          status.classList.add("form-status--error");
        } finally {
          button.disabled = false;
        }
      });
    });
  }

  createHeader();
  createFooter();
  applyChurchDetails();
  renderSermons();
  renderEvents();
  setupForms();
})();
