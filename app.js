/* ==========================================================================
   Visa Voucher Verification Portal
   Shared rendering + page logic. No build step, no dependencies except
   qrcode.js (MIT, vendored).
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------------------------------------------------------- config */

  var cfg = window.VC_CONFIG || {};
  var records = Array.isArray(window.VOUCHERS) ? window.VOUCHERS : [];

  /* ---------------------------------------------------------------- i18n */

  var I18N = {
    en: {
      docTitle: "Invitation",
      docSub: "Invitation verification",
      h1: "Invitation verification",
      issuedInline: "Опубликовано / issued",
      footTextAlt: "Data is provided by the inviting party and matches the issued document.",
      statusValid: "Invitation is valid",
      statusValidSub: "Invitation is valid",
      statusRevoked: "Invitation is revoked",
      statusRevokedSub: "Invitation is revoked",
      statusExpired: "Invitation has expired",
      statusExpiredSub: "Invitation has expired",
      statusNotFound: "Invitation not found",
      statusNotFoundSub: "Invitation not found",
      secDocument: "Document",
      secHolder: "Traveller",
      secTrip: "Trip",
      lblVoucherNo: "Invitation number",
      lblIssuedBy: "Inviting organization",
      lblLicence: "Tour operator register no.",
      lblTaxId: "Taxpayer number (INN)",
      lblSurname: "Surname (Latin)",
      lblGiven: "Name (Latin)",
      lblPassport: "Series and number of passport",
      lblDob: "Date of birth",
      lblGender: "Gender",
      lblNationality: "Citizenship",
      lblMultiplicity: "Trip multiplicity",
      lblEntry: "Date of entry to the Russian Federation",
      lblExit: "Date of departure from Russia",
      lblPurpose: "Purpose of the trip",
      lblStay: "Place of residence",
      lblNote: "Remark",
      lblIssuedAt: "Опубликовано / issued",
      lblVerifiedAt: "Checked",
      lblFingerprint: "Record fingerprint",
      qrNote: "Scan with a phone camera to open this record.",
      footText: "Data is provided by the inviting party and matches the issued document.",
      backToLookup: "Check another voucher",
      printBtn: "Print / save as PDF",
      searchTitle: "Verify a visa voucher",
      searchLead: "Enter the voucher number printed on the document, or scan the QR code on it.",
      searchLabel: "Voucher number",
      searchPlaceholder: "XXXX-XXXX-XXXX",
      searchBtn: "Verify",
      searchError: "Please enter a voucher number.",
      searchHint: "The number is case-insensitive. Dashes are optional.",
      notFoundBody: "The number entered does not match any record in the register. Check the number and try again, or contact the organisation that issued the document.",
      verifiedLine: "Checked on %s",
      demoBanner: "Demo portal — replace the placeholder data in data/vouchers.js with your own records before going live.",
      step1t: "Scan or type", step1b: "Use the QR code on the document or enter its voucher number.",
      step2t: "Read the status", step2b: "The register answers instantly: valid, revoked or expired.",
      step3t: "Compare details", step3b: "Name, passport and dates must match the printed document.",
      navCheck: "Check",
      openAdmin: "Voucher builder",
    },
    fr: {
      docTitle: "Bon de visa",
      docSub: "Fiche de vérification",
      h1: "Vérification du bon",
      issuedInline: "Émis le",
      footTextAlt: "Les données sont fournies par la partie invitante et correspondent au document délivré.",
      statusValid: "Le bon est valide",
      statusValidSub: "Document authentique",
      statusRevoked: "Le bon a été annulé",
      statusRevokedSub: "Non valable pour le voyage",
      statusExpired: "Le bon a expiré",
      statusExpiredSub: "Période de validité terminée",
      statusNotFound: "Aucun bon trouvé",
      statusNotFoundSub: "Référence inconnue",
      secDocument: "Document",
      secHolder: "Voyageur",
      secTrip: "Voyage",
      lblVoucherNo: "Numéro du bon",
      lblIssuedBy: "Organisme émetteur",
      lblLicence: "N° de registre / licence",
      lblTaxId: "N° d'identification fiscale",
      lblSurname: "Nom",
      lblGiven: "Prénom",
      lblPassport: "Numéro de passeport",
      lblDob: "Date de naissance",
      lblGender: "Sexe",
      lblNationality: "Nationalité",
      lblMultiplicity: "Type d'entrée",
      lblEntry: "Entrée prévue",
      lblExit: "Sortie prévue",
      lblPurpose: "Motif du voyage",
      lblStay: "Hébergement",
      lblNote: "Remarque",
      lblIssuedAt: "Émis le",
      lblVerifiedAt: "Vérifié le",
      lblFingerprint: "Empreinte du dossier",
      qrNote: "Scannez avec l'appareil photo du téléphone pour ouvrir cette fiche.",
      footText: "Cette page est générée à partir du registre de l'émetteur et reflète le dossier tel que publié. Un dossier peut être annulé à tout moment ; faites toujours foi au résultat affiché ici plutôt qu'à une copie papier.",
      backToLookup: "Vérifier un autre bon",
      printBtn: "Imprimer / enregistrer en PDF",
      searchTitle: "Vérifier un bon de visa",
      searchLead: "Saisissez le numéro imprimé sur le document ou scannez son QR code.",
      searchLabel: "Numéro du bon",
      searchPlaceholder: "XXXX-XXXX-XXXX",
      searchBtn: "Vérifier",
      searchError: "Veuillez saisir un numéro de bon.",
      searchHint: "Le numéro n'est pas sensible à la casse. Les tirets sont facultatifs.",
      notFoundBody: "Le numéro saisi ne correspond à aucun dossier du registre. Vérifiez le numéro et réessayez, ou contactez l'organisme qui a délivré le document.",
      verifiedLine: "Vérifié le %s",
      demoBanner: "Portail de démonstration — remplacez les données d'exemple dans data/vouchers.js avant la mise en ligne.",
      step1t: "Scanner ou saisir", step1b: "Utilisez le QR code du document ou saisissez son numéro.",
      step2t: "Lire le statut", step2b: "Le registre répond immédiatement : valide, annulé ou expiré.",
      step3t: "Comparer les données", step3b: "Nom, passeport et dates doivent correspondre au document imprimé.",
      navCheck: "Vérifier",
      openAdmin: "Créateur de bons",
    },
    ru: {
      docTitle: "Приглашение",
      docSub: "Проверка приглашения",
      h1: "Проверка приглашения",
      issuedInline: "Опубликовано / issued",
      footTextAlt: "Data is provided by the inviting party and matches the issued document.",
      statusValid: "Приглашение действительно",
      statusValidSub: "Invitation is valid",
      statusRevoked: "Приглашение отозвано",
      statusRevokedSub: "Invitation is revoked",
      statusExpired: "Срок действия приглашения истёк",
      statusExpiredSub: "Invitation has expired",
      statusNotFound: "Приглашение не найдено",
      statusNotFoundSub: "Invitation not found",
      secDocument: "Документ",
      secHolder: "Путешественник",
      secTrip: "Поездка",
      lblVoucherNo: "Номер приглашения",
      lblIssuedBy: "Принимающая организация",
      lblLicence: "Реестровый номер туроператора",
      lblTaxId: "ИНН",
      lblSurname: "Фамилия (латиницей)",
      lblGiven: "Имя (латиницей)",
      lblPassport: "Серия и номер паспорта",
      lblDob: "Дата рождения",
      lblGender: "Пол",
      lblNationality: "Гражданство",
      lblMultiplicity: "Кратность поездки",
      lblEntry: "Дата въезда в Российскую Федерацию",
      lblExit: "Дата выезда из Российской Федерации",
      lblPurpose: "Цель поездки",
      lblStay: "Место пребывания",
      lblNote: "Примечание",
      lblIssuedAt: "Опубликовано / issued",
      lblVerifiedAt: "Проверено",
      lblFingerprint: "Отпечаток записи",
      qrNote: "Отсканируйте камерой телефона, чтобы открыть запись.",
      footText: "Данные предоставлены принимающей стороной и соответствуют выданному документу.",
      backToLookup: "Проверить другой ваучер",
      printBtn: "Печать / сохранить PDF",
      searchTitle: "Проверка визового ваучера",
      searchLead: "Введите номер ваучера, указанный в документе, или отсканируйте QR-код.",
      searchLabel: "Номер ваучера",
      searchPlaceholder: "XXXX-XXXX-XXXX",
      searchBtn: "Проверить",
      searchError: "Введите номер ваучера.",
      searchHint: "Регистр не важен. Дефисы можно не вводить.",
      notFoundBody: "Введённый номер не найден в реестре. Проверьте номер или обратитесь в организацию, выдавшую документ.",
      verifiedLine: "Проверено %s",
      demoBanner: "Демо-портал — замените тестовые данные в data/vouchers.js перед публикацией.",
      step1t: "Сканируйте или введите", step1b: "Используйте QR-код с документа или введите номер ваучера.",
      step2t: "Смотрите статус", step2b: "Реестр отвечает сразу: действителен, отозван или просрочен.",
      step3t: "Сверьте данные", step3b: "Имя, паспорт и даты должны совпадать с документом.",
      navCheck: "Проверка",
      openAdmin: "Конструктор ваучеров",
    },
  };

  var lang = I18N[cfg.lang] ? cfg.lang : "en";

  /* Bilingual presentation: primary language + small English line under each
     label, the way consular / invitation documents are usually printed. */
  var bilingual = cfg.bilingual !== false && lang !== "en";

  function t(key) {
    var dict = I18N[lang] || I18N.en;
    return dict[key] != null ? dict[key] : I18N.en[key] != null ? I18N.en[key] : key;
  }

  /* Secondary (English) line, or "" when the page is already English. */
  function tAlt(key) {
    if (!bilingual) return "";
    return I18N.en[key] != null ? I18N.en[key] : "";
  }

  function tSub(key) {
    return bilingual ? tAlt(key) || t(key) : t(key);
  }

  /* -------------------------------------------------------------- helpers */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }

  function clean(v) { return String(v == null ? "" : v).trim(); }

  function normCode(v) { return clean(v).toUpperCase().replace(/[^A-Z0-9]/g, ""); }

  function dash(v) { return clean(v) || "\u2014"; }

  function fmtDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(clean(v));
    return m ? m[3] + "." + m[2] + "." + m[1] : dash(v);
  }

  function fmtStamp(v) {
    var s = clean(v);
    if (!s) return "\u2014";
    var d = new Date(s);
    if (isNaN(d.getTime())) return s;
    function p(n) { return String(n).padStart(2, "0"); }
    return d.getUTCFullYear() + "-" + p(d.getUTCMonth() + 1) + "-" + p(d.getUTCDate()) +
      " " + p(d.getUTCHours()) + ":" + p(d.getUTCMinutes()) + ":" + p(d.getUTCSeconds()) + " UTC";
  }

  function maskPassport(v) {
    var s = clean(v).replace(/\s+/g, "");
    if (!cfg.maskPassport) return dash(v);
    if (!s) return "\u2014";
    if (s.length <= 4) return s.replace(/.(?=.{1})/g, "\u2022");
    var keepEnd = Math.min(2, Math.floor((s.length - 2) / 2));
    var head = s.slice(0, 2);
    var tail = keepEnd > 0 ? s.slice(-keepEnd) : "";
    return head + new Array(Math.max(1, s.length - head.length - tail.length) + 1).join("\u2022") + tail;
  }

  function findRecord(code) {
    var target = normCode(code);
    if (!target) return null;
    for (var i = 0; i < records.length; i++) {
      if (normCode(records[i].code) === target) return records[i];
    }
    return null;
  }

  /* ---- D1 API ------------------------------------------------------- */

  /* Accept only a bare http(s) origin, e.g. https://example.com.
     This prevents a stray pasted password (or other text) in the admin API
     field from breaking every fetch with "Failed to fetch". */
  function validBase(v) {
    v = clean(v).replace(/\/+$/, "");
    if (!/^https?:\/\//i.test(v)) return "";
    try {
      var u = new URL(v);
      if (u.protocol !== "http:" && u.protocol !== "https:") return "";
      if (u.pathname !== "/" || u.search || u.hash || u.username || u.password) return "";
      var origin = u.origin.replace(/\/+$/, "");
      return v.toLowerCase() === origin.toLowerCase() ? origin : "";
    } catch (e) { return ""; }
  }

  function apiBase() {
    var v = validBase(cfg.apiBase);
    if (v) return v;
    if (/^https?:/i.test(location.origin)) return location.origin;
    return "";
  }

  function fetchRecord(code) {
    var target = normCode(code);
    if (!target) return Promise.resolve(null);
    if (cfg.useApi !== true) return Promise.resolve(findRecord(code));
    return fetch(apiBase() + "/api/check?code=" + encodeURIComponent(target), { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("API " + r.status);
        return r.json();
      })
      .then(function (j) { return j && j.found && j.record ? j.record : null; })
      .catch(function () { return findRecord(code); }); /* works offline too */
  }

  /* Company details are editable in admin, so load them from D1 before any
     page renders and merge into the config used by all render functions. */
  function applyCompany(c) {
    if (!c) return;
    if (c.brand) cfg.brand = c.brand;
    if (c.brandSub) cfg.brandSub = c.brandSub;
    if (c.operatorName) cfg.operatorName = c.operatorName;
    if (c.operatorLicence) cfg.operatorLicence = c.operatorLicence;
    if (c.operatorTaxId) cfg.operatorTaxId = c.operatorTaxId;
    if (typeof c.operatorContact === "string") cfg.operatorContact = c.operatorContact;
    if (typeof c.siteUrl === "string") cfg.siteUrl = c.siteUrl;
  }

  function loadCompany() {
    if (cfg.useApi !== true) return Promise.resolve();
    return fetch(apiBase() + "/api/company", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { applyCompany(j && j.company); })
      .catch(function () { /* keep the values from data/vouchers.js */ });
  }

  function verifyUrl(code) {
    var base = clean(cfg.siteUrl).replace(/\/+$/, "") || location.origin;
    var file = /\.html?$/i.test(base) ? base : base + "/verify.html";
    return file + "?code=" + encodeURIComponent(code);
  }

  function statusMeta(status) {
    if (status === "valid") return { cls: "valid", icon: "\u2713", title: t("statusValid"), sub: tSub("statusValidSub") };
    if (status === "expired") return { cls: "expired", icon: "!", title: t("statusExpired"), sub: tSub("statusExpiredSub") };
    if (status === "revoked") return { cls: "revoked", icon: "\u2715", title: t("statusRevoked"), sub: tSub("statusRevokedSub") };
    return { cls: "notfound", icon: "?", title: t("statusNotFound"), sub: tSub("statusNotFoundSub") };
  }

  /* ------------------------------------------------------------------ QR */

  function buildQr(text) {
    if (typeof qrcode !== "function") return null;
    var qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    return qr;
  }

  function qrSvg(text) {
    var qr = buildQr(text);
    if (!qr) return '<p class="qr-note">QR generator unavailable.</p>';
    return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }

  function qrCanvas(text, scale) {
    var qr = buildQr(text);
    if (!qr) return null;
    scale = scale || 8;
    var margin = 4;
    var n = qr.getModuleCount();
    var px = (n + margin * 2) * scale;
    var canvas = document.createElement("canvas");
    canvas.width = px;
    canvas.height = px;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = "#000000";
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        if (qr.isDark(y, x)) ctx.fillRect((x + margin) * scale, (y + margin) * scale, scale, scale);
      }
    }
    return canvas;
  }

  /* ---------------------------------------------------------- rendering */

  function row(labelKey, value, opts) {
    opts = opts || {};
    var alt = tAlt(labelKey);
    return "<div><dt>" + esc(t(labelKey)) + (alt ? "<span>" + esc(alt) + "</span>" : "") + "</dt><dd" +
      (opts.mono ? ' class="mono"' : "") + ">" + (opts.raw ? value : esc(dash(value))) + "</dd></div>";
  }

  function fingerprint(rec) {
    var canonical = JSON.stringify([
      rec.code, rec.status, rec.issuedAt || "",
      rec.holder || {}, rec.trip || {},
    ]);
    function fnv(str) {
      var h1 = 0x811c9dc5, h2 = 0x1000193;
      for (var i = 0; i < str.length; i++) {
        var c = str.charCodeAt(i);
        h1 = (h1 ^ c) * 0x01000193 >>> 0;
        h2 = (h2 + c * (i + 1)) >>> 0;
      }
      return (h1.toString(16) + h2.toString(16)).toUpperCase().padEnd(16, "0").slice(0, 16);
    }
    function group(h) { return h.replace(/(.{4})(?=.)/g, "$1-"); }
    return new Promise(function (resolve) {
      var subtle = window.crypto && window.crypto.subtle;
      if (!subtle || typeof TextEncoder === "undefined") return resolve(group(fnv(canonical)));
      subtle.digest("SHA-256", new TextEncoder().encode(canonical)).then(function (buf) {
        var bytes = Array.prototype.slice.call(new Uint8Array(buf)).slice(0, 8);
        var hex = bytes.map(function (b) { return b.toString(16).padStart(2, "0"); }).join("").toUpperCase();
        resolve(group(hex));
      }).catch(function () { resolve(group(fnv(canonical))); });
    });
  }

  /* Short display form used by the invitation-style verification page:
     "Single entry" -> "Single", etc. */
  function tripMultiplicity(v) {
    return clean(v).replace(/\s+entry$/i, "");
  }

  /* Invitation-style card: matches the layout of the issuer's reference page
     (header, status banner, 15 labelled rows, Russian/English footer). */
  function renderInvitationCard(rec, opts) {
    opts = opts || {};
    var meta = statusMeta(rec ? rec.status : "notfound");
    var h1Alt = tAlt("h1");

    var html = '<div class="verify-wrap"><article class="verify-card">';
    html += '<header class="verify-head"><h1>' + esc(t("h1")) +
      (h1Alt ? "<span>" + esc(h1Alt) + "</span>" : "") + "</h1></header>";
    html += '<div class="verify-status verify-status--' + esc(meta.cls) + '">' +
      "<strong>" + esc(meta.title) + "</strong>" +
      (meta.sub ? "<span>" + esc(meta.sub) + "</span>" : "") + "</div>";

    if (!rec) {
      html += '<div class="verify-form"><p style="margin:0 0 16px">' +
        esc(t("notFoundBody")) + "</p>" + lookupFormHtml(opts.code || "", true) + "</div>";
    } else {
      var H = rec.holder || {};
      var T = rec.trip || {};

      html += '<dl class="verify-rows">';
      html += row("lblVoucherNo", rec.code);
      html += row("lblIssuedBy", cfg.operatorName);
      html += row("lblLicence", cfg.operatorLicence);
      html += row("lblTaxId", cfg.operatorTaxId);
      html += row("lblSurname", H.surname);
      html += row("lblGiven", H.given);
      html += row("lblPassport", maskPassport(H.passport));
      html += row("lblDob", fmtDate(H.dob));
      html += row("lblGender", H.gender);
      html += row("lblNationality", H.nationality);
      html += row("lblMultiplicity", tripMultiplicity(T.multiplicity));
      html += row("lblEntry", fmtDate(T.entry));
      html += row("lblExit", fmtDate(T.exit));
      html += row("lblPurpose", T.purpose);
      html += row("lblStay", T.stay);
      if (clean(rec.note)) html += row("lblNote", rec.note);
      html += "</dl>";

      html += '<footer class="verify-foot"><p>' + esc(t("footText")) +
        '<br><span lang="en">' + esc(tAlt("footText") || t("footTextAlt")) + "</span></p>" +
        '<p class="verify-meta">' + esc(t("issuedInline")) + ": " + esc(fmtStamp(rec.issuedAt)) +
        "</p></footer>";
    }

    html += "</article></div>";
    return html;
  }

  /* Renders one voucher card. rec === null -> "not found" card. */
  function renderCard(rec, opts) {
    opts = opts || {};
    var meta = statusMeta(rec ? rec.status : "notfound");
    var url = rec ? verifyUrl(rec.code) : clean(cfg.siteUrl);

    var html = '<article class="card' + (opts.compact ? " preview-card" : "") + '">';

    html += '<div class="status status--' + meta.cls + '">' +
      '<div class="status-icon" aria-hidden="true">' + meta.icon + "</div>" +
      '<div class="status-text"><strong>' + esc(meta.title) + "</strong><span>" + esc(meta.sub) + "</span></div>" +
      "</div>";

    var h1Alt = tAlt("h1");
    html += '<div class="doc-head">' +
      '<p class="doc-org">' + esc(cfg.operatorName) + "</p>" +
      '<h1 class="doc-title">' + esc(t("h1")) +
      (h1Alt ? '<span class="doc-title-sub">' + esc(h1Alt) + "</span>"
             : '<span class="doc-title-sub">' + esc(t("docSub")) + "</span>") +
      "</h1></div>";

    if (!rec) {
      html += '<div class="form-body"><p style="margin:0 0 16px;color:var(--muted);font-size:14.5px">' +
        esc(t("notFoundBody")) + "</p>" + lookupFormHtml(opts.code || "", true) + "</div>";
    } else {
      var H = rec.holder || {};
      var T = rec.trip || {};

      html += '<dl class="rows">';
      html += row("lblVoucherNo", rec.code, { mono: true });
      html += row("lblIssuedBy", cfg.operatorName);
      html += row("lblLicence", cfg.operatorLicence);
      html += row("lblTaxId", cfg.operatorTaxId, { mono: true });
      html += row("lblSurname", H.surname);
      html += row("lblGiven", H.given);
      html += row("lblPassport", maskPassport(H.passport), { mono: true });
      html += row("lblDob", fmtDate(H.dob));
      html += row("lblGender", H.gender);
      html += row("lblNationality", H.nationality);
      html += row("lblMultiplicity", T.multiplicity);
      html += row("lblEntry", fmtDate(T.entry));
      html += row("lblExit", fmtDate(T.exit));
      html += row("lblPurpose", T.purpose);
      html += row("lblStay", T.stay);
      if (clean(rec.note)) html += row("lblNote", rec.note);
      html += "</dl>";

      if (cfg.showQr !== false) {
        var showQrText = cfg.showQrText !== false;
        html += '<div class="qr-block' + (showQrText ? "" : " qr-block--solo") + '">' +
          '<div class="qr-frame" aria-label="QR code" data-qr>' + qrSvg(url) + "</div>" +
          (showQrText
            ? '<div><p class="qr-note">' + esc(t("qrNote")) + "</p>" +
              '<div class="qr-url">' + esc(url) + "</div></div>"
            : "") +
          "</div>";
      }

      var footAlt = tAlt("footText");
      html += '<footer class="doc-foot">' +
        "<p>" + esc(t("footText")) +
        (footAlt ? '<br><span lang="en">' + esc(footAlt) + "</span>" : "") + "</p>" +
        '<p class="verify-meta">' + esc(t("issuedInline")) + (bilingual ? " / issued" : "") + ": " + esc(fmtStamp(rec.issuedAt)) + "</p>" +
        (cfg.showAuditLine === true
          ? '<div class="meta-row">' +
            '<span data-checked>' + esc(t("lblVerifiedAt")) + ": \u2014</span>" +
            '<span data-fp>' + esc(t("lblFingerprint")) + ": \u2014</span>" +
            "</div>"
          : "") +
        "</footer>";
    }

    html += "</article>";
    return html;
  }

  /* After inserting a card, fill live values (only when the optional
     audit line is enabled in the config). */
  function hydrateCard(container, rec) {
    if (!rec || cfg.showAuditLine !== true) return;
    var stamp = $("[data-checked]", container);
    if (stamp) {
      var now = new Date();
      var iso = now.toISOString().slice(0, 16).replace("T", " ") + " UTC";
      stamp.textContent = t("lblVerifiedAt") + ": " + iso;
    }
    fingerprint(rec).then(function (fp) {
      var node = $("[data-fp]", container);
      if (node) node.textContent = t("lblFingerprint") + ": " + fp;
    });
  }

  /* ------------------------------------------------------------- markup */

  function topbarHtml(active) {
    function link(href, label, key) {
      return '<a href="' + href + '"' + (active === key ? ' aria-current="page"' : "") + ">" + esc(label) + "</a>";
    }
    return '<header class="topbar no-print"><div class="topbar-inner">' +
      '<a class="brand" href="index.html">' +
      '<span class="brand-mark" aria-hidden="true">' +
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M12 2.5 4.5 5.5v6c0 4.7 3.2 8.8 7.5 10 4.3-1.2 7.5-5.3 7.5-10v-6L12 2.5Z"/><path d="m8.8 11.8 2.3 2.3 4.3-4.4"/></svg>' +
      "</span>" +
      '<span class="brand-name">' + esc(cfg.brand || "Verification portal") +
      '<span class="brand-sub">' + esc(cfg.brandSub || "") + "</span></span></a>" +
      '<nav class="topbar-links">' + link("index.html", t("navCheck"), "check") +
      ((active === "admin" || active === "company" || cfg.showAdminLink !== false) ? link("admin.html", t("openAdmin"), "admin") : "") +
      (active === "admin" || active === "company" ? link("company.html", "Company details", "company") : "") +
      "</nav></div></header>";
  }

  function lookupFormHtml(prefill, inline) {
    return '<form class="lookup" data-lookup novalidate>' +
      '<div class="field"><label for="code">' + esc(t("searchLabel")) + "</label>" +
      '<input id="code" name="code" type="text" class="code-input" autocomplete="off" spellcheck="false" ' +
      'placeholder="' + esc(t("searchPlaceholder")) + '" value="' + esc(prefill || "") + '">' +
      '<span class="hint">' + esc(t("searchHint")) + "</span></div>" +
      '<button class="btn btn--block" type="submit">' + esc(t("searchBtn")) + "</button>" +
      '<p class="alert" data-error hidden>' + esc(t("searchError")) + "</p>" +
      (inline ? "" : "") +
      "</form>";
  }

  function demoNoticeHtml() {
    if (!cfg.showDemoNotice) return "";
    return '<p class="no-print" style="margin:0 0 16px;padding:11px 14px;border:1px solid var(--warn-line);' +
      'background:var(--warn-bg);color:var(--warn);border-radius:10px;font-size:13px">' +
      esc(t("demoBanner")) + "</p>";
  }

  /* ----------------------------------------------------------- page: home */

  function initHome() {
    var app = $("#app");
    document.title = t("searchTitle");
    app.innerHTML = demoNoticeHtml() +
      '<section class="card">' +
      '<div class="hero"><h1>' + esc(t("searchTitle")) + "</h1><p>" + esc(t("searchLead")) + "</p>" +
      lookupFormHtml(new URLSearchParams(location.search).get("code") || "", false) +
      "</div></section>" +
      '<div class="steps">' +
      '<div class="step"><div class="step-num">1</div><h3>' + esc(t("step1t")) + "</h3><p>" + esc(t("step1b")) + "</p></div>" +
      '<div class="step"><div class="step-num">2</div><h3>' + esc(t("step2t")) + "</h3><p>" + esc(t("step2b")) + "</p></div>" +
      '<div class="step"><div class="step-num">3</div><h3>' + esc(t("step3t")) + "</h3><p>" + esc(t("step3b")) + "</p></div>" +
      "</div>";

    wireLookup(app, function (code) {
      location.href = "verify.html?code=" + encodeURIComponent(code);
    });
  }

  function wireLookup(root, onCode) {
    var form = $("[data-lookup]", root);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = $("input[name=code]", form);
      var err = $("[data-error]", form);
      var code = clean(input.value);
      if (!normCode(code)) {
        if (err) err.hidden = false;
        input.focus();
        return;
      }
      if (err) err.hidden = true;
      onCode(code.toUpperCase());
    });
  }

  /* --------------------------------------------------------- page: verify */

  function initVerify() {
    var app = $("#app");
    var code = new URLSearchParams(location.search).get("code") || "";

    if (!clean(code)) {
      app.innerHTML = demoNoticeHtml() +
        '<section class="card"><div class="hero"><h1>' + esc(t("searchTitle")) + "</h1><p>" +
        esc(t("searchLead")) + "</p>" + lookupFormHtml("", false) + "</div></section>";
      wireLookup(app, function (c) {
        location.href = "verify.html?code=" + encodeURIComponent(c);
      });
      return;
    }

    fetchRecord(code).then(function (rec) {
      app.innerHTML = demoNoticeHtml() + renderInvitationCard(rec, { code: clean(code) });

      if (rec) {
        document.title = rec.code + " \u00b7 " + t("h1");
        hydrateCard(app, rec);
      } else {
        document.title = t("statusNotFound") + " \u00b7 " + t("h1");
        wireLookup(app, function (c) {
          location.href = "verify.html?code=" + encodeURIComponent(c);
        });
      }

      if (cfg.showActions === true) {
        var actions = document.createElement("div");
        actions.className = "btn-row no-print";
        actions.style.marginTop = "18px";
        actions.innerHTML = '<a class="btn btn--ghost" href="index.html">' + esc(t("backToLookup")) + "</a>" +
          (rec ? '<button class="btn btn--ghost" type="button" data-print>' + esc(t("printBtn")) + "</button>" : "");
        app.appendChild(actions);
        var printBtn = $("[data-print]", actions);
        if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
      }
    });
  }

  /* ---------------------------------------------------------- page: admin */

  var ADMIN_FIELDS = [
    {
      legend: "Voucher",
      items: [
        { key: "code", label: "Voucher number", placeholder: "GV-7K4M-9XQ2", upper: true, half: true },
        { key: "status", label: "Status", type: "select", options: ["valid", "revoked", "expired"], half: true },
        { key: "issuedAt", label: "Issued (UTC)", type: "datetime-local" },
      ],
    },
    {
      legend: "Traveller",
      items: [
        { key: "surname", label: "Surname", upper: true, half: true },
        { key: "given", label: "Given name", upper: true, half: true },
        { key: "passport", label: "Passport number", half: true },
        { key: "dob", label: "Date of birth", type: "date", half: true },
        { key: "gender", label: "Gender", type: "select", options: ["M", "F", "X"], half: true },
        { key: "nationality", label: "Nationality", half: true },
      ],
    },
    {
      legend: "Trip",
      items: [
        { key: "multiplicity", label: "Entry type", type: "select", options: ["Single entry", "Double entry", "Multiple entry"], half: true },
        { key: "purpose", label: "Purpose of trip", half: true },
        { key: "entry", label: "Planned entry", type: "date", half: true },
        { key: "exit", label: "Planned exit", type: "date", half: true },
        { key: "stay", label: "Accommodation" },
        { key: "note", label: "Internal remark (optional)", type: "textarea" },
      ],
    },
  ];

  function fieldHtml(f) {
    var id = "f-" + f.key;
    var label = '<label for="' + id + '">' + esc(f.label) + "</label>";
    var input;
    if (f.type === "select") {
      input = '<select id="' + id + '" name="' + f.key + '">' +
        f.options.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join("") +
        "</select>";
    } else if (f.type === "textarea") {
      input = '<textarea id="' + id + '" name="' + f.key + '" rows="2" style="min-height:64px;font-family:inherit;font-size:14px"></textarea>';
    } else {
      input = '<input id="' + id + '" name="' + f.key + '" type="' + (f.type || "text") + '"' +
        (f.placeholder ? ' placeholder="' + esc(f.placeholder) + '"' : "") +
        (f.upper ? ' style="text-transform:uppercase"' : "") + ">";
    }
    return '<div class="field">' + label + input + "</div>";
  }

  /* Connection panel shown above the builder on admin.html. */
  function adminPanelHtml() {
    return '<section class="card admin-sync no-print">' +
      '<div class="doc-head"><h1 class="doc-title">Database access' +
      '<span class="doc-title-sub">Publish records to Cloudflare D1</span></h1></div>' +
      '<div class="form-body">' +
      '<div class="grid-2">' +
      '<div class="field"><label for="vc-base">Admin API address (automatic)</label>' +
      '<input id="vc-base" type="url" placeholder="https://vouche.pages.dev" autocomplete="off" spellcheck="false"></div>' +
      '<div class="field"><label for="vc-pass">Admin password</label>' +
      '<input id="vc-pass" type="password" autocomplete="current-password"></div>' +
      "</div>" +
      '<div class="btn-row">' +
      '<button class="btn" type="button" data-c-login>Log in</button>' +
      '<button class="btn btn--ghost" type="button" data-c-new>New voucher</button>' +
      '<button class="btn btn--ghost" type="button" data-c-list>Load records</button>' +
      '<button class="btn btn--ghost" type="button" data-c-save>Publish this voucher</button>' +
      '<button class="btn btn--ghost" type="button" data-c-delete>Delete this voucher</button>' +
      '<a class="btn btn--ghost" href="company.html">Company details</a>' +
      "</div>" +
      '<p class="hint" data-c-msg style="margin:10px 0 0"></p>' +
      '<div data-c-rows style="margin-top:12px"></div>' +
      "</div></section>";
  }

  function initAdmin() {
    var app = $("#app");
    var form = '<form data-builder><div class="grid-2">';
    ADMIN_FIELDS.forEach(function (group) {
      form += '<fieldset style="grid-column:1/-1"><legend>' + esc(group.legend) + "</legend>";
      form += '<div class="grid-2">';
      group.items.forEach(function (f) {
        form += '<div' + (f.half || f.type === "textarea" ? "" : ' style="grid-column:1/-1"') + ">" + fieldHtml(f) + "</div>";
      });
      form += "</div></fieldset>";
    });
    form += "</div></form>";

    app.innerHTML = demoNoticeHtml() + adminPanelHtml() +
      '<section class="card"><div class="doc-head"><h1 class="doc-title">Voucher builder' +
      '<span class="doc-title-sub">Live preview \u2014 publish with the button above</span></h1></div>' +
      '<div class="form-body">' +
      '<p style="margin:0 0 18px;color:var(--muted);font-size:13.5px">Fill the fields and use <strong>Publish this voucher</strong> ' +
      "in the panel above to save it to the database. The QR code below points to the live verification page.</p>" +
      '<div class="split"><div class="no-print">' + form +
      '<div class="btn-row"><button class="btn" type="button" data-json-copy>Copy record JSON</button>' +
      '<button class="btn btn--ghost" type="button" data-json-download>Download JSON</button>' +
      '<button class="btn btn--ghost" type="button" data-qr-download>Download QR (SVG)</button>' +
      '<button class="btn btn--ghost" type="button" data-qr-png>Download QR (PNG)</button>' +
      '<button class="btn btn--ghost" type="button" data-print>Print voucher</button></div></div>' +
      '<div class="sticky" data-preview></div></div>' +
      "</div></section>";

    var builder = $("[data-builder]", app);
    var preview = $("[data-preview]", app);

    function readForm() {
      var data = {};
      $$("input, select, textarea", builder).forEach(function (el) { data[el.name] = clean(el.value); });
      return data;
    }

    function toRecord(d) {
      var issued = d.issuedAt ? new Date(d.issuedAt) : new Date();
      var iso = isNaN(issued.getTime()) ? new Date().toISOString() : issued.toISOString();
      return {
        code: d.code ? d.code.toUpperCase() : "",
        status: d.status || "valid",
        issuedAt: iso.replace(/\.\d{3}Z$/, "Z"),
        holder: {
          surname: d.surname || "",
          given: d.given || "",
          passport: d.passport || "",
          dob: d.dob || "",
          gender: d.gender || "",
          nationality: d.nationality || "",
        },
        trip: {
          multiplicity: d.multiplicity || "",
          entry: d.entry || "",
          exit: d.exit || "",
          purpose: d.purpose || "",
          stay: d.stay || "",
        },
        note: d.note || "",
      };
    }

    function refresh() {
      var rec = toRecord(readForm());
      preview.innerHTML = rec.code
        ? renderCard(rec, { compact: true })
        : '<div class="card"><div class="form-body"><p style="margin:0;color:var(--muted);font-size:13.5px">' +
          "Enter a voucher number to preview the verification page.</p></div></div>";
      if (rec.code) hydrateCard(preview, rec);
      return rec;
    }

    function toast(msg) {
      var el = document.createElement("div");
      el.className = "toast";
      el.textContent = msg;
      document.body.appendChild(el);
      requestAnimationFrame(function () { el.classList.add("is-on"); });
      setTimeout(function () {
        el.classList.remove("is-on");
        setTimeout(function () { el.remove(); }, 220);
      }, 1600);
    }

    function download(name, mime, content) {
      var blob = new Blob([content], { type: mime });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    builder.addEventListener("input", refresh);
    builder.addEventListener("change", refresh);

    $$("[data-json-copy]", app).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rec = refresh();
        if (!rec.code) return toast("Add a voucher number first");
        var text = JSON.stringify(rec, null, 2) + ",";
        (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
          .then(function () { toast("Record copied"); })
          .catch(function () {
            var ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
            toast("Record copied");
          });
      });
    });

    $$("[data-json-download]", app).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rec = refresh();
        if (!rec.code) return toast("Add a voucher number first");
        download((rec.code || "voucher") + ".json", "application/json", JSON.stringify(rec, null, 2));
      });
    });

    $$("[data-qr-download]", app).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rec = refresh();
        if (!rec.code) return toast("Add a voucher number first");
        download((rec.code || "voucher") + "-qr.svg", "image/svg+xml", qrSvg(verifyUrl(rec.code)));
      });
    });

    $$("[data-qr-png]", app).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rec = refresh();
        if (!rec.code) return toast("Add a voucher number first");
        var canvas = qrCanvas(verifyUrl(rec.code), 12);
        if (!canvas) return toast("QR generator unavailable");
        canvas.toBlob(function (blob) {
          if (!blob) return;
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = rec.code + "-qr.png";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        }, "image/png");
      });
    });

    $$("[data-print]", app).forEach(function (btn) {
      btn.addEventListener("click", function () { window.print(); });
    });

    /* Fill the builder form from a record returned by the API.
       Only an explicit "Edit" click marks a record as being edited; a new
       voucher is never linked to an existing one, so publishing can never
       delete another voucher. */
    var editingCode = "";
    function fillForm(rec, forEdit) {
      if (!rec) return;
      var flat = {
        code: rec.code,
        status: rec.status,
        issuedAt: (rec.issuedAt || "").slice(0, 16),
        surname: rec.holder && rec.holder.surname,
        given: rec.holder && rec.holder.given,
        passport: rec.holder && rec.holder.passport,
        dob: rec.holder && rec.holder.dob,
        gender: rec.holder && rec.holder.gender,
        nationality: rec.holder && rec.holder.nationality,
        multiplicity: rec.trip && rec.trip.multiplicity,
        purpose: rec.trip && rec.trip.purpose,
        entry: rec.trip && rec.trip.entry,
        exit: rec.trip && rec.trip.exit,
        stay: rec.trip && rec.trip.stay,
        note: rec.note || "",
      };
      $$("input, select, textarea", builder).forEach(function (el) {
        if (flat[el.name] != null) el.value = String(flat[el.name]);
      });
      editingCode = forEdit ? (flat.code || "") : "";
      refresh();
    }

    /* Start a blank voucher without touching any saved record. */
    function resetForm() {
      $$("input, select, textarea", builder).forEach(function (el) {
        if (el.tagName === "SELECT") el.selectedIndex = 0;
        else el.value = "";
      });
      editingCode = "";
      refresh();
    }

    /* ---- database panel wiring ---- */
    var baseInput = $("#vc-base", app);
    var passInput = $("#vc-pass", app);
    var msg = $("[data-c-msg]", app);
    var rowsBox = $("[data-c-rows]", app);
    var token = sessionStorage.getItem("vc_token") || "";
    /* Always talk to the current site's own API. A previously saved value
       could contain a stray pasted password and break every request. */
    if (localStorage.getItem("vc_base")) localStorage.removeItem("vc_base");
    baseInput.value = apiBase();
    baseInput.readOnly = true;

    function say(text, bad) {
      msg.textContent = text || "";
      msg.style.color = bad ? "#b3261e" : "var(--muted)";
    }
    function base() {
      return apiBase();
    }
    function rememberBase() {
      /* The API address is automatic; nothing to remember. */
    }
    function call(path, opts) {
      opts = opts || {};
      var headers = { "Content-Type": "application/json" };
      if (token) headers.Authorization = "Bearer " + token;
      return fetch(base() + path, Object.assign({ headers: headers, cache: "no-store" }, opts))
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok || j.ok === false) throw new Error(j.error || ("HTTP " + r.status));
            return j;
          });
        });
    }

    $("[data-c-login]", app).addEventListener("click", function () {
      rememberBase();
      if (!passInput.value) return say("Enter the admin password first.", true);
      call("/api/admin?action=login", {
        method: "POST",
        body: JSON.stringify({ password: passInput.value }),
      }).then(function (j) {
        token = j.token;
        sessionStorage.setItem("vc_token", token);
        passInput.value = "";
        say("Logged in. The session lasts " + j.hours + " hours.");
      }).catch(function (e) { say(e.message, true); });
    });

    $("[data-c-new]", app).addEventListener("click", function () {
      resetForm();
      say("New voucher form ready. Enter a new number and publish - saved vouchers are kept.");
    });

    $("[data-c-list]", app).addEventListener("click", function () {
      rememberBase();
      call("/api/admin?action=list").then(function (j) {
        var items = j.records || [];
        if (!items.length) {
          rowsBox.innerHTML = "";
          return say("Database is empty. Publish a voucher to add the first record.");
        }
        rowsBox.innerHTML = '<div class="admin-recs">' + items.map(function (r) {
          return '<div class="admin-rec"><span class="mono">' + esc(r.code) + "</span>" +
            '<span class="rec-status rec-status--' + esc(r.status) + '">' + esc(r.status) + "</span>" +
            '<span class="rec-name">' + esc((r.holder && r.holder.surname) || "") + " " + esc((r.holder && r.holder.given) || "") + "</span>" +
            '<button class="btn btn--ghost" type="button" data-c-edit="' + esc(r.code) + '">Edit</button></div>';
        }).join("") + "</div>";
        say("Loaded " + items.length + " record(s). Click Edit to load one into the form.");
        $$("[data-c-edit]", rowsBox).forEach(function (btn) {
          btn.addEventListener("click", function () {
            var found = null;
            items.forEach(function (r) {
              if (normCode(r.code) === normCode(btn.getAttribute("data-c-edit"))) found = r;
            });
            fillForm(found, true);
            say("Editing " + (found ? found.code : "") + ". Publish to save changes.");
          });
        });
      }).catch(function (e) { say(e.message, true); });
    });

    $("[data-c-save]", app).addEventListener("click", function () {
      rememberBase();
      var rec = refresh();
      if (!rec.code) return say("Enter a voucher number first.", true);
      /* Only send oldCode when the user loaded a record with Edit and then
         changed its number. Creating a new voucher sends no old code at all. */
      var oldCode = editingCode && normCode(editingCode) !== normCode(rec.code) ? editingCode : "";
      call("/api/admin?action=save", {
        method: "POST",
        body: JSON.stringify({ record: rec, oldCode: oldCode, rename: !!oldCode }),
      }).then(function (j) {
        /* Back to create mode: the next publish is a new record and cannot
           remove the one we just saved. */
        editingCode = "";
        say("Published " + j.code + ". It can now be verified online. Saved vouchers were not changed.");
      }).catch(function (e) { say(e.message, true); });
    });

    $("[data-c-delete]", app).addEventListener("click", function () {
      rememberBase();
      var rec = refresh();
      if (!rec.code) return say("Enter a voucher number first.", true);
      if (!window.confirm("Delete " + rec.code + " from the register?")) return;
      call("/api/admin?action=delete", {
        method: "POST",
        body: JSON.stringify({ code: rec.code }),
      }).then(function (j) {
        if (normCode(editingCode) === normCode(j.code)) editingCode = "";
        say("Deleted " + j.code + ".");
      }).catch(function (e) { say(e.message, true); });
    });

    /* Start with an empty new-voucher form instead of pre-loading a demo
       record, so the first publish is always clean. */
    resetForm();
  }

  /* --------------------------------------------------------- page: company */

  function companyPanelHtml() {
    return '<section class="card admin-sync no-print">' +
      '<div class="doc-head"><h1 class="doc-title">Company details' +
      '<span class="doc-title-sub">Edit the details shown on every verification page</span></h1></div>' +
      '<div class="form-body">' +
      '<div class="grid-2">' +
      '<div class="field"><label for="co-brand">Organisation name (header)</label>' +
      '<input id="co-brand" type="text" spellcheck="false"></div>' +
      '<div class="field"><label for="co-sub">Header subtitle</label>' +
      '<input id="co-sub" type="text" spellcheck="false"></div>' +
      '<div class="field"><label for="co-name">Inviting organisation (on the card)</label>' +
      '<input id="co-name" type="text" spellcheck="false"></div>' +
      '<div class="field"><label for="co-licence">Register number (RTO)</label>' +
      '<input id="co-licence" type="text" spellcheck="false"></div>' +
      '<div class="field"><label for="co-tax">Tax ID (INN)</label>' +
      '<input id="co-tax" type="text" spellcheck="false"></div>' +
      '<div class="field"><label for="co-contact">Contact email</label>' +
      '<input id="co-contact" type="text" spellcheck="false"></div>' +
      '<div class="field"><label for="co-url">Public domain / site URL</label>' +
      '<input id="co-url" type="url" placeholder="https://check.yourcompany.com" spellcheck="false">' +
      '<span class="hint">Used for QR links. Leave empty to use the site address automatically.</span></div>' +
      "</div>" +
      '<div class="btn-row">' +
      '<button class="btn" type="button" data-co-save>Save company details</button>' +
      '<button class="btn btn--ghost" type="button" data-co-load>Reload from database</button>' +
      "</div>" +
      '<p class="hint" data-co-msg style="margin:10px 0 0"></p>' +
      '<div style="margin-top:18px;border-top:1px solid var(--line);padding-top:16px">' +
      '<div class="grid-2">' +
      '<div class="field"><label for="co-base">Admin API address (automatic)</label>' +
      '<input id="co-base" type="url" placeholder="https://vouche-verification.pages.dev" autocomplete="off" spellcheck="false"></div>' +
      '<div class="field"><label for="co-pass">Admin password</label>' +
      '<input id="co-pass" type="password" autocomplete="current-password"></div>' +
      "</div>" +
      '<div class="btn-row">' +
      '<button class="btn btn--ghost" type="button" data-co-login>Log in</button>' +
      '<a class="btn btn--ghost" href="admin.html">Voucher admin</a>' +
      "</div></div>" +
      "</div></section>";
  }

  function initCompany() {
    var app = $("#app");
    app.innerHTML = companyPanelHtml();

    var baseInput = $("#co-base", app);
    var passInput = $("#co-pass", app);
    var msg = $("[data-co-msg]", app);
    var token = sessionStorage.getItem("vc_token") || "";
    /* Always talk to the current site's own API. A previously saved value
       could contain a stray pasted password and break every request. */
    if (localStorage.getItem("vc_base")) localStorage.removeItem("vc_base");
    baseInput.value = apiBase();
    baseInput.readOnly = true;

    var fields = {
      brand: $("#co-brand", app),
      brandSub: $("#co-sub", app),
      operatorName: $("#co-name", app),
      operatorLicence: $("#co-licence", app),
      operatorTaxId: $("#co-tax", app),
      operatorContact: $("#co-contact", app),
      siteUrl: $("#co-url", app),
    };

    function say(text, bad) {
      msg.textContent = text || "";
      msg.style.color = bad ? "#b3261e" : "var(--muted)";
    }
    function base() {
      return apiBase();
    }
    function rememberBase() {
      /* The API address is automatic; nothing to remember. */
    }
    function setFields(c) {
      Object.keys(fields).forEach(function (k) {
        if (c[k] != null) fields[k].value = String(c[k]);
      });
    }
    function getFields() {
      var out = {};
      Object.keys(fields).forEach(function (k) { out[k] = clean(fields[k].value); });
      return out;
    }
    function fillFromCfg() {
      setFields({
        brand: cfg.brand,
        brandSub: cfg.brandSub,
        operatorName: cfg.operatorName,
        operatorLicence: cfg.operatorLicence,
        operatorTaxId: cfg.operatorTaxId,
        operatorContact: cfg.operatorContact,
        siteUrl: cfg.siteUrl,
      });
    }
    function call(path, opts) {
      opts = opts || {};
      var headers = { "Content-Type": "application/json" };
      if (token) headers.Authorization = "Bearer " + token;
      return fetch(base() + path, Object.assign({ headers: headers, cache: "no-store" }, opts))
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok || j.ok === false) throw new Error(j.error || ("HTTP " + r.status));
            return j;
          });
        });
    }
    function reload() {
      say("Loading current details...");
      return fetch(base() + "/api/company", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (j) {
          if (j && j.company) {
            setFields(j.company);
            applyCompany(j.company);
            say("Loaded. Edit the fields and click Save company details.");
          } else {
            fillFromCfg();
            say("No saved details yet - fill the form and click Save company details.");
          }
        })
        .catch(function (e) {
          fillFromCfg();
          say("Could not reach the database; showing current site values. " + e.message, true);
        });
    }

    $("[data-co-login]", app).addEventListener("click", function () {
      rememberBase();
      if (!passInput.value) return say("Enter the admin password first.", true);
      call("/api/admin?action=login", {
        method: "POST",
        body: JSON.stringify({ password: passInput.value }),
      }).then(function (j) {
        token = j.token;
        sessionStorage.setItem("vc_token", token);
        passInput.value = "";
        say("Logged in. You can now save details.");
      }).catch(function (e) { say(e.message, true); });
    });

    $("[data-co-load]", app).addEventListener("click", function () {
      rememberBase();
      reload();
    });

    $("[data-co-save]", app).addEventListener("click", function () {
      rememberBase();
      var company = getFields();
      if (!company.brand && !company.operatorName) {
        return say("Enter at least the organisation name.", true);
      }
      call("/api/admin?action=company-save", {
        method: "POST",
        body: JSON.stringify({ company: company }),
      }).then(function () {
        applyCompany(company);
        say("Saved. All verification pages now show the new details.");
      }).catch(function (e) { say(e.message, true); });
    });

    reload();
  }

  /* ------------------------------------------------------------------ boot */

  function boot() {
    var page = document.body.getAttribute("data-page");
    document.documentElement.lang = lang;

    loadCompany().then(function () {
      var bar = $("[data-topbar]");
      var showBar = page === "admin" || page === "company" || cfg.showTopbar === true;
      if (bar) {
        if (showBar) bar.outerHTML = topbarHtml(page === "admin" || page === "company" ? page : "check");
        else bar.remove();
      }

      if (typeof qrcode !== "function") {
        console.warn("[portal] qrcode.js missing - QR codes will not render.");
      }

      if (page === "home") initHome();
      else if (page === "verify") initVerify();
      else if (page === "admin") initAdmin();
      else if (page === "company") initCompany();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
