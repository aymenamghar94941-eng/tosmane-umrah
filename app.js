/* ==========================================================================
   توسمان سفر | TOSMANE VOYAGES — Offer Manager, FB/IG Poster & Canvas
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "tousman_umrah_packages_v1";
  const PHONE_KEY = "tousman_agency_phone_v1";
  const LANG_KEY = "tousman_lang_v1";

  const I18N = {
    ar: {
      pageTitle: "توسمان سفر | باقات رمضان للعمرة المباركة",
      brandName: "توسمان سفر",
      navPackages: "الباقات",
      navBuilder: "صمّم رحلتك",
      navJourney: "مسار الرحلة",
      navFaq: "أسئلة شائعة",
      navAddOffer: "+ عرض عمرة",
      navBookNow: "احجز الآن",
      heroBadge: "توسمان سفر • موسم رمضان 1447 هـ — الأماكن محدودة",
      heroTitle: 'عِش روحانية <span class="gold-shimmer">رمضان في الحرمين</span> مع توسمان سفر',
      heroSubtitle:
        "باقات عمرة متكاملة بإطلالات مباشرة على الكعبة المشرفة والمسجد النبوي، رحلات طيران مباشرة، وتأشيرة سريعة مع مرافقة دينية وإدارية على مدار الساعة لتتفرغ للعبادة والطمأنينة.",
      heroCtaPrimary: "استكشف باقات رمضان",
      heroCtaSecondary: "صمّم باقتك الخاصة",
      featuredTag: "العرض الأكثر طلباً",
      featuredTitle: "باقة العشر الأواخر الملكية",
      featuredDesc: "إقامة 5 نجوم في أبراج الساعة + إفطار وسحور مفتوح + نقل خاص VIP",
      startingFrom: "ابتداءً من",
      bookSeat: "احجز مقعدك",
      pkgKicker: "عروض توسمان سفر — رمضان والمواسم",
      pkgTitle: "اختر الباقة أو أنشئ عرضك الخاص للنشر",
      pkgSubtitle:
        "أسعار شفافة تشمل التأشيرة، الطيران، السكن الفندقي، مع إمكانية إضافة عروض عمرة مخصصة وتجهيزها للنشر في فيسبوك وإنستغرام.",
      studioTag: "إدارة العروض والنشر",
      studioDesc: "أضف عروض عمرة جديدة وحوّلها لمنشور وصورة جاهزة لفيسبوك وإنستغرام بضغطة زر",
      agencyPhoneLabel: "رقم الوكالة:",
      addOfferBtn: "+ أضف عرض عمرة جديد",
      resetOffersBtn: "استعادة الافتراضي",
      filterAll: "جميع العروض",
      filterRamadan: "عروض رمضان",
      filterVip: "VIP الملكية",
      filterLast10: "العشر الأواخر",
      filterSeasonal: "عمرة خارج رمضان",
      filterFamily: "العائلية والاقتصادية",
      socialTag: "استوديو فيسبوك وإنستغرام — توسمان سفر",
      socialTitle: "تجهيز العرض للنشر على السوشيال ميديا",
      socialDesc: "حمّل بوستر عالي الدقة وانسخ النص الاحترافي ورابط العرض المباشر.",
      footerBrand: "توسمان سفر — TOSMANE VOYAGES",
      footerDesc: "رحلات عمرة وسياحة منظمة بأعلى معايير الراحة والمرافقة.",
      footerHours: "خدمة العملاء: يومياً 09:00 – 22:00",
      footerCities: "مكة المكرمة • المدينة المنورة",
    },
    fr: {
      pageTitle: "TOSMANE VOYAGES | Omra Ramadan & Séjours Spirituels",
      brandName: "TOSMANE VOYAGES",
      navPackages: "Forfaits",
      navBuilder: "Sur mesure",
      navJourney: "Parcours",
      navFaq: "FAQ",
      navAddOffer: "+ Offre Omra",
      navBookNow: "Réserver",
      heroBadge: "TOSMANE VOYAGES • Saison Ramadan 1447H — Places limitées",
      heroTitle: 'Vivez la spiritualité du <span class="gold-shimmer">Ramadan à La Mecque</span> avec TOSMANE VOYAGES',
      heroSubtitle:
        "Forfaits Omra tout compris avec hôtels face au Haram, vols directs, visa rapide et accompagnement religieux et logistique 24h/24 pour une sérénité totale.",
      heroCtaPrimary: "Découvrir les forfaits",
      heroCtaSecondary: "Créer mon devis",
      featuredTag: "Le plus demandé",
      featuredTitle: "Forfait Royal — 10 Derniers Jours",
      featuredDesc: "Hôtel 5★ Clock Tower + Iftar & Suhoor buffet + Transfert VIP",
      startingFrom: "À partir de",
      bookSeat: "Réserver",
      pkgKicker: "Offres TOSMANE VOYAGES — Ramadan & Saisons",
      pkgTitle: "Choisissez votre forfait ou créez une offre à publier",
      pkgSubtitle:
        "Tarifs transparents incluant visa, vol et hébergement, avec studio intégré pour publier vos offres sur Facebook & Instagram.",
      studioTag: "Gestion & Publication",
      studioDesc: "Ajoutez vos offres Omra et générez visuel + texte prêts pour Facebook & Instagram",
      agencyPhoneLabel: "Tél. Agence :",
      addOfferBtn: "+ Ajouter une offre",
      resetOffersBtn: "Réinitialiser",
      filterAll: "Toutes les offres",
      filterRamadan: "Ramadan",
      filterVip: "VIP Royal",
      filterLast10: "10 Derniers Jours",
      filterSeasonal: "Hors Ramadan",
      filterFamily: "Famille & Éco",
      socialTag: "Studio Facebook & Instagram — TOSMANE VOYAGES",
      socialTitle: "Préparer l'offre pour les réseaux sociaux",
      socialDesc: "Téléchargez l'affiche HD et copiez le texte et le lien direct de l'offre.",
      footerBrand: "TOSMANE VOYAGES — توسمان سفر",
      footerDesc: "Voyages Omra & tourisme organisés avec excellence et sérénité.",
      footerHours: "Service client : Tous les jours 09:00 – 22:00",
      footerCities: "La Mecque • Médine",
    },
  };

  let activeLang = "ar";
  try {
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "ar" || savedLang === "fr") activeLang = savedLang;
  } catch {
    // Ignore
  }

  const logoImage = new Image();
  logoImage.src = "assets/tosmane-logo.jpg";
  logoImage.addEventListener("load", () => {
    if (activeSocialPkg) drawPoster(activeSocialPkg, activePosterFormat);
  });

  const CURRENCIES = {
    DZD: { symbol: "دج", rate: 1 },
    SAR: { symbol: "ر.س", rate: 0.028 },
    USD: { symbol: "$", rate: 0.0074 },
  };

  const DEFAULT_PACKAGES = [
    {
      id: "pkg-huda",
      title: "باقة الهدى الرمضانية",
      tier: "أول رمضان",
      category: "ramadan family",
      duration: "15 يوماً",
      hotel: "فندق 4 نجوم — 450 متر عن ساحة الحرم المكي",
      priceDzd: 198000,
      roomNote: "/ للشخص (غرفة رباعية)",
      featured: false,
      features: [
        "تأشيرة العمرة الإلكترونية + التأمين الطبي",
        "طيران مباشر ذهاباً وإياباً مع حقيبة 30 كغ",
        "4 ليالٍ بالمدينة المنورة + مزارات تاريخية",
        "وجبة إفطار رمضانية يومياً",
      ],
    },
    {
      id: "pkg-safwa",
      title: "باقة الصفوة الذهبية",
      tier: "العشر الأواخر",
      category: "ramadan vip last10",
      duration: "15 يوماً",
      hotel: "فندق 5 نجوم — 120 متر عن باب الملك عبدالعزيز",
      priceDzd: 289000,
      roomNote: "/ للشخص (غرفة ثلاثية)",
      featured: true,
      features: [
        "إقامة فاخرة قريبة جداً من صحن المطاف",
        "إفطار وسحور بوفيه مفتوح طيلة الإقامة",
        "الانتقال عبر قطار الحرمين السريع",
        "مرافق ديني وخدمات غسيل ملابس مجانية",
      ],
    },
    {
      id: "pkg-kings",
      title: "باقة الملوك — أبراج الساعة",
      tier: "ملكية VIP",
      category: "ramadan vip last10",
      duration: "12 يوماً",
      hotel: "إطلالة بانورامية مباشرة على الكعبة المشرفة",
      priceDzd: 395000,
      roomNote: "/ للشخص (غرفة ثنائية)",
      featured: false,
      features: [
        "أجنحة فندقية فاخرة مطلة مباشرة على الحرم",
        "توصيل خاص بسيارات VIP من وإلى المطار",
        "إصدار فوري للتأشيرة وحجز الروضة الشريفة",
        "بوفيه عالمي مفتوح للإفطار والسحور",
      ],
    },
    {
      id: "pkg-baraka",
      title: "باقة البركة — رمضان الكامل",
      tier: "الشهر كامل",
      category: "ramadan family",
      duration: "30 يوماً",
      hotel: "فندق 4 نجوم بلاس — 300 متر عن الحرم + نقل متواصل",
      priceDzd: 325000,
      roomNote: "/ للشخص (غرفة رباعية)",
      featured: false,
      features: [
        "قضاء شهر رمضان كاملاً وعيد الفطر بالحرمين",
        "7 ليالٍ بالمدينة المنورة قرب المسجد النبوي",
        "خصم خاص للعائلات والمجموعات فوق 4 أفراد",
        "هدايا للمعتمر (حقيبة، إحرام، وزمزم 5 لتر)",
      ],
    },
    {
      id: "pkg-shawwal",
      title: "عمرة شوال المباركة",
      tier: "بعد رمضان",
      category: "seasonal family",
      duration: "15 يوماً",
      hotel: "فندق 4 نجوم — 350 متر عن ساحة الحرم المكي",
      priceDzd: 175000,
      roomNote: "/ للشخص (غرفة رباعية)",
      featured: false,
      features: [
        "تأشيرة العمرة + طيران مباشر ذهاباً وإياباً",
        "5 ليالٍ بالمدينة المنورة قرب المسجد النبوي",
        "برنامج مزارات متكامل مع مرشد ديني مرافق",
        "أسعار مخفضة للعائلات والمجموعات",
      ],
    },
  ];

  let activeCurrency = "DZD";
  let activeFilter = "all";
  let packages = loadPackages();
  let activeSocialPkg = null;
  let activePosterFormat = "square";

  function loadPackages() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_PACKAGES);
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : structuredClone(DEFAULT_PACKAGES);
    } catch {
      return structuredClone(DEFAULT_PACKAGES);
    }
  }

  function savePackages() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(packages));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function formatPrice(dzdAmount) {
    const cfg = CURRENCIES[activeCurrency];
    const converted = dzdAmount * cfg.rate;
    const formatted = Math.round(converted).toLocaleString("en-US");
    return activeCurrency === "USD"
      ? `${cfg.symbol}${formatted}`
      : `${formatted} ${cfg.symbol}`;
  }

  function getAgencyPhone() {
    const input = document.getElementById("agency-phone-input");
    return (input && input.value.trim()) || "0550 12 34 56";
  }

  // --------------------------------------------------------------------------
  // Toast & Modal Helpers
  // --------------------------------------------------------------------------
  const toast = document.getElementById("toast");

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 4000);
  }

  function toggleModal(modalEl, open) {
    if (!modalEl) return;
    modalEl.classList.toggle("open", open);
    modalEl.setAttribute("aria-hidden", String(!open));
  }

  // --------------------------------------------------------------------------
  // Navbar Scroll, Mobile Menu & Agency Phone
  // --------------------------------------------------------------------------
  const navbar = document.getElementById("navbar");
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const agencyPhoneInput = document.getElementById("agency-phone-input");

  if (agencyPhoneInput) {
    try {
      const savedPhone = localStorage.getItem(PHONE_KEY);
      if (savedPhone) agencyPhoneInput.value = savedPhone;
    } catch {
      // Ignore
    }
    agencyPhoneInput.addEventListener("input", () => {
      try {
        localStorage.setItem(PHONE_KEY, agencyPhoneInput.value);
      } catch {
        // Ignore
      }
      if (activeSocialPkg) refreshSocialStudio();
    });
  }

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  });

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --------------------------------------------------------------------------
  // Render Packages Grid Dynamically
  // --------------------------------------------------------------------------
  const packagesGrid = document.getElementById("packages-grid");
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const highlightedOfferId = new URLSearchParams(window.location.search).get("offer");

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderPackages() {
    if (!packagesGrid) return;
    packagesGrid.innerHTML = "";

    packages.forEach((pkg) => {
      const categories = (pkg.category || "").split(" ");
      const visible = activeFilter === "all" || categories.includes(activeFilter);
      if (!visible) return;

      const card = createEl("article", "pkg-card");
      card.id = pkg.id;
      if (pkg.featured) card.classList.add("pkg-featured");
      if (highlightedOfferId && pkg.id === highlightedOfferId) {
        card.classList.add("highlighted");
      }

      if (pkg.featured) {
        card.appendChild(createEl("div", "featured-ribbon", "عرض مميز"));
      }

      const top = createEl("div", "pkg-top");
      top.appendChild(createEl("span", "pkg-tier", pkg.tier));
      top.appendChild(createEl("span", "pkg-duration", pkg.duration));
      card.appendChild(top);

      card.appendChild(createEl("h3", "", pkg.title));
      card.appendChild(createEl("p", "pkg-hotel", pkg.hotel));

      const priceRow = createEl("div", "pkg-price-row");
      const priceSpan = createEl("span", "pkg-price dynamic-price", formatPrice(pkg.priceDzd));
      priceSpan.dataset.dzd = String(pkg.priceDzd);
      priceRow.appendChild(priceSpan);
      priceRow.appendChild(createEl("span", "pkg-per", pkg.roomNote || "/ للشخص"));
      card.appendChild(priceRow);

      const list = createEl("ul", "pkg-list");
      (pkg.features || []).forEach((feat) => {
        if (feat.trim()) list.appendChild(createEl("li", "", feat));
      });
      card.appendChild(list);

      const actions = createEl("div", "pkg-actions");

      const bookBtn = createEl(
        "button",
        `btn ${pkg.featured ? "btn-gold" : "btn-glass"} full-width`,
        "احجز هذه الباقة"
      );
      bookBtn.type = "button";
      bookBtn.addEventListener("click", () => openBookingModal(pkg.title));
      actions.appendChild(bookBtn);

      const subActions = createEl("div", "pkg-sub-actions");

      const socialBtn = createEl("button", "btn btn-social", "نشر فيسبوك / إنستغرام");
      socialBtn.type = "button";
      socialBtn.addEventListener("click", () => openSocialModal(pkg));
      subActions.appendChild(socialBtn);

      const editBtn = createEl("button", "btn btn-icon", "تعديل");
      editBtn.type = "button";
      editBtn.addEventListener("click", () => openOfferModal(pkg));
      subActions.appendChild(editBtn);

      const delBtn = createEl("button", "btn btn-icon btn-danger", "حذف");
      delBtn.type = "button";
      delBtn.addEventListener("click", () => {
        packages = packages.filter((item) => item.id !== pkg.id);
        savePackages();
        renderPackages();
        showToast("تم حذف العرض من القائمة.");
      });
      subActions.appendChild(delBtn);

      actions.appendChild(subActions);
      card.appendChild(actions);
      packagesGrid.appendChild(card);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter || "all";
      renderPackages();
    });
  });

  // --------------------------------------------------------------------------
  // Currency Switcher
  // --------------------------------------------------------------------------
  const currButtons = document.querySelectorAll(".curr-btn");

  function updateAllPrices() {
    document.querySelectorAll(".dynamic-price").forEach((node) => {
      const baseDzd = Number(node.dataset.dzd || 0);
      node.textContent = formatPrice(baseDzd);
    });
    updateCalculator();
    if (activeSocialPkg) refreshSocialStudio();
  }

  currButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCurrency = btn.dataset.currency || "DZD";
      updateAllPrices();
    });
  });

  // --------------------------------------------------------------------------
  // Offer Create / Edit Modal
  // --------------------------------------------------------------------------
  const offerModal = document.getElementById("offer-modal");
  const offerModalTitle = document.getElementById("offer-modal-title");
  const offerForm = document.getElementById("offer-form");
  const offerIdInput = document.getElementById("offer-id");
  const offerTitleInput = document.getElementById("offer-title");
  const offerTierInput = document.getElementById("offer-tier");
  const offerCategoryInput = document.getElementById("offer-category");
  const offerDurationInput = document.getElementById("offer-duration");
  const offerHotelInput = document.getElementById("offer-hotel");
  const offerPriceInput = document.getElementById("offer-price");
  const offerRoomInput = document.getElementById("offer-room");
  const offerFeaturesInput = document.getElementById("offer-features");
  const offerFeaturedInput = document.getElementById("offer-featured");

  function openOfferModal(pkg) {
    if (pkg) {
      offerModalTitle.textContent = "تعديل عرض العمرة";
      offerIdInput.value = pkg.id;
      offerTitleInput.value = pkg.title;
      offerTierInput.value = pkg.tier;
      offerCategoryInput.value = pkg.category;
      offerDurationInput.value = pkg.duration;
      offerHotelInput.value = pkg.hotel;
      offerPriceInput.value = pkg.priceDzd;
      offerRoomInput.value = pkg.roomNote || "/ للشخص";
      offerFeaturesInput.value = (pkg.features || []).join("\n");
      offerFeaturedInput.checked = Boolean(pkg.featured);
    } else {
      offerModalTitle.textContent = "إضافة عرض عمرة جديد";
      offerForm.reset();
      offerIdInput.value = "";
      offerRoomInput.value = "/ للشخص (غرفة رباعية)";
      offerFeaturedInput.checked = false;
    }
    toggleModal(offerModal, true);
  }

  document.getElementById("nav-add-offer").addEventListener("click", () => openOfferModal(null));
  document.getElementById("toolbar-add-offer").addEventListener("click", () => openOfferModal(null));
  document.getElementById("offer-modal-close").addEventListener("click", () => toggleModal(offerModal, false));

  document.getElementById("toolbar-reset-offers").addEventListener("click", () => {
    packages = structuredClone(DEFAULT_PACKAGES);
    savePackages();
    activeFilter = "all";
    filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderPackages();
    showToast("تمت استعادة عروض توسمان الافتراضية.");
  });

  offerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const existingId = offerIdInput.value.trim();
    const features = offerFeaturesInput.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      id: existingId || `pkg-${Date.now()}`,
      title: offerTitleInput.value.trim(),
      tier: offerTierInput.value.trim(),
      category: offerCategoryInput.value,
      duration: offerDurationInput.value.trim(),
      hotel: offerHotelInput.value.trim(),
      priceDzd: Math.max(1000, Number(offerPriceInput.value) || 180000),
      roomNote: offerRoomInput.value.trim() || "/ للشخص",
      featured: offerFeaturedInput.checked,
      features: features.length ? features : ["تأشيرة العمرة + طيران مباشر", "مزارات مكة والمدينة"],
    };

    if (existingId) {
      packages = packages.map((item) => (item.id === existingId ? payload : item));
      showToast("تم تحديث عرض العمرة بنجاح!");
    } else {
      packages.unshift(payload);
      showToast("تمت إضافة عرض العمرة الجديد! يمكنك نشره الآن لفيسبوك وإنستغرام.");
    }

    savePackages();
    activeFilter = "all";
    filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderPackages();
    toggleModal(offerModal, false);
  });

  // --------------------------------------------------------------------------
  // Facebook & Instagram Publisher Studio Modal
  // --------------------------------------------------------------------------
  const socialModal = document.getElementById("social-modal");
  const posterCanvas = document.getElementById("poster-canvas");
  const socialCaptionEl = document.getElementById("social-caption");
  const socialLinkEl = document.getElementById("social-link");
  const formatButtons = document.querySelectorAll(".poster-format-bar .filter-btn");

  function buildOfferLink(pkg) {
    const base = window.location.href.split("?")[0].split("#")[0];
    return `${base}?offer=${encodeURIComponent(pkg.id)}#packages`;
  }

  function buildSocialCaption(pkg) {
    const phone = getAgencyPhone();
    const link = buildOfferLink(pkg);
    const bullets = (pkg.features || []).map((f) => `✅ ${f}`).join("\n");
    if (activeLang === "fr") {
      return [
        `🌙✨ ${pkg.title} — avec TOSMANE VOYAGES (توسمان سفر) ✨🌙`,
        ``,
        `🕌 ${pkg.hotel}`,
        `⏳ Durée : ${pkg.duration} | 🏷️ ${pkg.tier}`,
        `💎 Tarif : ${formatPrice(pkg.priceDzd)} ${pkg.roomNote || ""}`,
        ``,
        `📌 Inclus dans le forfait :`,
        bullets,
        ``,
        `📞 Réservation & WhatsApp : ${phone}`,
        `🔗 Voir l'offre : ${link}`,
        ``,
        `#TosmaneVoyages #توسمان_سفر #Omra #OmraRamadan #Makkah #Madinah #Algerie`,
      ].join("\n");
    }
    return [
      `🌙✨ ${pkg.title} — مع وكالة توسمان سفر ✨🌙`,
      ``,
      `🕌 ${pkg.hotel}`,
      `⏳ المدة: ${pkg.duration} | 🏷️ ${pkg.tier}`,
      `💎 السعر: ${formatPrice(pkg.priceDzd)} ${pkg.roomNote || ""}`,
      ``,
      `📌 تشمل الباقة:`,
      bullets,
      ``,
      `📞 للحجز والاستفسار عبر الهاتف أو واتساب: ${phone}`,
      `🔗 رابط العرض والتفاصيل: ${link}`,
      ``,
      `#توسمان_سفر #توسمان #عمرة #عمرة_رمضان #مكة_المكرمة #المدينة_المنورة #عروض_العمرة #الجزائر`,
    ].join("\n");
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawPoster(pkg, format) {
    if (!posterCanvas || !pkg) return;
    const isStory = format === "story";
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    posterCanvas.width = W;
    posterCanvas.height = H;

    const ctx = posterCanvas.getContext("2d");
    ctx.direction = "rtl";
    ctx.textAlign = "center";

    // Background Gradient
    const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.25, 60, W * 0.5, H * 0.5, H * 0.85);
    bgGrad.addColorStop(0, "#0F4538");
    bgGrad.addColorStop(0.55, "#051E18");
    bgGrad.addColorStop(1, "#020C0A");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Golden Glow Orb
    const glow = ctx.createRadialGradient(W * 0.5, isStory ? 420 : 250, 20, W * 0.5, isStory ? 420 : 250, 420);
    glow.addColorStop(0, "rgba(212, 175, 55, 0.22)");
    glow.addColorStop(1, "rgba(212, 175, 55, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Decorative Stars
    ctx.fillStyle = "rgba(255, 241, 189, 0.45)";
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 239) % (W - 120)) + 60;
      const sy = ((i * 373) % (H - 160)) + 80;
      const sr = (i % 3) + 1.2;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Double Luxury Gold Frame
    ctx.strokeStyle = "rgba(212, 175, 55, 0.55)";
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 34);
    ctx.stroke();

    ctx.strokeStyle = "rgba(212, 175, 55, 0.24)";
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, 58, 58, W - 116, H - 116, 26);
    ctx.stroke();

    // Brand Header with TOSMANE VOYAGES Logo Medallion & "توسمان سفر"
    const emblemSize = isStory ? 136 : 112;
    const emblemCx = W / 2;
    const emblemCy = isStory ? 148 : 122;

    if (logoImage.complete && logoImage.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(emblemCx, emblemCy, emblemSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = "#161919";
      ctx.fillRect(emblemCx - emblemSize / 2, emblemCy - emblemSize / 2, emblemSize, emblemSize);
      const cropSize = logoImage.naturalWidth * 0.56;
      const cropX = (logoImage.naturalWidth - cropSize) / 2;
      const cropY = logoImage.naturalHeight * 0.03;
      ctx.drawImage(
        logoImage,
        cropX,
        cropY,
        cropSize,
        cropSize,
        emblemCx - emblemSize / 2,
        emblemCy - emblemSize / 2,
        emblemSize,
        emblemSize
      );
      ctx.restore();

      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(emblemCx, emblemCy, emblemSize / 2 + 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    const titleBrandY = isStory ? 268 : 222;
    ctx.fillStyle = "#FFF1BD";
    ctx.font = "900 50px Cairo, Tahoma, sans-serif";
    ctx.fillText(activeLang === "fr" ? "TOSMANE VOYAGES" : "توسمان سفر", W / 2, titleBrandY);

    ctx.fillStyle = "#B7CBC4";
    ctx.font = "700 21px Cairo, Tahoma, sans-serif";
    ctx.fillText(activeLang === "fr" ? "توسمان سفر" : "TOSMANE VOYAGES", W / 2, titleBrandY + 34);

    // Tier & Duration Pill
    const pillY = isStory ? 335 : 272;
    const pillText = `${pkg.tier}  •  ${pkg.duration}`;
    ctx.font = "700 26px Cairo, Tahoma, sans-serif";
    const pillW = Math.min(540, ctx.measureText(pillText).width + 86);
    ctx.fillStyle = "rgba(212, 175, 55, 0.16)";
    drawRoundedRect(ctx, (W - pillW) / 2, pillY, pillW, 52, 26);
    ctx.fill();
    ctx.strokeStyle = "rgba(212, 175, 55, 0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#FFF1BD";
    ctx.fillText(pillText, W / 2, pillY + 35);

    // Offer Title
    let cursorY = isStory ? 470 : 392;
    ctx.fillStyle = "#F8F6EF";
    ctx.font = "900 58px Cairo, Tahoma, sans-serif";
    const titleLines = wrapLines(ctx, pkg.title, W - 170);
    titleLines.slice(0, 2).forEach((line) => {
      ctx.fillText(line, W / 2, cursorY);
      cursorY += 74;
    });

    // Hotel Line
    ctx.fillStyle = "#B7CBC4";
    ctx.font = "600 30px Cairo, Tahoma, sans-serif";
    const hotelLines = wrapLines(ctx, pkg.hotel, W - 190);
    hotelLines.slice(0, 2).forEach((line) => {
      ctx.fillText(line, W / 2, cursorY + 10);
      cursorY += 44;
    });

    // Features Card
    const boxY = isStory ? cursorY + 60 : cursorY + 26;
    const featList = (pkg.features || []).slice(0, 4);
    const boxH = featList.length * 64 + 54;
    ctx.fillStyle = "rgba(7, 32, 27, 0.72)";
    drawRoundedRect(ctx, 100, boxY, W - 200, boxH, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(212, 175, 55, 0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "right";
    ctx.font = "600 29px Cairo, Tahoma, sans-serif";
    featList.forEach((feat, idx) => {
      const fy = boxY + 60 + idx * 62;
      ctx.fillStyle = "#D4AF37";
      ctx.fillText("✦", W - 142, fy);
      ctx.fillStyle = "#F8F6EF";
      ctx.fillText(feat.slice(0, 48), W - 182, fy);
    });

    // Price Banner
    const priceY = isStory ? H - 430 : H - 255;
    const priceGrad = ctx.createLinearGradient(180, priceY, W - 180, priceY + 115);
    priceGrad.addColorStop(0, "#FFF1BD");
    priceGrad.addColorStop(0.5, "#D4AF37");
    priceGrad.addColorStop(1, "#B5881E");
    ctx.fillStyle = priceGrad;
    drawRoundedRect(ctx, 190, priceY, W - 380, 114, 57);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.fillStyle = "#161103";
    ctx.font = "900 48px Cairo, Tahoma, sans-serif";
    ctx.fillText(formatPrice(pkg.priceDzd), W / 2, priceY + 60);
    ctx.font = "700 23px Cairo, Tahoma, sans-serif";
    ctx.fillText(pkg.roomNote || "/ للشخص", W / 2, priceY + 95);

    // Agency Phone Footer
    const footY = H - (isStory ? 175 : 94);
    ctx.fillStyle = "#FFF1BD";
    ctx.font = "800 32px Cairo, Tahoma, sans-serif";
    ctx.fillText(`للحجز والاستفسار: ${getAgencyPhone()}`, W / 2, footY);
  }

  function refreshSocialStudio() {
    if (!activeSocialPkg) return;
    socialCaptionEl.value = buildSocialCaption(activeSocialPkg);
    socialLinkEl.value = buildOfferLink(activeSocialPkg);
    drawPoster(activeSocialPkg, activePosterFormat);
  }

  function openSocialModal(pkg) {
    activeSocialPkg = pkg;
    refreshSocialStudio();
    toggleModal(socialModal, true);
  }

  formatButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      formatButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePosterFormat = btn.dataset.format || "square";
      drawPoster(activeSocialPkg, activePosterFormat);
    });
  });

  document.getElementById("social-modal-close").addEventListener("click", () => toggleModal(socialModal, false));

  document.getElementById("download-poster-btn").addEventListener("click", () => {
    if (!activeSocialPkg) return;
    const link = document.createElement("a");
    link.download = `tousman-${activeSocialPkg.id}-${activePosterFormat}.png`;
    link.href = posterCanvas.toDataURL("image/png");
    link.click();
    showToast("تم تحميل صورة البوستر! جاهزة للنشر على فيسبوك وإنستغرام.");
  });

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    document.body.removeChild(tmp);
    showToast(successMsg);
  }

  document.getElementById("copy-caption-btn").addEventListener("click", () => {
    copyText(socialCaptionEl.value, "تم نسخ نص المنشور! الصقه مباشرة في فيسبوك أو إنستغرام.");
  });

  document.getElementById("copy-link-btn").addEventListener("click", () => {
    copyText(socialLinkEl.value, "تم نسخ رابط العرض المباشر!");
  });

  // --------------------------------------------------------------------------
  // Interactive Custom Umrah Trip Calculator
  // --------------------------------------------------------------------------
  const calcPeriod = document.getElementById("calc-period");
  const calcHotel = document.getElementById("calc-hotel");
  const calcRoom = document.getElementById("calc-room");
  const calcTravelers = document.getElementById("calc-travelers");
  const calcTotalEl = document.getElementById("calc-total");
  const calcPerPersonEl = document.getElementById("calc-per-person");
  const bookCustomBtn = document.getElementById("book-custom-btn");

  function computeCustomTrip() {
    const periodFactor = Number(calcPeriod.value);
    const hotelBase = Number(calcHotel.value);
    const roomFactor = Number(calcRoom.value);
    const travelers = Math.max(1, Math.min(15, Number(calcTravelers.value) || 1));

    const perPersonDzd = hotelBase * periodFactor * roomFactor;
    const totalDzd = perPersonDzd * travelers;
    return { perPersonDzd, totalDzd, travelers };
  }

  function updateCalculator() {
    if (!calcPeriod) return;
    const { perPersonDzd, totalDzd } = computeCustomTrip();
    calcTotalEl.textContent = formatPrice(totalDzd);
    calcPerPersonEl.textContent = `أي ${formatPrice(perPersonDzd)} للشخص الواحد`;
  }

  [calcPeriod, calcHotel, calcRoom, calcTravelers].forEach((el) => {
    if (el) el.addEventListener("input", updateCalculator);
  });

  // --------------------------------------------------------------------------
  // Booking Modal
  // --------------------------------------------------------------------------
  const bookingModal = document.getElementById("booking-modal");
  const bookingForm = document.getElementById("booking-form");
  const bookingPackageInput = document.getElementById("booking-package");

  function openBookingModal(packageName) {
    bookingPackageInput.value = packageName;
    toggleModal(bookingModal, true);
  }

  document.querySelectorAll(".open-booking").forEach((btn) => {
    btn.addEventListener("click", () => {
      openBookingModal(btn.dataset.package || "باقة عمرة — توسمان");
    });
  });

  if (bookCustomBtn) {
    bookCustomBtn.addEventListener("click", () => {
      const periodText = calcPeriod.options[calcPeriod.selectedIndex].text;
      const hotelText = calcHotel.options[calcHotel.selectedIndex].text;
      const { travelers, totalDzd } = computeCustomTrip();
      openBookingModal(`باقة مخصصة: ${periodText} | ${hotelText} (${travelers} أفراد - ${formatPrice(totalDzd)})`);
    });
  }

  document.getElementById("modal-close").addEventListener("click", () => toggleModal(bookingModal, false));

  [bookingModal, offerModal, socialModal].forEach((modalEl) => {
    if (!modalEl) return;
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) toggleModal(modalEl, false);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [bookingModal, offerModal, socialModal].forEach((m) => toggleModal(m, false));
    }
  });

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("booking-name").value.trim();
    toggleModal(bookingModal, false);
    bookingForm.reset();
    showToast(`شكراً ${name}! تم استلام طلبك لدى توسمان وسيتصل بك مستشارنا قريباً.`);
  });

  // --------------------------------------------------------------------------
  // Ambient Golden Dust & Starlight Canvas Background
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("starlight-canvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: 0, y: 0 };

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(95, Math.floor((width * height) / 17000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.5,
        vy: -(Math.random() * 0.28 + 0.08),
        vx: (Math.random() - 0.5) * 0.14,
        alpha: Math.random() * 0.65 + 0.2,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      pointer.x = (e.clientX / Math.max(1, width) - 0.5) * 14;
      pointer.y = (e.clientY / Math.max(1, height) - 0.5) * 14;
    });

    function render(time) {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) p.y = height + 8;
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;

        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0018 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x + pointer.x * p.r * 0.3, p.y + pointer.y * p.r * 0.3, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 224, 145, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
      window.requestAnimationFrame(render);
    }

    resize();
    window.requestAnimationFrame(render);
  }

  function applyLanguage(lang) {
    activeLang = lang === "fr" ? "fr" : "ar";
    try {
      localStorage.setItem(LANG_KEY, activeLang);
    } catch {
      // Ignore
    }

    const dict = I18N[activeLang];
    document.documentElement.lang = activeLang;
    document.documentElement.dir = activeLang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === activeLang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) el.innerHTML = dict[key];
    });

    if (activeSocialPkg) refreshSocialStudio();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage(activeLang);
  renderPackages();
  updateAllPrices();
})();
