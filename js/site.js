(function () {
  var base = document.documentElement.getAttribute("data-base") || "";
  var page = document.body.getAttribute("data-page") || "";
  var phoneDisplay = "+1 943-238-5942";
  var phoneTel = "+19432385942";
  var email = "atlantadhamaka@gmail.com";

  var services = [
    ["service-planning", "Full Event Planning", "services/planning.html"],
    ["service-dj", "DJ Services", "services/dj.html"],
    ["service-emcee", "MC / Host", "services/emcee.html"],
    ["service-cultural", "Cultural Program", "services/cultural-program.html"],
    ["service-photo", "Photography & Video", "services/photo-videography.html"],
    ["service-backdrops", "Backdrops & Photo Booth", "services/backdrops.html"],
    ["service-decor", "Decor", "services/decor.html"],
    ["service-catering", "Catering", "services/catering.html"],
    ["service-dance", "Dance Choreo", "services/dance-choreo.html"],
    ["service-hall", "Event Hall", "services/event-hall.html"],
    ["service-airbnb", "Airbnb", "services/airbnb.html"],
    ["service-360", "Photo 360", "services/photo-360.html"]
  ];

  var events = [
    ["event-wedding", "Wedding", "events/wedding.html"],
    ["event-graduation", "Graduation", "events/graduation.html"],
    ["event-birthdays", "Birthdays", "events/birthdays.html"],
    ["event-anniversary", "Anniversary", "events/anniversary.html"]
  ];

  function href(path) {
    return base + path;
  }

  function current(id) {
    return page === id ? ' aria-current="page"' : "";
  }

  function itemLinks(items) {
    return items.map(function (item) {
      return '<a href="' + href(item[2]) + '"' + current(item[0]) + ">" + item[1] + "</a>";
    }).join("");
  }

  var servicesCurrent = page === "services" || page.indexOf("service-") === 0;
  var eventsCurrent = page === "events" || page.indexOf("event-") === 0;

  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<div class="wrap nav-bar">' +
        '<a class="brand" href="' + href("index.html") + '">' +
          '<span class="brand-mark">AD</span>' +
          '<span><strong>ATLANTA DHAMAKA</strong><small>Event Management</small></span>' +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">Menu</button>' +
        '<nav class="nav-links" id="nav-menu">' +
          '<a href="' + href("index.html") + '"' + current("home") + ">Home</a>" +
          '<div class="dropdown">' +
            '<div class="dropdown-row">' +
              '<a href="' + href("services/index.html") + '"' + (servicesCurrent ? ' aria-current="page"' : "") + ">Services</a>" +
              '<button class="dropdown-toggle" type="button" aria-expanded="false" aria-label="Show services">▾</button>' +
            "</div>" +
            '<div class="dropdown-panel">' + itemLinks(services) + "</div>" +
          "</div>" +
          '<div class="dropdown">' +
            '<div class="dropdown-row">' +
              '<a href="' + href("events/index.html") + '"' + (eventsCurrent ? ' aria-current="page"' : "") + ">Events</a>" +
              '<button class="dropdown-toggle" type="button" aria-expanded="false" aria-label="Show events">▾</button>' +
            "</div>" +
            '<div class="dropdown-panel">' + itemLinks(events) + "</div>" +
          "</div>" +
          '<a href="' + href("social.html") + '"' + current("social") + ">Social Media</a>" +
          '<a href="' + href("gallery.html") + '"' + current("gallery") + ">Gallery</a>" +
          '<a href="' + href("reviews.html") + '"' + current("reviews") + ">Reviews</a>" +
          '<a href="' + href("contact.html") + '"' + current("contact") + ">Contact</a>" +
        "</nav>" +
      "</div>";
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<div class="wrap foot-grid">' +
        "<div><h2>ATLANTA DHAMAKA</h2><p>Event management for weddings, graduations, birthdays, and anniversaries in Atlanta.</p>" +
          '<a href="tel:' + phoneTel + '">' + phoneDisplay + "</a>" +
          '<a href="mailto:' + email + '">' + email + "</a></div>" +
        "<div><h2>SERVICES</h2>" + itemLinks(services) + "</div>" +
        "<div><h2>EVENTS</h2>" + itemLinks(events) +
          '<a href="' + href("social.html") + '">Social Media</a>' +
          '<a href="' + href("gallery.html") + '">Gallery</a>' +
          '<a href="' + href("reviews.html") + '">Reviews</a>' +
          '<a href="' + href("contact.html") + '">Contact</a></div>' +
        "<div><h2>CONTACT</h2>" +
          '<a class="address" href="https://www.google.com/maps/search/?api=1&query=1880+Cherokee+Creek+Trl+Cumming+GA+30041" target="_blank" rel="noopener noreferrer">1880 Cherokee Creek Trl<br>Cumming GA 30041</a>' +
          '<a class="phone" href="tel:' + phoneTel + '">' + phoneDisplay + "</a>" +
          '<a class="email" href="mailto:' + email + '">' + email + "</a>" +
          '<a class="social" href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg>Facebook</a>' +
          '<a class="social" href="https://www.youtube.com/@AtlantaDhamaka/shorts" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z"/></svg>Youtube</a>' +
          '<a class="social" href="https://www.instagram.com/atlanta_dhamaka_events/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"/></svg>Instagram</a>' +
          '<a class="social" href="https://wa.me/19432385942" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm5.2 12.7c-.2.6-1.2 1.1-1.7 1.2-.4.1-.9.2-2.9-.6-2.4-1-4-3.4-4.1-3.6-.1-.2-1-1.3-1-2.5s.6-1.8.9-2 .5-.3.6-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.1 0 .3-.1.4l-.3.4c-.1.1-.3.3-.1.5.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.4.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.5-.1l1.8.8c.2.1.4.2.4.3.1.2 0 .7-.2 1.1z"/></svg>Whatsapp</a></div>' +
      "</div>" +
      '<div class="wrap legal">' +
        '<a href="' + href("sitemap.html") + '">Sitemap</a>' +
        '<span>© ' + new Date().getFullYear() + " Atlanta Dhamaka Event Management</span>" +
        '<span class="credit">Designed and Developed by Vega Global Services LLP</span>' +
      "</div>";
  }

  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (event) {
      var dropdownToggle = event.target.closest(".dropdown-toggle");
      if (dropdownToggle) {
        var dropdown = dropdownToggle.closest(".dropdown");
        var open = dropdown.classList.toggle("is-open");
        dropdownToggle.setAttribute("aria-expanded", open ? "true" : "false");
        return;
      }
      if (event.target.closest("a")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var form = document.getElementById("plan-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var servicesPicked = data.getAll("services");
      var summary = [
        "Atlanta Dhamaka event inquiry",
        "Name: " + data.get("name"),
        "Phone: " + data.get("phone"),
        "Occasion: " + data.get("occasion"),
        "Date: " + (data.get("date") || "Not set"),
        "Guests: " + (data.get("guests") || "Not set"),
        "Services: " + (servicesPicked.length ? servicesPicked.join(", ") : "Not set"),
        "Notes: " + (data.get("notes") || "None")
      ].join("\n");

      var result = document.getElementById("plan-result");
      result.hidden = false;
      result.innerHTML =
        "<h2>Your details are ready</h2>" +
        "<p>Call " + phoneDisplay + " or email " + email + ", and keep this note in front of you. You can also copy it.</p>" +
        "<pre></pre>" +
        '<p><a class="btn btn-gold" href="tel:' + phoneTel + '">Call ' + phoneDisplay + "</a></p>" +
        '<p><a class="btn btn-ghost" href="mailto:' + email + "?subject=" + encodeURIComponent("Atlanta Dhamaka event inquiry") + "&body=" + encodeURIComponent(summary) + '">Email ' + email + "</a></p>" +
        '<p><button class="btn btn-ghost" type="button" id="copy-plan">Copy details</button></p>';
      result.querySelector("pre").textContent = summary;
      document.getElementById("copy-plan").addEventListener("click", function () {
        var button = this;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).then(function () {
            button.textContent = "Copied";
          }).catch(function () {
            button.textContent = "Select the note above";
          });
        } else {
          button.textContent = "Select the note above";
        }
      });
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  document.querySelectorAll("[data-google-carousel]").forEach(function (root) {
    var track = root.querySelector(".g-track");
    var next = root.querySelector(".g-next");
    var prev = root.querySelector(".g-prev");
    function step() {
      var card = track.querySelector(".g-card");
      if (!card) return 320;
      var gap = 16;
      return card.getBoundingClientRect().width + gap;
    }
    next.addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: "smooth" });
    });
    prev.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: "smooth" });
    });
  });

  function hideReviewBadge() {
    document.querySelectorAll('a[href*="elfsight.com"]').forEach(function (link) {
      if (link.getAttribute("data-badge-hidden") === "true" && link.style.getPropertyValue("display") === "none") return;
      link.setAttribute("data-badge-hidden", "true");
      link.setAttribute("hidden", "");
      link.setAttribute("aria-hidden", "true");
      link.tabIndex = -1;
      link.style.setProperty("display", "none", "important");
      link.style.setProperty("margin", "0", "important");
      link.style.setProperty("height", "0", "important");
      link.style.setProperty("overflow", "hidden", "important");
    });
  }
  function escapeText(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadLocalFeeds() {
    var shortsRow = document.querySelector(".shorts-row");
    var igGrid = document.querySelector(".ig-grid");
    if (!shortsRow && !igGrid) return;
    fetch(href("data/feeds.json"), { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) return null;
        return response.json();
      })
      .then(function (data) {
        if (!data) return;
        if (shortsRow && data.shorts && data.shorts.length) {
          shortsRow.innerHTML = data.shorts.slice(0, 8).map(function (short) {
            var id = encodeURIComponent(short.id);
            return (
              '<a class="short" href="https://www.youtube.com/shorts/' + id + '" target="_blank" rel="noopener noreferrer">' +
              '<img src="https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg" alt="' + escapeText(short.title) + '" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg\'">' +
              "<span>" + escapeText(short.title) + "</span></a>"
            );
          }).join("");
        }
        if (igGrid && data.reels && data.reels.length) {
          igGrid.innerHTML = data.reels.slice(0, 8).map(function (reel) {
            var id = encodeURIComponent(reel.id);
            var alt = escapeText(reel.alt || "Atlanta Dhamaka Events reel");
            return (
              '<a href="https://www.instagram.com/atlanta_dhamaka_events/reel/' + id + '/" target="_blank" rel="noopener noreferrer">' +
              '<img src="' + href("images/instagram/reels/" + id + ".jpg") + '" alt="' + alt + '"></a>'
            );
          }).join("");
        }
        if (data.instagram) {
          var stats = document.querySelectorAll(".ig-stats strong");
          if (stats.length === 3) {
            if (data.instagram.posts) stats[0].textContent = data.instagram.posts;
            if (data.instagram.followers) stats[1].textContent = data.instagram.followers;
            if (data.instagram.following) stats[2].textContent = data.instagram.following;
          }
        }
      })
      .catch(function () {});
  }

  loadLocalFeeds();

  function loadSiteGallery() {
    var root = document.getElementById("drive-gallery");
    if (!root) return;
    fetch(href("gallery-list.php"), { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("gallery unavailable");
        return response.json();
      })
      .then(function (data) {
        var photos = (data && data.photos) || [];
        if (!photos.length) {
          root.innerHTML = '<p class="drive-gallery-status">No photos yet. Add image files to the images/gallery folder on the server.</p>';
          return;
        }
        root.innerHTML = photos
          .map(function (photo) {
            var src = href(photo.src || "");
            var alt = escapeText(photo.name || "Atlanta Dhamaka event photo");
            return (
              '<figure class="drive-gallery-item">' +
              '<a href="' + src + '" target="_blank" rel="noopener noreferrer">' +
              '<img src="' + src + '" alt="' + alt + '" loading="lazy"></a>' +
              "</figure>"
            );
          })
          .join("");
      })
      .catch(function () {
        root.innerHTML = '<p class="drive-gallery-status">Photos could not be loaded right now. Please try again later.</p>';
      });
  }

  loadSiteGallery();

  var reviewFeed = document.querySelector(".live-feed");
  if (reviewFeed) {
    hideReviewBadge();
    new MutationObserver(hideReviewBadge).observe(reviewFeed, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style"]
    });
  }
})();
