// FrugalMind — Figma Design Generator v3

(async function () {
  try {

    // ── FONTS ──────────────────────────────────────────────────
    var FONT = "Inter";
    try {
      await Promise.all([
        figma.loadFontAsync({ family: "Inter", style: "Regular" }),
        figma.loadFontAsync({ family: "Inter", style: "Medium" }),
        figma.loadFontAsync({ family: "Inter", style: "SemiBold" }),
        figma.loadFontAsync({ family: "Inter", style: "Bold" }),
      ]);
    } catch (e) {
      FONT = "Roboto";
      await Promise.all([
        figma.loadFontAsync({ family: "Roboto", style: "Regular" }),
        figma.loadFontAsync({ family: "Roboto", style: "Medium" }),
        figma.loadFontAsync({ family: "Roboto", style: "SemiBold" }),
        figma.loadFontAsync({ family: "Roboto", style: "Bold" }),
      ]);
    }

    figma.currentPage.name = "FrugalMind — App Design";

    // ── TOKENS — Light Mode + Navy Blue ───────────────────────
    var C = {
      bg:      { r: 0.961, g: 0.965, b: 0.976 },  // #F5F7F9 — page background
      surface: { r: 1.000, g: 1.000, b: 1.000 },  // #FFFFFF — nav / sheets
      card:    { r: 1.000, g: 1.000, b: 1.000 },  // #FFFFFF — cards
      accent:  { r: 0.086, g: 0.227, b: 0.608 },  // #163A9B — navy blue (main)
      danger:  { r: 0.898, g: 0.196, b: 0.196 },  // #E53232 — expenses / red
      warning: { r: 0.953, g: 0.612, b: 0.071 },  // #F39C12 — warnings
      purple:  { r: 0.494, g: 0.306, b: 0.929 },  // #7E4EED — crypto
      blue:    { r: 0.161, g: 0.502, b: 0.925 },  // #2980EC — secondary blue
      white:   { r: 1.000, g: 1.000, b: 1.000 },
      positive:{ r: 0.047, g: 0.655, b: 0.420 },  // #0CA76B — income / green (only for numbers)
      t1:      { r: 0.071, g: 0.102, b: 0.188 },  // #122030 — primary text (dark navy)
      t2:      { r: 0.392, g: 0.455, b: 0.553 },  // #64748D — secondary text
      t3:      { r: 0.608, g: 0.659, b: 0.733 },  // #9BA8BB — muted text
      border:  { r: 0.071, g: 0.102, b: 0.188, a: 0.09 }, // subtle navy border
    };

    // white shorthand — text on colored (accent/danger) buttons
    var W = { r: 1, g: 1, b: 1 };

    // ── HELPERS ───────────────────────────────────────────────

    function ac(color, a) {
      return { r: color.r, g: color.g, b: color.b, a: a };
    }

    function solidFill(node, color) {
      node.fills = [{
        type: "SOLID",
        color: { r: color.r, g: color.g, b: color.b },
        opacity: (color.a !== undefined) ? color.a : 1,
      }];
    }

    function solidStroke(node, color, w) {
      node.strokes = [{
        type: "SOLID",
        color: { r: color.r, g: color.g, b: color.b },
        opacity: (color.a !== undefined) ? color.a : 1,
      }];
      node.strokeWeight = w || 1;
      node.strokeAlign = "INSIDE";
    }

    function mkTxt(content, size, style, color, align) {
      var t = figma.createText();
      t.fontName = { family: FONT, style: style };
      t.fontSize = size;
      t.characters = content;
      solidFill(t, color);
      t.textAlignHorizontal = align || "LEFT";
      return t;
    }

    function mkRect(w, h, color, r) {
      var node = figma.createRectangle();
      node.resize(w, h);
      node.cornerRadius = r || 0;
      solidFill(node, color);
      return node;
    }

    function mkScreen(name) {
      var s = figma.createFrame();
      s.resize(390, 844);
      s.name = name;
      s.clipsContent = true;
      solidFill(s, C.bg);
      return s;
    }

    function put(parent, child, x, y) {
      parent.appendChild(child);
      child.x = x || 0;
      child.y = y || 0;
      return child;
    }

    function mkCard(w, h, r) {
      var node = mkRect(w, h, C.card, r || 16);
      solidStroke(node, C.border);
      return node;
    }

    function mkStatusBar(s) {
      put(s, mkTxt("9:41", 15, "SemiBold", C.t1), 20, 14);
      put(s, mkTxt("...", 10, "Regular", C.t2), 330, 16);
    }

    function mkNavBar(s, active) {
      var nav = mkRect(390, 83, C.surface, 0);
      solidStroke(nav, C.border);
      put(s, nav, 0, 761);
      var labels = ["Home","Wallets","","History","More"];
      var keys   = ["H","W","+","T","S"];
      for (var i = 0; i < 5; i++) {
        var cx = (390 / 5) * i + (390 / 5 / 2);
        if (i === 2) {
          var fab = mkRect(56, 56, C.accent, 28);
          put(s, fab, cx - 28, 733);
          var ft = mkTxt("+", 26, "Bold", W, "CENTER");
          ft.resize(56, 40);
          put(s, ft, cx - 28, 741);
        } else {
          var ic = i === active ? C.accent : C.t2;
          var it = mkTxt(keys[i], 13, "Bold", ic, "CENTER");
          it.resize(50, 20);
          put(s, it, cx - 25, 778);
          var lt = mkTxt(labels[i], 10, "Medium", ic, "CENTER");
          lt.resize(60, 14);
          put(s, lt, cx - 30, 800);
        }
      }
    }

    function mkSecHead(s, title, action, y) {
      put(s, mkTxt(title, 16, "SemiBold", C.t1), 20, y);
      if (action) put(s, mkTxt(action, 13, "Medium", C.accent), 320, y + 2);
    }

    // ── 01 SPLASH ─────────────────────────────────────────────
    function s01() {
      var s = mkScreen("01 Splash");
      put(s, mkRect(280, 280, ac(C.accent, 0.07), 140), 55, 240);
      var logo = mkRect(80, 80, C.accent, 22);
      put(s, logo, 155, 300);
      var ll = mkTxt("F", 44, "Bold", W, "CENTER");
      ll.resize(80, 60); put(s, ll, 155, 310);
      var nm = mkTxt("frugalmind", 32, "Bold", C.t1, "CENTER");
      nm.resize(350, 44); put(s, nm, 20, 400);
      var tg = mkTxt("Track money. Effortlessly.", 17, "Regular", C.t2, "CENTER");
      tg.resize(350, 24); put(s, tg, 20, 452);
      var bb = mkRect(160, 30, ac(C.accent, 0.1), 15);
      put(s, bb, 115, 494);
      var bt = mkTxt("Powered by AI", 13, "Medium", C.accent, "CENTER");
      bt.resize(160, 24); put(s, bt, 115, 497);
      return s;
    }

    // ── 02 ONBOARDING ─────────────────────────────────────────
    function s02() {
      var s = mkScreen("02 Onboarding");
      put(s, mkTxt("Skip", 15, "Medium", C.t2), 330, 60);
      var ib = mkRect(310, 270, ac(C.accent, 0.05), 24);
      solidStroke(ib, ac(C.accent, 0.1)); put(s, ib, 40, 108);
      var il = mkTxt("[ screenshot preview ]", 13, "Regular", ac(C.accent, 0.5), "CENTER");
      il.resize(310, 30); put(s, il, 40, 330);
      put(s, mkRect(24, 8, C.accent, 4), 162, 410);
      put(s, mkRect(8, 8, ac(C.t2, 0.3), 4), 190, 410);
      put(s, mkRect(8, 8, ac(C.t2, 0.3), 4), 204, 410);
      put(s, mkTxt("Snap. Done.", 36, "Bold", C.t1), 30, 440);
      var sub = mkTxt("Photograph any receipt or bank screenshot. AI extracts every detail.", 15, "Regular", C.t2);
      sub.resize(330, 50); put(s, sub, 30, 488);
      var btn = mkRect(350, 56, C.accent, 16); put(s, btn, 20, 722);
      var bt = mkTxt("Get Started", 17, "Bold", W, "CENTER");
      bt.resize(350, 40); put(s, bt, 20, 730);
      var si = mkTxt("Already have an account? Sign in", 14, "Regular", C.t2, "CENTER");
      si.resize(350, 20); put(s, si, 20, 794);
      return s;
    }

    // ── 03 DASHBOARD ──────────────────────────────────────────
    function s03() {
      var s = mkScreen("03 Dashboard");
      mkStatusBar(s);
      put(s, mkTxt("Good morning, Alex", 20, "SemiBold", C.t1), 20, 58);
      var nb = mkCard(38, 38, 19); put(s, nb, 332, 52);
      var nt = mkTxt("!", 18, "Bold", C.t1, "CENTER"); nt.resize(38, 30); put(s, nt, 332, 56);

      var nwC = mkCard(350, 148, 20); put(s, nwC, 20, 108);
      var al = mkRect(350, 4, C.accent, 0);
      al.topLeftRadius = 20; al.topRightRadius = 20; put(s, al, 20, 108);
      var nl = mkTxt("NET WORTH", 11, "SemiBold", C.t2);
      nl.letterSpacing = { value: 1.5, unit: "PIXELS" }; put(s, nl, 36, 126);
      put(s, mkTxt("$12,450.00", 36, "Bold", C.t1), 36, 146);
      put(s, mkTxt("+ $240.50  (+2.0% this month)", 13, "Medium", C.accent), 36, 196);

      var ranges = ["1W","1M","3M","1Y","ALL"];
      for (var i = 0; i < ranges.length; i++) {
        var rc = mkRect(50, 28, i === 1 ? C.accent : ac(C.white, 0.05), 14);
        put(s, rc, 20 + i * 58, 272);
        var rt = mkTxt(ranges[i], 12, "SemiBold", i === 1 ? W : C.t2, "CENTER");
        rt.resize(50, 22); put(s, rt, 20 + i * 58, 275);
      }

      mkSecHead(s, "My Wallets", "See all", 318);
      var wallets = [
        { name: "BCA",  amt: "$8,200", color: C.blue },
        { name: "GoPay",amt: "$320",   color: C.purple },
        { name: "USDT", amt: "$3,930", color: C.warning },
      ];
      for (var wi = 0; wi < wallets.length; wi++) {
        var wc = mkCard(152, 88, 14); put(s, wc, 20 + wi * 164, 348);
        var ws = mkRect(152, 4, wallets[wi].color, 0);
        ws.topLeftRadius = 14; ws.topRightRadius = 14; put(s, ws, 20 + wi * 164, 348);
        put(s, mkTxt(wallets[wi].name, 13, "SemiBold", C.t1), 34 + wi * 164, 372);
        put(s, mkTxt(wallets[wi].amt, 15, "Bold", C.t1), 34 + wi * 164, 394);
      }

      mkSecHead(s, "Recent", "See all", 456);
      var txns = [
        { name: "Starbucks",   cat: "Food & Drink",  amt: "-$5.50",    color: C.danger },
        { name: "Salary",      cat: "Income",         amt: "+$3,200.00",color: C.positive },
        { name: "Netflix",     cat: "Entertainment",  amt: "-$15.99",   color: C.danger },
      ];
      for (var ti = 0; ti < txns.length; ti++) {
        put(s, mkRect(42, 42, ac(C.white, 0.05), 21), 20, 490 + ti * 66);
        put(s, mkTxt(txns[ti].name, 15, "SemiBold", C.t1), 74, 490 + ti * 66);
        put(s, mkTxt(txns[ti].cat, 12, "Regular", C.t2), 74, 510 + ti * 66);
        var ta = mkTxt(txns[ti].amt, 15, "SemiBold", txns[ti].color, "RIGHT");
        ta.resize(110, 22); put(s, ta, 250, 490 + ti * 66);
      }
      mkNavBar(s, 0); return s;
    }

    // ── 04 QUICK ADD ──────────────────────────────────────────
    function s04() {
      var s = mkScreen("04 Quick Add");
      mkStatusBar(s);
      put(s, mkRect(390, 260, ac(C.bg, 0.85), 0), 0, 0);
      var sh = mkRect(390, 620, C.surface, 0);
      sh.topLeftRadius = 28; sh.topRightRadius = 28;
      solidStroke(sh, C.border); put(s, sh, 0, 224);
      put(s, mkRect(40, 4, C.t3, 2), 175, 242);
      var ttl = mkTxt("Add Transaction", 18, "SemiBold", C.t1, "CENTER");
      ttl.resize(350, 28); put(s, ttl, 20, 260);
      var tog = mkRect(350, 44, C.card, 12);
      solidStroke(tog, C.border); put(s, tog, 20, 302);
      put(s, mkRect(114, 36, C.danger, 10), 23, 306);
      var tabs = ["Expense","Income","Transfer"];
      for (var i = 0; i < tabs.length; i++) {
        var tt = mkTxt(tabs[i], 14, "SemiBold", i === 0 ? C.white : C.t2, "CENTER");
        tt.resize(114, 36); put(s, tt, 23 + i * 116, 306);
      }
      put(s, mkTxt("$", 24, "Regular", C.t2), 92, 370);
      put(s, mkTxt("0.00", 64, "Bold", C.t1), 120, 354);
      put(s, mkRect(3, 58, C.accent, 2), 284, 358);
      var cats = ["Co","Fd","Ca","Ho","Hl","Gm","+"];
      for (var ci = 0; ci < cats.length; ci++) {
        var cb = mkRect(44, 44, ci === 0 ? ac(C.accent, 0.15) : C.card, 22);
        solidStroke(cb, ci === 0 ? ac(C.accent, 0.5) : C.border);
        put(s, cb, 12 + ci * 52, 450);
        var ct = mkTxt(cats[ci], 14, "Bold", ci === 0 ? C.accent : C.t2, "CENTER");
        ct.resize(44, 34); put(s, ct, 12 + ci * 52, 455);
      }
      var catLbl = mkTxt("Food & Drink", 12, "Medium", C.accent, "CENTER");
      catLbl.resize(350, 18); put(s, catLbl, 20, 502);
      var nf = mkCard(350, 48, 12); put(s, nf, 20, 528);
      put(s, mkTxt("Add a note... (optional)", 14, "Regular", C.t3), 36, 542);
      var wf = mkCard(350, 48, 12); put(s, wf, 20, 588);
      put(s, mkTxt("BCA - Main Account", 14, "Medium", C.t1), 36, 601);
      var sb = mkRect(350, 56, C.accent, 16); put(s, sb, 20, 650);
      var st = mkTxt("Save Transaction", 17, "Bold", W, "CENTER");
      st.resize(350, 40); put(s, st, 20, 658);
      var ai = mkRect(350, 34, ac(C.white, 0.03), 17);
      solidStroke(ai, C.border); put(s, ai, 20, 718);
      var ait = mkTxt("AI  |  Screenshot  |  Voice", 12, "Medium", C.t2, "CENTER");
      ait.resize(350, 28); put(s, ait, 20, 722);
      mkNavBar(s, 2); return s;
    }

    // ── 05 WALLETS ────────────────────────────────────────────
    function s05() {
      var s = mkScreen("05 Wallets");
      mkStatusBar(s);
      put(s, mkTxt("My Wallets", 24, "Bold", C.t1), 20, 56);
      var ab = mkRect(92, 34, ac(C.accent, 0.12), 17); put(s, ab, 278, 58);
      var at = mkTxt("+ Add wallet", 12, "SemiBold", C.accent, "CENTER");
      at.resize(92, 28); put(s, at, 278, 61);
      var tc = mkCard(350, 76, 20); put(s, tc, 20, 104);
      var tl = mkTxt("TOTAL NET WORTH", 11, "SemiBold", C.t2);
      tl.letterSpacing = { value: 1, unit: "PIXELS" }; put(s, tl, 36, 118);
      put(s, mkTxt("$12,450.00", 28, "Bold", C.t1), 36, 140);
      var wList = [
        { name: "BCA Main",     type: "Bank Account",  amt: "$8,200.00",  color: C.blue },
        { name: "GoPay",        type: "E-Wallet",      amt: "$320.50",    color: C.purple },
        { name: "USDT Binance", type: "Crypto Wallet", amt: "$3,929.50",  color: C.warning },
        { name: "Stocks BBCA",  type: "Investment",    amt: "$1,240.00",  color: C.accent },
      ];
      for (var i = 0; i < wList.length; i++) {
        var wc = mkCard(350, 80, 16); put(s, wc, 20, 200 + i * 92);
        var ws = mkRect(4, 80, wList[i].color, 0);
        ws.topLeftRadius = 16; ws.bottomLeftRadius = 16; put(s, ws, 20, 200 + i * 92);
        put(s, mkTxt(wList[i].name, 15, "SemiBold", C.t1), 42, 210 + i * 92);
        put(s, mkTxt(wList[i].type, 12, "Regular", C.t2), 42, 232 + i * 92);
        var wa = mkTxt(wList[i].amt, 17, "Bold", C.t1, "RIGHT");
        wa.resize(130, 24); put(s, wa, 222, 208 + i * 92);
      }
      mkNavBar(s, 1); return s;
    }

    // ── 06 AI CAPTURE ─────────────────────────────────────────
    function s06() {
      var s = mkScreen("06 AI Capture");
      mkStatusBar(s);
      put(s, mkTxt("< Back", 15, "Medium", C.t2), 20, 56);
      var ttl = mkTxt("AI Capture", 22, "Bold", C.t1, "CENTER");
      ttl.resize(350, 32); put(s, ttl, 20, 54);
      var modes = ["Screenshot","Receipt","PDF Import"];
      var mw = [110, 88, 108]; var mx = 14;
      for (var mi = 0; mi < modes.length; mi++) {
        var mb = mkRect(mw[mi], 38, mi === 0 ? C.accent : ac(C.white, 0.05), 12);
        put(s, mb, mx, 100);
        var mt = mkTxt(modes[mi], 13, "SemiBold", mi === 0 ? W : C.t2, "CENTER");
        mt.resize(mw[mi], 30); put(s, mt, mx, 104); mx += mw[mi] + 10;
      }
      var dz = mkRect(350, 230, ac(C.accent, 0.04), 20);
      solidStroke(dz, ac(C.accent, 0.25)); put(s, dz, 20, 158);
      var ut = mkTxt("Drop screenshot here", 16, "SemiBold", C.t1, "CENTER");
      ut.resize(350, 24); put(s, ut, 20, 268);
      var us = mkTxt("or tap to browse gallery", 13, "Regular", C.t2, "CENTER");
      us.resize(350, 20); put(s, us, 20, 298);
      var rc = mkCard(350, 252, 16);
      solidStroke(rc, ac(C.accent, 0.25)); put(s, rc, 20, 408);
      var aib = mkRect(100, 24, C.accent, 12); put(s, aib, 36, 420);
      var ait = mkTxt("AI Result - 97%", 11, "Bold", W, "CENTER");
      ait.resize(100, 22); put(s, ait, 36, 421);
      var fields = [
        { l: "Merchant", v: "Starbucks Coffee" },
        { l: "Amount",   v: "$5.50" },
        { l: "Date",     v: "March 14, 2026" },
        { l: "Category", v: "Food & Drink" },
      ];
      for (var fi = 0; fi < fields.length; fi++) {
        put(s, mkTxt(fields[fi].l, 12, "Regular", C.t2), 36, 462 + fi * 40);
        var fv = mkTxt(fields[fi].v, 14, "SemiBold", C.t1, "RIGHT");
        fv.resize(200, 22); put(s, fv, 154, 460 + fi * 40);
      }
      var cb = mkRect(166, 52, C.accent, 14); put(s, cb, 20, 676);
      var ct = mkTxt("Confirm & Save", 14, "SemiBold", W, "CENTER");
      ct.resize(166, 40); put(s, ct, 20, 682);
      var eb = mkCard(166, 52, 14); put(s, eb, 204, 676);
      var et = mkTxt("Edit Details", 14, "SemiBold", C.t1, "CENTER");
      et.resize(166, 40); put(s, et, 204, 682);
      return s;
    }

    // ── 07 HISTORY ────────────────────────────────────────────
    function s07() {
      var s = mkScreen("07 History");
      mkStatusBar(s);
      put(s, mkTxt("History", 24, "Bold", C.t1), 20, 56);
      var sb = mkCard(350, 44, 12); put(s, sb, 20, 102);
      put(s, mkTxt("Search transactions...", 14, "Regular", C.t3), 44, 114);
      var fLabels = ["All","Expense","Income","Transfer"];
      var fWidths = [44, 76, 70, 78]; var fx = 20;
      for (var fi = 0; fi < fLabels.length; fi++) {
        var fc = mkRect(fWidths[fi], 30, fi === 0 ? C.accent : ac(C.white, 0.05), 15);
        put(s, fc, fx, 160);
        var ft = mkTxt(fLabels[fi], 13, "Medium", fi === 0 ? W : C.t2, "CENTER");
        ft.resize(fWidths[fi], 24); put(s, ft, fx, 163); fx += fWidths[fi] + 10;
      }
      var dl = mkTxt("TODAY - Mar 14, 2026", 11, "SemiBold", C.t3);
      dl.letterSpacing = { value: 0.8, unit: "PIXELS" }; put(s, dl, 20, 210);
      var txns = [
        { name: "Starbucks",   cat: "Food & Drink", amt: "-$5.50",  color: C.danger },
        { name: "Grab Food",   cat: "Food & Drink", amt: "-$12.00", color: C.danger },
        { name: "Parking",     cat: "Transport",    amt: "-$2.00",  color: C.danger },
        { name: "Electricity", cat: "Bills",        amt: "-$4.00",  color: C.danger },
      ];
      for (var ti = 0; ti < txns.length; ti++) {
        put(s, mkRect(42, 42, ac(C.white, 0.05), 21), 20, 232 + ti * 64);
        put(s, mkTxt(txns[ti].name, 15, "SemiBold", C.t1), 74, 232 + ti * 64);
        put(s, mkTxt(txns[ti].cat, 12, "Regular", C.t2), 74, 252 + ti * 64);
        var ta = mkTxt(txns[ti].amt, 15, "SemiBold", txns[ti].color, "RIGHT");
        ta.resize(110, 22); put(s, ta, 250, 232 + ti * 64);
      }
      mkNavBar(s, 3); return s;
    }

    // ── 08 ANALYTICS ──────────────────────────────────────────
    function s08() {
      var s = mkScreen("08 Analytics");
      mkStatusBar(s);
      put(s, mkTxt("Analytics", 24, "Bold", C.t1), 20, 56);
      var mb = mkCard(168, 36, 18); put(s, mb, 111, 100);
      var mt = mkTxt("< March 2026 >", 14, "Medium", C.t1, "CENTER");
      mt.resize(168, 30); put(s, mt, 111, 103);
      var sums = [
        { l: "Income",  v: "$3,200", c: C.positive },
        { l: "Expense", v: "$842",   c: C.danger },
        { l: "Saved",   v: "$2,358", c: C.blue },
      ];
      for (var si = 0; si < sums.length; si++) {
        var sc = mkCard(108, 76, 14); put(s, sc, 14 + si * 120, 152);
        var sb = mkRect(108, 4, sums[si].c, 0);
        sb.topLeftRadius = 14; sb.topRightRadius = 14; put(s, sb, 14 + si * 120, 152);
        var sv = mkTxt(sums[si].v, 18, "Bold", C.t1, "CENTER");
        sv.resize(108, 26); put(s, sv, 14 + si * 120, 174);
        var sl = mkTxt(sums[si].l, 12, "Regular", C.t2, "CENTER");
        sl.resize(108, 18); put(s, sl, 14 + si * 120, 202);
      }
      var do_ = mkRect(180, 180, ac(C.accent, 0.08), 90);
      solidStroke(do_, ac(C.accent, 0.2)); put(s, do_, 105, 248);
      var di = mkRect(100, 100, C.bg, 50); put(s, di, 145, 288);
      var dl = mkTxt("$842 total", 15, "Bold", C.t1, "CENTER");
      dl.resize(100, 40); put(s, dl, 145, 318);
      var cats = [
        { n: "Food & Drink", p: "32%", c: C.danger },
        { n: "Transport",    p: "18%", c: C.warning },
        { n: "Bills",        p: "24%", c: C.blue },
        { n: "Shopping",     p: "14%", c: C.purple },
        { n: "Other",        p: "12%", c: C.t2 },
      ];
      for (var ci = 0; ci < cats.length; ci++) {
        put(s, mkRect(10, 10, cats[ci].c, 5), 20, 450 + ci * 32);
        put(s, mkTxt(cats[ci].n, 13, "Regular", C.t1), 38, 447 + ci * 32);
        var cp = mkTxt(cats[ci].p, 13, "SemiBold", C.t2, "RIGHT");
        cp.resize(50, 18); put(s, cp, 320, 447 + ci * 32);
      }
      var ib = mkRect(350, 52, ac(C.accent, 0.08), 14);
      solidStroke(ib, ac(C.accent, 0.2)); put(s, ib, 20, 620);
      var it = mkTxt("AI: You spent 40% more on food vs last month.", 13, "Medium", C.accent);
      it.resize(330, 18); put(s, it, 32, 634);
      mkNavBar(s, 0); return s;
    }

    // ── 09 BOT SETUP ──────────────────────────────────────────
    function s09() {
      var s = mkScreen("09 Bot Integration");
      mkStatusBar(s);
      put(s, mkTxt("< Settings", 15, "Medium", C.t2), 20, 56);
      put(s, mkTxt("Messaging Bots", 22, "Bold", C.t1), 20, 92);
      put(s, mkTxt("Track transactions by chatting", 14, "Regular", C.t2), 20, 120);
      var wac = mkCard(350, 112, 16); put(s, wac, 20, 154);
      put(s, mkTxt("WhatsApp Bot", 17, "SemiBold", C.t1), 36, 170);
      put(s, mkTxt("Connected", 12, "Medium", C.positive), 36, 196);
      put(s, mkTxt("Try: Coffee $5 food", 12, "Regular", C.t2), 36, 218);
      var wam = mkRect(80, 30, ac(C.accent, 0.1), 15); put(s, wam, 256, 176);
      var wat = mkTxt("Manage", 12, "SemiBold", C.accent, "CENTER");
      wat.resize(80, 24); put(s, wat, 256, 179);
      var tgc = mkCard(350, 112, 16); put(s, tgc, 20, 280);
      put(s, mkTxt("Telegram Bot", 17, "SemiBold", C.t1), 36, 296);
      put(s, mkTxt("Not connected", 12, "Medium", C.t2), 36, 322);
      var tgb = mkRect(82, 30, C.accent, 15); put(s, tgb, 254, 308);
      var tgt = mkTxt("Connect", 12, "SemiBold", W, "CENTER");
      tgt.resize(82, 24); put(s, tgt, 254, 311);
      put(s, mkTxt("How it works", 16, "SemiBold", C.t1), 20, 416);
      var steps = ["1. Connect WhatsApp or Telegram","2. Send: Coffee $5","3. AI parses and saves it","4. Confirm or auto-save"];
      for (var i = 0; i < steps.length; i++) {
        put(s, mkTxt(steps[i], 14, "Regular", C.t1), 20, 450 + i * 46);
      }
      return s;
    }

    // ── 10 SETTINGS ───────────────────────────────────────────
    function s10() {
      var s = mkScreen("10 Settings");
      mkStatusBar(s);
      var pb = mkRect(390, 144, ac(C.accent, 0.03), 0); put(s, pb, 0, 44);
      var av = mkRect(64, 64, ac(C.accent, 0.2), 32); put(s, av, 20, 62);
      var al = mkTxt("A", 28, "Bold", C.accent, "CENTER");
      al.resize(64, 50); put(s, al, 20, 70);
      put(s, mkTxt("Alex Johnson", 20, "Bold", C.t1), 98, 72);
      put(s, mkTxt("alex@example.com", 13, "Regular", C.t2), 98, 98);
      var prb = mkRect(64, 22, C.accent, 11); put(s, prb, 98, 120);
      var prt = mkTxt("PRO", 11, "Bold", W, "CENTER");
      prt.resize(64, 18); put(s, prt, 98, 122);
      var groups = [
        { title: "ACCOUNT",      items: ["Profile & Avatar","Security & Privacy","Notifications"] },
        { title: "APP",          items: ["Theme & Appearance","Currency & Language","Offline Sync"] },
        { title: "INTEGRATIONS", items: ["WhatsApp Bot","Telegram Bot","Connected Accounts"] },
        { title: "SUBSCRIPTION", items: ["Manage Pro Plan","Usage & Limits"] },
      ];
      var gy = 202;
      for (var gi = 0; gi < groups.length; gi++) {
        var ggl = mkTxt(groups[gi].title, 11, "SemiBold", C.t3);
        ggl.letterSpacing = { value: 1, unit: "PIXELS" }; put(s, ggl, 20, gy); gy += 22;
        var gc = mkCard(350, groups[gi].items.length * 52, 14); put(s, gc, 20, gy);
        for (var ii = 0; ii < groups[gi].items.length; ii++) {
          put(s, mkTxt(groups[gi].items[ii], 15, "Regular", C.t1), 36, gy + 16 + ii * 52);
          put(s, mkTxt(">", 16, "Regular", C.t2), 356, gy + 14 + ii * 52);
        }
        gy += groups[gi].items.length * 52 + 18;
      }
      mkNavBar(s, 4); return s;
    }

    // ── 11 PRO UPGRADE ────────────────────────────────────────
    function s11() {
      var s = mkScreen("11 Pro Upgrade");
      put(s, mkRect(320, 320, ac(C.accent, 0.07), 160), 35, -60);
      put(s, mkRect(220, 220, ac(C.purple, 0.07), 110), 180, 520);
      put(s, mkTxt("X", 18, "Regular", C.t2), 352, 60);
      var bb = mkRect(130, 30, ac(C.accent, 0.1), 15); put(s, bb, 130, 92);
      var bt = mkTxt("FrugalMind Pro", 13, "Bold", C.accent, "CENTER");
      bt.resize(130, 24); put(s, bt, 130, 95);
      var hl = mkTxt("Unlock the full AI experience", 30, "Bold", C.t1, "CENTER");
      hl.resize(350, 80); put(s, hl, 20, 140);
      var feats = [
        "Unlimited AI screenshot parsing",
        "WhatsApp & Telegram bot",
        "Advanced analytics & insights",
        "Spending predictions & warnings",
        "AI category learning",
        "Priority sync across devices",
      ];
      for (var fi = 0; fi < feats.length; fi++) {
        put(s, mkRect(8, 8, C.accent, 4), 36, 264 + fi * 44);
        put(s, mkTxt(feats[fi], 15, "Regular", C.t1), 54, 260 + fi * 44);
      }
      var mc = mkCard(160, 90, 16); put(s, mc, 20, 540);
      var mp = mkTxt("$4.99", 24, "Bold", C.t1, "CENTER"); mp.resize(160, 34); put(s, mp, 20, 552);
      var ml = mkTxt("per month", 13, "Regular", C.t2, "CENTER"); ml.resize(160, 20); put(s, ml, 20, 590);
      var ac2 = mkCard(160, 90, 16);
      solidStroke(ac2, ac(C.accent, 0.5), 1.5); put(s, ac2, 210, 540);
      var bvb = mkRect(86, 20, C.accent, 10); put(s, bvb, 252, 532);
      var bvt = mkTxt("Best Value", 10, "Bold", W, "CENTER"); bvt.resize(86, 16); put(s, bvt, 252, 534);
      var ap = mkTxt("$39.99", 24, "Bold", C.accent, "CENTER"); ap.resize(160, 34); put(s, ap, 210, 552);
      var asl = mkTxt("Save 33%", 12, "SemiBold", C.accent, "CENTER"); asl.resize(160, 18); put(s, asl, 210, 600);
      var ctb = mkRect(350, 56, C.accent, 16); put(s, ctb, 20, 648);
      var ctt = mkTxt("Start 7-Day Free Trial", 17, "Bold", W, "CENTER");
      ctt.resize(350, 40); put(s, ctt, 20, 656);
      var leg = mkTxt("Restore purchase  |  Terms  |  Privacy", 12, "Regular", C.t3, "CENTER");
      leg.resize(350, 18); put(s, leg, 20, 718);
      return s;
    }

    // ── 12 LOAN TRACKER ───────────────────────────────────────
    function s12() {
      var s = mkScreen("12 Loan Tracker");
      mkStatusBar(s);
      put(s, mkTxt("< Back", 15, "Medium", C.t2), 20, 56);
      put(s, mkTxt("Car Loan", 22, "Bold", C.t1), 20, 92);
      put(s, mkTxt("Tracking 12 monthly payments", 14, "Regular", C.t2), 20, 118);
      var pc = mkCard(350, 158, 20); put(s, pc, 20, 150);
      var pl = mkTxt("PAYMENT PROGRESS", 11, "SemiBold", C.t2);
      pl.letterSpacing = { value: 1, unit: "PIXELS" }; put(s, pl, 36, 168);
      put(s, mkTxt("9 / 12", 44, "Bold", C.accent), 36, 188);
      put(s, mkTxt("payments completed", 13, "Regular", C.t2), 36, 244);
      put(s, mkRect(310, 8, ac(C.white, 0.1), 4), 36, 272);
      put(s, mkRect(232, 8, C.accent, 4), 36, 272);
      var ppt = mkTxt("75%", 13, "Bold", C.accent, "RIGHT"); ppt.resize(60, 18); put(s, ppt, 296, 270);
      var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      for (var mi = 0; mi < months.length; mi++) {
        var mc2 = mi % 4; var mr = Math.floor(mi / 4);
        var paid = mi < 9; var curr = mi === 8;
        var cell = mkRect(78, 62, paid ? ac(C.accent, 0.12) : C.card, 12);
        solidStroke(cell, curr ? C.accent : C.border, curr ? 1.5 : 1);
        put(s, cell, 18 + mc2 * 90, 332 + mr * 76);
        var mt = mkTxt(months[mi], 12, "Medium", paid ? C.accent : C.t2, "CENTER");
        mt.resize(78, 18); put(s, mt, 18 + mc2 * 90, 346 + mr * 76);
        var mk = mkTxt(paid ? "V" : "-", 16, "Bold", paid ? C.accent : C.t3, "CENTER");
        mk.resize(78, 24); put(s, mk, 18 + mc2 * 90, 368 + mr * 76);
      }
      var rc = mkCard(350, 78, 14); put(s, rc, 20, 548);
      put(s, mkTxt("Remaining balance", 13, "Regular", C.t2), 36, 562);
      put(s, mkTxt("$3,750.00", 24, "Bold", C.t1), 36, 582);
      var ec = mkRect(350, 52, ac(C.warning, 0.08), 14);
      solidStroke(ec, ac(C.warning, 0.2)); put(s, ec, 20, 642);
      var et = mkTxt("Only 3 payments left until debt-free!", 14, "Medium", C.warning);
      et.resize(330, 22); put(s, et, 35, 656);
      return s;
    }

    // ── ARRANGE ALL SCREENS ───────────────────────────────────
    var builders = [s01,s02,s03,s04,s05,s06,s07,s08,s09,s10,s11,s12];
    var all = [];
    for (var i = 0; i < builders.length; i++) {
      var scr = builders[i]();
      scr.x = (i % 4) * 470;
      scr.y = Math.floor(i / 4) * 924;
      all.push(scr);
    }

    figma.currentPage.selection = all;
    figma.viewport.scrollAndZoomIntoView(all);
    figma.notify("FrugalMind - 12 screens done!", { timeout: 4000 });

  } catch (err) {
    console.error("Error:", err);
    figma.notify("Error: " + err.message, { error: true, timeout: 8000 });
  }

  figma.closePlugin();

})();
