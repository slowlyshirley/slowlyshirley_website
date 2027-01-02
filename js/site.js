(function () {
  var inWork = /\/work\//.test(location.pathname);
  var prefix = inWork ? "../" : "";
  var home = prefix + "index.html";

  var copy = {
    en: {
      homeLabel: "Slowly Shirley — home",
      navWork: "Portfolio",
      navAbout: "About me",
      navContact: "Resume",
      langLabel: "Language / 語言",
      footerRole: "Hong Kong UX/UI + Frontend 🇭🇰",
      instagram: "Instagram @slowly.s_uxui"
    },
    zh: {
      homeLabel: "Slowly Shirley — 主頁",
      navWork: "作品集",
      navAbout: "關於我",
      navContact: "履歷表",
      langLabel: "Language / 語言",
      footerRole: "香港 UX/UI + Frontend 🇭🇰",
      instagram: "Instagram @slowly.s_uxui"
    }
  };

  function currentLang() {
    return localStorage.getItem("slowly-lang") === "zh" ? "zh" : "en";
  }

  function rememberAnchors() {
    document.querySelectorAll("[id]").forEach(function (node) {
      if (node.id === "site-header" || node.id === "site-footer") return;
      if (!node.getAttribute("data-anchor")) node.setAttribute("data-anchor", node.id);
    });
  }

  function applyLang(lang) {
    document.documentElement.lang = lang === "zh" ? "zh-HK" : "en";
    document.documentElement.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-lang-panel]").forEach(function (panel) {
      var active = panel.getAttribute("data-lang-panel") === lang;
      panel.hidden = !active;
      panel.querySelectorAll("[data-anchor]").forEach(function (node) {
        if (active) node.id = node.getAttribute("data-anchor");
        else node.removeAttribute("id");
      });
    });
    localStorage.setItem("slowly-lang", lang);
  }

  function renderHeader(lang) {
    var t = copy[lang];
    var headerMount = document.getElementById("site-header");
    if (!headerMount) return;

    var header = document.createElement("header");
    header.className = "site-header sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/92 pt-safe backdrop-blur";

    var inner = document.createElement("div");
    inner.className = "mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-0 px-4 py-2 sm:flex-nowrap sm:gap-4 sm:px-6";

    var brand = document.createElement("a");
    brand.className = "brand font-display shrink-0 text-lg font-bold tracking-tight";
    brand.href = home;
    brand.setAttribute("aria-label", t.homeLabel);
    brand.innerHTML = 'Slowly Shirley';

    var nav = document.createElement("nav");
    nav.className = "order-3 flex w-full items-center gap-1 text-sm font-medium sm:order-none sm:ml-auto sm:w-auto sm:gap-2";
    nav.setAttribute("aria-label", "Main");

    // 作品集: dropdown with the four portfolio categories. Each opens work.html.
    var dropdown = document.createElement("div");
    dropdown.className = "nav-dropdown";

    var workBtn = document.createElement("button");
    workBtn.type = "button";
    workBtn.className = "nav-dropdown-btn rounded-full px-2 text-[var(--dim)] hover:text-[var(--text)] sm:px-3";
    workBtn.setAttribute("aria-haspopup", "true");
    workBtn.setAttribute("aria-expanded", "false");
    var workLabel = document.createElement("span");
    workLabel.textContent = t.navWork;
    var caret = document.createElement("span");
    caret.className = "nav-caret";
    caret.setAttribute("aria-hidden", "true");
    caret.textContent = "▼";
    workBtn.appendChild(workLabel);
    workBtn.appendChild(caret);

    var menu = document.createElement("div");
    menu.className = "nav-dropdown-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    // UXUI Design opens work.html with no parameter (defaults to UXUI Design).
    // The other three carry their filter so work.html preselects it.
    var portfolioItems = lang === "zh"
      ? [["UXUI Design", ""], ["網頁開發", "build"], ["平面設計", "content"], ["影片製作", "video"]]
      : [["UXUI Design", ""], ["Web Development", "build"], ["Graphic Design", "content"], ["Video", "video"]];
    portfolioItems.forEach(function (pair) {
      var label = pair[0];
      var item = document.createElement("a");
      item.href = prefix + "work.html" + (pair[1] ? "?filter=" + pair[1] : "");
      item.setAttribute("role", "menuitem");
      item.textContent = label;
      menu.appendChild(item);
    });

    function setOpen(open) {
      menu.hidden = !open;
      workBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    var hoverOpened = false;
    var closedAt = 0;
    workBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      // A mouse hover already opened the menu; keep it open on click.
      if (hoverOpened && !menu.hidden) return;
      setOpen(menu.hidden);
    });
    // Hover (mouse only) opens the menu; touch keeps using tap.
    dropdown.addEventListener("pointerenter", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      hoverOpened = true;
      setOpen(true);
    });
    dropdown.addEventListener("pointerleave", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      hoverOpened = false;
      if (dropdown.contains(document.activeElement) && document.activeElement !== workBtn && document.activeElement !== dropdown) {
        if (document.activeElement.matches && document.activeElement.matches(":focus-visible")) return;
      }
      setOpen(false);
    });
    // Keyboard: focus opens, leaving the dropdown closes, arrows move between items.
    dropdown.addEventListener("focusin", function (event) {
      if (event.target.matches && event.target.matches(":focus-visible")) setOpen(true);
    });
    dropdown.addEventListener("focusout", function (event) {
      if (!dropdown.contains(event.relatedTarget) && !dropdown.matches(":hover")) setOpen(false);
    });
    dropdown.addEventListener("keydown", function (event) {
      var items = Array.prototype.slice.call(menu.querySelectorAll("a"));
      var idx = items.indexOf(document.activeElement);
      if (event.key === "Escape") {
        setOpen(false);
        hoverOpened = false;
        workBtn.focus();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setOpen(true);
        (idx < 0 ? items[0] : items[Math.min(idx + 1, items.length - 1)]).focus();
      } else if (event.key === "ArrowUp" && idx >= 0) {
        event.preventDefault();
        if (idx === 0) workBtn.focus();
        else items[idx - 1].focus();
      }
    });
    if (!window.__navDropdownDismiss) {
      window.__navDropdownDismiss = true;
      document.addEventListener("click", function (event) {
        document.querySelectorAll(".nav-dropdown").forEach(function (dd) {
          if (!dd.contains(event.target)) {
            var m = dd.querySelector(".nav-dropdown-menu");
            var b = dd.querySelector(".nav-dropdown-btn");
            if (m) m.hidden = true;
            if (b) b.setAttribute("aria-expanded", "false");
          }
        });
      });
    }

    dropdown.appendChild(workBtn);
    dropdown.appendChild(menu);
    nav.appendChild(dropdown);

    [
      [t.navAbout, prefix + "aboutme.html", false],
      [t.navContact, prefix + "file/LEE%20OI%20SUET%20Resume.pdf", true]
    ].forEach(function (item) {
      var link = document.createElement("a");
      link.className = "rounded-full px-2 text-[var(--dim)] hover:text-[var(--text)] sm:px-3";
      link.href = item[1];
      link.textContent = item[0];
      if (item[2]) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      nav.appendChild(link);
    });

    var toggle = document.createElement("div");
    toggle.className = "lang-toggle ml-auto flex shrink-0 overflow-hidden rounded-full border border-[var(--border)] sm:ml-0";
    toggle.setAttribute("role", "group");
    toggle.setAttribute("aria-label", t.langLabel);

    [["en", "EN"], ["zh", "中文"]].forEach(function (pair) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = pair[1];
      button.setAttribute("aria-pressed", lang === pair[0] ? "true" : "false");
      button.className = lang === pair[0]
        ? "rounded-full px-2.5 text-sm font-semibold bg-[var(--ink)] text-[var(--ink-text)]"
        : "rounded-full px-2.5 text-sm font-semibold text-[var(--dim)]";
      button.addEventListener("click", function () {
        var y = window.scrollY;
        var active = document.documentElement.getAttribute("data-lang") === "zh" ? "zh" : "en";
        var source = document.querySelector('[data-lang-panel="' + active + '"]');
        var pressed = source && source.querySelector('[data-filter][aria-pressed="true"]');
        var key = pressed ? pressed.getAttribute("data-filter") : null;
        applyLang(pair[0]);
        renderHeader(pair[0]);
        renderFooter(pair[0]);
        if (key) {
          document.querySelectorAll('[data-filter="' + key + '"]').forEach(function (filterButton) {
            filterButton.click();
          });
        }
        window.scrollTo(0, y);
      });
      toggle.appendChild(button);
    });

    inner.appendChild(brand);
    inner.appendChild(nav);
    inner.appendChild(toggle);
    header.appendChild(inner);
    headerMount.replaceChildren(header);
  }

  function renderFooter(lang) {
    var t = copy[lang];
    var footerMount = document.getElementById("site-footer");
    if (!footerMount) return;

    var footer = document.createElement("footer");
    footer.className = "site-footer border-t border-[var(--border)] px-4 py-4";

    var inner = document.createElement("div");
    inner.className = "mx-auto flex max-w-6xl flex-wrap items-center gap-3 text-sm text-[var(--dim)]";

    var brand = document.createElement("span");
    brand.className = "font-display font-bold text-[var(--text)]";
    brand.innerHTML = 'Slowly<span class="text-[var(--accent)]">.</span>Shirley';

    var role = document.createElement("span");
    role.textContent = t.footerRole;

    var social = document.createElement("div");
    social.className = "social-icons";
    social.setAttribute("aria-label", "Contact");

    [
      ["Email", "mailto:slowly.s.lee@gmail.com", "images/email.png", false],
      ["WhatsApp", "https://wa.me/85254228675", "images/whatsapp.png", true],
      ["Instagram", "https://www.instagram.com/slowly.s_uxui/", "images/instagram.png", true]
    ].forEach(function (item) {
      var link = document.createElement("a");
      link.href = item[1];
      link.setAttribute("aria-label", item[0]);
      if (item[3]) {
        link.target = "_blank";
        link.rel = "noreferrer";
      }
      var img = document.createElement("img");
      img.src = prefix + item[2];
      img.alt = "";
      img.width = 40;
      img.height = 40;
      link.appendChild(img);
      social.appendChild(link);
    });

    inner.appendChild(brand);
    inner.appendChild(role);
    inner.appendChild(social);
    footer.appendChild(inner);
    footerMount.replaceChildren(footer);
  }

  function graphicColumnCount() {
    if (window.matchMedia("(min-width: 1024px)").matches) return 3;
    if (window.matchMedia("(min-width: 640px)").matches) return 2;
    return 1;
  }

  function layoutGraphicColumns() {
    var count = graphicColumnCount();
    document.querySelectorAll('[data-group="content"] .work-grid').forEach(function (grid) {
      var articles = Array.prototype.slice.call(grid.querySelectorAll(":scope > article, :scope > .graphic-column > article"));
      if (!articles.length) return;
      articles.forEach(function (article, index) {
        if (!article.hasAttribute("data-graphic-order")) {
          article.setAttribute("data-graphic-order", String(index));
        }
      });
      articles.sort(function (a, b) {
        return Number(a.getAttribute("data-graphic-order")) - Number(b.getAttribute("data-graphic-order"));
      });
      var columns = [];
      grid.replaceChildren();
      for (var i = 0; i < count; i++) {
        var col = document.createElement("div");
        col.className = "graphic-column";
        grid.appendChild(col);
        columns.push(col);
      }
      articles.forEach(function (article, index) {
        columns[index % count].appendChild(article);
      });
    });
  }


  function rememberPortfolioFilter(key) {
    if (!key) return;
    try {
      var url = new URL(location.href);
      url.searchParams.set("filter", key);
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  function bindFilters() {
    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        var panel = document;
        var key = button.getAttribute("data-filter");
        rememberPortfolioFilter(key);
        panel.querySelectorAll("[data-filter]").forEach(function (other) {
          var on = other.getAttribute("data-filter") === key;
          other.setAttribute("aria-pressed", on ? "true" : "false");
          other.className = on
            ? "filter-btn rounded-full border px-4 text-sm font-semibold border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
            : "filter-btn rounded-full border px-4 text-sm font-semibold border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]";
        });
        panel.querySelectorAll("[data-filters]").forEach(function (card) {
          var filters = card.getAttribute("data-filters") || "";
          var show = key === "all" || filters.split(/\s+/).indexOf(key) !== -1;
          var wrap = card.closest("article") || card.parentElement;
          wrap.hidden = !show;
        });
        // Hide a category section when none of its cards match the selected tag.
        panel.querySelectorAll("[data-group]").forEach(function (group) {
          var anyVisible = false;
          group.querySelectorAll("[data-filters]").forEach(function (card) {
            var wrap = card.closest("article") || card.parentElement;
            if (!wrap.hidden) anyVisible = true;
          });
          group.hidden = !anyVisible;
        });
        // 網頁設計與開發 is a subset of the UXUI section, so retitle that section.
        panel.querySelectorAll('[data-group="product"] .work-group-title').forEach(function (title) {
          if (!title.getAttribute("data-title-default")) {
            title.setAttribute("data-title-default", title.textContent);
          }
          var langPanel = title.closest("[data-lang-panel]");
          var zh = langPanel && langPanel.getAttribute("data-lang-panel") === "zh";
          title.textContent = key === "build"
            ? (zh ? "網頁開發" : "Web Development")
            : title.getAttribute("data-title-default");
        });
      });
    });
  }

  function bindPreview() {
    var triggers = document.querySelectorAll("[data-preview-title]");
    if (!triggers.length) return;

    var overlay = document.createElement("div");
    overlay.className = "preview-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="preview-dialog" role="dialog" aria-modal="true" aria-labelledby="preview-title">' +
      '<button type="button" class="preview-close" aria-label="Close / 關閉">×</button>' +
      '<span class="preview-zoom" aria-hidden="true" hidden></span>' +
      '<div class="preview-frame">' +
      '<button type="button" class="preview-arrow preview-prev" aria-label="Previous photo / 上一張" hidden>‹</button>' +
      '<div class="preview-stage"></div>' +
      '<button type="button" class="preview-arrow preview-next" aria-label="Next photo / 下一張" hidden>›</button>' +
      "</div>" +
      '<p class="preview-title font-display" id="preview-title"></p>' +
      '<p class="preview-desc"></p>' +
      '<p class="preview-count" aria-live="polite" hidden></p>' +
      "</div>";
    document.body.appendChild(overlay);

    var stage = overlay.querySelector(".preview-stage");
    var titleEl = overlay.querySelector(".preview-title");
    var descEl = overlay.querySelector(".preview-desc");
    var countEl = overlay.querySelector(".preview-count");
    var closeBtn = overlay.querySelector(".preview-close");
    var prevBtn = overlay.querySelector(".preview-prev");
    var nextBtn = overlay.querySelector(".preview-next");
    var zoomBtn = overlay.querySelector(".preview-zoom");
    var lastFocus = null;
    var zoomLevel = 0;
    var zoomSteps = 3;
    var fitWidth = 0;
    var zoomAvailable = false;
    var pointer = { x: 0, y: 0, inside: false };
    var drag = null;
    var suppressZoomClick = false;
    var stageFitHeight = 0;
    var album = [];
    var albumIndex = 0;
    var albumTitle = "";
    var albumFallbackDesc = "";

    function mediaSrc(node) {
      var src = (node.getAttribute("src") || "").trim();
      if (!src && node.tagName === "VIDEO") {
        var source = node.querySelector("source[src]");
        if (source) src = (source.getAttribute("src") || "").trim();
      }
      return src;
    }

    function albumPhotos(trigger) {
      var nodes = trigger.querySelectorAll(".graphic-album img, .graphic-album video");
      if (!nodes.length) nodes = trigger.querySelectorAll("img, video");
      var photos = [];
      Array.prototype.forEach.call(nodes, function (node) {
        photos.push({
          type: node.tagName === "VIDEO" ? "video" : "image",
          src: mediaSrc(node),
          poster: (node.getAttribute("poster") || "").trim(),
          desc: (node.getAttribute("data-desc") || "").trim(),
          alt: (node.getAttribute("alt") || "").trim()
        });
      });
      var previewSrc = (trigger.getAttribute("data-preview-src") || "").trim();
      if (!photos.length) {
        photos.push({ src: previewSrc, desc: "", alt: "" });
      } else if (previewSrc && !photos[0].src) {
        photos[0].src = previewSrc;
      }
      return photos;
    }


    var zoomPlusIcon =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="10.5" cy="10.5" r="6.2" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M15.2 15.2 L20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M10.5 7.6 V13.4 M7.6 10.5 H13.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
      "</svg>";
    var zoomMinusIcon =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="10.5" cy="10.5" r="6.2" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M15.2 15.2 L20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M7.6 10.5 H13.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
      "</svg>";

    function currentImage() {
      return stage.querySelector(".preview-image");
    }

    function setZoomButton(atMax) {
      if (!zoomBtn) return;
      zoomBtn.innerHTML = atMax ? zoomMinusIcon : zoomPlusIcon;
      zoomBtn.classList.toggle("is-zoomed", atMax);
    }

    function placeFollower() {
      if (!zoomBtn) return;
      var show = zoomAvailable && pointer.inside && !overlay.hidden;
      zoomBtn.hidden = !show;
      if (!show) return;
      zoomBtn.style.left = pointer.x + "px";
      zoomBtn.style.top = pointer.y + "px";
    }

    function imageIsLargerThanStage() {
      var img = currentImage();
      if (!img) return false;
      return img.offsetWidth > stage.clientWidth + 1 || img.offsetHeight > stage.clientHeight + 1;
    }

    function updatePanState() {
      stage.classList.toggle("is-pannable", imageIsLargerThanStage());
    }

    function resetZoomStyles(img) {
      if (!img) return;
      img.style.width = "";
      img.style.height = "";
      img.style.maxWidth = "";
      img.style.maxHeight = "";
      img.classList.remove("is-enlarged");
    }

    function unlockStageHeight() {
      stage.style.height = "";
      stage.style.maxHeight = "";
      stage.classList.remove("is-zoomed");
    }

    function lockStageHeight() {
      if (!stageFitHeight) stageFitHeight = Math.round(stage.getBoundingClientRect().height);
      if (!stageFitHeight) return;
      stage.style.height = stageFitHeight + "px";
      stage.style.maxHeight = stageFitHeight + "px";
      stage.classList.add("is-zoomed");
    }

    function fitPreviewToFrame() {
      var frame = stage.parentElement;
      if (!frame || !frame.classList.contains("preview-frame")) return;
      var h = Math.round(frame.getBoundingClientRect().height);
      if (h > 0) stage.style.setProperty("--preview-fit-h", h + "px");
    }

    function measureFit(img) {
      resetZoomStyles(img);
      unlockStageHeight();
      fitPreviewToFrame();
      fitWidth = img.getBoundingClientRect().width || img.clientWidth || 0;
      stageFitHeight = Math.round(stage.getBoundingClientRect().height);
    }

    function canZoom(img) {
      if (!img || !img.naturalWidth || !fitWidth) return false;
      return img.naturalWidth > fitWidth + 1;
    }

    function applyZoom() {
      var img = currentImage();
      if (!img) {
        zoomAvailable = false;
        placeFollower();
        updatePanState();
        return;
      }
      if (!img.naturalWidth) {
        zoomAvailable = false;
        placeFollower();
        img.addEventListener("load", function onLoad() {
          img.removeEventListener("load", onLoad);
          if (currentImage() !== img) return;
          measureFit(img);
          applyZoom();
        });
        return;
      }
      if (!fitWidth) measureFit(img);
      if (!canZoom(img)) {
        zoomLevel = 0;
        resetZoomStyles(img);
        zoomAvailable = false;
        placeFollower();
        updatePanState();
        return;
      }
      zoomAvailable = true;
      if (zoomLevel <= 0) {
        zoomLevel = 0;
        resetZoomStyles(img);
        unlockStageHeight();
        setZoomButton(false);
        stage.scrollTop = 0;
        stage.scrollLeft = 0;
        placeFollower();
        updatePanState();
        return;
      }
      var target = fitWidth + (img.naturalWidth - fitWidth) * (zoomLevel / zoomSteps);
      if (target > img.naturalWidth) target = img.naturalWidth;
      img.style.maxWidth = "none";
      img.style.maxHeight = "none";
      img.style.width = target + "px";
      img.style.height = "auto";
      img.classList.add("is-enlarged");
      lockStageHeight();
      setZoomButton(zoomLevel >= zoomSteps);
      placeFollower();
      updatePanState();
    }

    function toggleZoom() {
      var img = currentImage();
      if (!img || !canZoom(img)) return;
      if (zoomLevel >= zoomSteps) zoomLevel = 0;
      else zoomLevel += 1;
      applyZoom();
    }

    function showPhoto(index) {
      if (!album.length) return;
      albumIndex = (index + album.length) % album.length;
      var photo = album[albumIndex];
      var old = stage.querySelector(".preview-image, .preview-video");
      if (old) old.remove();
      zoomLevel = 0;
      fitWidth = 0;
      stageFitHeight = 0;
      unlockStageHeight();
      if (photo.src && photo.type === "video") {
        var video = document.createElement("video");
        video.className = "preview-video";
        video.src = photo.src;
        if (/wintersolstics\.mov/i.test(photo.src)) video.style.aspectRatio = "2480 / 3508";
        else if (/wish_2025\.mov/i.test(photo.src)) video.style.aspectRatio = "1080 / 1920";
        else video.style.aspectRatio = "9 / 16";
        video.controls = true;
        video.playsInline = true;
        video.preload = "auto";
        video.removeAttribute("poster");
        var lockVideoBox = function () {
          if (!video.videoWidth || !video.videoHeight) return;
          video.style.aspectRatio = video.videoWidth + " / " + video.videoHeight;
          video.removeAttribute("width");
          video.removeAttribute("height");
        };
        video.addEventListener("loadedmetadata", lockVideoBox);
        video.addEventListener("loadeddata", function () {
          lockVideoBox();
          if (video.paused && video.currentTime === 0) {
            try { video.currentTime = 0; } catch (e) {}
          }
        });
        video.setAttribute("aria-label", photo.alt || albumTitle);
        stage.appendChild(video);
      } else if (photo.src) {
        var img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || albumTitle;
        img.className = "preview-image";
        img.draggable = false;
        img.tabIndex = 0;
        stage.appendChild(img);
      }
      applyZoom();
      var desc = photo.desc || albumFallbackDesc;
      descEl.textContent = desc;
      descEl.hidden = !desc;
      var many = album.length > 1;
      prevBtn.hidden = !many;
      nextBtn.hidden = !many;
      countEl.hidden = !many;
      countEl.textContent = many ? (albumIndex + 1) + " / " + album.length : "";
      fitPreviewToFrame();
      var fitted = currentImage();
      if (fitted && zoomLevel <= 0) measureFit(fitted);
    }

    function closePreview() {
      if (overlay.hidden) return;
      overlay.hidden = true;
      document.body.classList.remove("preview-open");
      var old = stage.querySelector(".preview-image, .preview-video");
      if (old) old.remove();
      zoomLevel = 0;
      fitWidth = 0;
      zoomAvailable = false;
      pointer.inside = false;
      drag = null;
      placeFollower();
      album = [];
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function openPreview(trigger) {
      lastFocus = trigger;
      albumTitle = trigger.getAttribute("data-preview-title") || "";
      albumFallbackDesc = (trigger.getAttribute("data-preview-desc") || "").trim();
      album = albumPhotos(trigger);
      titleEl.textContent = albumTitle;
      overlay.hidden = false;
      document.body.classList.add("preview-open");
      showPhoto(0);
      closeBtn.focus();
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openPreview(trigger);
      });
    });

    window.addEventListener("resize", function () {
      if (overlay.hidden) return;
      fitPreviewToFrame();
      var fitted = currentImage();
      if (fitted && zoomLevel <= 0) measureFit(fitted);
      else if (zoomLevel > 0) applyZoom();
    });

    if (zoomBtn) {
      zoomBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        toggleZoom();
      });
    }


    function pointOverImage(event) {
      var img = currentImage();
      if (!img) return false;
      var r = img.getBoundingClientRect();
      return event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom;
    }

    stage.addEventListener("pointermove", function (event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = pointOverImage(event);
      if (drag && drag.active) {
        var dx = event.clientX - drag.x;
        var dy = event.clientY - drag.y;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) drag.moved = true;
        if (drag.moved && drag.pannable) {
          stage.scrollLeft = drag.scrollLeft - dx;
          stage.scrollTop = drag.scrollTop - dy;
          stage.classList.add("is-dragging");
        }
      }
      placeFollower();
    });

    stage.addEventListener("pointerleave", function () {
      if (drag && drag.active) return;
      pointer.inside = false;
      placeFollower();
    });

    stage.addEventListener("pointerdown", function (event) {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      if (event.target.closest && event.target.closest(".preview-arrow, video")) return;
      if (!pointOverImage(event) && event.target !== currentImage()) return;
      drag = {
        active: true,
        moved: false,
        pannable: imageIsLargerThanStage(),
        x: event.clientX,
        y: event.clientY,
        scrollLeft: stage.scrollLeft,
        scrollTop: stage.scrollTop,
        id: event.pointerId
      };
      if (stage.setPointerCapture) {
        try { stage.setPointerCapture(event.pointerId); } catch (err) {}
      }
    });

    function endDrag(event) {
      if (!drag || !drag.active) return;
      var wasDrag = drag.moved;
      drag.active = false;
      stage.classList.remove("is-dragging");
      if (stage.releasePointerCapture && drag.id != null) {
        try { stage.releasePointerCapture(drag.id); } catch (err) {}
      }
      drag = null;
      if (wasDrag) {
        suppressZoomClick = true;
        return;
      }
      if (event && event.target && event.target.closest && event.target.closest(".preview-arrow")) return;
      toggleZoom();
    }

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", function () {
      if (!drag) return;
      drag.active = false;
      drag = null;
      stage.classList.remove("is-dragging");
    });

    stage.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });

    prevBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      showPhoto(albumIndex - 1);
    });
    nextBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      showPhoto(albumIndex + 1);
    });

    closeBtn.addEventListener("click", closePreview);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) closePreview();
    });
    document.addEventListener("keydown", function (event) {
      if (overlay.hidden) return;
      if (event.key === "Escape") {
        closePreview();
        return;
      }
      if (album.length < 2) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPhoto(albumIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(albumIndex + 1);
      }
    });
  }

  function bindVideos() {
    var localVideos = {
      "p-LUtfdlo20": "assets/animate/story-p-LUtfdlo20.mp4",
      "6hgnJdKWRSs": "assets/animate/story-6hgnJdKWRSs.mp4",
      "PP8S1S-aA9g": "assets/animate/story-PP8S1S-aA9g.mp4",
      "NNAQVqn6Uf4": "0code 開發 ★ Codex + Figma MPC ★ 免費 API 推介，唔洗再四圍試！🔥.mp4",
      "FjGrfwFj_lY": "超狂的「聽睇讀」英文學習神器！實際開發流程全公開 🛠️｜Side Project 分享.mp4",
      "xp3OpErJQi4": "✨ Translation App 2.0 線上書店 + 翻譯平台.mp4"
    };
    document.querySelectorAll("[data-video]").forEach(function (button) {
      var id = button.getAttribute("data-video");
      if (id && !button.querySelector("img.video-cover")) {
        var img = document.createElement("img");
        img.className = "video-cover";
        img.alt = "";
        img.src = "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/hqdefault.jpg";
        img.addEventListener("error", function () {
          var localCover = prefix + "assets/images/videos/" + id + ".jpg";
          if (img.getAttribute("src") !== localCover) img.src = localCover;
        });
        button.insertBefore(img, button.firstChild);
        button.classList.add("has-cover");
      }
      button.addEventListener("click", function () {
        var local = localVideos[id];
        if (location.protocol === "file:" && local) {
          var video = document.createElement("video");
          video.className = "aspect-video w-full bg-black";
          video.controls = true;
          video.autoplay = true;
          video.playsInline = true;
          video.poster = prefix + "assets/images/videos/" + id + ".jpg";
          video.src = prefix + local;
          button.replaceWith(video);
          video.play().catch(function () {});
          return;
        }
        if (location.protocol === "file:") {
          return;
        }
        var frame = document.createElement("iframe");
        frame.className = "aspect-video w-full bg-black";
        frame.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0";
        frame.title = button.getAttribute("aria-label") || "Video";
        frame.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture";
        frame.allowFullscreen = true;
        button.replaceWith(frame);
      });
    });
  }

  var lang = currentLang();
  rememberAnchors();
  applyLang(lang);
  renderHeader(lang);
  renderFooter(lang);
  layoutGraphicColumns();
  window.addEventListener("resize", layoutGraphicColumns);
  bindFilters();

  /* work.html: same 精選作品集 section as index.html, with a filter preselected.
     ?filter=build | content | video | all | product, or #build etc. No value = UXUI Design. */
  (function applyWorkPageFilter() {
    if (!/\/work\.html$/.test(location.pathname)) return;
    var allowed = ["all", "product", "build", "content", "video"];
    var key = "product";
    var q = /[?&]filter=([^&#]*)/.exec(location.search);
    var h = (location.hash || "").replace(/^#/, "");
    if (q && allowed.indexOf(decodeURIComponent(q[1])) !== -1) key = decodeURIComponent(q[1]);
    else if (allowed.indexOf(h) !== -1) key = h;
    document.querySelectorAll('.filter-row [data-filter="' + key + '"]').forEach(function (button) {
      button.click();
    });
    if (/[?&]sort=book(?:&|$)/.test(location.search)) {
      document.querySelectorAll('section.work-group[data-group="video"] .work-grid').forEach(function (grid) {
        var cards = Array.prototype.slice.call(grid.children);
        var front = [];
        var rest = [];
        cards.forEach(function (card) {
          var tag = card.querySelector("p");
          var text = tag ? tag.textContent : "";
          if (text.indexOf("書本推廣") !== -1 && text.indexOf("影片拍攝") !== -1) front.push(card);
          else if (/Book Promotion/i.test(text) && /Video Shooting/i.test(text)) front.push(card);
          else rest.push(card);
        });
        front.concat(rest).forEach(function (card) { grid.appendChild(card); });
      });
    }
  })();
  bindVideos();
  bindPreview();

  /* Work pages (/work/): click any image to open an enlarged view.
     The sitemap keeps its own popup, and a drag on a compare slider never opens this one. */
  function bindWorkZoom() {
    if (!inWork) return;
    var main = document.querySelector("main") || document.body;

    var overlay = document.createElement("div");
    overlay.className = "work-zoom";
    overlay.id = "work-zoom";
    overlay.hidden = true;
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.innerHTML =
      '<button type="button" class="work-zoom-close" aria-label="Close">\u00d7</button>' +
      '<div class="work-zoom-body"></div>';
    document.body.appendChild(overlay);
    var body = overlay.querySelector(".work-zoom-body");
    var closeBtn = overlay.querySelector(".work-zoom-close");
    var opener = null;
    var cropState = null;

    function isZh(node) {
      var panel = node && node.closest ? node.closest("[data-lang-panel]") : null;
      if (panel) return panel.getAttribute("data-lang-panel") === "zh";
      return (document.documentElement.getAttribute("data-lang") || document.documentElement.lang) === "zh";
    }

    function isSitemap(img) {
      return !!(img.closest("[data-sitemap-zoom]") || img.closest("#sitemap-lightbox") || img.closest(".lightbox"));
    }

    function zoomableImages() {
      return Array.prototype.filter.call(main.querySelectorAll("img"), function (img) {
        if (isSitemap(img)) return false;
        if (img.closest("[data-compare]")) return false;
        if (img.closest("a")) return false;
        if (img.closest("[data-no-zoom]")) return false;
        if (img.closest("#site-header") || img.closest("#site-footer")) return false;
        return true;
      });
    }

    function markZoomable() {
      zoomableImages().forEach(function (img) { img.classList.add("work-zoomable"); });
      document.querySelectorAll("[data-compare]").forEach(function (box) {
        box.classList.add("work-zoomable-compare");
      });
    }

    /* Fit the image to the screen, enlarging small images such as logos. */
    var fullState = null;
    function sizeFull() {
      var img = fullState;
      if (!img || cropState) return;
      if (img.classList.contains("work-zoom-page-img")) {
        img.style.width = "100%";
        img.style.height = "auto";
        img.style.maxWidth = "none";
        img.style.maxHeight = "none";
        return;
      }
      var nw = img.naturalWidth, nh = img.naturalHeight;
      if (!nw || !nh) {
        img.addEventListener("load", sizeFull, { once: true });
        return;
      }
      var maxW = Math.min(window.innerWidth * 0.96, 1800);
      var maxH = window.innerHeight - 80;
      var scale = Math.min(maxW / nw, maxH / nh);
      img.style.width = Math.round(nw * scale) + "px";
      img.style.height = Math.round(nh * scale) + "px";
    }

    function sizeCrop() {
      if (!cropState) return;
      var maxW = Math.min(window.innerWidth * 0.96, 1800);
      var maxH = window.innerHeight - 80;
      var w = Math.min(maxW, maxH * cropState.ratio);
      cropState.el.style.width = Math.round(w) + "px";
      cropState.el.style.height = Math.round(w / cropState.ratio) + "px";
    }

    function openZoom(content, from, label) {
      var zh = isZh(from);
      opener = from;
      body.replaceChildren(content);
      overlay.setAttribute("aria-label", label || (zh ? "放大圖片" : "Enlarged image"));
      closeBtn.setAttribute("aria-label", zh ? "關閉" : "Close");
      overlay.hidden = false;
      document.body.classList.add("work-zoom-open");
      sizeCrop();
      closeBtn.focus();
    }

    function closeZoom() {
      if (overlay.hidden) return;
      overlay.hidden = true;
      document.body.classList.remove("work-zoom-open");
      body.replaceChildren();
      cropState = null;
      fullState = null;
      overlay.classList.remove("is-page");
      overlay.scrollTop = 0;
      body.scrollTop = 0;
      if (opener && opener.focus) {
        try { opener.focus({ preventScroll: true }); } catch (err) { opener.focus(); }
      }
      opener = null;
    }

    function showCropFrame(box, img, openerNode) {
      var rect = box.getBoundingClientRect();
      var frame = document.createElement("div");
      frame.className = "work-zoom-crop";
      var shift = getComputedStyle(box).getPropertyValue("--crop-shift").trim() || "0%";
      frame.style.setProperty("--crop-shift", shift);
      var copy = document.createElement("img");
      copy.src = img.currentSrc || img.src;
      copy.alt = img.getAttribute("alt") || "";
      frame.appendChild(copy);
      cropState = { el: frame, ratio: (box.clientWidth || rect.width) / (box.clientHeight || rect.height) };
      openZoom(frame, openerNode || img, copy.alt);
    }

    function scrollPageToPreview(crop, img) {
      var shift = getComputedStyle(crop).getPropertyValue("--crop-shift").trim() || "0%";
      var pct = Math.abs(parseFloat(shift) || 0) / 100;
      function go() {
        if (!img.naturalHeight) {
          img.addEventListener("load", go, { once: true });
          return;
        }
        sizeFull();
        var scroller = body;
        var scrollerBox = scroller.getBoundingClientRect();
        var imgBox = img.getBoundingClientRect();
        var target = scroller.scrollTop + (imgBox.top - scrollerBox.top) + pct * imgBox.height;
        var end = Math.max(0, target);
        scroller.scrollTop = 0;
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || end < 1) {
          body.scrollTop = end;
          return;
        }
        var start = 0;
        var started = performance.now();
        var duration = Math.min(1400, Math.max(700, end * 0.45));
        function step() {
          if (overlay.hidden || !overlay.classList.contains("is-page")) return;
          var t = Math.min(1, (performance.now() - started) / duration);
          var eased = 1 - Math.pow(1 - t, 3);
          body.scrollTop = start + (end - start) * eased;
          if (t < 1) setTimeout(step, 16);
        }
        setTimeout(step, 16);
      }
      go();
    }

    function showImage(img) {
      var finalCrop = img.closest(".final-crop");
      if (finalCrop) {
        cropState = null;
        fullState = null;
        var page = document.createElement("img");
        page.className = "work-zoom-full work-zoom-page-img";
        page.src = img.currentSrc || img.src;
        page.alt = img.getAttribute("alt") || "";
        fullState = page;
        overlay.classList.add("is-page");
        openZoom(page, img, img.getAttribute("alt") || "");
        scrollPageToPreview(finalCrop, page);
        return;
      }
      cropState = null;
      fullState = null;
      var big = document.createElement("img");
      big.className = "work-zoom-full";
      big.src = img.currentSrc || img.src;
      big.alt = img.getAttribute("alt") || "";
      fullState = big;
      openZoom(big, img, img.getAttribute("alt") || "");
      sizeFull();
    }

    /* Show one side of a compare slide, cropped exactly as the slide shows it. */
    function showCompareSide(box, img) {
      if (!box.classList.contains("crop")) {
        showImage(img);
        opener = box.querySelector("input[type=range]") || box;
        return;
      }
      var rect = box.getBoundingClientRect();
      var frame = document.createElement("div");
      frame.className = "work-zoom-crop";
      var shift = getComputedStyle(box).getPropertyValue("--crop-shift").trim() || "0%";
      frame.style.setProperty("--crop-shift", shift);
      var copy = document.createElement("img");
      copy.src = img.currentSrc || img.src;
      copy.alt = img.getAttribute("alt") || "";
      frame.appendChild(copy);
      cropState = { el: frame, ratio: (box.clientWidth || rect.width) / (box.clientHeight || rect.height) };
      openZoom(frame, box.querySelector("input[type=range]") || box, copy.alt);
    }

    markZoomable();

    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      if (target.closest(".work-zoom")) return;
      var img = target.closest("img");
      if (!img || !main.contains(img)) return;
      if (!img.classList.contains("work-zoomable")) return;
      event.preventDefault();
      showImage(img);
    });

    /* Compare sliders: remember where the press started and where the divider was. */
    var press = null;
    document.addEventListener("pointerdown", function (event) {
      press = null;
      var target = event.target;
      if (!target || !target.closest) return;
      var box = target.closest("[data-compare]");
      if (!box) return;
      if (event.button != null && event.button !== 0) return;
      var range = box.querySelector("input[type=range]");
      press = {
        box: box,
        range: range,
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        value: range ? range.value : null,
        moved: false
      };
    }, true);

    document.addEventListener("pointermove", function (event) {
      if (!press || event.pointerId !== press.id) return;
      if (Math.abs(event.clientX - press.x) > 5 || Math.abs(event.clientY - press.y) > 5) press.moved = true;
    }, true);

    document.addEventListener("pointercancel", function () { press = null; }, true);

    document.addEventListener("pointerup", function (event) {
      if (!press || event.pointerId !== press.id) return;
      var p = press;
      press = null;
      if (p.moved) return;
      if (Math.abs(event.clientX - p.x) > 5 || Math.abs(event.clientY - p.y) > 5) return;
      var box = p.box;
      var rect = box.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return;
      var splitPct = p.value != null ? Number(p.value) : 50;
      /* A plain click on the range jumps the divider; put it back so the slide stays as it was. */
      if (p.range && p.value != null && p.range.value !== p.value) {
        p.range.value = p.value;
        p.range.dispatchEvent(new Event("input", { bubbles: true }));
      }
      var splitX = rect.left + rect.width * splitPct / 100;
      var img = p.x < splitX
        ? box.querySelector(".compare-top img")
        : box.querySelector(".compare-base img");
      if (!img) img = box.querySelector("img");
      if (!img) return;
      showCompareSide(box, img);
    }, true);

    closeBtn.addEventListener("click", closeZoom);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay || event.target === body) closeZoom();
    });
    document.addEventListener("keydown", function (event) {
      if (overlay.hidden) return;
      if (event.key === "Escape") { event.preventDefault(); closeZoom(); }
      if (event.key === "Tab") { event.preventDefault(); closeBtn.focus(); }
    });
    window.addEventListener("resize", function () { sizeCrop(); sizeFull(); });
  }
  bindWorkZoom();
})();
