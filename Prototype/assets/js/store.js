/* ==========================================================================
   Store — localStorage-backed mock state
   Used for: form data flowing across wizard steps, auth session, drafts
   ========================================================================== */

const STORE = {
  _key(ns) { return `mvip.${ns}`; },

  get(ns, fallback) {
    try {
      const raw = localStorage.getItem(this._key(ns));
      return raw ? JSON.parse(raw) : (fallback ?? null);
    } catch (e) {
      return fallback ?? null;
    }
  },

  set(ns, value) {
    localStorage.setItem(this._key(ns), JSON.stringify(value));
    return value;
  },

  patch(ns, partial) {
    const current = this.get(ns, {}) || {};
    const next = { ...current, ...partial };
    this.set(ns, next);
    return next;
  },

  clear(ns) {
    localStorage.removeItem(this._key(ns));
  },

  // Namespaces used across the prototype
  NS: {
    SESSION: "session",
    SELL_FORM: "sellForm",
    UI: "ui",
  },
};
