/* ==========================================================================
   Styleguide — live showcase of all 17 components + tokens
   Route: #/styleguide
   ========================================================================== */

(function () {
  function section(title, html) {
    return `<div class="section"><div class="section-title">${title}</div>${html}</div>`;
  }

  function swatch(varName, label) {
    return `<div class="stack" style="gap:6px">
      <div style="width:100%;height:56px;border-radius:12px;background:var(${varName});border:1px solid var(--line)"></div>
      <div class="type-xs ink-500">${label}<br><code style="font-size:10px">${varName}</code></div>
    </div>`;
  }

  function render(root) {
    root.innerHTML = `
      <header class="header header--sub">
        <a class="header__back" href="flowmap.html">${icon("chevronLeft", { size: 22 })}</a>
        <div class="header__title">${I18N.t("styleguide.title")}</div>
      </header>
      <div class="page-container wide" style="padding-top:var(--sp-2xl)">

        ${section(
          "1 — สี (Colors)",
          `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:12px">
            ${swatch("--forest-900", "forest-900")}
            ${swatch("--forest-800", "forest-800")}
            ${swatch("--forest-500", "forest-500")}
            ${swatch("--gold-400", "gold-400")}
            ${swatch("--gold-600", "gold-600")}
            ${swatch("--gold-text", "gold-text")}
            ${swatch("--olive-700", "olive-700")}
            ${swatch("--leaf-300", "leaf-300")}
            ${swatch("--bg-app", "bg-app")}
            ${swatch("--bg-raised", "bg-raised")}
            ${swatch("--success", "success")}
            ${swatch("--pending", "pending")}
            ${swatch("--danger", "danger")}
            ${swatch("--info", "info")}
          </div>`
        )}

        ${section(
          "2 — ตัวอักษร (Typography)",
          `<div class="card card-pad stack gap-lg">
            <div class="type-display-lg">฿8,500,000.00</div>
            <div class="type-display-md">Display MD — วงเงินสินเชื่อ</div>
            <div class="type-display-sm">Display SM — หัวข้อหน้า</div>
            <div class="type-xl">Text XL — หัวข้อ section</div>
            <div class="type-lg">Text LG — ชื่อรายการ</div>
            <div class="type-md">Text MD — เนื้อหาปกติ Body text</div>
            <div class="type-sm ink-600">Text SM — label / meta</div>
            <div class="type-xs ink-500">Text XS — caption 12px</div>
          </div>`
        )}

        ${section(
          "3 — App shell / Header",
          `<div class="card" style="overflow:hidden">
            <div class="header" style="position:static"><div class="header__brand">
              <img src="assets/img/logo-dark.svg" alt="" style="height:20px" onerror="this.style.display='none'">
              <span class="header__greeting">${I18N.t("home.greeting")} <b>Michael</b></span>
            </div>
            <div class="header__actions">
              <button class="header__icon-btn">${icon("bell", { size: 20 })}<span class="header__dot"></span></button>
              <button class="header__icon-btn">${icon("menu", { size: 20 })}</button>
            </div></div>
            <div class="header header--sub" style="position:static">
              <button class="header__back">${icon("chevronLeft", { size: 22 })}</button>
              <div class="header__title">รายละเอียดสินทรัพย์</div>
            </div>
          </div>`
        )}

        ${section(
          "4 — Hero card + Stepper",
          `<div class="hero-card">
            <div class="hero-card__lang">${icon("globe", { size: 14 })} TH</div>
            <div class="hero-card__title">เข้าสู่ระบบ</div>
            <div class="hero-card__subtitle">ใช้หมายเลขโทรศัพท์ที่ลงทะเบียนไว้เพื่อเข้าสู่ระบบได้ทันที</div>
            <div class="hero-card__stepper">
              <div class="hero-card__step is-done"></div>
              <div class="hero-card__step is-active"></div>
              <div class="hero-card__step"></div>
            </div>
          </div>
          <div class="step-header" style="position:static;margin-top:16px">
            <div class="step-dot is-done"><div class="step-dot__circle">${icon("check", { size: 12 })}</div><div class="step-dot__label">เจ้าของทรัพย์</div></div>
            <div class="step-dot is-active"><div class="step-dot__circle">2</div><div class="step-dot__label">สินทรัพย์</div></div>
            <div class="step-dot"><div class="step-dot__circle">3</div><div class="step-dot__label">รายละเอียด</div></div>
          </div>`
        )}

        ${section(
          "6 — ปุ่ม (Buttons)",
          `<div class="row gap-md" style="flex-wrap:wrap">
            <button class="btn btn-primary">ปุ่มหลัก</button>
            <button class="btn btn-secondary">ปุ่มรอง</button>
            <button class="btn btn-ghost">Ghost</button>
            <button class="btn btn-danger">${icon("trash",{size:16})} ลบ</button>
            <button class="btn btn-primary" disabled>Disabled</button>
            <button class="btn btn-text">Text link</button>
          </div>`
        )}

        ${section(
          "7 — ฟิลด์ (Fields)",
          `<div class="stack gap-xl" style="max-width:400px">
            <div class="field has-value">
              <label class="field__label">เบอร์โทรศัพท์<span class="required">*</span></label>
              <div class="field__control"><input class="input" value="080 000 0000"></div>
              <div class="field__helper">ใช้เบอร์ที่ลงทะเบียนไว้กับ MoneyVIP</div>
            </div>
            <div class="field has-error">
              <label class="field__label">รหัสผ่าน</label>
              <div class="field__control">
                <input class="input" type="password" value="123">
                <button class="field__icon-btn">${icon("eye", { size: 18 })}</button>
              </div>
              <div class="field__error">${icon("warning", { size: 14 })}<span>รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร</span></div>
            </div>
            <div class="segment-group">
              <button class="segment-btn is-selected">เพื่ออยู่อาศัย</button>
              <button class="segment-btn">เพื่อค้าขาย</button>
              <button class="segment-btn">ปล่อยเช่า</button>
            </div>
            <label class="choice-row"><input type="checkbox" class="choice-input" checked><span class="choice-label">ยอมรับเงื่อนไขและข้อตกลง</span></label>
            <div class="row spread"><span class="type-sm">เปิดการแจ้งเตือน</span><label class="toggle"><input type="checkbox" checked><span class="toggle__track"></span><span class="toggle__thumb"></span></label></div>
          </div>`
        )}

        ${section(
          "8 — OTP",
          `<div class="otp-group">
            ${[1, 2, 3, "", "", ""].map((v) => `<input class="otp-cell${v ? " is-filled" : ""}" maxlength="1" value="${v}">`).join("")}
          </div>`
        )}

        ${section(
          "9 — Upload",
          `<div class="stack gap-lg" style="max-width:400px">
            <div class="dropzone dropzone--required">
              ${icon("upload", { size: 28, class: "dropzone__icon" })}
              <div class="dropzone__text">คลิกที่นี่เพื่ออัปโหลด</div>
              <div class="dropzone__hint">ไฟล์ที่อัปโหลดได้ .jpeg หรือ .png หรือ .pdf</div>
            </div>
            <div class="file-row">
              ${icon("file", { size: 28, class: "file-row__icon" })}
              <div class="grow"><div class="file-row__name">โฉนด1-ด้านหน้า.pdf</div><div class="file-row__size">4.2 MB</div></div>
              <button class="file-row__remove">${icon("trash", { size: 16 })}</button>
            </div>
            <div class="image-grid" style="max-width:220px">
              <div class="image-tile image-tile--add">${icon("image", { size: 20 })}<span>อัปโหลดรูปภาพ</span></div>
              <div class="image-tile"><img src="assets/img/placeholder-house.svg" alt=""><button class="image-tile__remove">${icon("close", { size: 12 })}</button></div>
            </div>
          </div>`
        )}

        ${section(
          "10 — Card",
          `<div class="stack gap-xl" style="max-width:400px">
            <div class="card-summary">
              <div class="card-summary__label">ยอดชำระงวดนี้ (บาท)</div>
              <div class="card-summary__value tabular">100,000.00</div>
              <div class="card-summary__row">
                <div class="card-summary__stat"><div class="card-summary__stat-label">ยอดคงเหลือ</div><div class="card-summary__stat-value">12,850,000</div></div>
                <div class="card-summary__stat"><div class="card-summary__stat-label">ครบกำหนด</div><div class="card-summary__stat-value">15 เม.ย.</div></div>
              </div>
            </div>
            <div class="list-row">
              ${icon("bank", { size: 20, class: "list-row__icon" })}
              <div class="list-row__body"><div class="list-row__title">จัดการบัญชีธนาคาร</div></div>
              ${icon("chevronRight", { size: 18, class: "list-row__chevron" })}
            </div>
          </div>`
        )}

        ${section(
          "11 — Status chip",
          `<div class="row gap-sm" style="flex-wrap:wrap">
            <span class="chip chip-success">${icon("checkCircle",{size:12})} สำเร็จ</span>
            <span class="chip chip-pending">รออนุมัติ</span>
            <span class="chip chip-danger">ไม่อนุมัติ</span>
            <span class="chip chip-info">แบบร่าง</span>
            <span class="chip chip-gold">Fast Track</span>
          </div>`
        )}

        ${section(
          "12 — Tabs",
          `<div class="stack gap-lg">
            <div class="tabs-pill">
              <span class="tab-pill is-active">ประมูล <span class="tab-pill__count">4</span></span>
              <span class="tab-pill">แบบร่าง <span class="tab-pill__count">2</span></span>
              <span class="tab-pill">รออนุมัติ <span class="tab-pill__count">1</span></span>
              <span class="tab-pill">ไม่อนุมัติ <span class="tab-pill__count">0</span></span>
            </div>
            <div class="tabs-underline">
              <span class="tab-underline is-active">กำลังประมูล</span>
              <span class="tab-underline">รอประมูล</span>
              <span class="tab-underline">สิ้นสุดการประมูล</span>
            </div>
          </div>`
        )}

        ${section(
          "13 — Data table (responsive)",
          `<div class="scroll-x">
            <table class="data-table">
              <thead><tr><th>งวดที่</th><th>กำหนดชำระ</th><th>ชำระต่องวด</th><th>ดอกเบี้ยคงเหลือ</th></tr></thead>
              <tbody>
                <tr class="is-current"><td>4</td><td>15 เม.ย. 2569</td><td>50,000</td><td>850,000.00</td></tr>
                <tr><td>5</td><td>15 พ.ค. 2569</td><td>100,000</td><td>800,000.00</td></tr>
              </tbody>
            </table>
          </div>
          <div class="plan-list" style="max-width:400px;margin-top:12px">
            <div class="plan-item is-current"><div class="plan-item__badge">4</div><div class="plan-item__body"><div class="plan-item__due">15 เม.ย. 2569</div><div class="plan-item__balance">คงเหลือ 850,000.00</div></div><div class="plan-item__amount">50,000</div></div>
            <div class="plan-item is-done"><div class="plan-item__badge">${icon("check",{size:14})}</div><div class="plan-item__body"><div class="plan-item__due">15 มี.ค. 2569</div><div class="plan-item__balance">คงเหลือ 900,000.00</div></div><div class="plan-item__amount">100,000</div></div>
          </div>`
        )}

        ${section(
          "14–15 — Modal / Action sheet",
          `<div class="row gap-md">
            <button class="btn btn-secondary" id="sg-modal-btn">เปิด Modal ยืนยัน</button>
            <button class="btn btn-secondary" id="sg-sheet-btn">เปิด Action sheet</button>
            <button class="btn btn-secondary" id="sg-toast-btn">แสดง Toast</button>
          </div>`
        )}

        ${section(
          "17 — Empty state",
          `<div class="card">
            <div class="empty-state">
              ${icon("sell", { size: 28, class: "empty-state__icon" })}
              <div class="empty-state__title">ยังไม่มีสินทรัพย์ขายฝาก</div>
              <div class="empty-state__desc">เพิ่มสินทรัพย์เพื่อให้นักลงทุนเสนอวงเงินให้คุณ</div>
              <button class="btn btn-primary">เพิ่มสินทรัพย์ขายฝาก</button>
            </div>
          </div>`
        )}

      </div>`;

    root.querySelector("#sg-modal-btn")?.addEventListener("click", () => {
      UI.openModal(`
        <button class="modal__close" data-close-overlay>${icon("close", { size: 16 })}</button>
        <div class="modal__icon is-danger">${icon("trash", { size: 24 })}</div>
        <div class="modal__title">ลบบัญชีธนาคารนี้?</div>
        <div class="modal__desc">บัญชีจะถูกนำออกจากรายการ คุณเพิ่มกลับได้ภายหลัง</div>
        <div class="modal__actions">
          <button class="btn btn-danger" data-close-overlay>ลบบัญชี</button>
          <button class="btn btn-secondary" data-close-overlay>เก็บไว้</button>
        </div>`);
    });

    root.querySelector("#sg-sheet-btn")?.addEventListener("click", () => {
      UI.openSheet(`
        <div class="sheet__title">เลือกธนาคาร</div>
        <div class="sheet-item">${icon("bank",{size:20})} ธนาคารกสิกรไทย</div>
        <div class="sheet-item">${icon("bank",{size:20})} ธนาคารไทยพาณิชย์</div>
        <div class="sheet-item is-danger" data-close-overlay>${icon("close",{size:20})} ยกเลิก</div>`);
    });

    root.querySelector("#sg-toast-btn")?.addEventListener("click", () => {
      UI.toast("บันทึกข้อมูลสำเร็จ");
    });
  }

  ROUTER.register("/styleguide", { render, nav: null, title: "Component Library" });
})();
