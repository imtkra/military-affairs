(function () {
  const SESSION_USER_KEY = "mp_active_user_v1";
  const DB_KEY = "mp_monthly_tracker_db_v1";

  function getGregorianMonthKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
  }

  function loadDB() {
    try {
      return JSON.parse(localStorage.getItem(DB_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  function normalizeUser(user) {
    return String(user || "زائر").trim().replace(/\s+/g, " ") || "زائر";
  }

  function getActiveUser() {
    return sessionStorage.getItem(SESSION_USER_KEY) || "";
  }

  function setActiveUser(user) {
    sessionStorage.setItem(SESSION_USER_KEY, normalizeUser(user));
  }

  function clearActiveUser() {
    sessionStorage.removeItem(SESSION_USER_KEY);
  }

  function ensureUserMonthRecord(user, monthKey = getGregorianMonthKey()) {
    const u = normalizeUser(user);
    const db = loadDB();
    if (!db[monthKey]) db[monthKey] = {};
    if (!db[monthKey][u]) {
      db[monthKey][u] = {
        judgmentCount: 0,
        reportCount: 0,
        uniqueFiles: [],
        updatedAt: new Date().toISOString()
      };
      saveDB(db);
    }
    return { db, record: db[monthKey][u], monthKey, user: u };
  }

  function cleanCaseNumber(raw) {
    const digits = String(raw || "").match(/\d{2,}/);
    return digits ? digits[0] : "";
  }

  function recordAction(type, rawCaseNumber = "") {
    const user = normalizeUser(getActiveUser() || "زائر");
    const monthKey = getGregorianMonthKey();
    const { db, record } = ensureUserMonthRecord(user, monthKey);

    let counted = false;
    let reason = "ok";

    if (type === "file") {
      const fileNo = cleanCaseNumber(rawCaseNumber);
      if (!fileNo) {
        return { counted: false, reason: "no_file_number", record, monthKey };
      }
      if (!Array.isArray(record.uniqueFiles)) record.uniqueFiles = [];
      if (!record.uniqueFiles.includes(fileNo)) {
        record.uniqueFiles.push(fileNo);
        counted = true;
      } else {
        reason = "duplicate_file";
      }
    } else if (type === "report") {
      record.reportCount = (Number(record.reportCount) || 0) + 1;
      counted = true;
    } else if (type === "judgment") {
      record.judgmentCount = (Number(record.judgmentCount) || 0) + 1;
      counted = true;
    }

    record.updatedAt = new Date().toISOString();
    db[monthKey][user] = record;
    saveDB(db);

    window.dispatchEvent(
      new CustomEvent("mp:stats-updated", {
        detail: { user, monthKey, record, type, counted, reason }
      })
    );
    return { counted, reason, record, monthKey };
  }

  function getUserMonthStats(user = getActiveUser(), monthKey = getGregorianMonthKey()) {
    const u = normalizeUser(user);
    const db = loadDB();
    const rec = (db[monthKey] && db[monthKey][u]) || {
      judgmentCount: 0,
      reportCount: 0,
      uniqueFiles: []
    };
    return {
      monthKey,
      user: u,
      judgmentCount: Number(rec.judgmentCount) || 0,
      reportCount: Number(rec.reportCount) || 0,
      fileCount: Array.isArray(rec.uniqueFiles) ? rec.uniqueFiles.length : 0,
      uniqueFiles: Array.isArray(rec.uniqueFiles) ? rec.uniqueFiles : []
    };
  }

  function getAllUsersMonthStats(monthKey = getGregorianMonthKey()) {
    const db = loadDB();
    const monthData = db[monthKey] || {};
    return Object.entries(monthData)
      .map(([user, rec]) => ({
        user,
        judgmentCount: Number(rec.judgmentCount) || 0,
        reportCount: Number(rec.reportCount) || 0,
        fileCount: Array.isArray(rec.uniqueFiles) ? rec.uniqueFiles.length : 0,
        uniqueFiles: Array.isArray(rec.uniqueFiles) ? rec.uniqueFiles : []
      }))
      .sort(
        (a, b) =>
          b.judgmentCount + b.reportCount + b.fileCount -
          (a.judgmentCount + a.reportCount + a.fileCount)
      );
  }

  function mountHomeButton(href = "index.html") {
    if (document.getElementById("mp-home-btn")) return;
    const a = document.createElement("a");
    a.id = "mp-home-btn";
    a.href = href;
    a.title = "القائمة الرئيسية";
    a.innerHTML = "🏠";
    a.style.cssText = [
      "position:fixed",
      "top:16px",
      "right:16px",
      "z-index:9998",
      "width:44px",
      "height:44px",
      "border-radius:12px",
      "display:flex",
      "align-items:center",
      "justify-content:center",
      "text-decoration:none",
      "font-size:20px",
      "background:linear-gradient(135deg,#d4af37,#f3d26b)",
      "color:#090a0f",
      "border:1px solid rgba(255,236,179,0.55)",
      "box-shadow:0 8px 22px rgba(0,0,0,0.45)"
    ].join(";");
    document.body.appendChild(a);
  }

  function verifyLogin(username) {
    const cleanName = normalizeUser(username);
    setActiveUser(cleanName);
    ensureUserMonthRecord(cleanName);
    return { ok: true, user: cleanName };
  }

  window.mpTracker = {
    getGregorianMonthKey,
    getActiveUser,
    setActiveUser,
    clearActiveUser,
    verifyLogin,
    recordAction,
    getUserMonthStats,
    getAllUsersMonthStats,
    mountHomeButton
  };
})();