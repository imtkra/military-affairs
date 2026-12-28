(() => {
  const STATS_KEY = "mp_copy_stats_v1";
  const RECENT_KEY = "mp_last_opened_v1";
  const THEME_KEY = "mp_portal_theme_v1";
  const LOG_ENDPOINT = "https://weathered-pond-3909.jkla-at-1119.workers.dev";

  const THEMES = [
    { id: "sand", label: "صحراوي", bg: "#080a0c", swatch: "#c9b88f" },
    { id: "steel", label: "فولاذي", bg: "#06090f", swatch: "#6ea4d8" },
    { id: "olive", label: "زيتي", bg: "#080a08", swatch: "#9bb583" },
    { id: "mono", label: "مونوكروم", bg: "#09090b", swatch: "#e4e4e7" },
    { id: "slate", label: "فضي", bg: "#080a0e", swatch: "#94a3b8" },
    { id: "midnight", label: "كحلي", bg: "#05070d", swatch: "#6388d8" }
  ];

  const REASONS_SHERIFF = {
    "بنود الدرجة الأولى": [
      "استيقاف مروري أو التصدي للمجرمين بشكل خاطئ",
      "مخالفة قوانين نقاط التفتيش",
      "إبقاء المجرم في الدورية والتوجه لحالات أخرى",
      "مخالفة قوانين الميدان بشكل عام",
      "مخالفة قوانين المشتركة",
      "عدم تسليم الممنوعات",
      "عدم تغيير المسمى الميداني",
      "مخالفة قوانين الغفوة",
      "دخول الحرم العسكري بالمركبة الشخصية",
      "التفاعل مع برقية رسمية",
      "إعطاء مخالفات غير مستحقة",
      "عدم مباشرة الميدان"
    ],
    "بنود الدرجة الثانية": [
      "تخطي المراجع",
      "التغيب عن الموجة",
      "عدم التجاوب أو إهمال التوجيهات في الراديو",
      "عدم الإلتزام بالعهدة العسكرية",
      "الصعود للفرود بشكل مخالف",
      "عدم الالتزام بالمظهر العسكري",
      "عدم الالتزام بالأنظمة المرورية",
      "وضع حواجز أو كشك بدون إذن",
      "تكرار طلب رتبة عالية بلا مبرر",
      "مخالفة قوانين تسجيل الدخول والخروج",
      "استخدام المنشن بشكل خاطئ",
      "التأخر عن الاصطفاف",
      "رفع السلاح في غير الحالات الجنائية",
      "عدم الإلتزام ببروتوكولات الراديو",
      "سوء التعامل مع الحالات",
      "عدم الالتزام بالقيافة العسكرية"
    ],
    "بنود الدرجة الثالثة": [
      "عدم التقيد بقواعد المطاردات",
      "مخالفة قوانين الإعتقال أو التعامل مع المتهمين",
      "التهاون مع مجرم",
      "الانسحاب قبل انتهاء الحالة",
      "مخالفة قوانين التوجه إلى الحالات",
      "مخالفة تعاميم أو قوانين إدارة الشيرف المحدثة",
      "دخول موجّه الرقابة دون إذن أعلى رتبة في الميدان",
      "التهرب من إستلام مهام مركز العمليات",
      "مخالفة قوانين العمليات",
      "التدخل في مهمات أو صلاحيات الغير بأي شكل من الأشكال",
      "تسجيل دخول لمباشرة حالة ثم تسجيل خروجه",
      "إضافة شروط هروب غير محددة ضمن التعميمات",
      "إطلاق النار بطريقة غير نظامية",
      "تحرير الرهائن بدون إذن أو الفشل في تحريرها",
      "مخالفة قوانين المركبات",
      "مخالفة قوانين السجن ",
      "سجن غير صحيح",
      "كشف هوية البحث الجنائي",
      "الانسحاب من موقع التوجيه بدون إذن",
      "عدم الإلتزام بضوابط التفاوض",
      "عدم احترام مدرب الدورة",
      "إعطاء أمر مخالف",
      "استخدام التيزر بشكل مخالف",
      "استعمال المركبة كسلاح",
      "اسقاط أعزل",
      "عدم احترام الأفراد فيما بينهم",
      "مخالفة قوانين السجلات الجنائية",
      "استعمال سلاح غير مخصص للحالة",
      "عدم الالتزام بضوابط السيناريوهات",
      "مخالفة قوانين الدورات",
      "مخالفة قوانين الإجازة الداخلية",
      "التهرب من التوجه إلى المنارة"
    ],
    "بنود الدرجة الرابعة": [
      "العبث بالعهدة العسكرية",
      "التقصير في العمل الإداري أو الميداني",
      "عدم الالتزام بالزي العسكري المحدد لرتبتك",
      "عدم الجدية أثناء الدوام كعسكري",
      "استخدام السلطة بغير حق",
      "إهمال الرتب العليا للميدان",
      "الإساءة للشرطة العسكرية بأي شكل",
      "حيازة سلاح غير مصرح له",
      "تعاطي الممنوعات",
      "عدم تقدير الحياة",
      "مجادلة ضابط",
      "مخالفة قوانين المصادرة سواء بالأخذ أو التخزين",
      "التعامل مع حالة دون تصريح مباشر من مستلم الحالة",
      "تخريب سيناريو"
    ],
    "بنود الدرجة الخامسة": [
      "المناقشة أمام الأفراد",
      "الكذب على المسؤولين",
      "استخدام السلطة أو الوظيفة للمصلحة الشخصية",
      "مخالفة أمر مباشر أو عدم الانصياع للأوامر",
      "مباشرة الميدان دون كسر إجازة داخلية أو خارجية",
      "التلفظ على مواطن أو الإساءة له بأي شكل",
      "استعمال السنايبر بشكل غير نظامي",
      "عدم احترام ضابط"
    ],
    "بنود الدرجة السادسة": [
      "الترصد لزملائك بدافع الحقد",
      "عدم احترام الرتب العليا",
      "التخريب برتبة عسكرية",
      "الإساءة لإدارة الشيرف داخل أو خارج الرول بلايي",
      "تسريب معلومات أو نسخ جداول إدارة الشيرف",
      "فساد عسكري",
      "عدم تمثيل العسكري بصورة صحيحة"
    ],
    "بنود الدرجة السابعة": [
      "عدم تنفيذ الجزاء الصادر بحقك",
      "عدم التواجد لفترة طويلة",
      "عدم الانصياع لأوامر القادة",
      "التهرب الوظيفي",
      "عدم تسديد الغرامات لأكثر من أسبوعين",
      "التستر على أمر مخالف بأي شكل"
    ],
    "المخالفات الثابتة": [
      "الاعتراض على حكم صحيح",
      "عدم تسجيل الدخول في الخدمة",
      "عدم الالتزام بنموذج الفصل أثناء السيناريو",
      "اهمال المركبة",
      "مخالفة قوانين رسائل إدارة الشيرف",
      "التعرض للسجن الرقابي أثناء الإجازة",
      "عدم مطابقة المسمى في فايف إم للأفراد",
      "عدم مطابقة المسمى في فايف إم للضباط"
    ]
  };

  let toastTimer = null;

  function renderThemeButtons() {
    document.querySelectorAll(".theme-switcher").forEach((wrap) => {
      wrap.innerHTML = THEMES.map(
        (t) =>
          `<button type="button" class="theme-btn" data-set-theme="${t.id}"><span class="swatch swatch-${t.id}" style="background:${t.swatch}"></span><span class="t-label">${t.label}</span></button>`
      ).join("");
      wrap.querySelectorAll("[data-set-theme]").forEach((btn) => {
        btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-set-theme")));
      });
    });
  }

  function getReasons(variant) {
    if (variant !== "police") return REASONS_SHERIFF;
    const out = {};
    Object.entries(REASONS_SHERIFF).forEach(([group, items]) => {
      const mapped = [];
      for (let i = 0; i < items.length; i++) {
        const cur = items[i];
        if (cur === "مخالفة قوانين السجن " && items[i + 1] === "سجن غير صحيح") {
          mapped.push("مخالفة قوانين السجن | سجن غير صحيح");
          i++;
          continue;
        }
        mapped.push(
          cur
            .replaceAll("إدارة الشيرف", "إدارة الشرطة")
            .replaceAll("الرول بلايي", "الرول بلاي")
            .replaceAll("اسقاط أعزل", "إسقاط أعزل")
            .replaceAll("اهمال المركبة", "إهمال المركبة")
        );
      }
      out[group] = mapped;
    });
    return out;
  }

  function initReasonDropdown(inputId, boxId, variant, onPick) {
    const input = document.getElementById(inputId);
    const box = document.getElementById(boxId);
    if (!input || !box) return;
    const data = getReasons(variant);
    const wrap = input.closest(".dropdown");

    function render(q) {
      box.innerHTML = "";
      const query = (q || "").toLowerCase();
      let found = false;
      Object.entries(data).forEach(([group, arr]) => {
        const matches = arr.filter((item) => item.toLowerCase().includes(query));
        if (!matches.length) return;
        found = true;
        const title = document.createElement("div");
        title.className = "group-title";
        title.textContent = group;
        box.appendChild(title);
        matches.forEach((text) => {
          const item = document.createElement("div");
          item.className = "suggestion";
          item.textContent = text;
          item.addEventListener("click", () => {
            input.value = text;
            box.classList.remove("active");
            if (typeof onPick === "function") onPick(text);
          });
          box.appendChild(item);
        });
      });
      box.classList.toggle("active", found);
    }

    input.addEventListener("focus", () => render(""));
    input.addEventListener("input", () => render(input.value.trim()));
    document.addEventListener("click", (e) => {
      if (wrap && !wrap.contains(e.target)) box.classList.remove("active");
    });
  }

  function calcDelayText(warn, type) {
    const w = String(warn || "");
    if (!w.includes("وظيفي")) return "";
    if (type === "فرد") {
      if (w.includes("ثاني")) return "تأخير ترقية 7 أيام";
      if (w.includes("ثالث")) return "تأخير ترقية 14 يوم";
    } else if (type === "ضابط") {
      if (w.includes("أول")) return "تأخير ترقية 7 أيام";
      if (w.includes("ثاني")) return "تأخير ترقية 14 يوم";
      if (w.includes("ثالث")) return "تأخير ترقية 21 يوم";
    }
    return "";
  }

  function applyTheme(theme) {
    const found = THEMES.find((t) => t.id === theme) || THEMES[0];
    document.documentElement.setAttribute("data-theme", found.id);
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-theme") === found.id);
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", found.bg);
    try { localStorage.setItem(THEME_KEY, found.id); } catch {}
  }

  function showToast(msg, isError = false) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle("error", Boolean(isError));
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function sendAuditLog(eventType, detail) {
    if (!LOG_ENDPOINT) return;
    const body = JSON.stringify({
      event: eventType,
      detail,
      path: location.pathname,
      timestamp: new Date().toISOString()
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(LOG_ENDPOINT, new Blob([body], { type: "application/json" }));
    } else {
      fetch(LOG_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true
      }).catch(() => {});
    }
  }

  function getStats() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STATS_KEY) || "{}");
      return {
        judgment: Math.max(0, Number(parsed.judgment) || 0),
        file: Math.max(0, Number(parsed.file) || 0),
        report: Math.max(0, Number(parsed.report) || 0),
        banner: Math.max(0, Number(parsed.banner) || 0)
      };
    } catch {
      return { judgment: 0, file: 0, report: 0, banner: 0 };
    }
  }

  function renderStats() {
    const s = getStats();
    const map = {
      "stat-j": s.judgment,
      "stat-f": s.file,
      "stat-r": s.report,
      "stat-total": s.judgment + s.file + s.report,
      "stat-banner": s.banner
    };
    Object.entries(map).forEach(([id, v]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(v);
    });
  }

  function incrementStat(type) {
    if (!["judgment", "file", "report", "banner"].includes(type)) return;
    const s = getStats();
    s[type] += 1;
    try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch {}
    renderStats();
    sendAuditLog("copy_increment", type);
  }

  function resetStats() {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify({ judgment: 0, file: 0, report: 0, banner: 0 }));
    } catch {}
    renderStats();
    showToast("تم تصفير سجل الإحصائيات");
    sendAuditLog("stats_reset", "manual");
  }

  async function copyWithFeedback(text, successMsg, statType, label) {
    const content = String(text || "");
    if (!content.trim()) {
      showToast("لا يوجد نص جاهز للنسخ", true);
      return false;
    }
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(content);
        ok = true;
      }
    } catch {}
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = content;
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { ok = document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
    }
    if (ok) {
      if (statType) incrementStat(statType);
      sendAuditLog("copy_template", label || document.title);
      showToast(successMsg || "تم النسخ — جاهز للصق في الدسكورد");
    } else {
      showToast("تعذر النسخ، حاول مرة أخرى", true);
    }
    return ok;
  }

  function copyText(text, statType, label) {
    return copyWithFeedback(text, "تم النسخ — جاهز للصق في الدسكورد", statType, label);
  }

  function clean(str) { return String(str || "").trim(); }
  function val(id) { const el = document.getElementById(id); return el ? el.value.trim() : ""; }
  function setVal(id, value) { const el = document.getElementById(id); if (el && value !== undefined && value !== null) el.value = String(value); }
  function line(label, value, fallback) { const v = clean(value) || fallback || ""; return v ? `• **${label}:** ${v}` : ""; }
  function block(title, body) { const b = clean(body); return b ? `\n**${title}**\n${b}` : ""; }

  function makeRef(prefix) {
    return `${prefix}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  }

  function formatGreg(d) {
    return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
  }

  function formatDateInput(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function formatTimeInput(d) {
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function seedDefaults(form) {
    if (!form) return;
    const now = new Date();
    form.querySelectorAll("[data-now]").forEach((el) => {
      const mode = el.getAttribute("data-now");
      if (el.value) return;
      if (mode === "date") el.value = formatDateInput(now);
      else if (mode === "time") el.value = formatTimeInput(now);
      else if (mode === "code") el.value = makeRef(el.getAttribute("data-prefix") || "MP");
    });
  }

  function updateClock() {
    const now = new Date();
    const c = document.getElementById("live-clock");
    if (c) c.textContent = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const lg = document.getElementById("live-greg");
    if (lg) lg.textContent = formatGreg(now);
    const dg = document.getElementById("date-greg");
    if (dg) dg.textContent = now.toLocaleDateString("ar-SA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const dh = document.getElementById("date-hijri");
    if (dh) {
      try {
        dh.textContent = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(now);
      } catch {
        dh.textContent = formatGreg(now);
      }
    }
  }

  function bindForm(opts) {
    const form = document.getElementById(opts.formId || "mp-form");
    const preview = document.getElementById(opts.previewId || "preview");
    const countEl = document.getElementById(opts.charCountId || "char-count");
    const copyBtn = document.getElementById(opts.copyBtnId || "copy-btn");
    const resetBtn = document.getElementById(opts.resetBtnId || "reset-btn");
    const secondaryPreview = opts.secondaryPreviewId ? document.getElementById(opts.secondaryPreviewId) : null;
    const secondaryCopyBtn = opts.secondaryCopyBtnId ? document.getElementById(opts.secondaryCopyBtnId) : null;

    seedDefaults(form);

    function refresh() {
      const out = opts.build();
      const text = Array.isArray(out) ? out.filter(Boolean).join("\n") : String(out || "");
      if (preview) preview.textContent = text;
      if (countEl) countEl.textContent = `${text.length} حرف`;
      if (secondaryPreview && typeof opts.buildSecondary === "function") {
        secondaryPreview.textContent = opts.buildSecondary();
      }
      return text;
    }

    if (form) { form.addEventListener("input", refresh); form.addEventListener("change", refresh); }
    if (copyBtn) copyBtn.addEventListener("click", () => copyText(refresh(), opts.statType, opts.label || document.title));
    if (secondaryCopyBtn && secondaryPreview) {
      secondaryCopyBtn.addEventListener("click", () => copyText(secondaryPreview.textContent, null, `${opts.label || document.title} - إعلان`));
    }

    let confirmTimer = null;
    if (resetBtn && form) {
      const baseText = resetBtn.textContent.trim();
      resetBtn.addEventListener("click", () => {
        if (!resetBtn.classList.contains("confirming")) {
          resetBtn.classList.add("confirming");
          resetBtn.textContent = "تأكيد المسح؟";
          clearTimeout(confirmTimer);
          confirmTimer = setTimeout(() => { resetBtn.classList.remove("confirming"); resetBtn.textContent = baseText; }, 2800);
          return;
        }
        clearTimeout(confirmTimer);
        resetBtn.classList.remove("confirming");
        resetBtn.textContent = baseText;
        form.reset();
        seedDefaults(form);
        if (typeof opts.onReset === "function") opts.onReset();
        refresh();
        showToast("تم مسح الحقول وإعادة التوليد");
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        copyText(refresh(), opts.statType, opts.label || document.title);
      }
    });

    refresh();
    return { refresh };
  }

  function recordCurrentPage() {
    const href = document.body.dataset.pageHref;
    const label = document.body.dataset.pageLabel;
    if (href && label) {
      try { localStorage.setItem(RECENT_KEY, JSON.stringify({ href, label })); } catch {}
    }
  }

  window.mpStats = { get: getStats, increment: incrementStat, reset: resetStats };
  window.mpUI = {
    applyTheme, showToast, sendAuditLog, copyText, copyWithFeedback,
    clean, val, setVal, line, block, makeRef, bindForm, incrementStat, getStats,
    getReasons, initReasonDropdown, calcDelayText, renderStats
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderThemeButtons();
    try { applyTheme(localStorage.getItem(THEME_KEY) || "sand"); } catch { applyTheme("sand"); }
    document.querySelectorAll(".panel").forEach((panel) => {
      panel.addEventListener("pointermove", (e) => {
        const rect = panel.getBoundingClientRect();
        panel.style.setProperty("--mx", `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
        panel.style.setProperty("--my", `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
      });
    });
    window.addEventListener("storage", (e) => {
      if (e.key === STATS_KEY) renderStats();
      if (e.key === THEME_KEY) applyTheme(e.newValue || "sand");
    });
    document.addEventListener("contextmenu", (e) => {
      if (e.target.closest("input, textarea, pre, .preview-text")) return;
      e.preventDefault();
      showToast("النسخ المباشر مقيد في البوابة");
    });
    updateClock();
    setInterval(updateClock, 1000);
    renderStats();
    recordCurrentPage();
    sendAuditLog("form_open", document.body.dataset.pageLabel || document.title);
  });
})();