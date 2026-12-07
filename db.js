/**
 * Dual-Mode Data Layer (Local Preview Mode + Live Supabase Cloud Mode)
 * Keeps RSVPs, payment records, and unapproved guest submissions strictly private.
 */
window.WeddingDB = (function () {
  const LS_KEY = "gfc_wedding_store_v1";

  const SEED = {
    settings: Object.assign({}, window.WEDDING_CONFIG.defaults),
    rsvps: [],
    signatures: [
      { id: "seed-1", name: "Very Rev. Enoch Antwi-Boasiako", message: "May the Lord bless and keep your union forever.", status: "approved", created_at: "2026-12-01T10:00:00Z" },
      { id: "seed-2", name: "Ruby Excel", message: "So thrilled to stand beside you both on your big day!", status: "approved", created_at: "2026-12-02T14:30:00Z" },
      { id: "seed-3", name: "Amoah Denis Achanzaga", message: "Grace truly found Charles! Wishing you endless joy.", status: "approved", created_at: "2026-12-03T16:15:00Z" },
    ],
    letters: [
      { id: "let-1", name: "Family & Friends", category: "Prayer", message: "May your home be filled with laughter, peace, and the abiding presence of God through every season.", status: "approved", created_at: "2026-12-02T09:00:00Z" },
    ],
    guestPhotos: [],
    gifts: [],
  };

  function isCloud() {
    return Boolean(window.WEDDING_CONFIG.SUPABASE_URL && window.WEDDING_CONFIG.SUPABASE_ANON_KEY && window.supabase);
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
      parsed.settings = Object.assign({}, window.WEDDING_CONFIG.defaults, parsed.settings || {});
      return parsed;
    } catch {
      return JSON.parse(JSON.stringify(SEED));
    }
  }

  function saveLocal(data) {
    localStorage.setItem(LS_KEY, JSON.stringify(data));
  }

  function uid(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  return {
    isCloud,

    async getSettings() {
      if (isCloud()) {
        const { data } = await getClient().from("site_settings").select("value").eq("key", "main").single();
        return Object.assign({}, window.WEDDING_CONFIG.defaults, (data && data.value) || {});
      }
      return loadLocal().settings;
    },

    async saveSettings(patch) {
      if (isCloud()) {
        const current = await this.getSettings();
        const merged = Object.assign({}, current, patch);
        await getClient().from("site_settings").upsert({ key: "main", value: merged });
        return merged;
      }
      const db = loadLocal();
      db.settings = Object.assign({}, db.settings, patch);
      saveLocal(db);
      return db.settings;
    },

    // RSVPs (strictly private — never shown publicly)
    async addRsvp(entry) {
      const record = Object.assign({ id: uid("rsvp"), created_at: new Date().toISOString() }, entry);
      if (isCloud()) {
        const { error } = await getClient().from("rsvps").insert(record);
        if (error) throw error;
        return record;
      }
      const db = loadLocal();
      db.rsvps.unshift(record);
      saveLocal(db);
      return record;
    },

    async getRsvps() {
      if (isCloud()) {
        const { data } = await getClient().from("rsvps").select("*").order("created_at", { ascending: false });
        return data || [];
      }
      return loadLocal().rsvps;
    },

    // Guestbook Signatures (moderated before public display)
    async addSignature(entry) {
      const record = Object.assign({ id: uid("sig"), status: "pending", created_at: new Date().toISOString() }, entry);
      if (isCloud()) {
        const { error } = await getClient().from("signatures").insert(record);
        if (error) throw error;
        return record;
      }
      const db = loadLocal();
      db.signatures.unshift(record);
      saveLocal(db);
      return record;
    },

    async getSignatures(approvedOnly = true) {
      if (isCloud()) {
        let q = getClient().from("signatures").select("*").order("created_at", { ascending: false });
        if (approvedOnly) q = q.eq("status", "approved");
        const { data } = await q;
        return data || [];
      }
      const list = loadLocal().signatures;
      return approvedOnly ? list.filter(x => x.status === "approved") : list;
    },

    async setSignatureStatus(id, status) {
      if (isCloud()) {
        if (status === "deleted") await getClient().from("signatures").delete().eq("id", id);
        else await getClient().from("signatures").update({ status }).eq("id", id);
        return;
      }
      const db = loadLocal();
      if (status === "deleted") db.signatures = db.signatures.filter(x => x.id !== id);
      else db.signatures = db.signatures.map(x => x.id === id ? Object.assign({}, x, { status }) : x);
      saveLocal(db);
    },

    async updateSignature(id, name, message) {
      if (isCloud()) {
        await getClient().from("signatures").update({ name, message }).eq("id", id);
        return;
      }
      const db = loadLocal();
      db.signatures = db.signatures.map(x => x.id === id ? Object.assign({}, x, { name, message }) : x);
      saveLocal(db);
    },

    // Letters to Our Future (private/moderated)
    async addLetter(entry) {
      const record = Object.assign({ id: uid("let"), status: "pending", created_at: new Date().toISOString() }, entry);
      if (isCloud()) {
        const { error } = await getClient().from("letters").insert(record);
        if (error) throw error;
        return record;
      }
      const db = loadLocal();
      db.letters.unshift(record);
      saveLocal(db);
      return record;
    },

    async getLetters(approvedOnly = true) {
      if (isCloud()) {
        let q = getClient().from("letters").select("*").order("created_at", { ascending: false });
        if (approvedOnly) q = q.eq("status", "approved");
        const { data } = await q;
        return data || [];
      }
      const list = loadLocal().letters;
      return approvedOnly ? list.filter(x => x.status === "approved") : list;
    },

    async setLetterStatus(id, status) {
      if (isCloud()) {
        if (status === "deleted") await getClient().from("letters").delete().eq("id", id);
        else await getClient().from("letters").update({ status }).eq("id", id);
        return;
      }
      const db = loadLocal();
      if (status === "deleted") db.letters = db.letters.filter(x => x.id !== id);
      else db.letters = db.letters.map(x => x.id === id ? Object.assign({}, x, { status }) : x);
      saveLocal(db);
    },

    // Guest Photo Uploads (moderated before public display)
    async addGuestPhoto(entry) {
      const record = Object.assign({ id: uid("pho"), status: "pending", created_at: new Date().toISOString() }, entry);
      if (isCloud()) {
        const { error } = await getClient().from("guest_photos").insert(record);
        if (error) throw error;
        return record;
      }
      const db = loadLocal();
      db.guestPhotos.unshift(record);
      saveLocal(db);
      return record;
    },

    async getGuestPhotos(approvedOnly = true) {
      if (isCloud()) {
        let q = getClient().from("guest_photos").select("*").order("created_at", { ascending: false });
        if (approvedOnly) q = q.eq("status", "approved");
        const { data } = await q;
        return data || [];
      }
      const list = loadLocal().guestPhotos;
      return approvedOnly ? list.filter(x => x.status === "approved") : list;
    },

    async setPhotoStatus(id, status) {
      if (isCloud()) {
        if (status === "deleted") await getClient().from("guest_photos").delete().eq("id", id);
        else await getClient().from("guest_photos").update({ status }).eq("id", id);
        return;
      }
      const db = loadLocal();
      if (status === "deleted") db.guestPhotos = db.guestPhotos.filter(x => x.id !== id);
      else db.guestPhotos = db.guestPhotos.map(x => x.id === id ? Object.assign({}, x, { status }) : x);
      saveLocal(db);
    },

    // Gift Records (strictly private; never store card numbers or CVV)
    async addGiftRecord(entry) {
      const record = Object.assign({ id: uid("gift"), created_at: new Date().toISOString() }, entry);
      if (isCloud()) {
        const { error } = await getClient().from("gifts").insert(record);
        if (error) throw error;
        return record;
      }
      const db = loadLocal();
      db.gifts.unshift(record);
      saveLocal(db);
      return record;
    },

    async getGifts() {
      if (isCloud()) {
        const { data } = await getClient().from("gifts").select("*").order("created_at", { ascending: false });
        return data || [];
      }
      return loadLocal().gifts;
    },

    async exportAll() {
      return {
        exported_at: new Date().toISOString(),
        settings: await this.getSettings(),
        rsvps: await this.getRsvps(),
        signatures: await this.getSignatures(false),
        letters: await this.getLetters(false),
        guestPhotos: await this.getGuestPhotos(false),
        gifts: await this.getGifts(),
      };
    },
  };
})();
