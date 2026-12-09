const CITIES_DATA = [
  {
    id: "tripoli",
    name: "طرابلس",
    region: "الغرب الليبي",
    image: "assets/cities/tripoli.jpg",
    summary: "العاصمة الليبية وتاريخها العريق الممتد من الفينيقيين (أويا) إلى العصر الحديث.",
    extra: "أشهر معالمها: المدينة القديمة، قوس ماركوس أوريليوس، وساحة الشهداء.",
    english: "Tripoli is Libya's capital and historic coastal city founded by the Phoenicians as Oea, featuring rich Mediterranean heritage."
  },
  {
    id: "benghazi",
    name: "بنغازي",
    region: "الشرق الليبي",
    image: "assets/cities/benghazi.jpg",
    summary: "ثاني أكبر المدن الليبية ومركز ثقافي وتجاري مهم مطل على البحر المتوسط.",
    extra: "ترتبط تاريخياً بالإرث الإغريقي في برقة وتتميز بسواحلها وبحيراتها.",
    english: "Benghazi is a major coastal city in eastern Libya with deep historical roots linked to Cyrenaica and vibrant cultural life."
  },
  {
    id: "misrata",
    name: "مصراتة",
    region: "الغرب الليبي",
    image: "assets/cities/misrata.jpg",
    summary: "مدينة صناعية وتجارية بارزة على الساحل الليبي ذات تاريخ عريق.",
    extra: "تشتهر بحركتها الاقتصادية والحرفية وموقعها الاستراتيجي.",
    english: "Misrata is a prominent commercial and industrial coastal city in western Libya with strong historical and economic significance."
  },
  {
    id: "sabha",
    name: "سبها",
    region: "الجنوب الليبي",
    image: "assets/cities/sabha.jpg",
    summary: "عاصمة الجنوب الليبي وملتقى طرق القوافل والواحات الصحراوية.",
    extra: "تتمتع بأهمية إدارية وتاريخية بوصفها بوابة فزان.",
    english: "Sabha is the principal city of southern Libya and a historic crossroads in the Fezzan region."
  },
  {
    id: "ghadames",
    name: "غدامس",
    region: "الغرب الليبي",
    image: "assets/cities/ghadames.jpg",
    summary: "لؤلؤة الصحراء الليبية ومدينة الواحات والعمارة الطينية المدرجة ضمن التراث العالمي.",
    extra: "تشتهر بعين الفرس وأزقتها المسقوفة ونظام التبريد الطبيعي التقليدي.",
    english: "Ghadames, known as the Pearl of the Desert, is a historic oasis town famous for its earthen architecture and shaded alleys."
  },
  {
    id: "zawiya",
    name: "الزاوية",
    region: "الغرب الليبي",
    image: "assets/cities/zawiya.jpg",
    summary: "مدينة ساحلية غرب طرابلس ذات مكانة تاريخية وتعليمية واقتصادية.",
    extra: "تقع على الساحل الغربي وتضم مراكز علمية ومرافق حيوية.",
    english: "Al-Zawiya is a coastal city west of Tripoli known for its strategic location, educational institutions, and community heritage."
  },
  {
    id: "derna",
    name: "درنة",
    region: "الشرق الليبي",
    image: "assets/cities/derna.jpg",
    summary: "مدينة الجبل الأخضر والوادي والعيون العذبة ذات الطابع المعماري والأدبي المميز.",
    extra: "تُعرف بعيون المياه والحدائق والمساجد والعمارة التاريخية.",
    english: "Derna is a historic city in eastern Libya nestled between Jebel Akhdar and the sea, celebrated for its springs and heritage."
  },
  {
    id: "tobruk",
    name: "طبرق",
    region: "الشرق الليبي",
    image: "assets/cities/tobruk.jpg",
    summary: "مدينة ميناء ساحلية في أقصى شرق ليبيا ذات طبيعة بحرية مميزة.",
    extra: "تتمتع بميناء طبيعي عميق وموقع ساحلي مهم شرق البلاد.",
    english: "Tobruk is a coastal port city in eastern Libya known for its natural harbor and strategic maritime setting."
  }
];

