/**
 * GRACE FOUND CHARLES — Site Configuration
 * ----------------------------------------
 * Works immediately in Local Preview Mode (zero setup!).
 * To go LIVE on free-tier hosting (Supabase + Cloudflare Pages / Netlify):
 *   1. Paste your free Supabase Project URL and Anon Key below.
 *   2. Paste your Paystack Public Key ONLY after merchant approval & testing.
 *   3. Never put secret keys here — keep secrets inside Supabase Edge Functions.
 */
window.WEDDING_CONFIG = {
  // Live Supabase Cloud Database (Free Tier — $0/month)
  SUPABASE_URL: "https://kbirzvhwcxtzowwkggip.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_KqkelLA3_Ujo4J0nnKv8hQ_fpLZbt90",

  // Paystack Live Public Key (Live Mode active — Ghana MoMo + International Visa/Mastercard)
  PAYSTACK_PUBLIC_KEY: "pk_live_37dda8eff0a50948db5b34f63520cb96a65766cd",
  LIVE_PAYMENTS_ENABLED: true,

  // Default Admin Passcode for Local Preview Mode (when Supabase Auth is enabled, Supabase handles login)
  LOCAL_ADMIN_PASSCODE: "GraceFoundCharles2026",

  // Editable Wedding Details (can also be updated live from admin.html)
  defaults: {
    siteTitle: "Grace Found Charles",
    coupleNames: "Charles Cudjoe Dapuliga & Grace Ewurama Woode",
    weddingDateISO: "2026-12-26T13:00:00Z",
    weddingDateDisplay: "Saturday, 26th December, 2026 • 12:30 PM",
    programmeReleaseISO: "2026-12-26T12:00:00Z",
    venueName: "Haggai Methodist Chapel, Amasaman",
    venueAddress: "Haggai Methodist Chapel, Amasaman, Accra, Ghana",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Haggai+Methodist+Chapel+Amasaman+Ghana",
    dressCode: "Pastel Colours",
    hashtag: "#GracefoundCharles",

    // Visibility Controls (toggleable from admin.html on wedding morning)
    showProgrammePublic: false,

    // Watch Online / Embedded Live Stream + Zoom (editable anytime in admin.html)
    zoomEnabled: true,
    zoomStatus: "Live Stream & Zoom Ready — Ceremony begins 26 December 2026 at 12:30 PM (GMT)",
    streamEmbedUrl: "https://www.youtube.com/live/1JQ9nMqt8GM?si=o2omYRP3RmymzplP",
    zoomUrl: "https://us06web.zoom.us/j/2300939822",
    zoomMeetingId: "230 093 9822",
    zoomPasscode: "Join directly via Zoom link",

    // Gifts & Contributions (Ghana MoMo + International Visa/Mastercard ONLY — no bank transfers)
    payoutNote: "All verified Mobile Money and Visa/Mastercard gifts go directly to Charles & Grace's verified wedding settlement account.",
    momoNetwork: "MTN Mobile Money (Confirm before launch)",
    momoName: "Charles Cudjoe Dapuliga",
    momoNumber: "To be confirmed before launch",
    momoThankYouSms: "Dear [Guest Name], Charles and Grace sincerely appreciate your generous wedding gift of [Amount]. Your kindness means so much as we begin this beautiful journey together. Thank you for being part of our story. — Charles & Grace.",
    cardThankYouPopup: "Thank you for being part of our beginning! Your generosity means so much to us. We are truly grateful for your love and support. With love, Charles & Grace.",

    // Guest Upload Limit (10 default, configurable up to 15)
    maxGuestPhotos: 10,
    maxPhotoSizeMB: 8,

    // Signature Wall Moderation Email Alerts (FormSubmit AJAX — free, 1-click email activation)
    notifyEmail: "bigabyte01@gmail.com",
    notifyPendingThreshold: 10,

    // Couple Messages
    groomMessage: "Standing before God with Grace on 26 December 2026 is my greatest joy. She has been my peace, my strength, and my greatest blessing. Thank you for celebrating this new beginning with us.",
    brideMessage: "They say a journey of a thousand miles begins with a single step. I never saw this step coming—yet the Lord, who faithfully orders our steps, has guided us all the way to this beautiful day. My heart overflows with joy as I finally get to say “I do” to my Prince Charming. Thank you for celebrating and sharing in our joy.",
  }
};
