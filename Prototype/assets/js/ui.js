/* ==========================================================================
   UI helpers — render, overlay (modal/sheet), toast, format, validate
   ========================================================================== */

const UI = {
  /* ── DOM helpers ───────────────────────────────────────────────── */
  el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  },

  mount(root, html) {
    root.innerHTML = html;
  },

  /* ── Formatting ────────────────────────────────────────────────── */
  money(n, opts) {
    opts = opts || {};
    const num = Number(n) || 0;
    const formatted = num.toLocaleString("th-TH", {
      minimumFractionDigits: opts.decimals ?? 0,
      maximumFractionDigits: opts.decimals ?? 0,
    });
    return opts.symbol === false ? formatted : `฿${formatted}`;
  },

  percent(n) {
    return `${Number(n)}%`;
  },

  /* ── Overlay stack (modal / sheet) ────────────────────────────── */
  _overlayRoot: null,
  overlayRoot() {
    if (!this._overlayRoot) {
      this._overlayRoot = document.getElementById("overlay-root");
    }
    return this._overlayRoot;
  },

  openModal(innerHtml, opts) {
    return this._openOverlay(`<div class="modal" role="dialog" aria-modal="true">${innerHtml}</div>`, opts);
  },

  openSheet(innerHtml, opts) {
    return this._openOverlay(
      `<div class="sheet" role="dialog" aria-modal="true"><div class="sheet__handle"></div>${innerHtml}</div>`,
      opts
    );
  },

  _openOverlay(innerHtml, opts) {
    opts = opts || {};
    const root = this.overlayRoot();
    const wrap = this.el(`<div class="overlay">${innerHtml}</div>`);
    root.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add("is-open"));

    const close = () => {
      wrap.classList.remove("is-open");
      setTimeout(() => wrap.remove(), 320);
      if (opts.onClose) opts.onClose();
    };

    if (opts.dismissible !== false) {
      wrap.addEventListener("click", (e) => {
        if (e.target === wrap) close();
      });
    }
    wrap.querySelectorAll("[data-close-overlay]").forEach((btn) => {
      btn.addEventListener("click", close);
    });

    return { el: wrap, close };
  },

  closeAllOverlays() {
    this.overlayRoot().querySelectorAll(".overlay").forEach((o) => o.remove());
  },

  /* ── Toast ─────────────────────────────────────────────────────── */
  _toastRoot: null,
  toastRoot() {
    if (!this._toastRoot) this._toastRoot = document.getElementById("toast-root");
    return this._toastRoot;
  },

  toast(message, opts) {
    opts = opts || {};
    const kind = opts.kind || "success"; // success | error | info
    const node = this.el(
      `<div class="toast${kind !== "success" ? ` is-${kind}` : ""}">${icon(
        kind === "error" ? "warning" : kind === "info" ? "info" : "checkCircle",
        { size: 18 }
      )}<span>${message}</span></div>`
    );
    this.toastRoot().appendChild(node);
    setTimeout(() => {
      node.style.transition = "opacity 220ms ease";
      node.style.opacity = "0";
      setTimeout(() => node.remove(), 220);
    }, opts.duration || 2600);
  },

  /* ── Validation ────────────────────────────────────────────────── */
  validators: {
    required: (v) => (v && String(v).trim().length > 0) || "กรุณากรอกข้อมูลนี้",
    phone: (v) => /^0\d{9}$/.test(v) || "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (10 หลัก)",
    minLen: (n) => (v) => (v && v.length >= n) || `ต้องมีอย่างน้อย ${n} ตัวอักษร`,
    match: (otherVal, msg) => (v) => v === otherVal || msg || "ข้อมูลไม่ตรงกัน",
    email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "รูปแบบอีเมลไม่ถูกต้อง",
  },

  setFieldError(fieldEl, message) {
    fieldEl.classList.add("has-error");
    const err = fieldEl.querySelector(".field__error");
    if (err) err.querySelector("span")?.remove() || (err.innerHTML = `${icon("warning", { size: 14 })}<span>${message}</span>`);
  },

  clearFieldError(fieldEl) {
    fieldEl.classList.remove("has-error");
  },

  /* ── Misc ──────────────────────────────────────────────────────── */
  formatCountdown(totalSeconds) {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = Math.floor(totalSeconds % 60);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(h)} : ${pad(m)} : ${pad(s)}`;
  },
};
