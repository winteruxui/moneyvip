/* ==========================================================================
   Router — hash-based, with page transition + scroll restore
   Route meta: { render(root, params), nav: navKey|null, title }
   ========================================================================== */

const ROUTER = {
  routes: new Map(),
  navKeys: ["home", "sell", "payment", "contract", "profile"],
  _scrollPositions: {},
  _currentPath: null,

  register(path, meta) {
    this.routes.set(path, meta);
  },

  matchRoute(hash) {
    const path = (hash || "#/home").replace(/^#/, "");
    // exact match first
    if (this.routes.has(path)) return { meta: this.routes.get(path), params: {}, path };
    // param match e.g. /assets/:id
    for (const [pattern, meta] of this.routes.entries()) {
      if (!pattern.includes(":")) continue;
      const patternParts = pattern.split("/");
      const pathParts = path.split("/");
      if (patternParts.length !== pathParts.length) continue;
      const params = {};
      let ok = true;
      for (let i = 0; i < patternParts.length; i++) {
        if (patternParts[i].startsWith(":")) {
          params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
        } else if (patternParts[i] !== pathParts[i]) {
          ok = false;
          break;
        }
      }
      if (ok) return { meta, params, path };
    }
    return null;
  },

  init() {
    window.addEventListener("hashchange", () => this._handle());
    this._handle(true);
  },

  navigate(path) {
    window.location.hash = path;
  },

  back() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      this.navigate("#/home");
    }
  },

  _handle(isInitial) {
    if (this._currentPath) {
      const scroller = document.getElementById("app-content");
      if (scroller) this._scrollPositions[this._currentPath] = scroller.scrollTop;
    }

    const match = this.matchRoute(window.location.hash);
    const content = document.getElementById("app-content");
    const bottomNav = document.getElementById("bottom-nav-root");

    if (!match) {
      this._renderComingSoon(content, window.location.hash.replace(/^#/, "") || "unknown");
      if (bottomNav) bottomNav.style.display = "none";
      return;
    }

    const { meta, params, path } = match;
    this._currentPath = path;

    content.innerHTML = "";
    const page = UI.el(`<div class="page-enter"></div>`);
    content.appendChild(page);

    try {
      meta.render(page, params);
    } catch (err) {
      console.error("Route render error:", path, err);
      page.innerHTML = `<div class="page-container" style="padding-top:32px"><p class="type-lg">เกิดข้อผิดพลาดในการแสดงผลหน้านี้</p><p class="type-sm ink-500">${err.message}</p></div>`;
    }

    if (bottomNav) {
      if (meta.nav) {
        bottomNav.style.display = "";
        this._renderBottomNav(bottomNav, meta.nav);
        content.classList.remove("no-nav-pad");
      } else {
        bottomNav.style.display = "none";
        content.classList.add("no-nav-pad");
      }
    }

    document.title = meta.title ? `${meta.title} · MoneyVIP` : "MoneyVIP";

    requestAnimationFrame(() => {
      content.scrollTop = isInitial ? 0 : this._scrollPositions[path] || 0;
    });
  },

  _renderBottomNav(root, activeKey) {
    const items = [
      { key: "home", icon: "home", label: I18N.t("nav.home"), href: "#/home" },
      { key: "sell", icon: "sell", label: I18N.t("nav.sell"), href: "#/assets" },
      { key: "payment", icon: "payment", label: I18N.t("nav.payment"), href: "#/payment" },
      { key: "contract", icon: "contract", label: I18N.t("nav.contract"), href: "#/contracts" },
      { key: "profile", icon: "profile", label: I18N.t("nav.profile"), href: "#/profile" },
    ];
    root.innerHTML = `<nav class="bottom-nav">${items
      .map(
        (it) => `<a class="nav-item${it.key === activeKey ? " is-active" : ""}" href="${it.href}">
          ${icon(it.icon, { size: 22 })}<span>${it.label}</span>
        </a>`
      )
      .join("")}</nav>`;
  },

  _renderComingSoon(root, path) {
    root.innerHTML = `
      <header class="header header--sub">
        <button class="header__back" onclick="ROUTER.back()">${icon("chevronLeft", { size: 22 })}</button>
        <div class="header__title">${I18N.t("common.comingSoon")}</div>
      </header>
      <div class="page-container" style="padding-top:64px; text-align:center;">
        <div class="empty-state">
          <div class="empty-state__icon">${icon("checklist", { size: 28 })}</div>
          <div class="empty-state__title">${I18N.t("common.comingSoon")}</div>
          <div class="empty-state__desc">${I18N.t("common.comingSoonDesc")}<br><code style="font-size:11px;color:var(--ink-400)">#/${path}</code></div>
          <a class="btn btn-secondary" href="flowmap.html">${I18N.t("common.backToFlowmap")}</a>
        </div>
      </div>`;
  },
};
