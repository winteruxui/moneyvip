/* ==========================================================================
   i18n — TH / EN dictionary
   TH is the source of truth (per spec). EN strings added as the app grows;
   missing keys fall back to TH so nothing ever renders blank.
   ========================================================================== */

const DICT = {
  th: {
    "nav.home": "หน้าหลัก",
    "nav.sell": "ขายฝาก",
    "nav.payment": "ชำระเงิน",
    "nav.contract": "สัญญา",
    "nav.profile": "โปรไฟล์",

    "common.next": "ถัดไป",
    "common.back": "ย้อนกลับ",
    "common.cancel": "ยกเลิก",
    "common.confirm": "ยืนยัน",
    "common.save": "บันทึก",
    "common.close": "ปิด",
    "common.seeAll": "ดูทั้งหมด",
    "common.comingSoon": "หน้านี้อยู่ระหว่างการพัฒนา",
    "common.comingSoonDesc": "จะพร้อมใช้งานในเฟสถัดไปของโปรโตไทป์",
    "common.backToFlowmap": "กลับไปหน้าดัชนี",

    "home.greeting": "สวัสดี",
    "home.heroTitle1": "เริ่มต้น",
    "home.heroTitle2": "อิสระ",
    "home.heroTitle3": "ทางการเงิน",
    "home.sellCardTitle": "ขายฝากง่ายอนุมัติไว",
    "home.sellCardRate": "ดอกเบี้ยพิเศษเริ่มต้น",
    "home.sellCardCta": "ฝากขายเลย",
    "home.calcTitle": "คำนวณวงเงินแบบเบื้องต้น",
    "home.calcDesc": "ตรวจสอบวงเงินและค่างวดต่อเดือน",

    "styleguide.title": "Component Library",
  },
  en: {
    "nav.home": "Home",
    "nav.sell": "Sell",
    "nav.payment": "Payment",
    "nav.contract": "Contracts",
    "nav.profile": "Profile",

    "common.next": "Next",
    "common.back": "Back",
    "common.cancel": "Cancel",
    "common.confirm": "Confirm",
    "common.save": "Save",
    "common.close": "Close",
    "common.seeAll": "See all",
    "common.comingSoon": "This screen is under construction",
    "common.comingSoonDesc": "Will be available in a later phase of the prototype",
    "common.backToFlowmap": "Back to index",

    "home.greeting": "Good evening",
    "home.heroTitle1": "Become",
    "home.heroTitle2": "Financially",
    "home.heroTitle3": "Fearless",
    "home.sellCardTitle": "Quick, easy approval",
    "home.sellCardRate": "Special rates from",
    "home.sellCardCta": "Sell now",
    "home.calcTitle": "Estimate your credit limit",
    "home.calcDesc": "Check your limit and monthly repayment",

    "styleguide.title": "Component Library",
  },
};

const I18N = {
  lang: localStorage.getItem("mvip.lang") || "th",
  t(key) {
    const d = DICT[this.lang] || DICT.th;
    return d[key] ?? DICT.th[key] ?? key;
  },
  setLang(lang) {
    this.lang = lang === "en" ? "en" : "th";
    localStorage.setItem("mvip.lang", this.lang);
    document.documentElement.setAttribute("lang", this.lang);
    document.dispatchEvent(new CustomEvent("mvip:langchange", { detail: { lang: this.lang } }));
  },
};

document.documentElement.setAttribute("lang", I18N.lang);
