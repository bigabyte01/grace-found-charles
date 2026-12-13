/* ==========================================================================
   GRACE FOUND CHARLES — Interactive Wedding Website Logic
   ========================================================================== */

const HYMNS_DATA = [
  {
    num: "MHB 775",
    title: "The Voice That Breathed O’er Eden",
    author: "John Keble, 1792–1866",
    verses: [
      "1. The voice that breathed o’er Eden,\nThat earliest wedding-day,\nThe primal wedding blessing,\nIt hath not passed away.",
      "2. Still in the pure espousal\nOf Christian man and maid\nThe Holy Three are with us,\nThe threefold grace is said.",
      "3. For dower of blessed children,\nFor love and faith’s sweet sake,\nFor high mysterious union\nWhich naught on earth may break.",
      "4. Be present, O our Father,\nTo give away this bride\nAs Thou gavest Eve to Adam,\nA helpmate at his side.",
      "5. Be present, gracious Saviour,\nTo join their loving hands\nAs Thou didst bind two natures\nIn Thine eternal bands.",
      "6. Be present, Holy Spirit,\nTo bless them as they kneel,\nAs Thou for Christ, the Bridegroom\nThe heavenly Spouse dost seal.",
      "7. O spread Thy pure wing o’er them,\nLet no ill power find place,\nWhen onward through life’s journey\nTheir hallowed path they trace.",
      "8. To cast their crowns before thee\nin humble sacrifice,\ntill to the home of gladness\nwith Christ's own Bride they rise."
    ]
  },
  {
    num: "MHB 777",
    title: "O Perfect Love",
    author: "Dorothy Frances Gurney, 1858–1932",
    verses: [
      "1. O perfect Love, all human thought transcending,\nLowly we kneel in prayer before Thy throne,\nThat theirs may be the love which knows no ending,\nWhom thou forevermore dost join in one.",
      "2. O perfect Life, be Thou their full assurance,\nOf tender charity and steadfast faith,\nOf patient hope and quiet, brave endurance,\nWith childlike trust that fears nor pain nor death.",
      "3. Grant them the joy which brightens earthly sorrow;\nGrant them the peace which calms all earthly strife,\nAnd to life's day the glorious unknown morrow\nThat dawns upon eternal love and life. Amen."
    ]
  },
  {
    num: "MHB 774",
    title: "O God of Love, to You We Bow",
    author: "William Vaughan Jenkins, 1868–1920",
    verses: [
      "1. O God of love, to you we bow,\nand pray for these before Thee now,\nThat closely knit in holy vow\nThey may be in Thee one.",
      "2. When days are filled with pure delight,\nWhen paths are plain and skies are bright,\nWalking by faith and not by sight,\nMay they be in Thee one.",
      "3. When stormy winds fulfil Thy will,\nAnd all their good seems turned to ill,\nThen, trusting in Thee completely, still\nMay they in Thee be one.",
      "4. Whate’er in life shall be their share\nOf quickening joy or burdening care\nIn power to do and grace to bear,\nMay they be in Thee one.",
      "5. Eternal love, with them abide;\nIn Thee forever may they hide,\nFor even death cannot divide\nThose whom Thou makest one."
    ]
  },
  {
    num: "MHB 313",
    title: "To God Be the Glory",
    author: "Francis Jane van Alstyne, 1830–1915",
    verses: [
      "1. To God be the glory! great things He hath done!\nSo loved He the world that He gave us His Son,\nWho yielded His life an atonement for sin,\nAnd opened the life gate that all may go in.",
      "Refrain:\nPraise the Lord, praise the Lord, let the earth hear His voice!\nPraise the Lord, praise the Lord, let the people rejoice!\nOh, come to the Father, through Jesus the Son,\nAnd give Him the glory, great things He hath done.",
      "2. Oh, perfect redemption, the purchase of blood!\nTo every believer the promise of God;\nThe vilest offender who truly believes,\nThat moment from Jesus a pardon receives.",
      "3. Great things He hath taught us, great things He hath done,\nAnd great our rejoicing through Jesus the Son;\nBut purer, and higher, and greater will be\nOur wonder, our transport, when Jesus we see."
    ]
  },
  {
    num: "MHB 431",
    title: "Love Divine, All Love Excelling",
    author: "Charles Wesley, 1707–88",
    verses: [
      "1. Love Divine, all love excelling,\nJoy of heaven, to earth come down;\nFix in us Thy humble dwelling,\nAll Thy faithful mercies crown.\nJesu, Thou art all compassion;\nPure, unbounded love Thou art;\nVisit us with Thy salvation,\nEnter every trembling heart.",
      "2. Come, Almighty, to deliver,\nLet us all Thy life receive;\nSuddenly return, and never,\nNever more Thy temples leave.\nThee we would be always blessing,\nServe Thee as Thy hosts above,\nPray, and praise Thee without ceasing,\nGlory in Thy perfect love.",
      "3. Finish, then, Thy new creation;\nPure and spotless let us be;\nLet us see Thy great salvation\nPerfectly restored in Thee;\nChanged from glory into glory\nTill with Thee we take our place,\nTill we cast our crowns before Thee,\nLost in wonder, love and praise."
    ]
  }
];

