(() => {
  const REPO = "cpyzer0/Qutbi-App";
  const LATEST_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
  const ALL_RELEASES_URL = `https://api.github.com/repos/${REPO}/releases?per_page=1`;
  const FALLBACK_PAGE_URL = `https://github.com/${REPO}/releases`;

  const I18N = {
    ar: {
      brandName: "قطبي",
      navDownload: "تحميل APK",
      navHome: "الرئيسية",
      navBears: "الشخصيات",
      navFeatures: "المزايا",
      navRelease: "آخر إصدار",
      navInstall: "التثبيت",
      navContact: "المطوّر",
      mascotGreeting: "أهلاً بك! أنا قطبي — اضغط عليّ",
      qutbiGreetings: [
        "أهلاً بك! أنا قطبي — اضغط عليّ",
        "هل قرأت وردك من القرآن اليوم؟",
        "لا تنسَ وضع الاستراحة وقت الصلاة.",
        "جرّب زر القمر في الأعلى للوضع الليلي!",
        "شهاب وباندا جاهزان لمساعدتك بالأسفل."
      ],
      checkingRelease: "جارٍ فحص آخر إصدار من GitHub…",
      heroTitle: "رفيق هادئ<br />ليومك كامل.",
      heroLead:
        "قطبي تطبيق أندرويد مستقل يجمع مهامك اليومية وينضمها لك ويساعدك على تذكر مواقيت الصلاة وحفظك لي القرآن الكريم ويساعدك حتى في الفواتير، الدراسة، وحفظ حساباتك في الخزنة والمحول المحلي في واجهة بسيطة بدون إعلانات أو تشتيت",
      heroCtaPrimary: "تحميل أحدث نسخة APK",
      heroCtaSecondary: "عرض الكود على GitHub",
      placeholderTitle: "لقطة شاشة التطبيق",
      placeholderDesc: "ضع صورتك من داخل التطبيق هنا لتظهر داخل الهاتف تلقائياً:",
      bearsHeading: "فريق الدببة الثلاثة",
      trio1Title: "قطبي — يومي وروحاني",
      trio1Desc: "أنا قطبي، أساعدك على تنظيم مهامك اليومية، وأذكّرك بالصلاة قبل 5 دقائق وعند حلول وقتها، وأرافقك في حفظ القرآن وتتبع تقدمك، وأحفظ كلمات مرور حساباتك بأمان على هاتفك، وأحوّل ملفاتك إلى صيغ متعددة بسهولة",
      qutbiQuote: "«اضغط عليّ لتحصل على نصيحة يومية!»",
      trio2Title: "شهاب — إدارة الفواتير",
      trio2Desc: "متابعة الفواتير المسددة وغير المسددة مع إشعار وتنبيه قبل الموعد بـ 5 أيام.",
      shihabQuote: "«أراقب مواعيد سدادك كي لا تنسى فاتورة.»",
      trio3Title: "باندا — الدراسة والمصادر",
      trio3Desc: "إدارة الواجبات والحفظ والامتحانات وحفظ روابط يوتيوب والمراجع التعليمية.",
      pandaQuote: "«أذكّرك بالواجبات المنسية ومراجعة الامتحانات.»",
      featuresHeading: "ما بداخل التطبيق",
      f1Title: "مواقيت الصلاة واستراحة الهدوء",
      f1Desc: "عدّاد دقيق للصلاة القادمة حسب مدينتك مع خيار إغلاق هادئ للتطبيق 10 دقائق وقت الأذان.",
      f2Title: "تتبّع حفظ القرآن الكريم",
      f2Desc: "سجّل الآيات التي تحفظها يومياً وتابع نسبتك الإجمالية من القرآن كاملاً بكل وضوح.",
      f3Title: "المهام اليومية بدون تعقيد",
      f3Desc: "قائمة عملية تعرف فيها المتبقي والمنجز بنظرة واحدة دون قوائم مزدحمة.",
      f4Title: "إدارة الفواتير والتنبيه المسبق",
      f4Desc: "أضف اسم الفاتورة ونوعها والمبلغ وتاريخ التسديد، وتلقَّ إشعاراً قبل الموعد بـ 5 أيام.",
      f5Title: "مذاكرة، امتحانات وروابط تعلّم",
      f5Desc: "تنبيهات للواجبات المنسية ومواعيد الامتحانات مع مكتبة منظمة لروابط يوتيوب ومصادرك.",
      f6Title: "المحوّل والخزنة المحلية",
      f6Desc: "أدوات سريعة لتحويل النصوص والأرقام وBase64 وإزالة التشكيل، وكل بياناتك تبقى على جهازك.",
      releaseHeading: "آخر إصدار رسمي",
      releaseDefaultTitle: "تطبيق قطبي (Qutbi)",
      releaseLoadingSub: "جارٍ سحب أحدث نسخة من مستودع cpyzer0/Qutbi-App",
      releaseDownloadBtn: "تحميل أحدث APK",
      refreshBtn: "تحديث",
      refreshingBtn: "جارٍ التحديث…",
      notesLoading: "جارٍ جلب تفاصيل التحديث من GitHub…",
      notesEmpty: "لا توجد ملاحظات مكتوبة لهذا الإصدار.",
      installHeading: "التثبيت في ثلاث خطوات",
      s1Title: "نزّل ملف APK",
      s1Desc: "اضغط على زر التحميل أعلى الصفحة للحصول على أحدث ملف رسمي مباشر من GitHub.",
      s2Title: "اسمح بالتثبيت",
      s2Desc: "فعّل خيار التثبيت من المتصفح أو مدير الملفات عند فتح الملف لأول مرة على هاتفك.",
      s3Title: "اضبط مدينتك ولغتك",
      s3Desc: "اختر العربية أو الفرنسية والمظهر الفاتح أو الداكن لتعمل المواقيت والإشعارات بدقة.",
      contactHeading: "التواصل مع المطوّر",
      devTitle: "عندك فكرة أو ملاحظة على قطبي؟",
      devDesc:
        "يسعدني سماع اقتراحاتك، بلاغات الأخطاء، أو أي ميزة تتمنى إضافتها في التحديث القادم — تواصل معي مباشرة عبر إنستغرام.",
      devBtn: "مراسلة على إنستغرام",
      footerReleases: "كل الإصدارات",
      footerIssues: "الإبلاغ عن خطأ",
      downloadText: "تحميل",
      availablePrefix: "أحدث إصدار متاح:",
      publishedPrefix: "نُشر في",
      fallbackReasonNone: "لم يُنشر أي إصدار عام بعد في المستودع.",
      fallbackReasonErr: "تعذّر الاتصال بواجهة GitHub مؤقتاً. افتح صفحة الإصدارات مباشرة.",
    },
    fr: {
      brandName: "Qutbi",
      navDownload: "Télécharger",
      navHome: "Accueil",
      navBears: "Personnages",
      navFeatures: "Fonctions",
      navRelease: "Dernière version",
      navInstall: "Installation",
      navContact: "Développeur",
      mascotGreeting: "Salut ! Je suis Qutbi — clique-moi",
      qutbiGreetings: [
        "Salut ! Je suis Qutbi — clique-moi",
        "As-tu avancé dans ta lecture du Coran ?",
        "Pense à la pause sereine pendant la prière.",
        "Teste le mode sombre avec le bouton lune !",
        "Shihab et Panda t'attendent juste en bas."
      ],
      checkingRelease: "Vérification de la dernière version sur GitHub…",
      heroTitle: "Un compagnon calme<br />pour toute la journée.",
      heroLead:
        "Qutbi est une application Android autonome qui centralise et organise vos tâches quotidiennes, vous aide à vous rappeler les horaires de prière et à mémoriser le Qur'an Karim. Elle vous accompagne également dans la gestion de vos factures, de vos études et de vos comptes grâce à un coffre-fort sécurisé et un convertisseur de fichiers local. Le tout dans une interface simple et intuitive, sans publicité ni distraction.",
      heroCtaPrimary: "Télécharger le dernier APK",
      heroCtaSecondary: "Voir le code sur GitHub",
      placeholderTitle: "Aperçu de l'application",
      placeholderDesc: "Ajoutez votre capture d'écran ici pour l'afficher automatiquement :",
      bearsHeading: "L'équipe des trois ours",
      trio1Title: "Qutbi — Quotidien & spirituel",
      trio1Desc: "Je suis Qutbi, je t’aide à organiser tes tâches quotidiennes, je te rappelle les heures de prière 5 minutes à l’avance et à leur arrivée, je t’accompagne dans la mémorisation du Coran en suivant tes progrès, je sécurise tes mots de passe localement sur ton téléphone et je convertis tes fichiers en plusieurs formats, facilement.",
      qutbiQuote: "« Clique-moi pour une astuce du jour ! »",
      trio2Title: "Shihab — Gestion des factures",
      trio2Desc: "Je suis Shiha, Suivi des factures payées ou en attente avec alerte 5 jours avant l'échéance.",
      shihabQuote: "« Je veille sur vos échéances de paiement. »",
      trio3Title: "Panda — Études & ressources",
      trio3Desc: "Je suis Panda, Devoirs, révisions, examens et bibliothèque de liens YouTube et cours.",
      pandaQuote: "« Je vous rappelle vos devoirs et examens. »",
      featuresHeading: "À l'intérieur de Qutbi",
      f1Title: "Horaires de prière et mode calme",
      f1Desc: "Compte à rebours précis selon votre ville avec pause sereine de 10 minutes à l'appel.",
      f2Title: "Suivi de mémorisation du Coran",
      f2Desc: "Notez vos versets quotidiens et suivez votre progression globale avec clarté.",
      f3Title: "Tâches quotidiennes simplifiées",
      f3Desc: "Visualisez d'un coup d'œil ce qui est terminé et ce qu'il reste à faire.",
      f4Title: "Gestion des factures et rappels",
      f4Desc: "Ajoutez nom, type, montant et date d'échéance, et recevez une alerte 5 jours avant.",
      f5Title: "Révisions, examens et vidéos",
      f5Desc: "Rappels pour les devoirs oubliés ou examens proches et liens YouTube organisés.",
      f6Title: "Convertisseur et coffre local",
      f6Desc: "Outils rapides (texte, chiffres, Base64, suppression des voyelles) 100 % locaux.",
      releaseHeading: "Dernière version officielle",
      releaseDefaultTitle: "Application Qutbi",
      releaseLoadingSub: "Récupération de la dernière version depuis cpyzer0/Qutbi-App",
      releaseDownloadBtn: "Télécharger l'APK",
      refreshBtn: "Actualiser",
      refreshingBtn: "Actualisation…",
      notesLoading: "Chargement des notes de version depuis GitHub…",
      notesEmpty: "Aucune note de version disponible pour cette sortie.",
      installHeading: "Installation en trois étapes",
      s1Title: "Téléchargez l'APK",
      s1Desc: "Cliquez sur le bouton de téléchargement pour obtenir le dernier fichier officiel.",
      s2Title: "Autorisez l'installation",
      s2Desc: "Activez l'installation depuis votre navigateur ou gestionnaire de fichiers.",
      s3Title: "Réglez ville et langue",
      s3Desc: "Choisissez l'arabe ou le français, le thème clair ou sombre et votre localisation.",
      contactHeading: "Contacter le développeur",
      devTitle: "Une idée ou un retour sur Qutbi ?",
      devDesc:
        "Vos suggestions, signalements de bugs ou idées de fonctionnalités sont les bienvenus — écrivez-moi directement sur Instagram.",
      devBtn: "Écrire sur Instagram",
      footerReleases: "Toutes les versions",
      footerIssues: "Signaler un bug",
      downloadText: "Télécharger",
      availablePrefix: "Dernière version :",
      publishedPrefix: "Publiée le",
      fallbackReasonNone: "Aucune version publique n'a encore été publiée sur le dépôt.",
      fallbackReasonErr: "Connexion à GitHub momentanément impossible. Ouvrez la page des versions.",
    },
  };

  let currentLang = localStorage.getItem("qutbi_lang") === "fr" ? "fr" : "ar";
  let currentTheme = localStorage.getItem("qutbi_theme") === "dark" ? "dark" : "light";
  let qutbiMsgIdx = 0;
  let lastReleaseData = null;

  const el = {
    header: document.getElementById("siteHeader"),
    menuToggle: document.getElementById("menuToggle"),
    navDrawer: document.getElementById("navDrawer"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    drawerClose: document.getElementById("drawerClose"),
    themeToggle: document.getElementById("themeToggle"),
    themeRipple: document.getElementById("themeRipple"),
    qutbiInteractive: document.getElementById("qutbiInteractive"),
    qutbiSpeech: document.getElementById("qutbiSpeech"),
    year: document.getElementById("currentYear"),

    appScreenshot: document.getElementById("appScreenshot"),
    screenshotPlaceholder: document.getElementById("screenshotPlaceholder"),

    heroVersionBadge: document.getElementById("heroVersionBadge"),
    heroDownloadBtn: document.getElementById("heroDownloadBtn"),
    heroDownloadLabel: document.getElementById("heroDownloadLabel"),
    heroFileSize: document.getElementById("heroFileSize"),
    heroReleaseDate: document.getElementById("heroReleaseDate"),

    releaseTitle: document.getElementById("releaseTitle"),
    releaseTag: document.getElementById("releaseTag"),
    releaseSubtitle: document.getElementById("releaseSubtitle"),
    releaseDownloadBtn: document.getElementById("releaseDownloadBtn"),
    releaseDownloadLabel: document.getElementById("releaseDownloadLabel"),
    refreshReleaseBtn: document.getElementById("refreshReleaseBtn"),

    statVersion: document.getElementById("statVersion"),
    statSize: document.getElementById("statSize"),
    statDate: document.getElementById("statDate"),
    statDownloads: document.getElementById("statDownloads"),

    releaseNotes: document.getElementById("releaseNotes"),
    extraAssets: document.getElementById("extraAssets"),
    assetsList: document.getElementById("assetsList"),
  };

  if (el.year) {
    el.year.textContent = String(new Date().getFullYear());
  }

  // Apply initial theme cleanly
  document.documentElement.setAttribute("data-theme", currentTheme);

  // Expanding circular reveal transition from the theme button center
  function toggleThemeWithCircle(event) {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    const rect = el.themeToggle.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const commitTheme = () => {
      currentTheme = nextTheme;
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("qutbi_theme", nextTheme);
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", nextTheme === "dark" ? "#09111B" : "#0F55AA");
      }
    };

    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const transition = document.startViewTransition(() => commitTheme());
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 780,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      });
    } else {
      // Smooth fallback circle overlay
      const size = maxRadius * 2;
      el.themeRipple.style.width = `${size}px`;
      el.themeRipple.style.height = `${size}px`;
      el.themeRipple.style.left = `${x - maxRadius}px`;
      el.themeRipple.style.top = `${y - maxRadius}px`;
      el.themeRipple.style.background = nextTheme === "dark" ? "#09111B" : "#F7F9FC";
      el.themeRipple.classList.remove("is-animating");
      void el.themeRipple.offsetWidth;
      el.themeRipple.classList.add("is-animating");
      setTimeout(commitTheme, 240);
    }
  }

  el.themeToggle.addEventListener("click", toggleThemeWithCircle);

  // Interactive Qutbi welcome button (hop + cycle friendly messages)
  if (el.qutbiInteractive && el.qutbiSpeech) {
    el.qutbiInteractive.addEventListener("click", () => {
      const messages = I18N[currentLang].qutbiGreetings;
      qutbiMsgIdx = (qutbiMsgIdx + 1) % messages.length;
      el.qutbiSpeech.textContent = messages[qutbiMsgIdx];

      el.qutbiInteractive.classList.remove("is-bouncing");
      void el.qutbiInteractive.offsetWidth;
      el.qutbiInteractive.classList.add("is-bouncing");
    });
  }

  // Interactive click hop on the 3 Bear Cards
  document.querySelectorAll(".bear-card").forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.remove("is-hop");
      void card.offsetWidth;
      card.classList.add("is-hop");
      setTimeout(() => card.classList.remove("is-hop"), 450);
    });
  });

  // Fixed header scroll styling
  const syncHeader = () => {
    if (!el.header) return;
    el.header.classList.toggle("scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  // Persistent Slide-Out Drawer
  function setDrawerOpen(open) {
    el.menuToggle.setAttribute("aria-expanded", String(open));
    el.navDrawer.classList.toggle("is-open", open);
    el.navDrawer.setAttribute("aria-hidden", String(!open));
    if (open) {
      el.drawerBackdrop.hidden = false;
      requestAnimationFrame(() => el.drawerBackdrop.classList.add("is-open"));
    } else {
      el.drawerBackdrop.classList.remove("is-open");
      setTimeout(() => {
        if (!el.navDrawer.classList.contains("is-open")) {
          el.drawerBackdrop.hidden = true;
        }
      }, 240);
    }
  }

  el.menuToggle.addEventListener("click", () => {
    setDrawerOpen(el.menuToggle.getAttribute("aria-expanded") !== "true");
  });
  el.drawerClose.addEventListener("click", () => setDrawerOpen(false));
  el.drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawerOpen(false);
  });
  el.navDrawer.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  // Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((node) => observer.observe(node));
  } else {
    reveals.forEach((node) => node.classList.add("is-visible"));
  }

  // Screenshot fallback
  if (el.appScreenshot && el.screenshotPlaceholder) {
    const showPlaceholder = () => {
      el.appScreenshot.classList.add("is-missing");
      el.screenshotPlaceholder.classList.add("is-visible");
    };
    const showImage = () => {
      el.appScreenshot.classList.remove("is-missing");
      el.screenshotPlaceholder.classList.remove("is-visible");
    };
    el.appScreenshot.addEventListener("error", showPlaceholder);
    el.appScreenshot.addEventListener("load", showImage);
    if (el.appScreenshot.complete && el.appScreenshot.naturalWidth === 0) {
      showPlaceholder();
    }
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "—";
    const units = ["B", "KB", "MB", "GB"];
    let idx = 0;
    let val = bytes;
    while (val >= 1024 && idx < units.length - 1) {
      val /= 1024;
      idx += 1;
    }
    return `${val.toFixed(val >= 10 || idx === 0 ? 0 : 1)} ${units[idx]}`;
  }

  function formatDate(iso) {
    if (!iso) return "—";
    try {
      return new Intl.DateTimeFormat(currentLang === "fr" ? "fr-FR" : "ar-DZ", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 10);
    }
  }

  function pickPrimaryApk(assets) {
    if (!Array.isArray(assets) || assets.length === 0) return null;
    const apks = assets.filter((a) => /\.apk$/i.test(a.name || ""));
    if (apks.length === 0) return assets[0];
    return apks.find((a) => /universal|release/i.test(a.name || "")) || apks[0];
  }

  function renderReleaseNotes(body) {
    const dict = I18N[currentLang];
    el.releaseNotes.innerHTML = "";
    const text = (body || "").trim();
    if (!text) {
      const p = document.createElement("p");
      p.className = "muted-text";
      p.textContent = dict.notesEmpty;
      el.releaseNotes.appendChild(p);
      return;
    }

    const lines = text.split(/\r?\n/);
    let list = null;
    const flush = () => {
      if (list) {
        el.releaseNotes.appendChild(list);
        list = null;
      }
    };

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) { flush(); continue; }
      if (/^[-*+]\s+/.test(line)) {
        if (!list) list = document.createElement("ul");
        const li = document.createElement("li");
        li.textContent = line.replace(/^[-*+]\s+/, "").replace(/\*\*/g, "");
        list.appendChild(li);
      } else {
        flush();
        const p = document.createElement("p");
        p.textContent = line.replace(/^#{1,6}\s+/, "").replace(/\*\*/g, "");
        el.releaseNotes.appendChild(p);
      }
    }
    flush();
  }

  function renderAssets(assets) {
    const dict = I18N[currentLang];
    if (!Array.isArray(assets) || assets.length === 0) {
      el.extraAssets.hidden = true;
      return;
    }
    el.assetsList.innerHTML = "";
    assets.forEach((asset) => {
      const li = document.createElement("li");
      li.className = "asset-item";

      const name = document.createElement("span");
      name.className = "asset-name";
      name.dir = "ltr";
      name.textContent = asset.name;

      const meta = document.createElement("div");
      meta.className = "asset-meta";

      const size = document.createElement("span");
      size.dir = "ltr";
      size.textContent = formatBytes(asset.size);

      const link = document.createElement("a");
      link.className = "asset-link";
      link.href = asset.browser_download_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = dict.downloadText;

      meta.append(size, link);
      li.append(name, meta);
      el.assetsList.appendChild(li);
    });
    el.extraAssets.hidden = false;
  }

  function applyReleaseToUI(release) {
    const dict = I18N[currentLang];
    if (!release) {
      el.heroVersionBadge.textContent = dict.fallbackReasonErr;
      el.releaseSubtitle.textContent = dict.fallbackReasonNone;
      el.releaseTag.textContent = "GitHub";
      el.heroDownloadBtn.href = FALLBACK_PAGE_URL;
      el.releaseDownloadBtn.href = FALLBACK_PAGE_URL;
      el.extraAssets.hidden = true;
      return;
    }

    const tag = release.tag_name;
    const title = release.name && release.name.trim() ? release.name.trim() : `${dict.brandName} ${tag}`;
    const published = formatDate(release.published_at || release.created_at);
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const primaryAsset = pickPrimaryApk(assets);
    const totalDownloads = assets.reduce((sum, a) => sum + (Number(a.download_count) || 0), 0);
    const downloadUrl = primaryAsset ? primaryAsset.browser_download_url : release.html_url || FALLBACK_PAGE_URL;
    const sizeText = primaryAsset ? formatBytes(primaryAsset.size) : "—";

    el.heroVersionBadge.textContent = `${dict.availablePrefix} ${tag}`;
    el.heroDownloadBtn.href = downloadUrl;
    el.heroDownloadLabel.textContent = primaryAsset ? `${dict.heroCtaPrimary} (${tag})` : `${tag}`;
    el.heroFileSize.textContent = primaryAsset ? `${sizeText}` : "Android APK";
    el.heroReleaseDate.textContent = published;

    el.releaseTitle.textContent = title;
    el.releaseTag.textContent = tag;
    el.releaseSubtitle.textContent = `${dict.publishedPrefix} ${published} • ${REPO}`;
    el.releaseDownloadBtn.href = downloadUrl;
    el.releaseDownloadLabel.textContent = dict.releaseDownloadBtn;

    el.statVersion.textContent = tag;
    el.statSize.textContent = sizeText;
    el.statDate.textContent = published;
    el.statDownloads.textContent = totalDownloads.toLocaleString("en-US");

    renderReleaseNotes(release.body);
    renderAssets(assets);
  }

  function applyLanguage(lang, animate = true) {
    currentLang = lang === "fr" ? "fr" : "ar";
    localStorage.setItem("qutbi_lang", currentLang);
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang;
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    const swap = () => {
      document.querySelectorAll("[data-i18n]").forEach((node) => {
        const key = node.dataset.i18n;
        if (!(key in dict)) return;
        if (key === "heroTitle") {
          node.innerHTML = dict[key];
        } else {
          node.textContent = dict[key];
        }
      });
      if (el.qutbiSpeech) {
        el.qutbiSpeech.textContent = dict.qutbiGreetings[qutbiMsgIdx % dict.qutbiGreetings.length];
      }
      if (lastReleaseData) applyReleaseToUI(lastReleaseData);
      document.body.classList.remove("lang-switching");
    };

    if (animate) {
      document.body.classList.add("lang-switching");
      setTimeout(swap, 120);
    } else {
      swap();
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang, true);
    });
  });

  async function fetchLatestRelease() {
    const dict = I18N[currentLang];
    el.refreshReleaseBtn.disabled = true;
    el.refreshReleaseBtn.textContent = dict.refreshingBtn;

    try {
      let res = await fetch(LATEST_URL, {
        headers: { Accept: "application/vnd.github+json" },
      });
      let release = null;
      if (res.ok) {
        release = await res.json();
      } else if (res.status === 404) {
        const listRes = await fetch(ALL_RELEASES_URL, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (listRes.ok) {
          const list = await listRes.json();
          if (Array.isArray(list) && list.length > 0) release = list[0];
        }
      }
      lastReleaseData = release && release.tag_name ? release : null;
      applyReleaseToUI(lastReleaseData);
    } catch {
      lastReleaseData = null;
      applyReleaseToUI(null);
    } finally {
      el.refreshReleaseBtn.disabled = false;
      el.refreshReleaseBtn.textContent = I18N[currentLang].refreshBtn;
    }
  }

  el.refreshReleaseBtn.addEventListener("click", fetchLatestRelease);
  applyLanguage(currentLang, false);
  fetchLatestRelease();
})();
