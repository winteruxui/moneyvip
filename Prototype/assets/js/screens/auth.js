/* ==========================================================================
   Auth — Login, Register (5 steps), Forgot Password (3 steps), Legal
   Routes: A01–A10, F01–F03 (+F04 modal triggered from F03)
   ========================================================================== */

(function () {
  const NS = STORE.NS;

  /* ── Shared: hero card w/ optional back button, lang switch, stepper ── */
  function heroCard({ title, subtitle, step, totalSteps, showBack, backHref }) {
    const steps = totalSteps
      ? `<div class="hero-card__stepper">${Array.from({ length: totalSteps })
          .map((_, i) => `<div class="hero-card__step${i < step ? " is-done" : i === step - 1 ? " is-active" : ""}"></div>`)
          .join("")}</div>`
      : "";
    return `<div class="hero-card">
      <div class="row spread" style="position:relative;z-index:1">
        ${showBack ? `<a class="header__back" style="background:var(--alpha-white-30);color:#fff" href="${backHref}">${icon("chevronLeft", { size: 20 })}</a>` : "<span></span>"}
        <button class="hero-card__lang" id="lang-switch">${icon("globe", { size: 14 })} ${I18N.lang.toUpperCase()} ${icon("chevronDown", { size: 12 })}</button>
      </div>
      <div class="hero-card__title">${title}</div>
      <div class="hero-card__subtitle">${subtitle}</div>
      ${steps}
    </div>`;
  }

  function bindLangSwitch(root, rerender) {
    root.querySelector("#lang-switch")?.addEventListener("click", () => {
      I18N.setLang(I18N.lang === "th" ? "en" : "th");
      rerender();
    });
  }

  function authShell(heroHtml, bodyHtml) {
    return `<div class="page-container" style="padding-top:var(--sp-xl);display:flex;flex-direction:column;min-height:calc(100dvh - 0px)">
      ${heroHtml}
      <div class="stack gap-xl" style="margin-top:var(--sp-2xl);flex:1">${bodyHtml}</div>
    </div>`;
  }

  function fieldError(msg) {
    return `<div class="field__error">${icon("warning", { size: 14 })}<span>${msg}</span></div>`;
  }

  /* ── A01 — Login ──────────────────────────────────────────────────── */
  function renderLogin(root) {
    const t = I18N.lang === "th"
      ? { title: "เข้าสู่ระบบ", sub: "ใช้หมายเลขโทรศัพท์ที่ลงทะเบียนไว้เพื่อเข้าสู่ระบบได้ทันที", phone: "เบอร์โทรศัพท์", phoneP: "กรอกเบอร์โทรศัพท์", pass: "รหัสผ่าน", passP: "กรอกรหัสผ่าน", forgot: "ลืมรหัสผ่าน?", noAcct: "หากยังไม่มีบัญชี", register: "สมัครสมาชิก", cta: "เข้าสู่ระบบ", or: "หรือ", line: "เข้าสู่ระบบด้วย LINE", err: "เบอร์โทรศัพท์หรือรหัสผ่านไม่ถูกต้อง" }
      : { title: "Sign In", sub: "Use your registered phone number to sign in instantly", phone: "Phone number", phoneP: "Enter your phone number", pass: "Password", passP: "Enter your password", forgot: "Forgot password?", noAcct: "Don't have an account?", register: "Sign up", cta: "Sign In", or: "or", line: "Sign in with LINE", err: "Incorrect phone number or password" };

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub }),
      `
      <div class="field" id="f-phone">
        <label class="field__label">${t.phone}</label>
        <div class="field__control"><input class="input" id="in-phone" placeholder="${t.phoneP}" inputmode="numeric" maxlength="10"></div>
      </div>
      <div class="field" id="f-pass">
        <label class="field__label">${t.pass}</label>
        <div class="field__control">
          <input class="input" id="in-pass" type="password" placeholder="${t.passP}">
          <button class="field__icon-btn" id="toggle-pass">${icon("eye", { size: 18 })}</button>
        </div>
        ${fieldError(t.err)}
      </div>
      <div class="row spread">
        <a class="btn-text" href="#/forgot/phone">${t.forgot}</a>
        <span class="type-sm ink-500">${t.noAcct} <a class="btn-text" href="#/auth/register/phone">${t.register}</a></span>
      </div>
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-login">${t.cta}</button>
      <div class="row center gap-md" style="margin:var(--sp-lg) 0"><div style="flex:1;height:1px;background:var(--line)"></div><span class="type-xs ink-400">${t.or}</span><div style="flex:1;height:1px;background:var(--line)"></div></div>
      <button class="btn btn-secondary btn-block">${icon("chat", { size: 18 })} ${t.line}</button>
      `
    ));

    bindLangSwitch(root, () => renderLogin(root));
    const passField = root.querySelector("#f-pass");
    const passInput = root.querySelector("#in-pass");
    let shown = false;
    root.querySelector("#toggle-pass").addEventListener("click", () => {
      shown = !shown;
      passInput.type = shown ? "text" : "password";
      root.querySelector("#toggle-pass").innerHTML = icon(shown ? "eyeOff" : "eye", { size: 18 });
    });
    root.querySelector("#btn-login").addEventListener("click", () => {
      const phone = root.querySelector("#in-phone").value.trim();
      const pass = passInput.value;
      if (!/^0\d{9}$/.test(phone) || pass.length < 6) {
        passField.classList.add("has-error");
        return;
      }
      passField.classList.remove("has-error");
      STORE.set(NS.SESSION, { phone });
      ROUTER.navigate("#/auth/login/otp");
    });
  }
  ROUTER.register("/auth/login", { render: renderLogin, nav: null, title: "เข้าสู่ระบบ" });

  /* ── A02 — Login OTP ──────────────────────────────────────────────── */
  function renderOtpPage(root, opts) {
    const s = STORE.get(NS.SESSION, {}) || {};
    const t = I18N.lang === "th"
      ? { title: "ระบุรหัส OTP", sub: `ส่งรหัส OTP ไปให้ท่านทาง SMS`, via: "ผ่านเบอร์", ref: "Ref Code", resendPre: "ขอรหัสใหม่ได้อีกภายใน", resend: "ส่งอีกครั้ง", cta: "ยืนยัน", err: "รหัส OTP ไม่ถูกต้อง ตรวจสอบตัวเลข 6 หลักจาก SMS แล้วลองอีกครั้ง" }
      : { title: "Enter OTP", sub: "We've sent an OTP code via SMS", via: "to", ref: "Ref Code", resendPre: "Resend available in", resend: "Resend", cta: "Confirm", err: "Incorrect OTP. Check the 6-digit code from SMS and try again." };

    let seconds = 119;
    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: `${t.sub}<br><b>${s.phone || "080-000-0000"}</b>`, showBack: opts.showBack, backHref: opts.backHref, step: opts.step, totalSteps: opts.totalSteps }),
      `
      <div class="otp-group" id="otp-group">
        ${Array.from({ length: 6 }).map((_, i) => `<input class="otp-cell" id="otp-${i}" maxlength="1" inputmode="numeric">`).join("")}
      </div>
      <div id="otp-error" class="type-xs ink-500" style="text-align:center;display:none;color:var(--danger)">${t.err}</div>
      <div style="text-align:center" class="type-sm ink-500">
        Ref Code: <b class="ink-900">482913</b><br>
        <span id="resend-wrap">${t.resendPre} <b id="timer" class="tabular ink-900">01:59</b></span>
        <a class="btn-text" id="resend-link" style="display:none">${t.resend}</a>
      </div>
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-otp">${t.cta}</button>
      `
    ));

    bindLangSwitch(root, () => renderOtpPage(root, opts));

    const cells = Array.from({ length: 6 }).map((_, i) => root.querySelector(`#otp-${i}`));
    cells[0].focus();
    cells.forEach((cell, i) => {
      cell.addEventListener("input", () => {
        cell.value = cell.value.replace(/\D/g, "").slice(-1);
        if (cell.value) {
          cell.classList.add("is-filled");
          if (i < 5) cells[i + 1].focus();
        }
      });
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !cell.value && i > 0) cells[i - 1].focus();
      });
      cell.addEventListener("paste", (e) => {
        const text = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
        if (text.length === 6) {
          e.preventDefault();
          text.split("").forEach((d, idx) => { cells[idx].value = d; cells[idx].classList.add("is-filled"); });
          cells[5].focus();
        }
      });
    });

    const timerEl = root.querySelector("#timer");
    function paintTimer() {
      const m = String(Math.floor(seconds / 60)).padStart(2, "0");
      const sec = String(seconds % 60).padStart(2, "0");
      if (timerEl) timerEl.textContent = `${m}:${sec}`;
    }
    paintTimer();
    const timer = setInterval(() => {
      seconds--;
      if (seconds <= 0) {
        clearInterval(timer);
        root.querySelector("#resend-wrap").style.display = "none";
        root.querySelector("#resend-link").style.display = "inline";
        return;
      }
      paintTimer();
    }, 1000);

    root.querySelector("#btn-otp").addEventListener("click", () => {
      const code = cells.map((c) => c.value).join("");
      const group = root.querySelector("#otp-group");
      if (code.length !== 6) {
        group.classList.add("has-error");
        root.querySelector("#otp-error").style.display = "block";
        setTimeout(() => group.classList.remove("has-error"), 400);
        return;
      }
      clearInterval(timer);
      opts.onConfirm();
    });
  }

  ROUTER.register("/auth/login/otp", {
    render: (root) => renderOtpPage(root, { onConfirm: () => { UI.toast("เข้าสู่ระบบสำเร็จ"); ROUTER.navigate("#/home"); } }),
    nav: null,
    title: "ยืนยัน OTP",
  });

  /* ── A03–A08 — Register wizard (5 steps) ─────────────────────────── */
  const REG_TOTAL = 5;

  function renderRegPhone(root) {
    const t = I18N.lang === "th"
      ? { title: "สมัครสมาชิก", sub: "ใช้หมายเลขโทรศัพท์เพื่อสมัครสมาชิก", phone: "เบอร์โทรศัพท์", phoneP: "กรอกเบอร์โทรศัพท์", has: "เคยเป็นสมาชิกแล้ว?", login: "เข้าสู่ระบบ", cta: "ขอรหัส OTP", err: "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (10 หลัก)" }
      : { title: "Sign Up", sub: "Use your phone number to create an account", phone: "Phone number", phoneP: "Enter your phone number", has: "Already a member?", login: "Sign in", cta: "Request OTP", err: "Enter a valid 10-digit phone number" };

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub, step: 1, totalSteps: REG_TOTAL }),
      `
      <div class="field" id="f-phone">
        <label class="field__label">${t.phone}</label>
        <div class="field__control"><input class="input" id="in-phone" placeholder="${t.phoneP}" inputmode="numeric" maxlength="10"></div>
        ${fieldError(t.err)}
      </div>
      <span class="type-sm ink-500">${t.has} <a class="btn-text" href="#/auth/login">${t.login}</a></span>
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-next">${t.cta}</button>
      `
    ));
    bindLangSwitch(root, () => renderRegPhone(root));

    root.querySelector("#btn-next").addEventListener("click", () => {
      const phone = root.querySelector("#in-phone").value.trim();
      const field = root.querySelector("#f-phone");
      if (!/^0\d{9}$/.test(phone)) { field.classList.add("has-error"); return; }
      field.classList.remove("has-error");
      STORE.patch(NS.SESSION, { phone });
      ROUTER.navigate("#/auth/register/otp");
    });
  }
  ROUTER.register("/auth/register/phone", { render: renderRegPhone, nav: null, title: "สมัครสมาชิก" });

  ROUTER.register("/auth/register/otp", {
    render: (root) => renderOtpPage(root, {
      step: 2, totalSteps: REG_TOTAL, showBack: true, backHref: "#/auth/register/phone",
      onConfirm: () => ROUTER.navigate("#/auth/register/password"),
    }),
    nav: null,
    title: "ยืนยัน OTP",
  });

  function renderRegPassword(root) {
    const t = I18N.lang === "th"
      ? { title: "ตั้งรหัสผ่าน", sub: "กำหนดรหัสผ่านสำหรับเข้าสู่ระบบครั้งต่อไป", pass: "รหัสผ่าน", passP: "กรอกรหัสผ่าน", confirm: "ยืนยันรหัสผ่าน", helper: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร", cta: "ถัดไป", mismatch: "รหัสผ่านทั้งสองช่องไม่ตรงกัน" }
      : { title: "Set Password", sub: "Choose a password for future sign-ins", pass: "Password", passP: "Enter password", confirm: "Confirm password", helper: "Password must be at least 6 characters", cta: "Next", mismatch: "Passwords don't match" };

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub, step: 3, totalSteps: REG_TOTAL, showBack: true, backHref: "#/auth/register/otp" }),
      `
      <div class="field" id="f-pass">
        <label class="field__label">${t.pass}</label>
        <div class="field__control"><input class="input" id="in-pass" type="password" placeholder="${t.passP}"></div>
        <div class="field__helper">${t.helper}</div>
      </div>
      <div class="field" id="f-confirm">
        <label class="field__label">${t.confirm}</label>
        <div class="field__control"><input class="input" id="in-confirm" type="password" placeholder="${t.passP}"></div>
        <div class="field__helper">${t.helper}</div>
        ${fieldError(t.mismatch)}
      </div>
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-next">${t.cta}</button>
      `
    ));
    bindLangSwitch(root, () => renderRegPassword(root));

    root.querySelector("#btn-next").addEventListener("click", () => {
      const pass = root.querySelector("#in-pass").value;
      const confirm = root.querySelector("#in-confirm").value;
      const field = root.querySelector("#f-confirm");
      if (pass.length < 6 || pass !== confirm) { field.classList.add("has-error"); return; }
      field.classList.remove("has-error");
      ROUTER.navigate("#/auth/register/info");
    });
  }
  ROUTER.register("/auth/register/password", { render: renderRegPassword, nav: null, title: "ตั้งรหัสผ่าน" });

  function renderRegInfo(root) {
    const t = I18N.lang === "th"
      ? {
          title: "กรอกข้อมูลส่วนตัว", sub: "ข้อมูลนี้จะใช้สำหรับการติดต่อและออกเอกสาร",
          firstName: "ชื่อ (ภาษาไทย)", lastName: "นามสกุล (ภาษาไทย)", dob: "วัน/เดือน/ปีเกิด", email: "อีเมล", emailHint: "เพื่อจัดส่งเอกสารอิเล็กทรอนิกส์ เช่น หลักฐานการขายฝาก เป็นต้น", ref: "รหัสผู้แนะนำ",
          optional: "(Optional)", terms: "ข้าพเจ้าได้อ่านและยอมรับ", termsLink: "เงื่อนไขและข้อตกลง", privacyLink: "นโยบายความเป็นส่วนตัว",
          cta: "ถัดไป", req: "กรุณากรอกข้อมูลนี้",
        }
      : {
          title: "Personal Information", sub: "This information is used for contact and documents",
          firstName: "First name", lastName: "Last name", dob: "Date of birth", email: "Email", emailHint: "For sending e-documents such as sale-and-repurchase proof", ref: "Referral code",
          optional: "(Optional)", terms: "I have read and accept the", termsLink: "Terms & Conditions", privacyLink: "Privacy Policy",
          cta: "Next", req: "Required",
        };

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub, step: 4, totalSteps: REG_TOTAL, showBack: true, backHref: "#/auth/register/password" }),
      `
      <div class="field" id="f-first"><label class="field__label">${t.firstName}<span class="required">*</span></label><div class="field__control"><input class="input" id="in-first"></div></div>
      <div class="field" id="f-last"><label class="field__label">${t.lastName}<span class="required">*</span></label><div class="field__control"><input class="input" id="in-last"></div></div>
      <div class="field"><label class="field__label">${t.dob}<span class="required">*</span></label><div class="field__control"><input class="input" type="date"></div></div>
      <div class="field"><label class="field__label">${t.email} <span class="field__optional">${t.optional}</span></label><div class="field__control"><input class="input" type="email" id="in-email"></div><div class="field__helper">${t.emailHint}</div></div>
      <div class="field"><label class="field__label">${t.ref} <span class="field__optional">${t.optional}</span></label><div class="field__control"><input class="input"></div></div>
      <label class="choice-row"><input type="checkbox" class="choice-input" id="chk-terms"><span class="choice-label">${t.terms} <a href="#/legal/terms">${t.termsLink}</a></span></label>
      <label class="choice-row"><input type="checkbox" class="choice-input" id="chk-privacy"><span class="choice-label">${t.terms} <a href="#/legal/privacy">${t.privacyLink}</a></span></label>
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-next" disabled>${t.cta}</button>
      `
    ));
    bindLangSwitch(root, () => renderRegInfo(root));

    const btn = root.querySelector("#btn-next");
    const chkTerms = root.querySelector("#chk-terms");
    const chkPrivacy = root.querySelector("#chk-privacy");
    function validate() {
      const ok = root.querySelector("#in-first").value.trim() && root.querySelector("#in-last").value.trim() && chkTerms.checked && chkPrivacy.checked;
      btn.disabled = !ok;
    }
    [chkTerms, chkPrivacy, root.querySelector("#in-first"), root.querySelector("#in-last")].forEach((el) => el.addEventListener("input", validate));
    [chkTerms, chkPrivacy].forEach((el) => el.addEventListener("change", validate));

    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      STORE.patch(NS.SESSION, {
        firstName: root.querySelector("#in-first").value.trim(),
        lastName: root.querySelector("#in-last").value.trim(),
      });
      ROUTER.navigate("#/auth/register/survey");
    });
  }
  ROUTER.register("/auth/register/info", { render: renderRegInfo, nav: null, title: "ข้อมูลส่วนตัว" });

  function renderRegSurvey(root) {
    const th = I18N.lang === "th";
    const t = th
      ? { title: "ตอบคำถามกับเรา", sub: "เพื่อให้เราได้เข้าใจคุณมากขึ้น", cta: "เริ่มใช้งาน", other: "โปรดระบุรายละเอียด" }
      : { title: "A Few Questions", sub: "Help us understand you better", cta: "Get Started", other: "Please specify" };

    const questions = th
      ? [
          { q: "คุณรู้จักแอปของเราผ่านช่องทางใด?", opts: ["Facebook", "Instagram", "Tiktok", "Google Search", "Youtube", "ป้ายโฆษณา / บิลบอร์ด", "เพื่อนหรือคนรู้จักแนะนำ", "อื่น ๆ"] },
          { q: "จุดประสงค์ของคุณในการใช้แอปคืออะไร?", opts: ["ต้องการขายฝากคอนโด", "ต้องการตรวจสอบราคาประเมิน", "ศึกษาข้อมูลบริการ", "อื่น ๆ"] },
          { q: "คุณต้องการกู้เงินจำนวนเท่าใด?", opts: ["ต่ำกว่า 300,000 บาท", "300,000 – 500,000 บาท", "500,001 – 1,000,000 บาท", "1,000,001 – 3,000,000 บาท", "มากกว่า 3,000,000 บาท"] },
        ]
      : [
          { q: "How did you hear about us?", opts: ["Facebook", "Instagram", "Tiktok", "Google Search", "Youtube", "Billboard / Ads", "Friend referral", "Other"] },
          { q: "What's your purpose for using the app?", opts: ["Sell-and-repurchase a condo", "Check appraisal price", "Research services", "Other"] },
          { q: "How much would you like to borrow?", opts: ["Below 300,000", "300,000 – 500,000", "500,001 – 1,000,000", "1,000,001 – 3,000,000", "Above 3,000,000"] },
        ];

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub, step: 5, totalSteps: REG_TOTAL, showBack: true, backHref: "#/auth/register/info" }),
      `${questions
        .map(
          (item, qi) => `
        <div class="section" style="margin-top:${qi === 0 ? "0" : "var(--sp-2xl)"}">
          <div class="type-sm" style="font-weight:700;color:var(--ink-900);margin-bottom:var(--sp-md)">${qi + 1}. ${item.q}</div>
          <div class="stack gap-sm">
            ${item.opts
              .map(
                (opt, oi) => `<label class="choice-row"><input type="radio" name="q${qi}" class="choice-input" value="${oi}"><span class="choice-label">${opt}</span></label>`
              )
              .join("")}
          </div>
        </div>`
        )
        .join("")}
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-submit" disabled style="margin-top:var(--sp-2xl)">${t.cta}</button>
      `
    ));
    bindLangSwitch(root, () => renderRegSurvey(root));

    const btn = root.querySelector("#btn-submit");
    function validate() {
      const answered = questions.every((_, qi) => root.querySelector(`input[name="q${qi}"]:checked`));
      btn.disabled = !answered;
    }
    root.querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener("change", validate));

    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      ROUTER.navigate("#/auth/register/success");
    });
  }
  ROUTER.register("/auth/register/survey", { render: renderRegSurvey, nav: null, title: "แบบสอบถาม" });

  function renderRegSuccess(root) {
    const s = STORE.get(NS.SESSION, {}) || {};
    const th = I18N.lang === "th";
    const t = th
      ? { title: "ยินดีต้อนรับ!", sub: `ลงทะเบียนสำเร็จ ขอบคุณที่เป็นสมาชิกเรา${s.firstName ? " คุณ" + s.firstName : ""}`, sell: "เริ่มต้นขายฝากเลย", profile: "เข้าสู่หน้าโปรไฟล์" }
      : { title: "Welcome!", sub: `You're all set${s.firstName ? ", " + s.firstName : ""}. Thanks for joining us`, sell: "Start selling now", profile: "Go to profile" };

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub }),
      `
      <div class="stack gap-md" style="margin-top:var(--sp-md)">
        <a class="btn btn-primary btn-block" href="#/assets">${t.sell} ${icon("chevronRight", { size: 16 })}</a>
        <a class="btn btn-secondary btn-block" href="#/profile">${t.profile}</a>
      </div>
      `
    ));
    bindLangSwitch(root, () => renderRegSuccess(root));
  }
  ROUTER.register("/auth/register/success", { render: renderRegSuccess, nav: null, title: "สมัครสำเร็จ" });

  /* ── F01–F03 — Forgot password (3 steps, OTP-based reset) ─────────── */
  const FORGOT_TOTAL = 3;

  function renderForgotPhone(root) {
    const t = I18N.lang === "th"
      ? { title: "ลืมรหัสผ่าน", sub: "ใช้หมายเลขโทรศัพท์รับ OTP เพื่อตั้งค่ารหัสผ่านใหม่", phone: "เบอร์โทรศัพท์", phoneP: "กรอกเบอร์โทรศัพท์", cta: "ขอรหัส OTP", err: "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (10 หลัก)" }
      : { title: "Forgot Password", sub: "Use your phone number to receive an OTP and reset your password", phone: "Phone number", phoneP: "Enter your phone number", cta: "Request OTP", err: "Enter a valid 10-digit phone number" };

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub, step: 1, totalSteps: FORGOT_TOTAL, showBack: true, backHref: "#/auth/login" }),
      `
      <div class="field" id="f-phone">
        <label class="field__label">${t.phone}</label>
        <div class="field__control"><input class="input" id="in-phone" placeholder="${t.phoneP}" inputmode="numeric" maxlength="10"></div>
        ${fieldError(t.err)}
      </div>
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-next">${t.cta}</button>
      `
    ));
    bindLangSwitch(root, () => renderForgotPhone(root));

    root.querySelector("#btn-next").addEventListener("click", () => {
      const phone = root.querySelector("#in-phone").value.trim();
      const field = root.querySelector("#f-phone");
      if (!/^0\d{9}$/.test(phone)) { field.classList.add("has-error"); return; }
      field.classList.remove("has-error");
      STORE.patch(NS.SESSION, { phone });
      ROUTER.navigate("#/forgot/otp");
    });
  }
  ROUTER.register("/forgot/phone", { render: renderForgotPhone, nav: null, title: "ลืมรหัสผ่าน" });

  ROUTER.register("/forgot/otp", {
    render: (root) => renderOtpPage(root, {
      step: 2, totalSteps: FORGOT_TOTAL, showBack: true, backHref: "#/forgot/phone",
      onConfirm: () => ROUTER.navigate("#/forgot/new-password"),
    }),
    nav: null,
    title: "ยืนยัน OTP",
  });

  function renderForgotNewPassword(root) {
    const t = I18N.lang === "th"
      ? { title: "ตั้งรหัสผ่านใหม่", sub: "กรุณาตั้งรหัสผ่านใหม่สำหรับบัญชีของคุณ", pass: "รหัสผ่านใหม่", passP: "กรอกรหัสผ่าน", confirm: "ยืนยันรหัสผ่านใหม่", helper: "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร", cta: "บันทึกรหัสผ่านใหม่", mismatch: "รหัสผ่านทั้งสองช่องไม่ตรงกัน", successTitle: "เปลี่ยนรหัสผ่านสำเร็จ", successCta: "เข้าสู่ระบบ" }
      : { title: "Set New Password", sub: "Please set a new password for your account", pass: "New password", passP: "Enter password", confirm: "Confirm new password", helper: "Password must be at least 6 characters", cta: "Save New Password", mismatch: "Passwords don't match", successTitle: "Password Changed", successCta: "Sign In" };

    UI.mount(root, authShell(
      heroCard({ title: t.title, subtitle: t.sub, step: 3, totalSteps: FORGOT_TOTAL, showBack: true, backHref: "#/forgot/otp" }),
      `
      <div class="field" id="f-pass">
        <label class="field__label">${t.pass}</label>
        <div class="field__control"><input class="input" id="in-pass" type="password" placeholder="${t.passP}"></div>
        <div class="field__helper">${t.helper}</div>
      </div>
      <div class="field" id="f-confirm">
        <label class="field__label">${t.confirm}</label>
        <div class="field__control"><input class="input" id="in-confirm" type="password" placeholder="${t.passP}"></div>
        <div class="field__helper">${t.helper}</div>
        ${fieldError(t.mismatch)}
      </div>
      <div class="grow"></div>
      <button class="btn btn-primary btn-block" id="btn-save">${t.cta}</button>
      `
    ));
    bindLangSwitch(root, () => renderForgotNewPassword(root));

    root.querySelector("#btn-save").addEventListener("click", () => {
      const pass = root.querySelector("#in-pass").value;
      const confirm = root.querySelector("#in-confirm").value;
      const field = root.querySelector("#f-confirm");
      if (pass.length < 6 || pass !== confirm) { field.classList.add("has-error"); return; }
      field.classList.remove("has-error");

      UI.openModal(`
        <div class="modal__icon is-success">${icon("checkCircle", { size: 26 })}</div>
        <div class="modal__title">${t.successTitle}</div>
        <div class="modal__actions">
          <button class="btn btn-secondary btn-block" id="modal-to-login">${t.successCta}</button>
        </div>`, { dismissible: false });
      document.querySelector("#modal-to-login")?.addEventListener("click", () => {
        UI.closeAllOverlays();
        ROUTER.navigate("#/auth/login");
      });
    });
  }
  ROUTER.register("/forgot/new-password", { render: renderForgotNewPassword, nav: null, title: "ตั้งรหัสผ่านใหม่" });

  /* ── A09 / A10 — Legal ────────────────────────────────────────────── */
  function legalPage(titleTh, titleEn, bodyTh, bodyEn) {
    return (root) => {
      const th = I18N.lang === "th";
      UI.mount(root, `
        <header class="header header--sub">
          <button class="header__back" onclick="ROUTER.back()">${icon("chevronLeft", { size: 22 })}</button>
          <div class="header__title">${th ? titleTh : titleEn}</div>
        </header>
        <div class="page-container" style="padding-top:var(--sp-2xl)">
          <div class="type-sm ink-700" style="white-space:pre-line;line-height:1.8">${th ? bodyTh : bodyEn}</div>
        </div>
      `);
    };
  }

  const termsBodyTh = `บริษัท มันนี่ วีไอพี จำกัด ("บริษัท") ให้ความสำคัญกับการใช้บริการของท่านภายใต้เงื่อนไขและข้อตกลงดังต่อไปนี้

1. ท่านต้องมีอายุ 20 ปีบริบูรณ์ขึ้นไป และมีความสามารถตามกฎหมายในการทำธุรกรรมขายฝากสินทรัพย์

2. ข้อมูลที่ท่านให้ไว้ต้องเป็นความจริง ถูกต้อง และเป็นปัจจุบัน หากตรวจพบว่าข้อมูลเป็นเท็จ บริษัทขอสงวนสิทธิ์ระงับการให้บริการ

3. การทำธุรกรรมขายฝากทุกรายการต้องผ่านการตรวจสอบเอกสารสิทธิ์และการประเมินมูลค่าสินทรัพย์ตามหลักเกณฑ์ของบริษัท

4. อัตราดอกเบี้ยและระยะเวลาขายฝากเป็นไปตามที่ตกลงกันในสัญญาแต่ละฉบับ และเป็นไปตามที่กฎหมายกำหนด

5. บริษัทขอสงวนสิทธิ์ในการปรับปรุงเงื่อนไขการให้บริการเป็นครั้งคราว โดยจะแจ้งให้ท่านทราบล่วงหน้าผ่านช่องทางที่ท่านลงทะเบียนไว้

การใช้งานแอปพลิเคชันนี้ถือว่าท่านยอมรับเงื่อนไขข้างต้นทั้งหมด`;

  const termsBodyEn = `Money VIP Co., Ltd. ("the Company") values your use of our services under the following terms and conditions.

1. You must be at least 20 years old and legally capable of entering into a sale-and-repurchase (khai fak) transaction.

2. Information you provide must be true, accurate, and current. False information may result in suspension of service.

3. Every sale-and-repurchase transaction is subject to title document verification and asset appraisal under the Company's criteria.

4. Interest rates and contract terms follow what is agreed in each contract and applicable law.

5. The Company reserves the right to update these terms from time to time, with prior notice through your registered contact channel.

By using this application, you agree to all terms above.`;

  ROUTER.register("/legal/terms", { render: legalPage("เงื่อนไขและข้อตกลง", "Terms & Conditions", termsBodyTh, termsBodyEn), nav: null, title: "เงื่อนไขและข้อตกลง" });

  const privacyBodyTh = `นโยบายการคุ้มครองข้อมูลส่วนบุคคล

เพื่อการประมวลผลข้อมูลส่วนบุคคล บริษัท มันนี่ วีไอพี จำกัด ("บริษัท") จำเป็นต้องได้รับความยินยอมจากเจ้าของข้อมูลส่วนบุคคล ("ท่าน") ก่อนเริ่มกิจกรรมการประมวลผลข้อมูลส่วนบุคคลใด ๆ

บริษัทเก็บรวบรวมข้อมูลส่วนบุคคลของท่านเท่าที่จำเป็น ด้วยวัตถุประสงค์ดังต่อไปนี้
1. เพื่อพิจารณาวิเคราะห์และอนุมัติคำขอขายฝากสินทรัพย์
2. เพื่อจัดทำสัญญา บริหารจัดการสัญญา และการชำระหนี้
3. เพื่อปฏิบัติตามกฎหมายและระเบียบข้อบังคับที่เกี่ยวข้อง
4. เพื่อการติดต่อ แจ้งข้อมูลข่าวสาร หรือสิทธิประโยชน์ที่เกี่ยวข้องกับการขายฝาก
5. เพื่อป้องกันการทุจริต การฟอกเงิน และการกระทำที่ผิดกฎหมาย

บริษัทจะเก็บรักษาข้อมูลส่วนบุคคลของท่านไว้เป็นระยะเวลาตามที่กฎหมายกำหนด หรือเท่าที่จำเป็นต่อวัตถุประสงค์ในการประมวลผลข้อมูลดังกล่าว

ท่านมีสิทธิขอเข้าถึง แก้ไข หรือลบข้อมูลส่วนบุคคลของท่านได้ตามที่กฎหมายกำหนด โดยติดต่อผ่านช่องทาง "ติดต่อเรา" ในแอปพลิเคชัน`;

  const privacyBodyEn = `Personal Data Protection Policy

To process personal data, Money VIP Co., Ltd. ("the Company") requires consent from the data owner ("you") before any processing activity begins.

The Company collects only the personal data necessary for the following purposes:
1. To review, analyze, and approve sale-and-repurchase applications
2. To draft and manage contracts and handle repayments
3. To comply with applicable laws and regulations
4. To contact you with information or benefits related to your transaction
5. To prevent fraud, money laundering, and other unlawful acts

The Company retains your personal data for the period required by law, or as necessary for the purposes above.

You have the right to access, correct, or delete your personal data as permitted by law — contact us via "Contact Us" in the app.`;

  ROUTER.register("/legal/privacy", { render: legalPage("นโยบายความเป็นส่วนตัว", "Privacy Policy", privacyBodyTh, privacyBodyEn), nav: null, title: "นโยบายความเป็นส่วนตัว" });
})();
