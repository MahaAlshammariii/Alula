/* =========================================================================
   ALULA TOURISM WEBSITE — SCRIPT
   Sections: language toggle, mobile nav, trip planner, interactive map,
             activities grid.
   ========================================================================= */

(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     0. STATE
     ---------------------------------------------------------------------- */
  let currentLang = "ar"; // "ar" | "en" — drives every dynamic render below

  /* ----------------------------------------------------------------------
     1. DATA — landmarks (Interactive Map) & activities (Activities section)
     Each item carries both languages so the whole UI can flip instantly.
     ---------------------------------------------------------------------- */
  const LANDMARKS = [
    {
      id: "hegra",
      icon: "🏛️",
      top: "44%",
      left: "35%",
      image: "assets/images/hegra-tomb.jpg",
      tag: { ar: "موقع تراث عالمي", en: "World Heritage Site" },
      name: { ar: "الحِجر (مدائن صالح)", en: "Hegra (Madain Saleh)" },
      desc: {
        ar: "أول موقع سعودي يُدرج على قائمة التراث العالمي لليونسكو، ويضم أكثر من مئة مقبرة منحوتة بدقة مذهلة في واجهات صخرية شاهقة، خلّفها الأنباط قبل أكثر من ألفي عام. تجوّل بين هذه الآثار يأخذك في رحلة عبر الزمن إلى حضارة عريقة ازدهرت على طرق القوافل التجارية.",
        en: "Saudi Arabia's first UNESCO World Heritage Site, home to over a hundred monumental tombs carved with astonishing precision into towering rock faces by the Nabataeans over two thousand years ago. Walking among these ruins is a journey back to a civilization that flourished along ancient caravan trade routes.",
      },
      fact: { ar: "أفضل وقت للزيارة: الصباح الباكر", en: "Best time to visit: early morning" },
    },
    {
      id: "oldtown",
      icon: "🏘️",
      top: "54%",
      left: "44%",
      image: "assets/images/old-town.jpg",
      tag: { ar: "تراث معماري", en: "Architectural Heritage" },
      name: { ar: "البلدة القديمة", en: "AlUla Old Town" },
      desc: {
        ar: "متاهة من الأزقة الطينية والمنازل التاريخية التي سكنها أهل العلا لقرون قبل أن يُعاد إحياؤها كوجهة نابضة بالحياة. تمتلئ اليوم بالمقاهي والمعارض الفنية والمحال الحرفية، وتقدّم للزائر تجربة أصيلة تمزج بين عبق الماضي وروح الحاضر.",
        en: "A maze of mudbrick alleyways and historic homes once inhabited by AlUla's residents for centuries, now beautifully restored into a lively destination filled with cafés, art galleries, and craft shops — blending timeless heritage with contemporary charm.",
      },
      fact: { ar: "أفضل وقت للزيارة: عند الغروب", en: "Best time to visit: sunset" },
    },
    {
      id: "elephant",
      icon: "🐘",
      top: "62%",
      left: "56%",
      image: "assets/images/elephant-rock.jpg",
      tag: { ar: "معلم طبيعي", en: "Natural Landmark" },
      name: { ar: "جبل الفيل (Elephant Rock)", en: "Elephant Rock (Jabal AlFil)" },
      desc: {
        ar: "منحوتة صخرية طبيعية مذهلة شكّلتها قوى التعرية عبر آلاف السنين، لتأخذ هيئة فيل ضخم يتكئ بجذعه على الأرض. يتحوّل المكان مساءً إلى وجهة سياحية حيّة بمقاهيها ومقاعدها المطلة على الصحراء، وتُقام فيه أمسيات موسيقية تحت سماء مرصّعة بالنجوم.",
        en: "A breathtaking natural rock formation sculpted by thousands of years of erosion into the striking silhouette of an elephant resting its trunk on the desert floor. By evening, the site comes alive with cafés, desert-view seating, and live music beneath a star-filled sky.",
      },
      fact: { ar: "أفضل وقت للزيارة: الغروب", en: "Best time to visit: sunset" },
    },
    {
      id: "maraya",
      icon: "🪞",
      top: "46%",
      left: "65%",
      image: "assets/images/maraya.jpg",
      tag: { ar: "أيقونة معاصرة", en: "Contemporary Icon" },
      name: { ar: "مرايا (Maraya)", en: "Maraya" },
      desc: {
        ar: "أكبر مبنى مرايا في العالم، تنعكس عليه جبال العلا وسماؤها حتى يكاد يختفي في محيطه الصحراوي. يستضيف هذا الصرح المعماري المذهل حفلات وفعاليات ثقافية عالمية، ويُعد أيقونة معاصرة تجمع بين الفن والطبيعة في قلب الصحراء.",
        en: "The world's largest mirrored building, reflecting AlUla's mountains and sky until it almost vanishes into the desert around it. This striking landmark hosts world-class concerts and cultural events — a contemporary icon where art and nature meet.",
      },
      fact: { ar: "أفضل وقت للزيارة: بعد الظهر", en: "Best time to visit: afternoon" },
    },
    {
      id: "railway",
      icon: "🚂",
      top: "38%",
      left: "54%",
      image: "assets/images/hejaz-railway.jpg",
      tag: { ar: "متحف مفتوح", en: "Open-Air Museum" },
      name: { ar: "سكة حديد الحجاز", en: "Hejaz Railway" },
      desc: {
        ar: "شاهد تاريخي على واحد من أعظم المشاريع الهندسية في القرن العشرين، حيث كانت محطة العلا جزءًا من خط سكة حديد الحجاز الذي ربط دمشق بالمدينة المنورة. اليوم تحوّلت المحطة القديمة والقاطرات المتبقية إلى متحف مفتوح يروي حكايات القوافل والحجاج والمهندسين الذين شيّدوا هذا الإنجاز.",
        en: "A historic testament to one of the 20th century's great engineering feats — AlUla Station once linked Damascus to Madinah along the Hejaz Railway. Today the restored station and surviving locomotives form an open-air museum telling the stories of pilgrims, caravans, and engineers.",
      },
      fact: { ar: "أفضل وقت للزيارة: الصباح", en: "Best time to visit: morning" },
    },
  ];

  const ACTIVITIES = [
    {
      id: "balloon",
      image: "assets/images/balloon.jpg",
      name: { ar: "رحلة المنطاد", en: "Hot Air Balloon Ride" },
      desc: {
        ar: "حلّق فوق كثبان العلا الذهبية في رحلة بمنطاد الهواء الساخن عند الفجر، ورافق أول خيوط الشمس وهي ترسم ظلال الجبال.",
        en: "Drift above AlUla's golden dunes in a sunrise hot air balloon and watch the first light paint shadows across the mountains.",
      },
    },
    {
      id: "stars",
      image: "assets/images/stargazing.jpg",
      name: { ar: "التخييم تحت النجوم", en: "Stargazing Under the Stars" },
      desc: {
        ar: "استلقِ تحت واحدة من أصفى سماوات العالم ليلًا، وتتبّع النجوم في أمسية رصد فلكي وسط صحراء هادئة.",
        en: "Lie back under one of the clearest night skies on Earth and trace the constellations during a peaceful desert stargazing evening.",
      },
    },
    {
      id: "horseback",
      image: "assets/images/horseback-riding.jpg",
      name: { ar: "ركوب الخيل", en: "Horseback Riding" },
      desc: {
        ar: "عِش تجربة هادئة ومهيبة في رحلة على ظهور الخيل عبر الممرات الرملية وسفوح الجبال.",
        en: "Experience a serene and majestic journey on horseback across sandy trails and mountain foothills.",
      },
    },
    {
      id: "hike",
      image: "assets/images/canyon-hiking.jpg",
      name: { ar: "تسلّق الأودية", en: "Canyon Hiking" },
      desc: {
        ar: "تسلّق الصخور وامشِ عبر الأودية الضيقة المنحوتة بفعل الرياح والمياه على مدى ملايين السنين، في مغامرة تناسب محبي الاستكشاف.",
        en: "Climb and hike through narrow canyons carved by wind and water over millions of years — an adventure made for explorers.",
      },
    },
    {
      id: "dinner",
      image: "assets/images/desert-dinner.jpg",
      name: { ar: "عشاء صحراوي", en: "Desert Dinner" },
      desc: {
        ar: "استمتع بعشاء راقٍ تحت النجوم، حيث تلتقي النكهات المحلية الأصيلة بأجواء الصحراء الساحرة.",
        en: "Savor a refined dinner beneath the stars, where authentic local flavors meet the enchanting atmosphere of the desert.",
      },
    },
    {
      id: "quadbike",
      image: "assets/images/dune-buggy.jpg",
      name: { ar: "ركوب الدبابات", en: "Quad Biking / Dune Buggies" },
      desc: {
        ar: "استمتع برحلة مثيرة ومغامرة على متن دبابات الرمال عبر التضاريس الصحراوية الوعرة.",
        en: "Enjoy an exciting and adventurous ride through the rugged desert terrain on a quad bike or dune buggy.",
      },
    },
  ];

  /* Trip-type tags per landmark / activity — used by the planner algorithm.
     Only "family" | "friends" | "adventure" are selectable (see #typePicker). */
  const LANDMARK_TAGS = {
    hegra: ["adventure", "family", "friends"],
    oldtown: ["family", "friends"],
    elephant: ["family", "friends", "adventure"],
    maraya: ["friends"],
    railway: ["family"],
  };
  const ACTIVITY_TAGS = {
    balloon: ["friends", "family"],
    stars: ["family", "friends"],
    horseback: ["family", "friends"],
    hike: ["adventure"],
    dinner: ["family"],
    quadbike: ["adventure", "friends"],
  };

  /* ----------------------------------------------------------------------
     2. LANGUAGE TOGGLE
     Swaps every [data-ar]/[data-en] node's text and flips dir/lang, then
     re-renders the JS-driven sections so they pick up the new language too.
     ---------------------------------------------------------------------- */
  function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-en]").forEach((el) => {
      el.innerHTML = currentLang === "ar" ? el.dataset.ar : el.dataset.en;
    });

    const label = document.querySelector("[data-lang-label]");
    if (label) label.textContent = currentLang === "ar" ? "EN" : "AR";

    renderMap();
    renderActivities();
    renderItinerary(); // refresh any already-generated plan in the new language
  }

  function initLangToggle() {
    const btn = document.getElementById("langToggle");
    btn.addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      applyLanguage();
    });
  }

  /* ----------------------------------------------------------------------
     3. MOBILE NAVIGATION
     ---------------------------------------------------------------------- */
  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");

    toggle.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ----------------------------------------------------------------------
     4. TRIP PLANNER
     ---------------------------------------------------------------------- */
  let selectedDays = 1;
  let selectedType = "family";
  let lastPlanGenerated = false;

  function initPlanner() {
    document.querySelectorAll(".day-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".day-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedDays = Number(btn.dataset.day);
      });
    });

    document.querySelectorAll(".type-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".type-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedType = btn.dataset.type;
      });
    });

    document.getElementById("generateBtn").addEventListener("click", () => {
      lastPlanGenerated = true;
      renderItinerary();
      document.getElementById("itineraryResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* Ranks a pool of tagged items so entries matching the chosen trip type
     come first, then cycles through them for however many days are needed. */
  function pickForDays(pool, tagMap, type, days) {
    const ranked = [...pool].sort((a, b) => {
      const aMatch = tagMap[a.id].includes(type) ? 0 : 1;
      const bMatch = tagMap[b.id].includes(type) ? 0 : 1;
      return aMatch - bMatch;
    });
    const picks = [];
    for (let i = 0; i < days; i++) picks.push(ranked[i % ranked.length]);
    return picks;
  }

  function renderItinerary() {
    const container = document.getElementById("itineraryResult");
    if (!lastPlanGenerated) {
      container.innerHTML = "";
      return;
    }

    const landmarkPicks = pickForDays(LANDMARKS, LANDMARK_TAGS, selectedType, selectedDays);
    const activityPicks = pickForDays(ACTIVITIES, ACTIVITY_TAGS, selectedType, selectedDays);

    const dayLabel = currentLang === "ar" ? "اليوم" : "Day";
    const visitLabel = currentLang === "ar" ? "زيارة" : "Visit";

    container.innerHTML = landmarkPicks
      .map((landmark, i) => {
        const activity = activityPicks[i];
        return `
          <div class="itinerary-day" style="animation-delay:${i * 0.08}s">
            <span class="day-num">${i + 1}</span>
            <div>
              <h4>${dayLabel} ${i + 1} — ${visitLabel} ${landmark.name[currentLang]}</h4>
              <p>${landmark.desc[currentLang].split(/(?<=[.。])\s/)[0]}</p>
              <p class="activity-line">◆ ${activity.desc[currentLang]}</p>
            </div>
          </div>`;
      })
      .join("");
  }

  /* ----------------------------------------------------------------------
     5. INTERACTIVE MAP
     ---------------------------------------------------------------------- */
  function renderMap() {
    const canvas = document.getElementById("mapCanvas");
    canvas.innerHTML = LANDMARKS.map(
      (l) => `
        <button class="map-pin" style="top:${l.top}; left:${l.left};" data-id="${l.id}" type="button">
          <span class="pin-dot"><span class="pin-icon">${l.icon}</span></span>
          <span class="pin-label">${l.name[currentLang]}</span>
        </button>`
    ).join("");

    canvas.querySelectorAll(".map-pin").forEach((pin) => {
      pin.addEventListener("click", () => openModal(pin.dataset.id));
    });
  }

  function openModal(id) {
    const landmark = LANDMARKS.find((l) => l.id === id);
    if (!landmark) return;

    const media = document.getElementById("modalMedia");
    media.style.background = `center/cover url("${landmark.image}")`;

    document.getElementById("modalTag").textContent = landmark.tag[currentLang];
    document.getElementById("modalTitle").textContent = landmark.name[currentLang];
    document.getElementById("modalDesc").textContent = landmark.desc[currentLang];
    document.getElementById("modalFact").textContent = landmark.fact[currentLang];

    document.getElementById("modalBackdrop").classList.add("open");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
  }

  /* Map zoom: scales #mapCanvas (map image + pins together) around its center;
     .map-frame clips the overflow so the frame's own size never changes. */
  const ZOOM_MIN = 1;
  const ZOOM_MAX = 2;
  const ZOOM_STEP = 0.25;
  let mapZoom = ZOOM_MIN;

  function applyMapZoom() {
    document.getElementById("mapCanvas").style.transform = `scale(${mapZoom})`;
    document.getElementById("zoomInBtn").disabled = mapZoom >= ZOOM_MAX;
    document.getElementById("zoomOutBtn").disabled = mapZoom <= ZOOM_MIN;
  }

  function initMapZoom() {
    document.getElementById("zoomInBtn").addEventListener("click", () => {
      mapZoom = Math.min(ZOOM_MAX, mapZoom + ZOOM_STEP);
      applyMapZoom();
    });
    document.getElementById("zoomOutBtn").addEventListener("click", () => {
      mapZoom = Math.max(ZOOM_MIN, mapZoom - ZOOM_STEP);
      applyMapZoom();
    });
    applyMapZoom();
  }

  function initModal() {
    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ----------------------------------------------------------------------
     6. ACTIVITIES & EVENTS (cards = image + brief description only)
     ---------------------------------------------------------------------- */
  function renderActivities() {
    const grid = document.getElementById("activitiesGrid");
    grid.innerHTML = ACTIVITIES.map(
      (a) => `
        <article class="activity-card">
          <div class="activity-image" style="background-image:url('${a.image}')"></div>
          <h3>${a.name[currentLang]}</h3>
          <p>${a.desc[currentLang]}</p>
        </article>`
    ).join("");
  }

  /* ----------------------------------------------------------------------
     7. INIT
     ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLangToggle();
    initMobileNav();
    initPlanner();
    initModal();
    initMapZoom();
    renderMap();
    renderActivities();
    applyLanguage(); // sets initial dir/lang consistently (Arabic by default)
  });
})();