const CUISINE_DATA = [
  {
    id: "bazin",
    name: "بازين",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/bazin.jpg",
    summary: "من أشهر الأطباق الليبية التقليدية، يُحضّر من دقيق الشعير ويُقدّم مع مرق اللحم والبيض المسلوق.",
    extra: "يُعد طبقاً رئيسياً في المناسبات والولائم الليبية.",
    english: "Bazin is a traditional Libyan dish made from barley dough served with rich meat stew and boiled eggs."
  },
  {
    id: "couscous",
    name: "الكسكسي الليبي",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/couscous.jpg",
    summary: "كسكسي مطهو بالبخار مع الخضار واللحم أو القديد والقرع والحمص بنكهة التوابل الليبية.",
    extra: "من الأطباق العريقة الحاضرة على المائدة الليبية أسبوعياً وفي المناسبات.",
    english: "Libyan couscous is steamed semolina served with savory meat or dried meat (qadid), vegetables, chickpeas, and spiced broth."
  },
  {
    id: "asida",
    name: "العصيدة",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/asida.jpg",
    summary: "طبق تقليدي يُحضّر من الدقيق المطبوخ وتُقدّم ساخنة مع رب التمر أو العسل وزيت الزيتون.",
    extra: "تُقدّم غالباً في المناسبات السعيدة والاحتفالات العائلية.",
    english: "Asida is a traditional cooked dough dish commonly served warm with date syrup (rub) or honey and olive oil."
  },
  {
    id: "mbattan",
    name: "المبطن",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/mbattan.jpg",
    summary: "قطع بطاطس محشوة بتتبيلة اللحم المفروم والأعشاب، تُغمس في البيض والبقسماط وتُقلى.",
    extra: "من أشهر المقبلات والأطباق الجانبية المفضلة في المطبخ الليبي.",
    english: "Mbattaan consists of spiced minced-meat-stuffed potato slices coated and fried until golden crisp."
  },
  {
    id: "shorba",
    name: "الشربة الليبية",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/shorba.jpg",
    summary: "حساء ليبية غنية باللحم والطماطم والنعناع المجفف والحمص والتوابل المميزة.",
    extra: "تبرز بشكل خاص على مائدة الإفطار في شهر رمضان وطوال العام.",
    english: "Libyan shorba is a hearty tomato-based meat and herb soup seasoned with dried mint, chickpeas, and warm spices."
  },
  {
    id: "roshd-kuskas",
    name: "رشدة الكسكاس",
    category: "أكلة شعبية ليبية",
    image: "assets/cuisine/rushda.jpg",
    summary: "معكرونة رفيعة منزلية مطهوة بالبخار على الكسكاس وتُقدّم مع مرق اللحم أو الدجاج.",
    extra: "من الأطباق الشعبية ذات النكهة الأصيلة والمحبوبة.",
    english: "Rushdat al-kuskas features steamed thin pasta noodles served with flavorful meat or poultry broth."
  }
];

function createFallbackSvg(label, bgHex) {
  const safeText = encodeURIComponent(label);
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='360' viewBox='0 0 600 360'%3E%3Crect width='600' height='360' fill='${encodeURIComponent(bgHex)}'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='Cairo, sans-serif' font-size='34' font-weight='bold'%3E${safeText}%3C/text%3E%3C/svg%3E`;
}

function renderCards(items, containerId, typeLabel, fallbackColor) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "interactive-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.name} - ${typeLabel}`);

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.src = createFallbackSvg(item.name, fallbackColor);
    });

    const imgWrap = document.createElement("div");
    imgWrap.className = "card-image-wrap";
    imgWrap.appendChild(img);

    const content = document.createElement("div");
    content.className = "card-content";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name;

    const hint = document.createElement("span");
    hint.className = "card-hint";
    hint.textContent = "اضغط لعرض التفاصيل";

    content.appendChild(title);
    content.appendChild(hint);

    card.appendChild(imgWrap);
    card.appendChild(content);

    const openHandler = () => openDetailModal(item, typeLabel, fallbackColor);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });

    container.appendChild(card);
  });
}

function openDetailModal(item, typeLabel, fallbackColor) {
  const modal = document.getElementById("detail-modal");
  const modalImg = document.getElementById("modal-image");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalDesc = document.getElementById("modal-description");
  const modalExtra = document.getElementById("modal-extra");
  const modalEnglish = document.getElementById("modal-english");

  modalImg.src = item.image;
  modalImg.alt = item.name;
  modalImg.onerror = () => {
    modalImg.src = createFallbackSvg(item.name, fallbackColor);
  };

  modalBadge.textContent = typeLabel;
  modalTitle.textContent = item.name;
  modalSubtitle.textContent = item.region || item.category || "";
  modalDesc.textContent = item.summary;
  modalExtra.textContent = item.extra || "";
  modalEnglish.textContent = item.english || "";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function initWelcomeScreen() {
  const welcomeScreen = document.getElementById("welcome-screen");
  const enterBtn = document.getElementById("enter-encyclopedia-btn");
  if (!welcomeScreen || !enterBtn) return;

  enterBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
  });
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle-btn");
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("light-mode", !isDark);
    if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
    if (labelEl) labelEl.textContent = isDark ? "الوضع النهاري" : "الوضع الداكن";
    localStorage.setItem("libyaEncyclopediaDarkMode", isDark ? "1" : "0");
  };

  const savedTheme = localStorage.getItem("libyaEncyclopediaDarkMode") === "1";
  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const nextDark = !document.body.classList.contains("dark-mode");
      applyTheme(nextDark);
    });
  }
}

function initBannerFallback() {
  const bannerImg = document.getElementById("featured-banner-img");
  if (!bannerImg) return;
  bannerImg.addEventListener("error", () => {
    bannerImg.src = createFallbackSvg("الموسوعة الليبية الشاملة", "#1e3a8a");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initWelcomeScreen();
  initThemeToggle();
  initBannerFallback();

  renderCards(CITIES_DATA, "cities-grid", "مدينة ليبية", "#1d4ed8");
  renderCards(CUISINE_DATA, "cuisine-grid", "أكلة شعبية", "#b91c1c");

  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalBackdrop = document.getElementById("detail-modal");

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeDetailModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeDetailModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDetailModal();
  });
});