const PHOTO_ORDER_DATA = [
  "Couple with Clergy and Their Spouses",
  "Couple with Wedding Party",
  "Couple with Bride’s Family",
  "Couple with Groom’s Family",
  "Couple with Both Families",
  "Couple with Bride’s Parents",
  "Couple with Groom’s Parents",
  "Couple with Both Parents",
  "Bride with Father, Bride with Mother",
  "Groom with Father, Groom with Mother",
  "Couple with Bride’s siblings",
  "Couple with Groom’s siblings",
  "Couple with Staff of Makel International School",
  "Couple with Groom’s Friends and Co-workers",
  "Couple with Bride’s Friends",
  "Couple with Beat Crew",
  "Couple with Knust Alumni",
  "Couple with Bethel Methodist Society",
  "Couple with Bethel Leaders Meeting",
  "Couple with Circuit Children’s Ministry Executives",
  "Couple with Bethel Children’s Ministry Teachers",
  "Couple with Bethel Children’s Ministry",
  "Couple with Bethel YDM.",
  "Couple with Bride’s Neighbours",
  "Bride Only, Groom Only",
  "Bride and Groom"
];

function esc(str) {
  return String(str || "").replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { t.style.display = "none"; }, 4200);
}

function openModal(html) {
  document.getElementById("modalContent").innerHTML = html;
  document.getElementById("modalBackdrop").classList.add("open");
}

window.openLightbox = function (src, caption) {
  openModal(`
    <img src="${esc(src)}" alt="${esc(caption)}" style="max-height:72vh;margin:0 auto 0.75rem;border-radius:10px;border:2px solid var(--gold);" />
    <p style="margin:0;color:var(--purple);font-weight:600;">${esc(caption)}</p>
  `);
};

function containsInappropriateContent(text) {
  const clean = String(text || "").toLowerCase();
  const blockedPatterns = [
    /\b(fuck|shit|bitch|bastard|asshole|dick|pussy|whore|slut|cunt|retard|idiot|stupid|ugly|loser|trash|scam|fake|curse|divorce|cheater|cheat|hate you|won't last|will fail|break up|breakup|gold digger|foolish|nonsense|ashawo|kwasia|gyimii|aboa|broke my heart|broken heart|heartbreak|don't marry|do not marry|mistake|regret|run away|juju|witch|evil|sad|unhappy|punish|punishment|judge|judging|crazy|mad|wicked|miserable|pathetic|disgusting|horrible|terrible|shame|ashamed|karma|revenge|betray|betrayed|liar|lying|toxic|abusive|nasty|greedy|selfish|jealous|bitter|doomed|cursed|disaster|ruined|suffer|suffering|worthless|useless|heartless|cruel|spiteful|unfaithful|infidelity|side chick|sidechick|fraud|thief|stole my|despise|hatred|demon|devil)\b/i,
    /(https?:\/\/|www\.|\.com|\.net|\.xyz)/i
  ];
  return blockedPatterns.some(rx => rx.test(clean));
}

function checkRateLimit(key, ms = 12000) {
  const last = Number(sessionStorage.getItem("rl_" + key) || 0);
  if (Date.now() - last < ms) return false;
  sessionStorage.setItem("rl_" + key, String(Date.now()));
  return true;
}

