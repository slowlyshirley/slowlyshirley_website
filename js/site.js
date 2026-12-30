(function () {
  var inWork = /\/work\//.test(location.pathname);
  var prefix = inWork ? "../" : "";
  var home = prefix + "index.html";

  var copy = {
    en: {
      homeLabel: "Slowly Shirley — home",
      navWork: "Case Studies",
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

    [
      [t.navWork, home + "#work"],
      [t.navAbout, home + "#about"],
      [t.navContact, home + "#contact"]
    ].forEach(function (item) {
      var link = document.createElement("a");
      link.className = "rounded-full px-2 text-[var(--dim)] hover:text-[var(--text)] sm:px-3";
      link.href = item[1];
      link.textContent = item[0];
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
        applyLang(pair[0]);
        renderHeader(pair[0]);
        renderFooter(pair[0]);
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

  function bindFilters() {
    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        var panel = button.closest("[data-lang-panel]") || document;
        var key = button.getAttribute("data-filter");
        panel.querySelectorAll("[data-filter]").forEach(function (other) {
          var on = other === button;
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
            ? (zh ? "網頁設計與開發" : "Build")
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
      '<div class="preview-stage">' +
      '<button type="button" class="preview-arrow preview-prev" aria-label="Previous photo / 上一張" hidden>‹</button>' +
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

    function measureFit(img) {
      resetZoomStyles(img);
      fitWidth = img.getBoundingClientRect().width || img.clientWidth || 0;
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
      if (photo.src && photo.type === "video") {
        var video = document.createElement("video");
        video.className = "preview-video";
        video.src = photo.src;
        video.controls = true;
        video.playsInline = true;
        video.preload = "auto";
        video.removeAttribute("poster");
        var lockVideoBox = function () {
          if (!video.videoWidth || !video.videoHeight) return;
          video.width = video.videoWidth;
          video.height = video.videoHeight;
        };
        video.addEventListener("loadedmetadata", lockVideoBox);
        video.addEventListener("loadeddata", function () {
          lockVideoBox();
          if (video.paused && video.currentTime === 0) {
            try { video.currentTime = 0; } catch (e) {}
          }
        });
        video.setAttribute("aria-label", photo.alt || albumTitle);
        stage.insertBefore(video, prevBtn);
      } else if (photo.src) {
        var img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || albumTitle;
        img.className = "preview-image";
        img.draggable = false;
        img.tabIndex = 0;
        stage.insertBefore(img, prevBtn);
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
    document.querySelectorAll("[data-video]").forEach(function (button) {
      button.addEventListener("click", function () {
        var id = button.getAttribute("data-video");
        var frame = document.createElement("iframe");
        frame.className = "aspect-video w-full bg-black";
        frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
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
  bindVideos();
  bindPreview();
})();
