/* ==========================================================================
   Arystanbek Zhaparov — Portfolio Interactive Logic
   XSS-safe DOM rendering (textContent only), trilingual i18n, theme toggle,
   course filtering, responsive navigation, and local inquiry validation.
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_LANG_KEY = "az_lang";
  var STORAGE_THEME_KEY = "az_theme";
  var SUPPORTED_LANGS = ["kk", "ru", "en"];

  var state = {
    lang: "en",
    filter: "all",
    theme: "light"
  };

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Graceful fallback when storage is unavailable (private mode / blocked storage)
    }
  }

  function getNested(obj, path) {
    return path.split(".").reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : null;
    }, obj);
  }

  function getDict() {
    var all = window.PORTFOLIO_I18N || {};
    return all[state.lang] || all.en;
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function renderCourses() {
    var grid = document.getElementById("courses-grid");
    if (!grid) return;
    var dict = getDict();
    var courses = dict.courses.items || [];
    var statusLabels = dict.courses.statusLabels || {};

    var filtered = courses.filter(function (item) {
      return state.filter === "all" || item.status === state.filter;
    });

    grid.textContent = "";
    filtered.forEach(function (course) {
      var card = createEl("article", "card");
      var top = createEl("div", "card-top");
      top.appendChild(createEl("span", "card-code", course.code));

      var badge = createEl(
        "span",
        "badge badge-" + course.status,
        statusLabels[course.status] || course.status
      );
      top.appendChild(badge);

      card.appendChild(top);
      card.appendChild(createEl("h3", "card-title", course.title));
      card.appendChild(createEl("p", "card-desc", course.desc));
      card.appendChild(createEl("p", "card-meta", course.term));
      grid.appendChild(card);
    });
  }

  function renderProjects() {
    var grid = document.getElementById("projects-grid");
    if (!grid) return;
    var dict = getDict();
    var projects = dict.projects.items || [];

    grid.textContent = "";
    projects.forEach(function (proj) {
      var card = createEl("article", "card");
      var top = createEl("div", "card-top");
      var badge = createEl("span", "badge badge-" + proj.status, proj.statusLabel);
      top.appendChild(badge);
      card.appendChild(top);

      card.appendChild(createEl("h3", "card-title", proj.title));
      card.appendChild(createEl("p", "card-desc", proj.desc));

      var tags = createEl("ul", "tag-list");
      (proj.tags || []).forEach(function (t) {
        tags.appendChild(createEl("li", "", t));
      });
      card.appendChild(tags);

      if (proj.link) {
        var link = createEl("a", "card-link", dict.projects.viewGithub);
        link.href = proj.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.appendChild(link);
      }
      grid.appendChild(card);
    });
  }

  function renderSimpleCards(containerId, items) {
    var grid = document.getElementById(containerId);
    if (!grid) return;
    grid.textContent = "";
    (items || []).forEach(function (item) {
      var card = createEl("article", "card");
      var top = createEl("div", "card-top");
      top.appendChild(createEl("span", "card-code", item.code));
      card.appendChild(top);
      card.appendChild(createEl("h3", "card-title", item.title));
      card.appendChild(createEl("p", "card-desc", item.desc));
      grid.appendChild(card);
    });
  }

  function applyTranslations() {
    var dict = getDict();
    document.documentElement.lang = state.lang;

    var titleEl = document.getElementById("page-title");
    if (titleEl && dict.meta && dict.meta.title) {
      document.title = dict.meta.title;
    }

    var metaDesc = document.getElementById("meta-description");
    if (metaDesc && dict.meta && dict.meta.description) {
      metaDesc.setAttribute("content", dict.meta.description);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = getNested(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var val = getNested(dict, key);
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var val = getNested(dict, key);
      if (typeof val === "string") {
        el.setAttribute("aria-label", val);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      var val = getNested(dict, key);
      if (typeof val === "string") {
        el.setAttribute("alt", val);
      }
    });

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    renderCourses();
    renderProjects();
    renderSimpleCards("interests-grid", dict.interests.items);
    renderSimpleCards("plans-grid", dict.plans.items);

    // Clear stale validation messages on language switch
    var errName = document.getElementById("error-name");
    var errMsg = document.getElementById("error-message");
    if (errName) errName.textContent = "";
    if (errMsg) errMsg.textContent = "";
  }

  function setLanguage(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) {
      lang = "en";
    }
    state.lang = lang;
    safeStorageSet(STORAGE_LANG_KEY, lang);
    applyTranslations();
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    safeStorageSet(STORAGE_THEME_KEY, state.theme);
  }

  function initLanguage() {
    var saved = safeStorageGet(STORAGE_LANG_KEY);
    if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
      state.lang = saved;
    } else {
      state.lang = "en";
    }
    applyTranslations();

    document.querySelectorAll(".lang-btn[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  function initTheme() {
    var saved = safeStorageGet(STORAGE_THEME_KEY);
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }

    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }
  }

  function initFilters() {
    document.querySelectorAll(".filter-btn[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.filter = btn.getAttribute("data-filter") || "all";
        document.querySelectorAll(".filter-btn[data-filter]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderCourses();
      });
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      var dict = getDict();
      toggle.setAttribute("aria-label", open ? dict.a11y.menuClose : dict.a11y.menuOpen);
    }

    toggle.addEventListener("click", function () {
      setOpen(drawer.hidden);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var nameInput = document.getElementById("sender-name");
    var topicInput = document.getElementById("sender-topic");
    var msgInput = document.getElementById("sender-message");
    var errName = document.getElementById("error-name");
    var errMsg = document.getElementById("error-message");
    var statusBox = document.getElementById("form-status");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = getDict();
      var nameVal = (nameInput.value || "").trim();
      var msgVal = (msgInput.value || "").trim();
      var valid = true;

      errName.textContent = "";
      errMsg.textContent = "";
      statusBox.hidden = true;
      statusBox.className = "form-status";

      if (nameVal.length < 2) {
        errName.textContent = dict.contact.errNameRequired;
        valid = false;
      }

      if (msgVal.length < 10) {
        errMsg.textContent = dict.contact.errMessageShort;
        valid = false;
      }

      if (!valid) {
        if (nameVal.length < 2) nameInput.focus();
        else msgInput.focus();
        return;
      }

      var topicText = topicInput.options[topicInput.selectedIndex].textContent;
      var formatted = "[" + topicText + "] " + nameVal + ":\n" + msgVal;

      function showFallback() {
        statusBox.textContent = dict.contact.successFallback + " " + formatted;
        statusBox.classList.add("success");
        statusBox.hidden = false;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(formatted).then(function () {
          statusBox.textContent = dict.contact.successCopied;
          statusBox.classList.add("success");
          statusBox.hidden = false;
        }).catch(showFallback);
      } else {
        showFallback();
      }
    });

    form.addEventListener("reset", function () {
      errName.textContent = "";
      errMsg.textContent = "";
      statusBox.hidden = true;
      statusBox.textContent = "";
    });
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-enhanced");

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  }

  function initScrollSpy() {
    var sections = document.querySelectorAll("main section[id]");
    var navLinks = document.querySelectorAll(".primary-nav .nav-link");
    if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(function (sec) { spy.observe(sec); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initLanguage();
    initFilters();
    initMobileMenu();
    initContactForm();
    initScrollReveal();
    initScrollSpy();
  });
})();