document.addEventListener("DOMContentLoaded", async () => {
  // Mobile nav
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

  // Modal close
  document.getElementById("modalClose").addEventListener("click", () => document.getElementById("modalBackdrop").classList.remove("open"));
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") e.target.classList.remove("open");
  });

  // Load Settings
  const settings = await window.WeddingDB.getSettings();
  document.getElementById("groomMsgDisplay").textContent = settings.groomMessage;
  document.getElementById("brideMsgDisplay").textContent = settings.brideMessage;
  document.getElementById("detailDate").textContent = settings.weddingDateDisplay;
  document.getElementById("detailVenue").textContent = settings.venueName;
  document.getElementById("detailAddress").textContent = settings.venueAddress;
  document.getElementById("detailDress").textContent = settings.dressCode;
  document.getElementById("detailHashtag").textContent = settings.hashtag;
  document.getElementById("mapsBtn").href = settings.mapsUrl;
  document.getElementById("maxPhotosLabel").textContent = settings.maxGuestPhotos;

  // Hide Programme Outline until 12:00 PM on Wedding Day (or manual unlock in Admin)
  const progLocked = document.getElementById("programmeLocked");
  const progUnlocked = document.getElementById("programmeUnlocked");
  const releaseTime = new Date(settings.programmeReleaseISO || "2026-12-26T12:00:00Z").getTime();
  if (settings.showProgrammePublic || Date.now() >= releaseTime) {
    progLocked.style.display = "none";
    progUnlocked.style.display = "block";
  } else {
    progLocked.style.display = "block";
    progUnlocked.style.display = "none";
  }

  // Embedded Live Stream Player + Zoom Sanctuary
  document.getElementById("zoomStatusText").textContent = settings.zoomStatus;
  document.getElementById("zoomIdText").textContent = settings.zoomMeetingId;
  document.getElementById("zoomPassText").textContent = settings.zoomPasscode;

  function toEmbedUrl(raw) {
    if (!raw) return "";
    const u = raw.trim();
    // Auto-convert YouTube watch / live / short URLs to embeddable player URL
    const ytMatch = u.match(/(?:youtube\.com\/(?:watch\?v=|live\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
    if (u.startsWith("https://")) return u;
    return "";
  }
  const embedSrc = toEmbedUrl(settings.streamEmbedUrl);
  if (embedSrc) {
    const wrap = document.getElementById("streamEmbedWrap");
    wrap.innerHTML = `<iframe src="${esc(embedSrc)}" title="Charles & Grace Live Wedding Stream" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  }

  const payoutEl = document.getElementById("payoutNoteDisplay");
  if (payoutEl && settings.payoutNote) payoutEl.textContent = settings.payoutNote;

  const zoomBtn = document.getElementById("zoomJoinBtn");
  if (settings.zoomUrl && settings.zoomUrl.startsWith("http")) {
    zoomBtn.href = settings.zoomUrl;
    zoomBtn.target = "_blank";
    zoomBtn.rel = "noopener";
    zoomBtn.textContent = "Join Live Zoom Ceremony Now";
  } else {
    zoomBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("The Zoom link will be activated closer to 26 December 2026. Check back soon!");
    });
  }

  // Countdown Timer to 26 December 2026 12:30 PM GMT
  const targetTime = new Date(settings.weddingDateISO).getTime();
  function tickCountdown() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      ["cdDays", "cdHours", "cdMins", "cdSecs"].forEach(id => document.getElementById(id).textContent = "00");
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById("cdDays").textContent = String(d).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(h).padStart(2, "0");
    document.getElementById("cdMins").textContent = String(m).padStart(2, "0");
    document.getElementById("cdSecs").textContent = String(s).padStart(2, "0");
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  // Add to Calendar (.ics download)
  document.getElementById("addCalBtn").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "DTSTART:20261226T123000Z",
      "DTEND:20261226T163000Z",
      "SUMMARY:Wedding of Charles & Grace (Grace Found Charles)",
      `LOCATION:${settings.venueAddress}`,
      "DESCRIPTION:The Solemnization of Holy Matrimony of Charles Cudjoe Dapuliga & Grace Ewurama Woode. Dresscode: Pastel Colours.",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Charles_and_Grace_Wedding_26Dec2026.ics";
    a.click();
  });

  // Render Hymns & Order of Photographs
  const hymnsEl = document.getElementById("hymnsContainer");
  HYMNS_DATA.forEach(h => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <span class="kicker">${esc(h.num)}</span>
      <h3 class="serif" style="font-size:1.55rem;color:var(--purple);margin-bottom:0.75rem;">${esc(h.title)}</h3>
      ${h.verses.map(v => `<p style="white-space:pre-line;font-size:0.92rem;margin:0 0 0.75rem;">${esc(v)}</p>`).join("")}
      <p style="text-align:right;font-style:italic;color:var(--muted);font-size:0.84rem;margin:0;">${esc(h.author)}</p>
    `;
    hymnsEl.appendChild(div);
  });

  const photoOrderEl = document.getElementById("photoOrderList");
  PHOTO_ORDER_DATA.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    photoOrderEl.appendChild(li);
  });

  // Programme Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Render Approved Signatures, Letters & Guest Photos
  async function refreshCommunity() {
    const sigs = await window.WeddingDB.getSignatures(true);
    const canvasEl = document.getElementById("signatureCanvas");
    canvasEl.innerHTML = sigs.length
      ? sigs.map((s, idx) => {
          const rot = ((idx % 5) - 2) * 2.2;
          return `<div class="sig-item" style="transform:rotate(${rot}deg);">
            <div class="sig-name">${esc(s.name)}</div>
            ${s.message ? `<div class="sig-note">“${esc(s.message)}”</div>` : ""}
          </div>`;
        }).join("")
      : `<p style="color:var(--lilac);">Be the first to sign Charles &amp; Grace's keepsake wall!</p>`;

    const guestPhotos = await window.WeddingDB.getGuestPhotos(true);
    const grid = document.getElementById("galleryGrid");
    guestPhotos.forEach(p => {
      if (grid.querySelector(`[data-pid="${p.id}"]`)) return;
      const item = document.createElement("div");
      item.className = "gallery-item";
      item.dataset.pid = p.id;
      item.innerHTML = `<img src="${p.dataUrl}" alt="${esc(p.caption || p.guestName)}" loading="lazy" />`;
      item.onclick = () => openLightbox(p.dataUrl, `${p.caption || "Wedding Moment"} — Shared by ${p.guestName}`);
      grid.appendChild(item);
    });
  }
  await refreshCommunity();

  // RSVP Children toggle
  const hasKidsEl = document.getElementById("rsvpHasChildren");
  const kidsGrp = document.getElementById("rsvpChildrenCountGroup");
  hasKidsEl.addEventListener("change", () => {
    kidsGrp.style.display = hasKidsEl.value === "Yes" ? "block" : "none";
  });

  // RSVP Form
  document.getElementById("rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!checkRateLimit("rsvp", 8000)) return showToast("Please wait a moment before submitting again.");
    const bringingChildren = hasKidsEl.value === "Yes";
    const childrenCount = bringingChildren ? Number(document.getElementById("rsvpChildrenCount").value || 1) : 0;
    await window.WeddingDB.addRsvp({
      name: document.getElementById("rsvpName").value.trim(),
      contact: document.getElementById("rsvpContact").value.trim(),
      attendance: document.getElementById("rsvpAttendance").value,
      guests: Number(document.getElementById("rsvpGuests").value || 1),
      bringing_children: bringingChildren,
      children_count: childrenCount,
      note: document.getElementById("rsvpNote").value.trim(),
    });
    e.target.reset();
    kidsGrp.style.display = "none";
    openModal(`
      <span class="kicker">RSVP Received</span>
      <h3 class="serif" style="font-size:2rem;color:var(--purple);margin:0.4rem 0;">Thank You!</h3>
      <p>Your RSVP has been privately recorded for Charles &amp; Grace. We cannot wait to celebrate with you on 26 December 2026!</p>
    `);
  });

  // Signature Wall Form (quarantines hate/profanity as 'blocked' so Charles can read later in Admin; never public)
  document.getElementById("sigForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("sigName").value.trim();
    const message = document.getElementById("sigMsg").value.trim();
    if (!checkRateLimit("sig", 8000)) return showToast("Please wait a moment before signing again.");

    const isFlagged = containsInappropriateContent(`${name} ${message}`);
    await window.WeddingDB.addSignature({
      name,
      message,
      status: isFlagged ? "blocked" : "pending",
    });
    e.target.reset();
    if (isFlagged) {
      showToast("Your message was held by our automated filter and will not appear publicly.");
    } else {
      showToast("Thank you! Your signature has been submitted for approval by Charles & Grace.");
      try {
        const threshold = Number(settings.notifyPendingThreshold || 10);
        const alertRes = await window.WeddingDB.checkPendingSignatureAlert(threshold);
        if (alertRes && alertRes.should_notify && settings.notifyEmail) {
          await window.WeddingDB.sendModerationAlertEmail(settings.notifyEmail, alertRes.pending_count, false);
        }
      } catch (err) {
        console.warn("Moderation email alert skipped:", err);
      }
    }
  });

  // Letters to Our Future Form
  document.getElementById("letterForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!checkRateLimit("let", 8000)) return showToast("Please wait a moment before sending another letter.");
    await window.WeddingDB.addLetter({
      name: document.getElementById("letName").value.trim(),
      category: document.getElementById("letCat").value,
      message: document.getElementById("letMsg").value.trim(),
    });
    e.target.reset();
    showToast("Your letter has been lovingly delivered to Charles & Grace for review.");
  });

  // Moderated Guest Photo Uploads + Optional Pre-Designed Wedding Frames (HTML5 Canvas)
  let selectedFrame = "none";
  const frameBtns = document.querySelectorAll("#frameOptions .frame-opt");
  const upFilesEl = document.getElementById("upFiles");
  const previewBox = document.getElementById("framePreviewBox");
  const previewCanvas = document.getElementById("framePreviewCanvas");

  function renderFramedCanvas(img, frameType, targetCanvas) {
    const maxDim = 1200;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const iw = Math.round(img.width * scale);
    const ih = Math.round(img.height * scale);

    if (frameType === "none") {
      targetCanvas.width = iw;
      targetCanvas.height = ih;
      targetCanvas.getContext("2d").drawImage(img, 0, 0, iw, ih);
      return;
    }

    const padSide = Math.round(iw * 0.08);
    const padTop = Math.round(ih * 0.13);
    const padBot = Math.round(ih * 0.12);
    const W = iw + padSide * 2;
    const H = ih + padTop + padBot;
    targetCanvas.width = W;
    targetCanvas.height = H;
    const ctx = targetCanvas.getContext("2d");

    if (frameType === "royal") {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#142747");
      grad.addColorStop(0.55, "#54266F");
      grad.addColorStop(1, "#142747");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#C6A04A";
      ctx.lineWidth = Math.max(3, Math.round(W * 0.004));
      ctx.strokeRect(18, 18, W - 36, H - 36);
      ctx.drawImage(img, padSide, padTop, iw, ih);
      ctx.strokeStyle = "#E4C982";
      ctx.lineWidth = Math.max(2, Math.round(W * 0.003));
      ctx.strokeRect(padSide, padTop, iw, ih);

      ctx.fillStyle = "#E4C982";
      ctx.textAlign = "center";
      ctx.font = `italic ${Math.round(padTop * 0.42)}px Georgia, serif`;
      ctx.fillText("Grace Found Charles", W / 2, padTop * 0.56);
      ctx.fillStyle = "#D8C4E6";
      ctx.font = `600 ${Math.round(padBot * 0.24)}px 'Segoe UI', sans-serif`;
      ctx.fillText("26 DECEMBER 2026  •  #GRACEFOUNDCHARLES", W / 2, H - padBot * 0.42);
    } else {
      // Soft Lilac & Gold Frame
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, "#F6F0FB");
      grad.addColorStop(1, "#DFCBEA");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#C6A04A";
      ctx.lineWidth = Math.max(3, Math.round(W * 0.004));
      ctx.strokeRect(18, 18, W - 36, H - 36);
      ctx.drawImage(img, padSide, padTop, iw, ih);
      ctx.strokeStyle = "#54266F";
      ctx.lineWidth = Math.max(2, Math.round(W * 0.0025));
      ctx.strokeRect(padSide, padTop, iw, ih);

      ctx.fillStyle = "#54266F";
      ctx.textAlign = "center";
      ctx.font = `italic ${Math.round(padTop * 0.42)}px Georgia, serif`;
      ctx.fillText("Grace Found Charles", W / 2, padTop * 0.56);
      ctx.fillStyle = "#142747";
      ctx.font = `600 ${Math.round(padBot * 0.24)}px 'Segoe UI', sans-serif`;
      ctx.fillText("CELEBRATING WITH CHARLES & GRACE  •  26.12.2026", W / 2, H - padBot * 0.42);
    }
  }

  function loadImageFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = reject;
      img.src = url;
    });
  }

  async function updateFramePreview() {
    const file = upFilesEl.files && upFilesEl.files[0];
    if (!file) { previewBox.style.display = "none"; return; }
    try {
      const img = await loadImageFile(file);
      renderFramedCanvas(img, selectedFrame, previewCanvas);
      previewBox.style.display = "block";
    } catch {
      previewBox.style.display = "none";
    }
  }

  frameBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      frameBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedFrame = btn.dataset.frame;
      updateFramePreview();
    });
  });
  upFilesEl.addEventListener("change", updateFramePreview);

  document.getElementById("photoUploadForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const files = Array.from(upFilesEl.files || []);
    const guestName = document.getElementById("upGuestName").value.trim();
    const rawCaption = document.getElementById("upCaption").value.trim();
    const visibility = document.getElementById("upVisibility").value;
    const isPrivate = visibility === "private";
    const caption = isPrivate
      ? (rawCaption ? `[Private Only] ${rawCaption}` : "[Private Only]")
      : rawCaption;
    const maxCount = settings.maxGuestPhotos || 10;
    const maxBytes = (settings.maxPhotoSizeMB || 8) * 1024 * 1024;
    const allowed = ["image/jpeg", "image/png", "image/webp"];

    if (!files.length) return;
    if (files.length > maxCount) return showToast(`Please select up to ${maxCount} photos at a time.`);

    let uploaded = 0;
    for (const file of files) {
      if (!allowed.includes(file.type)) {
        showToast(`Skipped "${file.name}": only JPG, PNG, or WebP images are allowed.`);
        continue;
      }
      if (file.size > maxBytes) {
        showToast(`Skipped "${file.name}": exceeds ${settings.maxPhotoSizeMB} MB limit.`);
        continue;
      }
      let fileToUpload = file;
      if (selectedFrame !== "none") {
        const img = await loadImageFile(file);
        const off = document.createElement("canvas");
        renderFramedCanvas(img, selectedFrame, off);
        const blob = await new Promise(res => off.toBlob(res, "image/jpeg", 0.90));
        fileToUpload = new File([blob], `framed_${file.name.replace(/\.[^.]+$/, "")}.jpg`, { type: "image/jpeg" });
      }
      await window.WeddingDB.addGuestPhoto({ guestName, caption }, fileToUpload);
      uploaded++;
    }
    e.target.reset();
    previewBox.style.display = "none";
    if (uploaded > 0) {
      showToast(
        isPrivate
          ? `${uploaded} photo(s) uploaded privately for Charles & Grace only!`
          : `${uploaded} photo(s) uploaded! They will appear in the gallery once approved by Charles & Grace.`
      );
    }
  });

  // Direct MoMo Number Copy Buttons
  document.querySelectorAll(".copy-momo-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const num = btn.dataset.number;
      const name = btn.dataset.name;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(num);
        } else {
          const ta = document.createElement("textarea");
          ta.value = num;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => { btn.textContent = orig; }, 2000);
        showToast(`Copied ${num} (${name})!`);
      } catch {
        showToast(`MoMo Number: ${num} (${name})`);
      }
    });
  });

  // Update Payment Mode Banner automatically based on Paystack key
  const payBanner = document.getElementById("paymentModeBanner");
  const pk = (window.WEDDING_CONFIG.PAYSTACK_PUBLIC_KEY || "").trim();
  if (pk.startsWith("pk_live_") && window.WEDDING_CONFIG.LIVE_PAYMENTS_ENABLED) {
    payBanner.style.display = "none";
  } else if (pk.startsWith("pk_test_")) {
    payBanner.innerHTML = `<strong style="color:var(--gold-light);">Paystack Test Mode Connected:</strong> You can run real Paystack MoMo &amp; Visa/Mastercard test checkouts right now without real charges.`;
  }

  function launchPaystackCheckout({ channel, email, amount, currency, guestName, phone, onSuccess }) {
    const ref = `GFC-${channel === "mobile_money" ? "MOMO" : "CARD"}-${Date.now()}`;
    if (pk && window.PaystackPop) {
      const handler = window.PaystackPop.setup({
        key: pk,
        email: email || "gifts@gracefoundcharles.wedding",
        amount: Math.round(amount * 100), // Paystack expects pesewas/cents
        currency: currency || "GHS",
        ref,
        channels: [channel], // Strictly ['mobile_money'] or ['card'] — NEVER bank transfer
        metadata: {
          custom_fields: [
            { display_name: "Guest Name", variable_name: "guest_name", value: guestName },
            { display_name: "Phone", variable_name: "phone", value: phone || "" },
            { display_name: "Payment Method", variable_name: "method", value: channel }
          ]
        },
        callback: function (response) {
          onSuccess(response.reference, pk.startsWith("pk_live_") ? "verified" : "test_verified");
        },
        onClose: function () {
          showToast("Payment window closed. No charge was made.");
        }
      });
      handler.openIframe();
    } else {
      // Safe Local Preview Simulation when Paystack key is not yet pasted into config.js
      onSuccess(ref, "test_preview");
    }
  }

  // Gifts — Method 1: Ghana Mobile Money (Paystack MoMo-only channel)
  document.getElementById("momoForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const guestName = document.getElementById("momoGuestName").value.trim();
    const phone = document.getElementById("momoPhone").value.trim();
    const amount = Number(document.getElementById("momoAmount").value);

    launchPaystackCheckout({
      channel: "mobile_money",
      email: `${phone.replace(/\D/g, "") || "guest"}@momo.gracefoundcharles.wedding`,
      amount,
      currency: "GHS",
      guestName,
      phone,
      onSuccess: async (ref, status) => {
        await window.WeddingDB.addGiftRecord({
          method: "Ghana Mobile Money",
          guestName,
          phone,
          amount,
          currency: "GHS",
          reference: ref,
          status,
        });
        const smsPreview = settings.momoThankYouSms
          .replace("[Guest Name]", guestName)
          .replace("[Amount]", `GHS ${amount.toLocaleString()}`);
        e.target.reset();
        openModal(`
          <span class="kicker">Mobile Money Gift (${esc(status.replace("_", " "))})</span>
          <h3 class="serif" style="font-size:1.9rem;color:var(--purple);margin:0.3rem 0;">Thank You, ${esc(guestName)}!</h3>
          <p style="font-size:0.9rem;">Reference: <strong>${esc(ref)}</strong> &nbsp;·&nbsp; Amount: <strong>GHS ${amount.toLocaleString()}</strong></p>
          <div style="background:var(--lilac-soft);border-left:3px solid var(--gold);padding:0.9rem;text-align:left;border-radius:8px;font-size:0.86rem;margin-top:0.8rem;">
            <strong style="color:var(--purple);">A Note From Charles &amp; Grace:</strong><br />
            ${esc(smsPreview)}
          </div>
        `);
      }
    });
  });

  // Gifts — Method 2: International Visa / Mastercard (Paystack Card-only channel)
  document.getElementById("cardForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const guestName = document.getElementById("cardGuestName").value.trim();
    const email = document.getElementById("cardEmail").value.trim();
    const currency = document.getElementById("cardCurrency").value;
    const amount = Number(document.getElementById("cardAmount").value);

    launchPaystackCheckout({
      channel: "card",
      email,
      amount,
      currency,
      guestName,
      phone: "",
      onSuccess: async (ref, status) => {
        await window.WeddingDB.addGiftRecord({
          method: "Visa / Mastercard",
          guestName,
          email,
          amount,
          currency,
          reference: ref,
          status,
        });
        e.target.reset();
        openModal(`
          <span class="kicker">Card Gift (${esc(status.replace("_", " "))})</span>
          <h3 class="serif" style="font-size:2rem;color:var(--purple);margin:0.4rem 0;">Thank You, ${esc(guestName)}!</h3>
          <p style="font-size:1rem;color:var(--ink);">${esc(settings.cardThankYouPopup)}</p>
          <p style="font-size:0.82rem;color:var(--muted);margin-top:0.8rem;">Reference: <strong>${esc(ref)}</strong> &nbsp;·&nbsp; ${esc(currency)} ${amount.toLocaleString()}</p>
        `);
      }
    });
  });
});
