/**
 * Dual-Mode Data Layer
 *  - Local Preview Mode: data lives in this browser only (for testing).
 *  - Cloud Mode (Supabase): shared database + private photo storage + admin login.
 * RSVPs, prayers/letters, blocked comments and gift records are never readable publicly.
 */
window.WeddingDB = (function () {
  const LS_KEY = "gfc_wedding_store_v1";
  const BUCKET = "wedding-photos";

  const SEED = {
    settings: Object.assign({}, window.WEDDING_CONFIG.defaults),
    rsvps: [],
    signatures: [
      { id: "seed-1", name: "Very Rev. Enoch Antwi-Boasiako", message: "May the Lord bless and keep your union forever.", status: "approved", created_at: "2026-12-01T10:00:00Z" },
      { id: "seed-2", name: "Ruby Excel", message: "So thrilled to stand beside you both on your big day!", status: "approved", created_at: "2026-12-02T14:30:00Z" },
      { id: "seed-3", name: "Amoah Denis Achanzaga", message: "Grace truly found Charles! Wishing you endless joy.", status: "approved", created_at: "2026-12-03T16:15:00Z" },
    ],
    letters: [],
    guestPhotos: [],
    gifts: [],
  };

  function isCloud() {
    const c = window.WEDDING_CONFIG;
    return Boolean(c.SUPABASE_URL && c.SUPABASE_ANON_KEY && window.supabase);
  }

  let sb = null;
  function getClient() {
    if (!sb && isCloud()) {
      sb = window.supabase.createClient(window.WEDDING_CONFIG.SUPABASE_URL, window.WEDDING_CONFIG.SUPABASE_ANON_KEY);
    }
    return sb;
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) {
        localStorage.setItem(LS_KEY, JSON.stringify(SEED));
        return JSON.parse(JSON.stringify(SEED));
      }
      const parsed = JSON.parse(raw);
      parsed.settings = mergeSettings(parsed.settings || {});
      ["rsvps", "signatures", "letters", "guestPhotos", "gifts"].forEach(k => { parsed[k] = parsed[k] || []; });
      return parsed;
    } catch {
      return JSON.parse(JSON.stringify(SEED));
    }
  }
  function mergeSettings(rawSaved) {
    const saved = Object.assign({}, rawSaved || {});
    // Never let an old cached or empty DB placeholder override live defaults from config.js
    if (saved.brideMessage && saved.brideMessage.startsWith("[Grace")) delete saved.brideMessage;
    if (saved.weddingDateISO === "2026-12-26T12:30:00Z") delete saved.weddingDateISO;
    if (!saved.streamEmbedUrl || !String(saved.streamEmbedUrl).trim()) delete saved.streamEmbedUrl;
    if (!saved.zoomUrl || !String(saved.zoomUrl).trim()) delete saved.zoomUrl;
    if (!saved.zoomMeetingId || saved.zoomMeetingId === "To be announced") delete saved.zoomMeetingId;
    if (!saved.zoomPasscode || saved.zoomPasscode === "To be announced") delete saved.zoomPasscode;
    if (!saved.zoomStatus || String(saved.zoomStatus).includes("will activate")) delete saved.zoomStatus;
    return Object.assign({}, window.WEDDING_CONFIG.defaults, saved);
  }

  function saveLocal(data) { localStorage.setItem(LS_KEY, JSON.stringify(data)); }
  function uid(prefix) { return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`; }
  function nowIso() { return new Date().toISOString(); }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  // Row mappers (database uses snake_case)
  function photoFromRow(r, url) {
    return { id: r.id, guestName: r.guest_name, caption: r.caption, fileName: r.file_name, storagePath: r.storage_path, status: r.status, created_at: r.created_at, dataUrl: url || "" };
  }
  function giftFromRow(r) {
    return { id: r.id, method: r.method, guestName: r.guest_name, contact: r.contact, amount: r.amount, currency: r.currency, reference: r.reference, status: r.status, sms_sent: r.sms_sent, created_at: r.created_at };
  }

  // Generic helpers
  async function cloudList(table, approvedOnly) {
    let q = getClient().from(table).select("*").order("created_at", { ascending: false });
    if (approvedOnly) q = q.eq("status", "approved");
    const { data, error } = await q;
    if (error) throw error;
    return data || [];
  }
  async function cloudSetStatus(table, id, status) {
    const q = status === "deleted"
      ? getClient().from(table).delete().eq("id", id)
      : getClient().from(table).update({ status }).eq("id", id);
    const { error } = await q;
    if (error) throw error;
  }
  async function cloudInsert(table, row) {
    const { error } = await getClient().from(table).insert(row);
    if (error) throw error;
  }
  function localList(key, approvedOnly) {
    const list = loadLocal()[key];
    return approvedOnly ? list.filter(x => x.status === "approved") : list;
  }
  function localSetStatus(key, id, status) {
    const db = loadLocal();
    db[key] = status === "deleted"
      ? db[key].filter(x => x.id !== id)
      : db[key].map(x => (x.id === id ? Object.assign({}, x, { status }) : x));
    saveLocal(db);
  }
  function localInsert(key, record) {
    const db = loadLocal();
    db[key].unshift(record);
    saveLocal(db);
  }

  async function signPhotoRows(rows) {
    const paths = rows.map(r => r.storage_path).filter(Boolean);
    const urlMap = {};
    if (paths.length) {
      const { data } = await getClient().storage.from(BUCKET).createSignedUrls(paths, 60 * 60 * 6);
      (data || []).forEach(d => { if (d && d.signedUrl) urlMap[d.path] = d.signedUrl; });
    }
    return rows.map(r => photoFromRow(r, urlMap[r.storage_path]));
  }

  return {
    isCloud,

    // ---------- Admin & Moderator authentication (Cloud Mode) ----------
    async signIn(email, password) {
      const { error } = await getClient().auth.signInWithPassword({ email, password });
      if (error) throw error;
      return this.getRole();
    },
    async signOut() {
      if (isCloud()) await getClient().auth.signOut();
    },
    async getRole() {
      if (!isCloud()) return "admin";
      const { data: s } = await getClient().auth.getSession();
      if (!s || !s.session) return "none";
      const { data, error } = await getClient().rpc("get_my_role");
      if (!error && (data === "admin" || data === "moderator" || data === "none")) return data;
      return (await this.isAdmin()) ? "admin" : "none";
    },
    async isAdmin() {
      if (!isCloud()) return false;
      const { data: s } = await getClient().auth.getSession();
      if (!s || !s.session) return false;
      const { data, error } = await getClient().rpc("is_admin");
      return !error && data === true;
    },

    // ---------- Site settings ----------
    async getSettings() {
      if (isCloud()) {
        const { data } = await getClient().from("site_settings").select("value").eq("key", "main").maybeSingle();
        return mergeSettings(data && data.value);
      }
      return loadLocal().settings;
    },
    async saveSettings(patch) {
      if (isCloud()) {
        const merged = Object.assign({}, await this.getSettings(), patch);
        const { error } = await getClient().from("site_settings").upsert({ key: "main", value: merged, updated_at: nowIso() });
        if (error) throw error;
        return merged;
      }
      const db = loadLocal();
      db.settings = Object.assign({}, db.settings, patch);
      saveLocal(db);
      return db.settings;
    },

    // ---------- RSVPs (private) ----------
    async addRsvp(entry) {
      const record = {
        id: uid("rsvp"),
        name: entry.name,
        contact: entry.contact,
        attendance: entry.attendance,
        guests: entry.guests || 1,
        bringing_children: Boolean(entry.bringing_children),
        children_count: Number(entry.children_count || 0),
        note: entry.note || ""
      };
      if (isCloud()) await cloudInsert("rsvps", record);
      else localInsert("rsvps", Object.assign({ created_at: nowIso() }, record));
      return record;
    },
    async getRsvps() {
      return isCloud() ? cloudList("rsvps", false) : localList("rsvps", false);
    },

    // ---------- Signature Memory Wall (auto-approved unless flagged as "blocked") ----------
    async addSignature(entry) {
      const allowed = ["approved", "pending", "blocked"];
      const status = allowed.includes(entry.status) ? entry.status : "approved";
      const record = { id: uid("sig"), name: entry.name, message: entry.message || "", status };
      if (isCloud()) await cloudInsert("signatures", record);
      else localInsert("signatures", Object.assign({ created_at: nowIso() }, record));
      return record;
    },
    async getSignatures(approvedOnly = true) {
      return isCloud() ? cloudList("signatures", approvedOnly) : localList("signatures", approvedOnly);
    },
    async setSignatureStatus(id, status) {
      return isCloud() ? cloudSetStatus("signatures", id, status) : localSetStatus("signatures", id, status);
    },
    async updateSignature(id, name, message) {
      if (isCloud()) {
        const { error } = await getClient().from("signatures").update({ name, message }).eq("id", id);
        if (error) throw error;
        return;
      }
      const db = loadLocal();
      db.signatures = db.signatures.map(x => (x.id === id ? Object.assign({}, x, { name, message }) : x));
      saveLocal(db);
    },
    async checkPendingSignatureAlert(threshold = 10) {
      const step = Math.max(1, Number(threshold) || 10);
      if (isCloud()) {
        try {
          const { data, error } = await getClient().rpc("check_pending_signature_alert", { threshold: step });
          if (error || !data) {
            if (error) console.warn("Pending signature alert check skipped:", error);
            return { should_notify: false, pending_count: 0 };
          }
          return data;
        } catch (err) {
          console.warn("Pending signature alert check skipped:", err);
          return { should_notify: false, pending_count: 0 };
        }
      }
      const pending = loadLocal().signatures.filter(x => x.status === "pending").length;
      const prev = Number(localStorage.getItem("gfc_last_sig_alert_count") || 0);
      if (pending < step) {
        localStorage.setItem("gfc_last_sig_alert_count", "0");
        return { should_notify: false, pending_count: pending };
      }
      if (prev === 0 || (pending - prev) >= step) {
        localStorage.setItem("gfc_last_sig_alert_count", String(pending));
        return { should_notify: true, pending_count: pending };
      }
      return { should_notify: false, pending_count: pending };
    },
    async sendModerationAlertEmail(targetEmailOrToken, pendingCount, isTest = false) {
      const target = String(targetEmailOrToken || "").trim();
      if (!target) return { ok: false, skipped: true };
      const res = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(target), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: isTest
            ? "Grace Found Charles — Activate / Test Signature Wall Alerts"
            : `Grace Found Charles: ${pendingCount} Signature Wall wishes awaiting approval`,
          _captcha: "false",
          _template: "table",
          Event: "Grace Found Charles Wedding Website",
          Pending_Wishes: String(pendingCount),
          Message: isTest
            ? `Test/activation alert from your Admin Dashboard. Once you click Activate Form (first time only), you will automatically be emailed whenever ${pendingCount} Signature Wall wishes are waiting for your approval.`
            : `You have ${pendingCount} guest wishes waiting on the Signature Memory Wall. Sign in to your private Admin Dashboard to review and approve them.`,
          Admin_Dashboard: "https://bigabyte01.github.io/grace-found-charles/admin.html",
        }),
      });
      let data = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      return { ok: res.ok, data };
    },

    // ---------- Private prayers / letters / date ideas ----------
    async addLetter(entry) {
      const record = { id: uid("let"), name: entry.name, category: entry.category, message: entry.message, status: "pending" };
      if (isCloud()) await cloudInsert("letters", record);
      else localInsert("letters", Object.assign({ created_at: nowIso() }, record));
      return record;
    },
    async getLetters(approvedOnly = true) {
      if (approvedOnly) return []; // Letters are always private
      return isCloud() ? cloudList("letters", false) : localList("letters", false);
    },
    async setLetterStatus(id, status) {
      return isCloud() ? cloudSetStatus("letters", id, status) : localSetStatus("letters", id, status);
    },

    // ---------- Guest photos (moderated; private storage until approved) ----------
    async addGuestPhoto(entry, file) {
      const id = uid("pho");
      if (isCloud()) {
        const ext = ((file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "")) || "jpg";
        const path = `${id}.${ext}`;
        const up = await getClient().storage.from(BUCKET).upload(path, file, { contentType: file.type, upsert: false });
        if (up.error) throw up.error;
        await cloudInsert("guest_photos", { id, guest_name: entry.guestName, caption: entry.caption || null, file_name: file.name, storage_path: path, status: "pending" });
        return { id };
      }
      const dataUrl = await fileToDataUrl(file);
      localInsert("guestPhotos", { id, status: "pending", created_at: nowIso(), guestName: entry.guestName, caption: entry.caption || "", fileName: file.name, dataUrl });
      return { id };
    },
    async getGuestPhotos(approvedOnly = true) {
      if (isCloud()) return signPhotoRows(await cloudList("guest_photos", approvedOnly));
      return localList("guestPhotos", approvedOnly);
    },
    async setPhotoStatus(id, status) {
      if (isCloud()) {
        if (status === "deleted") {
          const { data } = await getClient().from("guest_photos").select("storage_path").eq("id", id).maybeSingle();
          if (data && data.storage_path) await getClient().storage.from(BUCKET).remove([data.storage_path]);
        }
        return cloudSetStatus("guest_photos", id, status);
      }
      return localSetStatus("guestPhotos", id, status);
    },

    // ---------- Gift records (private; never card numbers/CVV) ----------
    async addGiftRecord(entry) {
      const record = { id: uid("gift"), method: entry.method, guestName: entry.guestName, contact: entry.phone || entry.email || "", amount: entry.amount, currency: entry.currency, reference: entry.reference, status: entry.status || "pending" };
      if (isCloud()) {
        // Logged as "pending"; the Paystack webhook marks it "verified" server-side.
        try {
          await cloudInsert("gifts", { id: record.id, method: record.method, guest_name: record.guestName, contact: record.contact, amount: record.amount, currency: record.currency, reference: record.reference, status: "pending" });
        } catch (err) {
          console.warn("Gift log skipped:", err);
        }
        return record;
      }
      localInsert("gifts", Object.assign({ created_at: nowIso() }, record));
      return record;
    },
    async getGifts() {
      if (isCloud()) return (await cloudList("gifts", false)).map(giftFromRow);
      return localList("gifts", false);
    },

    async exportAll() {
      return {
        exported_at: nowIso(),
        settings: await this.getSettings(),
        rsvps: await this.getRsvps(),
        signatures: await this.getSignatures(false),
        letters: await this.getLetters(false),
        guestPhotos: (await this.getGuestPhotos(false)).map(p => Object.assign({}, p, { dataUrl: p.dataUrl && p.dataUrl.startsWith("data:") ? "(embedded image omitted)" : p.dataUrl })),
        gifts: await this.getGifts(),
      };
    },
  };
})();
