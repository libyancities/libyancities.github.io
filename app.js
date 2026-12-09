(function () {
  const state = {
    lang: "ar",
    region: "all",
    search: "",
    storyIndex: 0
  };

  const body = document.body;
  const welcomeSplash = document.getElementById("welcomeSplash");
  const enterEncyclopediaBtn = document.getElementById("enterEncyclopediaBtn");

  const optionsMenuBtn = document.getElementById("optionsMenuBtn");
  const optionsDropdownPanel = document.getElementById("optionsDropdownPanel");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const aboutEncyclopediaBtn = document.getElementById("aboutEncyclopediaBtn");
  const citiesIndexBtn = document.getElementById("citiesIndexBtn");
  const citiesDropdownMenu = document.getElementById("citiesDropdownMenu");

  const citiesGrid = document.getElementById("citiesGrid");
  const foodCitiesGrid = document.getElementById("foodCitiesGrid");
  const glossaryGrid = document.getElementById("glossaryGrid");
  const citySearchInput = document.getElementById("citySearchInput");
  const regionBtns = document.querySelectorAll(".pill-btn");

  const storyCityHeading = document.getElementById("storyCityHeading");
  const storyTextAr = document.getElementById("storyTextAr");
  const storyTextEn = document.getElementById("storyTextEn");
  const nextStoryBtn = document.getElementById("nextStoryBtn");

  const cityModalBackdrop = document.getElementById("cityModalBackdrop");
  const closeCityModalBtn = document.getElementById("closeCityModalBtn");
  const cityModalBody = document.getElementById("cityModalBody");

  const foodModalBackdrop = document.getElementById("foodModalBackdrop");
  const closeFoodModalBtn = document.getElementById("closeFoodModalBtn");
  const foodModalTitle = document.getElementById("foodModalTitle");
  const foodModalSubtitle = document.getElementById("foodModalSubtitle");
  const foodModalList = document.getElementById("foodModalList");

  const aboutModalBackdrop = document.getElementById("aboutModalBackdrop");
  const closeAboutModalBtn = document.getElementById("closeAboutModalBtn");
  const backToTopBtn = document.getElementById("backToTopBtn");

  function dismissWelcome() {
    if (welcomeSplash) {
      welcomeSplash.classList.add("hidden");
    }
  }

  enterEncyclopediaBtn.addEventListener("click", dismissWelcome);
  welcomeSplash.addEventListener("click", (e) => {
    if (e.target === welcomeSplash) {
      dismissWelcome();
    }
  });

  function updateLanguageUI() {
    const isEn = state.lang === "en";
    document.documentElement.lang = isEn ? "en" : "ar";
    document.documentElement.dir = isEn ? "ltr" : "rtl";
    body.setAttribute("dir", isEn ? "ltr" : "rtl");

    optionsMenuBtn.textContent = isEn ? "Options ▾" : "الخيارات ▾";
    document.getElementById("mainTitle").textContent = isEn
      ? "Comprehensive Libyan Encyclopedia"
      : "الموسوعة الليبية الشاملة";

    document.getElementById("heroSubtitle").textContent = isEn
      ? "Documentation of Islamic history, jihad and mujahideen legacy, local stories, traditional cuisine, and geographic locations of Libyan cities in Arabic and English."
      : "توثيق للتاريخ الإسلامي، ومسيرة الجهاد والمجاهدين، والقصص المحلية، والأكلات الشعبية، والمواقع الجغرافية للمدن الليبية باللغتين العربية والإنجليزية.";

    document.getElementById("storyBadge").textContent = isEn
      ? "Story of the Day & Featured City"
      : "قصة اليوم ومدينة مختارة";

    nextStoryBtn.textContent = isEn ? "Another Story" : "قصة أخرى";

    document.getElementById("citiesSectionTitle").textContent = isEn ? "Cities" : "المدن";
    document.getElementById("citiesSectionSubtitle").textContent = isEn
      ? "Click any city card to open a popup showing its Islamic history, Companions, jihad and mujahideen, a story from its history, traditional foods, and geographic location via Google Earth and temperature with English translation."
      : "اضغط على بطاقة أي مدينة لفتح نافذة منبثقة تعرض تاريخها الإسلامي، الصحابة، الجهاد والمجاهدين، قصة من تاريخها، الأكلات الشعبية، وموقعها الجغرافي عبر Google Earth ودرجة الحرارة مع الترجمة الإنجليزية.";

    citySearchInput.placeholder = isEn
      ? "Search by city, traditional dish, or mujahid..."
      : "ابحث باسم المدينة، أو أكلة شعبية، أو اسم مجاهد...";

    document.getElementById("filterAllBtn").textContent = isEn ? "All" : "الكل";
    document.getElementById("filterWestBtn").textContent = isEn ? "Western Region" : "المنطقة الغربية";
    document.getElementById("filterEastBtn").textContent = isEn ? "Eastern Region" : "المنطقة الشرقية";
    document.getElementById("filterSouthBtn").textContent = isEn ? "Southern Region" : "المنطقة الجنوبية";

    document.getElementById("foodsSectionTitle").textContent = isEn
      ? "Traditional Foods of Libyan Cities"
      : "الأكلات الشعبية للمدن الليبية";
    document.getElementById("foodsSectionSubtitle").textContent = isEn
      ? "Click any city card to view its best-known traditional dishes in Arabic and English."
      : "اضغط على بطاقة أي مدينة لاستعراض أشهر الأكلات الشعبية المرتبطة بها باللغتين العربية والإنجليزية.";

    document.getElementById("glossarySectionTitle").textContent = isEn
      ? "Libyan Heritage & Terms Glossary"
      : "قاموس المصطلحات والتراث الليبي";
    document.getElementById("glossarySectionSubtitle").textContent = isEn
      ? "Definitions of traditional dishes and Libyan cultural and social terms with English translations."
      : "تعريف بالمأكولات التراثية والمصطلحات الثقافية والاجتماعية الليبية مع ترجمتها إلى الإنجليزية.";

    document.getElementById("contactUsLabel").textContent = isEn ? "Contact Us" : "تواصل معنا";

    document.getElementById("footerNote").textContent = isEn
      ? "Comprehensive Libyan Encyclopedia — Heritage, History, Geography & Traditional Cuisine"
      : "الموسوعة الليبية الشاملة — توثيق التراث والتاريخ والجغرافيا والمطبخ الشعبي";

    renderDropdown();
    renderStoryOfDay();
    renderCities();
    renderFoodCities();
    renderGlossary();
  }

  function renderDropdown() {
    const isEn = state.lang === "en";
    citiesDropdownMenu.innerHTML = "";
    CITIES_DATA.forEach((city) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dropdown-city-item";
      btn.innerHTML = `<span>${isEn ? city.name_en : city.name_ar}</span><span>${isEn ? city.name_ar : city.name_en}</span>`;
      btn.addEventListener("click", () => {
        optionsDropdownPanel.classList.remove("open");
        citiesDropdownMenu.classList.remove("open");
        openCityModal(city);
      });
      citiesDropdownMenu.appendChild(btn);
    });
  }

  function renderStoryOfDay() {
    const city = CITIES_DATA[state.storyIndex % CITIES_DATA.length];
    storyCityHeading.textContent = `${city.name_ar} — ${city.name_en}`;
    storyTextAr.textContent = city.story_ar;
    storyTextEn.textContent = city.story_en;
  }

  function matchesFilter(city) {
    const matchesRegion = state.region === "all" || city.region === state.region;
    if (!matchesRegion) return false;
    const q = state.search.trim().toLowerCase();
    if (!q) return true;

    const haystack = [
      city.name_ar,
      city.name_en,
      city.region_ar,
      city.region_en,
      city.islamic_ar,
      city.companions_ar,
      city.jihad_ar,
      city.mujahideen_ar,
      city.story_ar,
      ...(city.foods_ar || []),
      ...(city.foods_en || [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  }

  function openCityModal(city) {
    const foodsChips = city.foods_ar
      .map((f, idx) => `<span class="food-chip">${f} (${city.foods_en[idx] || ""})</span>`)
      .join("");

    const earthUrl = `https://earth.google.com/web/@${city.lat},${city.lon},1200a,15000d,35y,0h,0t,0r`;

    cityModalBody.innerHTML = `
      <div class="city-modal-header">
        <div>
          <h3 class="modal-title" id="cityModalTitle">${city.name_ar} — ${city.name_en}</h3>
          <span class="modal-subtitle">${city.region_ar} • ${city.region_en}</span>
        </div>
      </div>

      <div class="detail-block">
        <div class="detail-label">التاريخ الإسلامي — Islamic History</div>
        <p class="detail-ar">${city.islamic_ar}</p>
        <p class="detail-en">${city.islamic_en}</p>
      </div>

      <div class="detail-block">
        <div class="detail-label">الصحابة — Companions</div>
        <p class="detail-ar">${city.companions_ar}</p>
        <p class="detail-en">${city.companions_en}</p>
      </div>

      <div class="detail-block">
        <div class="detail-label">التاريخ الجهادي والمجاهدون — Jihad & Mujahideen</div>
        <p class="detail-ar"><strong>الجهاد:</strong> ${city.jihad_ar}</p>
        <p class="detail-ar"><strong>المجاهدون:</strong> ${city.mujahideen_ar}</p>
        <p class="detail-en"><strong>Jihad:</strong> ${city.jihad_en}</p>
        <p class="detail-en"><strong>Mujahideen:</strong> ${city.mujahideen_en}</p>
      </div>

      <div class="detail-block">
        <div class="detail-label">قصة من تاريخ المدينة — Story from City History</div>
        <p class="detail-ar">${city.story_ar}</p>
        <p class="detail-en">${city.story_en}</p>
      </div>

      <div class="detail-block">
        <div class="detail-label">الأكلات الشعبية للمدينة — Traditional Foods</div>
        <div class="chips-row">${foodsChips}</div>
      </div>

      <div class="geo-weather-card">
        <div class="geo-meta-row">
          <span>📍 ${city.lat.toFixed(4)}°N, ${city.lon.toFixed(4)}°E</span>
          <span class="weather-badge">🌡️ ${city.temp_c}°C</span>
        </div>
        <a href="${earthUrl}" target="_blank" rel="noopener noreferrer" class="earth-link-btn">
          فتح الموقع في Google Earth
        </a>
      </div>
    `;

    cityModalBackdrop.classList.add("open");
    cityModalBackdrop.setAttribute("aria-hidden", "false");
  }

  // Homepage city cards show city name and clean image frame only; details pop up on click
  function renderCities() {
    const filtered = CITIES_DATA.filter(matchesFilter);
    citiesGrid.innerHTML = "";

    if (!filtered.length) {
      citiesGrid.innerHTML = `<p class="section-subtitle">${
        state.lang === "en" ? "No matching cities found." : "لا توجد مدن مطابقة لبحثك حالياً."
      }</p>`;
      return;
    }

    filtered.forEach((city) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "city-interactive-card";
      card.id = `city-${city.id}`;
      card.innerHTML = `
        <div class="city-card-media-placeholder">${state.lang === "en" ? city.name_en : city.name_ar}</div>
        <div class="city-card-label">${state.lang === "en" ? city.name_en : city.name_ar}</div>
      `;
      card.addEventListener("click", () => openCityModal(city));
      citiesGrid.appendChild(card);
    });
  }

  function openFoodModal(city) {
    foodModalTitle.textContent = `الأكلات الشعبية في ${city.name_ar} (${city.name_en})`;
    foodModalSubtitle.textContent = "أشهر الأطباق التقليدية والمأكولات الشعبية المرتبطة بالمدينة";
    foodModalList.innerHTML = "";

    (city.food_details || []).forEach((item) => {
      const div = document.createElement("div");
      div.className = "modal-food-item";
      div.innerHTML = `
        <div class="modal-food-ar">${item.ar}</div>
        <div class="modal-food-en">${item.en}</div>
      `;
      foodModalList.appendChild(div);
    });

    foodModalBackdrop.classList.add("open");
    foodModalBackdrop.setAttribute("aria-hidden", "false");
  }

  function renderFoodCities() {
    foodCitiesGrid.innerHTML = "";
    CITIES_DATA.forEach((city) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "food-city-card";
      btn.innerHTML = `
        <div class="food-city-card-title">${city.name_ar}</div>
        <div class="food-city-card-sub">${city.name_en} • (${city.foods_ar.length})</div>
      `;
      btn.addEventListener("click", () => openFoodModal(city));
      foodCitiesGrid.appendChild(btn);
    });
  }

  function renderGlossary() {
    glossaryGrid.innerHTML = "";
    GLOSSARY_DATA.forEach((g) => {
      const card = document.createElement("article");
      card.className = "glossary-card";
      card.innerHTML = `
        <div class="glossary-term-ar">${g.term_ar}</div>
        <div class="glossary-term-en">${g.term_en}</div>
        <p class="glossary-desc-ar">${g.desc_ar}</p>
        <p class="glossary-desc-en">${g.desc_en}</p>
      `;
      glossaryGrid.appendChild(card);
    });
  }

  // Click toggle for top-left options dropdown (in addition to CSS hover)
  optionsMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = optionsDropdownPanel.classList.toggle("open");
    optionsMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  citiesIndexBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = citiesDropdownMenu.classList.toggle("open");
    citiesIndexBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!document.getElementById("optionsDropdown").contains(e.target)) {
      optionsDropdownPanel.classList.remove("open");
      citiesDropdownMenu.classList.remove("open");
      optionsMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  langToggleBtn.addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    updateLanguageUI();
  });

  themeToggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");
  });

  aboutEncyclopediaBtn.addEventListener("click", () => {
    optionsDropdownPanel.classList.remove("open");
    aboutModalBackdrop.classList.add("open");
    aboutModalBackdrop.setAttribute("aria-hidden", "false");
  });

  closeCityModalBtn.addEventListener("click", () => {
    cityModalBackdrop.classList.remove("open");
    cityModalBackdrop.setAttribute("aria-hidden", "true");
  });

  closeAboutModalBtn.addEventListener("click", () => {
    aboutModalBackdrop.classList.remove("open");
    aboutModalBackdrop.setAttribute("aria-hidden", "true");
  });

  closeFoodModalBtn.addEventListener("click", () => {
    foodModalBackdrop.classList.remove("open");
    foodModalBackdrop.setAttribute("aria-hidden", "true");
  });

  cityModalBackdrop.addEventListener("click", (e) => {
    if (e.target === cityModalBackdrop) {
      cityModalBackdrop.classList.remove("open");
      cityModalBackdrop.setAttribute("aria-hidden", "true");
    }
  });

  foodModalBackdrop.addEventListener("click", (e) => {
    if (e.target === foodModalBackdrop) {
      foodModalBackdrop.classList.remove("open");
      foodModalBackdrop.setAttribute("aria-hidden", "true");
    }
  });

  aboutModalBackdrop.addEventListener("click", (e) => {
    if (e.target === aboutModalBackdrop) {
      aboutModalBackdrop.classList.remove("open");
      aboutModalBackdrop.setAttribute("aria-hidden", "true");
    }
  });

  nextStoryBtn.addEventListener("click", () => {
    state.storyIndex = (state.storyIndex + 1) % CITIES_DATA.length;
    renderStoryOfDay();
  });

  citySearchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCities();
  });

  regionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      regionBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.region = btn.dataset.region;
      renderCities();
    });
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 360) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateLanguageUI();
})();
