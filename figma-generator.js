// ============================================================
// FRUGALMIND — Figma Design Generator Plugin Script
// ============================================================
// HOW TO USE:
// 1. Open Figma Desktop App
// 2. Go to: Plugins > Development > New Plugin
// 3. Choose "Run script" mode and paste this entire file
// OR:
// 1. Open Figma
// 2. Press Cmd+P → type "Run last plugin"
// 3. Or: Menu > Plugins > Development > Open Console, paste & run
// ============================================================

async function createFrugalMindDesigns() {

  await Promise.all([
    figma.loadFontAsync({ family: "Inter", style: "Regular" }),
    figma.loadFontAsync({ family: "Inter", style: "Medium" }),
    figma.loadFontAsync({ family: "Inter", style: "SemiBold" }),
    figma.loadFontAsync({ family: "Inter", style: "Bold" }),
  ]);

  const page = figma.currentPage;
  page.name = "FrugalMind — App Design";

  // ─── DESIGN TOKENS ────────────────────────────────────────
  const C = {
    bg:         { r: 0.039, g: 0.039, b: 0.059 },    // #0A0A0F
    surface:    { r: 0.078, g: 0.078, b: 0.098 },    // #141419
    card:       { r: 0.118, g: 0.118, b: 0.165 },    // #1E1E2A
    accent:     { r: 0.000, g: 0.816, b: 0.518 },    // #00D084
    danger:     { r: 1.000, g: 0.337, b: 0.337 },    // #FF5656
    warning:    { r: 1.000, g: 0.796, b: 0.200 },    // #FFCB33
    purple:     { r: 0.565, g: 0.459, b: 1.000 },    // #9076FF
    blue:       { r: 0.255, g: 0.596, b: 1.000 },    // #4198FF
    white:      { r: 1.000, g: 1.000, b: 1.000 },
    t1:         { r: 1.000, g: 1.000, b: 1.000 },    // text primary
    t2:         { r: 0.533, g: 0.533, b: 0.600 },    // text secondary
    t3:         { r: 0.267, g: 0.267, b: 0.333 },    // text muted
    border:     { r: 1.000, g: 1.000, b: 1.000, a: 0.07 },
  };

  // ─── HELPERS ──────────────────────────────────────────────

  function alpha(color, a) { return { r: color.r, g: color.g, b: color.b, a: a }; }

  function setFill(node, color) {
    node.fills = [{
      type: "SOLID",
      color: { r: color.r, g: color.g, b: color.b },
      opacity: color.a !== undefined ? color.a : 1,
    }];
  }

  function addStroke(node, color, weight = 1) {
    node.strokes = [{
      type: "SOLID",
      color: { r: color.r, g: color.g, b: color.b },
      opacity: color.a !== undefined ? color.a : 1,
    }];
    node.strokeWeight = weight;
    node.strokeAlign = "INSIDE";
  }

  function makeText(content, size, weight, color, align = "LEFT") {
    const t = figma.createText();
    t.fontName = { family: "Inter", style: weight };
    t.fontSize = size;
    t.characters = content;
    setFill(t, color);
    t.textAlignHorizontal = align;
    return t;
  }

  function makeRect(w, h, color, radius = 0) {
    const r = figma.createRectangle();
    r.resize(w, h);
    r.cornerRadius = radius;
    setFill(r, color);
    return r;
  }

  function makeScreen(name) {
    const f = figma.createFrame();
    f.resize(390, 844);
    f.name = name;
    f.clipsContent = true;
    setFill(f, C.bg);
    return f;
  }

  function place(parent, child, x, y) {
    parent.appendChild(child);
    child.x = x;
    child.y = y;
    return child;
  }

  function makeCard(w, h, radius = 16) {
    const r = makeRect(w, h, C.card, radius);
    addStroke(r, C.border);
    return r;
  }

  // ─── SHARED COMPONENTS ────────────────────────────────────

  function addStatusBar(s) {
    const time = makeText("9:41", 15, "SemiBold", C.t1);
    place(s, time, 20, 14);
    const icons = makeText("●●●", 10, "Regular", C.t2);
    place(s, icons, 320, 16);
  }

  function addNavBar(s, activeIdx) {
    const nav = makeRect(390, 83, C.surface, 0);
    addStroke(nav, C.border);
    place(s, nav, 0, 761);

    const items = [
      { icon: "⊞", label: "Home" },
      { icon: "◎", label: "Wallets" },
      { icon: "", label: "" },
      { icon: "↕", label: "History" },
      { icon: "⚙", label: "More" },
    ];

    items.forEach((item, i) => {
      const cx = (390 / 5) * i + (390 / 5 / 2);
      if (i === 2) {
        const fab = makeRect(56, 56, C.accent, 28);
        place(s, fab, cx - 28, 761 - 28);
        const plus = makeText("+", 28, "Bold", C.bg, "CENTER");
        plus.resize(56, 40);
        place(s, plus, cx - 28, 761 - 20);
      } else {
        const ic = makeText(item.icon, 22, "Regular", i === activeIdx ? C.accent : C.t2, "CENTER");
        ic.resize(44, 28);
        place(s, ic, cx - 22, 775);
        const lbl = makeText(item.label, 10, "Medium", i === activeIdx ? C.accent : C.t2, "CENTER");
        lbl.resize(60, 14);
        place(s, lbl, cx - 30, 806);
      }
    });
  }

  function addSectionHeader(s, title, action, y) {
    const t = makeText(title, 16, "SemiBold", C.t1);
    place(s, t, 20, y);
    if (action) {
      const a = makeText(action, 13, "Medium", C.accent);
      place(s, a, 320, y + 2);
    }
  }

  // ─── SCREEN 01: SPLASH ────────────────────────────────────

  function buildSplash() {
    const s = makeScreen("01 — Splash");

    const glow = makeRect(320, 320, alpha(C.accent, 0.07), 160);
    place(s, glow, 35, 200);

    const logoBox = makeRect(80, 80, C.accent, 22);
    place(s, logoBox, 155, 290);
    const logoLetter = makeText("F", 44, "Bold", C.bg, "CENTER");
    logoLetter.resize(80, 60);
    place(s, logoLetter, 155, 300);

    const appName = makeText("frugalmind", 32, "Bold", C.t1, "CENTER");
    appName.resize(350, 44);
    place(s, appName, 20, 392);

    const tagline = makeText("Track money. Effortlessly.", 17, "Regular", C.t2, "CENTER");
    tagline.resize(350, 24);
    place(s, tagline, 20, 444);

    const badgeBg = makeRect(160, 30, alpha(C.accent, 0.1), 15);
    place(s, badgeBg, 115, 488);
    const badgeText = makeText("✦ Powered by AI", 13, "Medium", C.accent, "CENTER");
    badgeText.resize(160, 24);
    place(s, badgeText, 115, 491);

    return s;
  }

  // ─── SCREEN 02: ONBOARDING ────────────────────────────────

  function buildOnboarding() {
    const s = makeScreen("02 — Onboarding");

    const skipBtn = makeText("Skip", 15, "Medium", C.t2);
    place(s, skipBtn, 330, 60);

    const illusBg = makeRect(310, 290, alpha(C.accent, 0.05), 24);
    addStroke(illusBg, alpha(C.accent, 0.1));
    place(s, illusBg, 40, 100);

    const illusIcon = makeText("📸", 72, "Regular", C.t1, "CENTER");
    illusIcon.resize(310, 100);
    place(s, illusIcon, 40, 195);

    const illusLabel = makeText("Snap a receipt\nor bank screenshot", 18, "SemiBold", C.t2, "CENTER");
    illusLabel.resize(310, 52);
    place(s, illusLabel, 40, 310);

    // Progress dots
    [0, 1, 2].forEach((_, idx) => {
      const dot = makeRect(idx === 0 ? 24 : 8, 8, idx === 0 ? C.accent : alpha(C.t2, 0.3), 4);
      place(s, dot, 160 + idx * 18, 408);
    });

    const headline = makeText("Snap. Done.", 36, "Bold", C.t1);
    place(s, headline, 30, 436);

    const sub = makeText("Photograph any receipt or bank screenshot\n— AI extracts every detail automatically.", 16, "Regular", C.t2);
    sub.lineHeight = { value: 26, unit: "PIXELS" };
    sub.resize(330, 60);
    place(s, sub, 30, 484);

    const btn = makeRect(350, 56, C.accent, 16);
    place(s, btn, 20, 720);
    const btnText = makeText("Get Started", 17, "SemiBold", C.bg, "CENTER");
    btnText.resize(350, 40);
    place(s, btnText, 20, 728);

    const signinText = makeText("Already have an account? Sign in", 14, "Regular", C.t2, "CENTER");
    signinText.resize(350, 20);
    place(s, signinText, 20, 792);

    return s;
  }

  // ─── SCREEN 03: DASHBOARD ─────────────────────────────────

  function buildDashboard() {
    const s = makeScreen("03 — Dashboard");
    addStatusBar(s);

    // Header
    const greeting = makeText("Good morning, Alex 👋", 20, "SemiBold", C.t1);
    place(s, greeting, 20, 58);
    const notifBg = makeCard(38, 38, 19);
    place(s, notifBg, 332, 52);
    const notifIcon = makeText("🔔", 18, "Regular", C.t1, "CENTER");
    notifIcon.resize(38, 30);
    place(s, notifIcon, 332, 56);

    // Net Worth Card
    const nwCard = makeCard(350, 148, 20);
    place(s, nwCard, 20, 108);
    const accentLine = makeRect(350, 3, C.accent, 0);
    accentLine.topLeftRadius = 20;
    accentLine.topRightRadius = 20;
    place(s, accentLine, 20, 108);

    const nwLabel = makeText("NET WORTH", 11, "SemiBold", C.t2);
    nwLabel.letterSpacing = { value: 1.5, unit: "PIXELS" };
    place(s, nwLabel, 36, 126);

    const nwAmt = makeText("$12,450.00", 36, "Bold", C.t1);
    place(s, nwAmt, 36, 146);

    const nwChange = makeText("▲ +$240.50   (+2.0% this month)", 13, "Medium", C.accent);
    place(s, nwChange, 36, 198);

    // Date range chips
    ["1W", "1M", "3M", "1Y", "ALL"].forEach((r, idx) => {
      const chip = makeRect(50, 28, idx === 1 ? C.accent : alpha(C.white, 0.05), 14);
      place(s, chip, 20 + idx * 58, 272);
      const chipText = makeText(r, 12, "SemiBold", idx === 1 ? C.bg : C.t2, "CENTER");
      chipText.resize(50, 22);
      place(s, chipText, 20 + idx * 58, 275);
    });

    // Wallets section
    addSectionHeader(s, "My Wallets", "See all →", 316);

    const wallets = [
      { name: "BCA", amount: "$8,200", icon: "🏦", color: C.blue },
      { name: "GoPay", amount: "$320", icon: "💳", color: C.purple },
      { name: "USDT", amount: "$3,930", icon: "₿", color: C.warning },
    ];

    wallets.forEach((w, idx) => {
      const wCard = makeCard(152, 88, 14);
      place(s, wCard, 20 + idx * 164, 348);
      const stripe = makeRect(152, 4, w.color, 0);
      stripe.topLeftRadius = 14;
      stripe.topRightRadius = 14;
      place(s, stripe, 20 + idx * 164, 348);
      const wIcon = makeText(w.icon, 22, "Regular", C.t1);
      place(s, wIcon, 34 + idx * 164, 362);
      const wName = makeText(w.name, 13, "SemiBold", C.t1);
      place(s, wName, 34 + idx * 164, 388);
      const wAmt = makeText(w.amount, 15, "Bold", C.t1);
      place(s, wAmt, 34 + idx * 164, 408);
    });

    // Recent transactions
    addSectionHeader(s, "Recent", "See all →", 456);

    const txns = [
      { name: "Starbucks", cat: "Food & Drink", amt: "-$5.50", icon: "☕", color: C.danger, time: "10:23 AM" },
      { name: "Salary", cat: "Income", amt: "+$3,200.00", icon: "💼", color: C.accent, time: "Yesterday" },
      { name: "Netflix", cat: "Entertainment", amt: "-$15.99", icon: "🎬", color: C.danger, time: "Mar 12" },
    ];

    txns.forEach((t, idx) => {
      const iconBg = makeRect(42, 42, alpha(C.white, 0.05), 21);
      place(s, iconBg, 20, 490 + idx * 66);
      const iconT = makeText(t.icon, 20, "Regular", C.t1, "CENTER");
      iconT.resize(42, 32);
      place(s, iconT, 20, 495 + idx * 66);

      const txName = makeText(t.name, 15, "SemiBold", C.t1);
      place(s, txName, 74, 490 + idx * 66);
      const txCat = makeText(t.cat, 12, "Regular", C.t2);
      place(s, txCat, 74, 510 + idx * 66);

      const txAmt = makeText(t.amt, 15, "SemiBold", t.color, "RIGHT");
      txAmt.resize(110, 22);
      place(s, txAmt, 250, 490 + idx * 66);
      const txTime = makeText(t.time, 11, "Regular", C.t3, "RIGHT");
      txTime.resize(110, 16);
      place(s, txTime, 250, 512 + idx * 66);
    });

    addNavBar(s, 0);
    return s;
  }

  // ─── SCREEN 04: QUICK ADD TRANSACTION ─────────────────────

  function buildQuickAdd() {
    const s = makeScreen("04 — Quick Add");
    addStatusBar(s);

    // Background (dashboard peeking behind sheet)
    const bgDim = makeRect(390, 400, alpha(C.bg, 0.85), 0);
    place(s, bgDim, 0, 0);

    // Bottom sheet
    const sheet = makeRect(390, 620, C.surface, 0);
    sheet.topLeftRadius = 28;
    sheet.topRightRadius = 28;
    addStroke(sheet, C.border);
    place(s, sheet, 0, 224);

    const handle = makeRect(40, 4, C.t3, 2);
    place(s, handle, 175, 240);

    const sheetTitle = makeText("Add Transaction", 18, "SemiBold", C.t1, "CENTER");
    sheetTitle.resize(350, 28);
    place(s, sheetTitle, 20, 258);

    // Type toggle
    const toggleBg = makeRect(350, 44, C.card, 12);
    addStroke(toggleBg, C.border);
    place(s, toggleBg, 20, 300);

    [{ label: "Expense", active: true }, { label: "Income", active: false }, { label: "Transfer", active: false }].forEach((tab, idx) => {
      if (tab.active) {
        const pill = makeRect(114, 36, C.danger, 10);
        place(s, pill, 23 + idx * 116, 304);
      }
      const tabText = makeText(tab.label, 14, "SemiBold", tab.active ? C.white : C.t2, "CENTER");
      tabText.resize(114, 36);
      place(s, tabText, 23 + idx * 116, 304);
    });

    // Amount
    const dollarSign = makeText("$", 24, "Regular", C.t2);
    place(s, dollarSign, 90, 368);

    const amtText = makeText("0.00", 64, "Bold", C.t1);
    place(s, amtText, 118, 352);

    const cursor = makeRect(3, 58, C.accent, 2);
    place(s, cursor, 282, 356);

    // Category row
    const catIcons = ["☕", "🍔", "🚗", "🏠", "💊", "🎮", "➕"];
    catIcons.forEach((cat, idx) => {
      const catBg = makeRect(44, 44, idx === 0 ? alpha(C.accent, 0.15) : C.card, 22);
      if (idx === 0) addStroke(catBg, alpha(C.accent, 0.5));
      else addStroke(catBg, C.border);
      place(s, catBg, 12 + idx * 52, 448);
      const catIcon = makeText(cat, 20, "Regular", C.t1, "CENTER");
      catIcon.resize(44, 34);
      place(s, catIcon, 12 + idx * 52, 453);
    });

    const catLabel = makeText("Food & Drink", 12, "Medium", C.accent, "CENTER");
    catLabel.resize(350, 18);
    place(s, catLabel, 20, 500);

    // Note input
    const noteField = makeCard(350, 48, 12);
    place(s, noteField, 20, 526);
    const notePlaceholder = makeText("Add a note... (optional)", 14, "Regular", C.t3);
    place(s, notePlaceholder, 36, 540);

    // Wallet row
    const walletField = makeCard(350, 48, 12);
    place(s, walletField, 20, 586);
    const walletIcon = makeText("🏦", 18, "Regular", C.t1);
    place(s, walletIcon, 36, 598);
    const walletName = makeText("BCA — Main Account", 14, "Medium", C.t1);
    place(s, walletName, 62, 599);
    const walletChevron = makeText("›", 20, "Regular", C.t2);
    place(s, walletChevron, 358, 597);

    // Save button
    const saveBtn = makeRect(350, 56, C.accent, 16);
    place(s, saveBtn, 20, 648);
    const saveTxt = makeText("Save Transaction", 17, "SemiBold", C.bg, "CENTER");
    saveTxt.resize(350, 40);
    place(s, saveTxt, 20, 656);

    // AI quick-input strip
    const aiStrip = makeRect(350, 36, alpha(C.white, 0.03), 18);
    addStroke(aiStrip, C.border);
    place(s, aiStrip, 20, 716);
    const aiText = makeText("✦ AI  ·  📸 Screenshot  ·  🎤 Voice", 12, "Medium", C.t2, "CENTER");
    aiText.resize(350, 28);
    place(s, aiText, 20, 720);

    addNavBar(s, 2);
    return s;
  }

  // ─── SCREEN 05: WALLETS ───────────────────────────────────

  function buildWallets() {
    const s = makeScreen("05 — Wallets");
    addStatusBar(s);

    const title = makeText("My Wallets", 24, "Bold", C.t1);
    place(s, title, 20, 56);

    const addBtn = makeRect(92, 34, alpha(C.accent, 0.12), 17);
    place(s, addBtn, 278, 58);
    const addBtnText = makeText("+ Add wallet", 12, "SemiBold", C.accent, "CENTER");
    addBtnText.resize(92, 28);
    place(s, addBtnText, 278, 61);

    // Total card
    const totalCard = makeCard(350, 76, 20);
    place(s, totalCard, 20, 104);
    const totalLabel = makeText("TOTAL NET WORTH", 11, "SemiBold", C.t2);
    totalLabel.letterSpacing = { value: 1, unit: "PIXELS" };
    place(s, totalLabel, 36, 118);
    const totalAmt = makeText("$12,450.00", 28, "Bold", C.t1);
    place(s, totalAmt, 36, 140);
    const totalChange = makeText("▲ +2.0% this month", 12, "Medium", C.accent, "RIGHT");
    totalChange.resize(150, 18);
    place(s, totalChange, 220, 144);

    // Wallet list
    const wallets = [
      { name: "BCA Main",     type: "Bank Account",   amt: "$8,200.00",  cur: "USD",  icon: "🏦", change: "+1.2%", up: true,  color: C.blue },
      { name: "GoPay",        type: "E-Wallet",       amt: "$320.50",    cur: "IDR",  icon: "💳", change: "-0.5%", up: false, color: C.purple },
      { name: "USDT Binance", type: "Crypto Wallet",  amt: "$3,929.50",  cur: "USDT", icon: "₿",  change: "+3.8%", up: true,  color: C.warning },
      { name: "Stocks BBCA",  type: "Investment",     amt: "$1,240.00",  cur: "IDR",  icon: "📈", change: "+5.1%", up: true,  color: C.accent },
    ];

    wallets.forEach((w, idx) => {
      const card = makeCard(350, 80, 16);
      place(s, card, 20, 200 + idx * 92);

      const stripe = makeRect(4, 80, w.color, 0);
      stripe.topLeftRadius = 16;
      stripe.bottomLeftRadius = 16;
      place(s, stripe, 20, 200 + idx * 92);

      const wIcon = makeText(w.icon, 24, "Regular", C.t1);
      place(s, wIcon, 38, 218 + idx * 92);
      const wName = makeText(w.name, 15, "SemiBold", C.t1);
      place(s, wName, 72, 210 + idx * 92);
      const wType = makeText(w.type + "  ·  " + w.cur, 12, "Regular", C.t2);
      place(s, wType, 72, 232 + idx * 92);

      const wAmt = makeText(w.amt, 17, "Bold", C.t1, "RIGHT");
      wAmt.resize(130, 24);
      place(s, wAmt, 226, 208 + idx * 92);
      const wChange = makeText(w.change, 12, "Medium", w.up ? C.accent : C.danger, "RIGHT");
      wChange.resize(130, 18);
      place(s, wChange, 226, 236 + idx * 92);
    });

    addNavBar(s, 1);
    return s;
  }

  // ─── SCREEN 06: AI CAPTURE ────────────────────────────────

  function buildAICapture() {
    const s = makeScreen("06 — AI Capture");
    addStatusBar(s);

    const backBtn = makeText("‹  Back", 15, "Medium", C.t2);
    place(s, backBtn, 20, 56);
    const title = makeText("AI Capture", 22, "Bold", C.t1, "CENTER");
    title.resize(350, 32);
    place(s, title, 20, 54);

    // Mode tabs
    const modes = ["Screenshot", "Receipt", "PDF Import"];
    const tabWidths = [110, 88, 108];
    let tabX = 14;
    modes.forEach((m, idx) => {
      const active = idx === 0;
      const tw = tabWidths[idx];
      const tab = makeRect(tw, 38, active ? C.accent : alpha(C.white, 0.05), 12);
      place(s, tab, tabX, 100);
      const tabText = makeText(m, 13, "SemiBold", active ? C.bg : C.t2, "CENTER");
      tabText.resize(tw, 30);
      place(s, tabText, tabX, 104);
      tabX += tw + 10;
    });

    // Drop zone
    const dropZone = makeRect(350, 230, alpha(C.accent, 0.04), 20);
    addStroke(dropZone, alpha(C.accent, 0.25));
    place(s, dropZone, 20, 158);

    const uploadIcon = makeText("📤", 48, "Regular", C.t1, "CENTER");
    uploadIcon.resize(350, 60);
    place(s, uploadIcon, 20, 200);

    const uploadTitle = makeText("Drop screenshot here", 16, "SemiBold", C.t1, "CENTER");
    uploadTitle.resize(350, 24);
    place(s, uploadTitle, 20, 268);

    const uploadSub = makeText("or tap to browse gallery", 13, "Regular", C.t2, "CENTER");
    uploadSub.resize(350, 20);
    place(s, uploadSub, 20, 298);

    // Result card
    const resultCard = makeCard(350, 252, 16);
    addStroke(resultCard, alpha(C.accent, 0.25));
    place(s, resultCard, 20, 408);

    const aiBadge = makeRect(90, 24, C.accent, 12);
    place(s, aiBadge, 36, 420);
    const aiBadgeText = makeText("✦ AI Result", 11, "Bold", C.bg, "CENTER");
    aiBadgeText.resize(90, 22);
    place(s, aiBadgeText, 36, 421);

    const confText = makeText("97% confidence", 12, "Medium", C.accent, "RIGHT");
    confText.resize(160, 20);
    place(s, confText, 206, 421);

    const sepLine = makeRect(310, 1, alpha(C.white, 0.07), 0);
    place(s, sepLine, 36, 452);

    const fields = [
      { label: "Merchant", value: "Starbucks Coffee" },
      { label: "Amount",   value: "$5.50" },
      { label: "Date",     value: "March 14, 2026" },
      { label: "Category", value: "Food & Drink ☕" },
    ];

    fields.forEach((f, idx) => {
      const fLabel = makeText(f.label, 12, "Regular", C.t2);
      place(s, fLabel, 36, 464 + idx * 40);
      const fValue = makeText(f.value, 14, "SemiBold", C.t1, "RIGHT");
      fValue.resize(200, 22);
      place(s, fValue, 154, 462 + idx * 40);
    });

    // Action buttons
    const confirmBtn = makeRect(166, 52, C.accent, 14);
    place(s, confirmBtn, 20, 676);
    const confirmText = makeText("Confirm & Save", 14, "SemiBold", C.bg, "CENTER");
    confirmText.resize(166, 40);
    place(s, confirmText, 20, 682);

    const editBtn = makeCard(166, 52, 14);
    place(s, editBtn, 204, 676);
    const editText = makeText("Edit Details", 14, "SemiBold", C.t1, "CENTER");
    editText.resize(166, 40);
    place(s, editText, 204, 682);

    return s;
  }

  // ─── SCREEN 07: TRANSACTION HISTORY ──────────────────────

  function buildHistory() {
    const s = makeScreen("07 — Transaction History");
    addStatusBar(s);

    const title = makeText("History", 24, "Bold", C.t1);
    place(s, title, 20, 56);

    // Search
    const searchBg = makeCard(350, 44, 12);
    place(s, searchBg, 20, 102);
    const searchIcon = makeText("🔍", 16, "Regular", C.t2);
    place(s, searchIcon, 36, 113);
    const searchPlaceholder = makeText("Search transactions...", 14, "Regular", C.t3);
    place(s, searchPlaceholder, 60, 114);

    // Filter chips
    const filters = [
      { label: "All", active: true, w: 44 },
      { label: "Expense", active: false, w: 76 },
      { label: "Income", active: false, w: 70 },
      { label: "Transfer", active: false, w: 78 },
    ];
    let chipX = 20;
    filters.forEach((f) => {
      const chip = makeRect(f.w, 30, f.active ? C.accent : alpha(C.white, 0.05), 15);
      place(s, chip, chipX, 160);
      const chipText = makeText(f.label, 13, "Medium", f.active ? C.bg : C.t2, "CENTER");
      chipText.resize(f.w, 24);
      place(s, chipText, chipX, 163);
      chipX += f.w + 10;
    });

    // Date section
    const dateLabel = makeText("TODAY  •  Mar 14, 2026", 11, "SemiBold", C.t3);
    dateLabel.letterSpacing = { value: 0.8, unit: "PIXELS" };
    place(s, dateLabel, 20, 210);
    const dayTotal = makeText("-$23.50", 13, "SemiBold", C.danger, "RIGHT");
    dayTotal.resize(120, 18);
    place(s, dayTotal, 250, 208);

    const txns = [
      { name: "Starbucks",  cat: "Food & Drink", amt: "-$5.50",  icon: "☕", color: C.danger, time: "10:23" },
      { name: "Grab Food",  cat: "Food & Drink", amt: "-$12.00", icon: "🍔", color: C.danger, time: "12:45" },
      { name: "Parking",    cat: "Transport",    amt: "-$2.00",  icon: "🚗", color: C.danger, time: "14:10" },
      { name: "Electricity",cat: "Bills",        amt: "-$4.00",  icon: "💡", color: C.danger, time: "09:00" },
    ];

    txns.forEach((t, idx) => {
      if (idx > 0) {
        const sep = makeRect(310, 1, alpha(C.white, 0.05), 0);
        place(s, sep, 60, 228 + idx * 64);
      }
      const iconBg = makeRect(42, 42, alpha(C.white, 0.05), 21);
      place(s, iconBg, 20, 232 + idx * 64);
      const iconT = makeText(t.icon, 20, "Regular", C.t1, "CENTER");
      iconT.resize(42, 32);
      place(s, iconT, 20, 237 + idx * 64);

      const txName = makeText(t.name, 15, "SemiBold", C.t1);
      place(s, txName, 74, 232 + idx * 64);
      const txCat = makeText(t.cat, 12, "Regular", C.t2);
      place(s, txCat, 74, 252 + idx * 64);

      const txAmt = makeText(t.amt, 15, "SemiBold", t.color, "RIGHT");
      txAmt.resize(110, 22);
      place(s, txAmt, 250, 232 + idx * 64);
      const txTime = makeText(t.time, 11, "Regular", C.t3, "RIGHT");
      txTime.resize(110, 16);
      place(s, txTime, 250, 254 + idx * 64);
    });

    // Yesterday label
    const yLabel = makeText("YESTERDAY  •  Mar 13, 2026", 11, "SemiBold", C.t3);
    yLabel.letterSpacing = { value: 0.8, unit: "PIXELS" };
    place(s, yLabel, 20, 500);

    const salaryBg = makeRect(42, 42, alpha(C.accent, 0.1), 21);
    place(s, salaryBg, 20, 524);
    const salaryIcon = makeText("💼", 20, "Regular", C.t1, "CENTER");
    salaryIcon.resize(42, 32);
    place(s, salaryIcon, 20, 529);
    const sName = makeText("Salary", 15, "SemiBold", C.t1);
    place(s, sName, 74, 524);
    const sCat = makeText("Income", 12, "Regular", C.t2);
    place(s, sCat, 74, 544);
    const sAmt = makeText("+$3,200.00", 15, "SemiBold", C.accent, "RIGHT");
    sAmt.resize(110, 22);
    place(s, sAmt, 250, 524);

    addNavBar(s, 3);
    return s;
  }

  // ─── SCREEN 08: ANALYTICS ─────────────────────────────────

  function buildAnalytics() {
    const s = makeScreen("08 — Analytics");
    addStatusBar(s);

    const title = makeText("Analytics", 24, "Bold", C.t1);
    place(s, title, 20, 56);

    const monthBg = makeCard(168, 36, 18);
    place(s, monthBg, 111, 100);
    const monthText = makeText("‹   March 2026   ›", 14, "Medium", C.t1, "CENTER");
    monthText.resize(168, 30);
    place(s, monthText, 111, 103);

    // Summary cards
    const summaries = [
      { label: "Income",  value: "$3,200", color: C.accent },
      { label: "Expense", value: "$842",   color: C.danger },
      { label: "Saved",   value: "$2,358", color: C.blue },
    ];
    summaries.forEach((sum, idx) => {
      const card = makeCard(108, 76, 14);
      place(s, card, 14 + idx * 120, 152);
      const bar = makeRect(108, 4, sum.color, 0);
      bar.topLeftRadius = 14;
      bar.topRightRadius = 14;
      place(s, bar, 14 + idx * 120, 152);
      const val = makeText(sum.value, 18, "Bold", C.t1, "CENTER");
      val.resize(108, 26);
      place(s, val, 14 + idx * 120, 174);
      const lbl = makeText(sum.label, 12, "Regular", C.t2, "CENTER");
      lbl.resize(108, 18);
      place(s, lbl, 14 + idx * 120, 202);
    });

    // Donut placeholder
    const donutOuter = makeRect(180, 180, alpha(C.accent, 0.08), 90);
    addStroke(donutOuter, alpha(C.accent, 0.2));
    place(s, donutOuter, 105, 248);
    const donutInner = makeRect(100, 100, C.bg, 50);
    place(s, donutInner, 145, 288);
    const donutLabel = makeText("$842\ntotal", 16, "Bold", C.t1, "CENTER");
    donutLabel.resize(100, 48);
    donutLabel.lineHeight = { value: 24, unit: "PIXELS" };
    place(s, donutLabel, 145, 314);

    // Category legend
    const cats = [
      { name: "Food & Drink", pct: "32%", color: C.danger },
      { name: "Transport",    pct: "18%", color: C.warning },
      { name: "Bills",        pct: "24%", color: C.blue },
      { name: "Shopping",     pct: "14%", color: C.purple },
      { name: "Other",        pct: "12%", color: C.t2 },
    ];
    cats.forEach((c, idx) => {
      const dot = makeRect(10, 10, c.color, 5);
      place(s, dot, 20, 448 + idx * 32);
      const name = makeText(c.name, 13, "Regular", C.t1);
      place(s, name, 38, 445 + idx * 32);

      // Mini bar
      const barW = Math.round(parseInt(c.pct) * 1.8);
      const bar = makeRect(barW, 6, alpha(c.color, 0.6), 3);
      place(s, bar, 200, 449 + idx * 32);

      const pct = makeText(c.pct, 13, "SemiBold", C.t2, "RIGHT");
      pct.resize(50, 18);
      place(s, pct, 320, 445 + idx * 32);
    });

    // AI insight
    const insightBg = makeRect(350, 52, alpha(C.accent, 0.08), 14);
    addStroke(insightBg, alpha(C.accent, 0.2));
    place(s, insightBg, 20, 620);
    const insightText = makeText("✦  You spent 40% more on food vs. last month.", 13, "Medium", C.accent);
    insightText.resize(330, 18);
    place(s, insightText, 32, 634);

    addNavBar(s, 0);
    return s;
  }

  // ─── SCREEN 09: BOT INTEGRATION ───────────────────────────

  function buildBotSetup() {
    const s = makeScreen("09 — Bot Integration");
    addStatusBar(s);

    const backBtn = makeText("‹  Settings", 15, "Medium", C.t2);
    place(s, backBtn, 20, 56);
    const title = makeText("Messaging Bots", 22, "Bold", C.t1);
    place(s, title, 20, 92);
    const sub = makeText("Track transactions by simply chatting", 14, "Regular", C.t2);
    place(s, sub, 20, 120);

    // WhatsApp
    const waCard = makeCard(350, 112, 16);
    place(s, waCard, 20, 154);
    const waIcon = makeText("📱", 32, "Regular", C.t1);
    place(s, waIcon, 36, 174);
    const waTitle = makeText("WhatsApp Bot", 17, "SemiBold", C.t1);
    place(s, waTitle, 84, 166);
    const waStatus = makeText("● Connected", 12, "Medium", C.accent);
    place(s, waStatus, 84, 190);
    const waEx = makeText("Try: \"Coffee $5 food\"", 12, "Regular", C.t2);
    place(s, waEx, 84, 210);
    const waManage = makeRect(80, 30, alpha(C.accent, 0.1), 15);
    place(s, waManage, 256, 178);
    const waManageText = makeText("Manage", 12, "SemiBold", C.accent, "CENTER");
    waManageText.resize(80, 24);
    place(s, waManageText, 256, 181);

    // Telegram
    const tgCard = makeCard(350, 112, 16);
    place(s, tgCard, 20, 280);
    const tgIcon = makeText("✈️", 32, "Regular", C.t1);
    place(s, tgIcon, 36, 300);
    const tgTitle = makeText("Telegram Bot", 17, "SemiBold", C.t1);
    place(s, tgTitle, 84, 292);
    const tgStatus = makeText("○  Not connected", 12, "Medium", C.t2);
    place(s, tgStatus, 84, 316);
    const tgEx = makeText("Connect to enable", 12, "Regular", C.t3);
    place(s, tgEx, 84, 336);
    const tgConnect = makeRect(82, 30, C.accent, 15);
    place(s, tgConnect, 254, 306);
    const tgConnectText = makeText("Connect", 12, "SemiBold", C.bg, "CENTER");
    tgConnectText.resize(82, 24);
    place(s, tgConnectText, 254, 309);

    // How it works
    const howTitle = makeText("How it works", 16, "SemiBold", C.t1);
    place(s, howTitle, 20, 416);

    const steps = [
      { n: "1", text: "Connect your WhatsApp or Telegram" },
      { n: "2", text: "Send a message like \"Coffee $5\"" },
      { n: "3", text: "AI parses and saves the transaction" },
      { n: "4", text: "Confirm or enable auto-save mode" },
    ];
    steps.forEach((st, idx) => {
      const numBg = makeRect(28, 28, alpha(C.accent, 0.1), 14);
      place(s, numBg, 20, 448 + idx * 50);
      const numText = makeText(st.n, 14, "Bold", C.accent, "CENTER");
      numText.resize(28, 22);
      place(s, numText, 20, 451 + idx * 50);
      const stepText = makeText(st.text, 14, "Regular", C.t1);
      place(s, stepText, 58, 451 + idx * 50);
    });

    // Examples box
    const exBox = makeCard(350, 100, 14);
    place(s, exBox, 20, 656);
    const exTitle = makeText("Natural Language Examples", 13, "SemiBold", C.t2);
    place(s, exTitle, 36, 670);
    const examples = [
      "\"Coffee 5\"  →  $5 expense, Coffee",
      "\"Got paid 3000\"  →  $3000 income",
      "\"Transfer 100 to savings\"  →  Transfer",
    ];
    examples.forEach((ex, idx) => {
      const exText = makeText(ex, 12, "Regular", C.t1);
      place(s, exText, 36, 692 + idx * 20);
    });

    return s;
  }

  // ─── SCREEN 10: SETTINGS ──────────────────────────────────

  function buildSettings() {
    const s = makeScreen("10 — Settings");
    addStatusBar(s);

    // Profile header
    const profileBg = makeRect(390, 144, alpha(C.accent, 0.03), 0);
    place(s, profileBg, 0, 44);

    const avatar = makeRect(64, 64, alpha(C.accent, 0.2), 32);
    place(s, avatar, 20, 62);
    const avatarLetter = makeText("A", 28, "Bold", C.accent, "CENTER");
    avatarLetter.resize(64, 50);
    place(s, avatarLetter, 20, 70);

    const userName = makeText("Alex Johnson", 20, "Bold", C.t1);
    place(s, userName, 98, 72);
    const userEmail = makeText("alex@example.com", 13, "Regular", C.t2);
    place(s, userEmail, 98, 98);
    const proBadge = makeRect(64, 22, C.accent, 11);
    place(s, proBadge, 98, 120);
    const proBadgeText = makeText("✦  PRO", 11, "Bold", C.bg, "CENTER");
    proBadgeText.resize(64, 18);
    place(s, proBadgeText, 98, 122);

    // Settings groups
    const groups = [
      { title: "ACCOUNT",      items: ["Profile & Avatar", "Security & Privacy", "Notifications"] },
      { title: "APP",          items: ["Theme & Appearance", "Currency & Language", "Offline Sync"] },
      { title: "INTEGRATIONS", items: ["WhatsApp Bot", "Telegram Bot", "Connected Accounts"] },
      { title: "SUBSCRIPTION", items: ["Manage Pro Plan", "Usage & Limits"] },
    ];

    let y = 202;
    groups.forEach((g) => {
      const groupLabel = makeText(g.title, 11, "SemiBold", C.t3);
      groupLabel.letterSpacing = { value: 1, unit: "PIXELS" };
      place(s, groupLabel, 20, y);
      y += 22;

      const groupCard = makeCard(350, g.items.length * 52, 14);
      place(s, groupCard, 20, y);

      g.items.forEach((item, idx) => {
        const row = makeText(item, 15, "Regular", C.t1);
        place(s, row, 36, y + 16 + idx * 52);
        const chevron = makeText("›", 20, "Regular", C.t2);
        place(s, chevron, 356, y + 14 + idx * 52);
        if (idx < g.items.length - 1) {
          const sep = makeRect(278, 1, alpha(C.white, 0.05), 0);
          place(s, sep, 56, y + 52 + idx * 52 - 1);
        }
      });

      y += g.items.length * 52 + 18;
    });

    addNavBar(s, 4);
    return s;
  }

  // ─── SCREEN 11: PRO UPGRADE ───────────────────────────────

  function buildProUpgrade() {
    const s = makeScreen("11 — Pro Upgrade");

    // Glows
    const glow1 = makeRect(320, 320, alpha(C.accent, 0.07), 160);
    place(s, glow1, 35, -60);
    const glow2 = makeRect(220, 220, alpha(C.purple, 0.07), 110);
    place(s, glow2, 180, 520);

    const closeBtn = makeText("✕", 18, "Regular", C.t2);
    place(s, closeBtn, 352, 60);

    const badge = makeRect(130, 30, alpha(C.accent, 0.1), 15);
    place(s, badge, 130, 92);
    const badgeText = makeText("✦  FrugalMind Pro", 13, "Bold", C.accent, "CENTER");
    badgeText.resize(130, 24);
    place(s, badgeText, 130, 95);

    const headline = makeText("Unlock the full\nAI experience", 34, "Bold", C.t1, "CENTER");
    headline.resize(350, 92);
    headline.lineHeight = { value: 46, unit: "PIXELS" };
    place(s, headline, 20, 138);

    const features = [
      { icon: "✦", text: "Unlimited AI screenshot & receipt parsing" },
      { icon: "📱", text: "WhatsApp & Telegram bot integration" },
      { icon: "📊", text: "Advanced analytics & spending insights" },
      { icon: "⚡", text: "Spending predictions & behavior warnings" },
      { icon: "🔄", text: "AI category learning over time" },
      { icon: "☁️", text: "Priority sync across all devices" },
    ];

    features.forEach((f, idx) => {
      const iconT = makeText(f.icon, 16, "Regular", C.accent);
      place(s, iconT, 36, 258 + idx * 44);
      const featureText = makeText(f.text, 15, "Regular", C.t1);
      place(s, featureText, 62, 258 + idx * 44);
    });

    // Pricing
    const monthCard = makeCard(160, 90, 16);
    place(s, monthCard, 20, 540);
    const mPrice = makeText("$4.99", 24, "Bold", C.t1, "CENTER");
    mPrice.resize(160, 34);
    place(s, mPrice, 20, 552);
    const mPer = makeText("per month", 13, "Regular", C.t2, "CENTER");
    mPer.resize(160, 20);
    place(s, mPer, 20, 588);
    const mType = makeText("Monthly", 12, "SemiBold", C.t3, "CENTER");
    mType.resize(160, 18);
    place(s, mType, 20, 610);

    const annCard = makeCard(160, 90, 16);
    addStroke(annCard, alpha(C.accent, 0.4), 1.5);
    place(s, annCard, 210, 540);
    const bvTag = makeRect(86, 20, C.accent, 10);
    place(s, bvTag, 252, 532);
    const bvText = makeText("Best Value", 10, "Bold", C.bg, "CENTER");
    bvText.resize(86, 16);
    place(s, bvText, 252, 534);
    const aPrice = makeText("$39.99", 24, "Bold", C.accent, "CENTER");
    aPrice.resize(160, 34);
    place(s, aPrice, 210, 552);
    const aPer = makeText("per year", 13, "Regular", C.t2, "CENTER");
    aPer.resize(160, 20);
    place(s, aPer, 210, 588);
    const aSave = makeText("Save 33%", 12, "SemiBold", C.accent, "CENTER");
    aSave.resize(160, 18);
    place(s, aSave, 210, 610);

    const ctaBtn = makeRect(350, 56, C.accent, 16);
    place(s, ctaBtn, 20, 648);
    const ctaText = makeText("Start 7-Day Free Trial", 17, "Bold", C.bg, "CENTER");
    ctaText.resize(350, 40);
    place(s, ctaText, 20, 656);

    const legalText = makeText("Restore purchase  ·  Terms  ·  Privacy", 12, "Regular", C.t3, "CENTER");
    legalText.resize(350, 18);
    place(s, legalText, 20, 718);

    return s;
  }

  // ─── SCREEN 12: LOAN TRACKER ──────────────────────────────

  function buildLoanTracker() {
    const s = makeScreen("12 — Loan Tracker");
    addStatusBar(s);

    const backBtn = makeText("‹  Back", 15, "Medium", C.t2);
    place(s, backBtn, 20, 56);

    const title = makeText("Car Loan", 22, "Bold", C.t1);
    place(s, title, 20, 92);
    const sub = makeText("Tracking 12 monthly payments", 14, "Regular", C.t2);
    place(s, sub, 20, 118);

    // Progress card
    const progCard = makeCard(350, 158, 20);
    place(s, progCard, 20, 150);

    const progLabel = makeText("PAYMENT PROGRESS", 11, "SemiBold", C.t2);
    progLabel.letterSpacing = { value: 1, unit: "PIXELS" };
    place(s, progLabel, 36, 168);

    const progNum = makeText("9", 52, "Bold", C.accent);
    place(s, progNum, 36, 184);
    const progSlash = makeText("/ 12", 22, "Regular", C.t2);
    place(s, progSlash, 88, 200);
    const progSub = makeText("payments completed", 13, "Regular", C.t2);
    place(s, progSub, 36, 244);

    // Progress bar
    const barBg = makeRect(310, 8, alpha(C.white, 0.1), 4);
    place(s, barBg, 36, 270);
    const barFill = makeRect(232, 8, C.accent, 4);
    place(s, barFill, 36, 270);
    const pctText = makeText("75%", 13, "Bold", C.accent, "RIGHT");
    pctText.resize(60, 18);
    place(s, pctText, 296, 268);

    // Month grid (12 boxes)
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    months.forEach((m, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const paid = idx < 9;
      const current = idx === 8;

      const cell = makeRect(78, 62, paid ? alpha(C.accent, 0.12) : C.card, 12);
      if (current) addStroke(cell, C.accent, 1.5);
      else addStroke(cell, C.border);
      place(s, cell, 18 + col * 90, 332 + row * 76);

      const mLabel = makeText(m, 12, "Medium", paid ? C.accent : C.t2, "CENTER");
      mLabel.resize(78, 18);
      place(s, mLabel, 18 + col * 90, 346 + row * 76);

      const mCheck = makeText(paid ? "✓" : (current ? "●" : "—"), 18, "Bold", paid ? C.accent : C.t3, "CENTER");
      mCheck.resize(78, 24);
      place(s, mCheck, 18 + col * 90, 368 + row * 76);
    });

    // Remaining balance card
    const remCard = makeCard(350, 78, 14);
    place(s, remCard, 20, 548);
    const remLabel = makeText("Remaining balance", 13, "Regular", C.t2);
    place(s, remLabel, 36, 562);
    const remAmt = makeText("$3,750.00", 24, "Bold", C.t1);
    place(s, remAmt, 36, 582);
    const remInfo = makeText("3 payments · $1,250/mo", 12, "Regular", C.t2, "RIGHT");
    remInfo.resize(160, 18);
    place(s, remInfo, 200, 590);

    // Encouragement message
    const encCard = makeRect(350, 52, alpha(C.warning, 0.08), 14);
    addStroke(encCard, alpha(C.warning, 0.2));
    place(s, encCard, 20, 642);
    const encText = makeText("🎯  Only 3 payments left until you're debt-free!", 14, "Medium", C.warning);
    encText.resize(330, 22);
    place(s, encText, 35, 656);

    // Congrats preview (greyed out)
    const conCard = makeCard(350, 60, 14);
    place(s, conCard, 20, 710);
    const conText = makeText("🎉  Loan fully paid! Congratulations — you did it.", 14, "Medium", C.t3, "CENTER");
    conText.resize(330, 22);
    place(s, conText, 30, 726);

    return s;
  }

  // ─── BUILD ALL SCREENS ────────────────────────────────────

  const screens = [
    buildSplash(),
    buildOnboarding(),
    buildDashboard(),
    buildQuickAdd(),
    buildWallets(),
    buildAICapture(),
    buildHistory(),
    buildAnalytics(),
    buildBotSetup(),
    buildSettings(),
    buildProUpgrade(),
    buildLoanTracker(),
  ];

  // Arrange in 4-column grid
  screens.forEach((screen, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    screen.x = col * 470;
    screen.y = row * 924;
  });

  figma.viewport.scrollAndZoomIntoView(screens);
  figma.notify("✅ FrugalMind — 12 screens generated!", { timeout: 4000 });
  figma.closePlugin();
}

createFrugalMindDesigns().catch((err) => {
  figma.notify("❌ Error: " + err.message, { error: true });
  figma.closePlugin();
});
