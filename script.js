// База данных ароматов Scentoria
const perfumes = [
  {
    id: 1,
    name: "L'Or Noir",
    brand: "Scentoria Privé",
    category: ["unisex", "niche", "oriental", "bestseller"],
    family: "oriental",
    style: "mysterious",
    occasion: "evening",
    price30: 14500,
    price50: 21500,
    price100: 32000,
    longevity: "Экстра (24+ ч)",
    intensity: "Высокая • Густой шлейф",
    season: "Осень / Зима",
    rating: 4.9,
    tag: "Бестселлер",
    color: "linear-gradient(180deg, rgba(212,175,55,0.45), rgba(120,74,12,0.85))",
    desc: "Гипнотический эликсир с выдержанным камбоджийским удом, шафраном и тёплой мадагаскарской ванилью. Создан для тех, кто оставляет незабываемое впечатление.",
    notes: {
      top: ["Шафран", "Бергамот", "Розовый перец"],
      heart: ["Роза", "Ладан", "Кашемировое дерево"],
      base: ["Уд", "Ваниль", "Амбра"]
    },
    reviews: [
      { author: "Алина К.", text: "Держится на пальто третьи сутки! Невероятно дорогой шлейф." },
      { author: "Максим В.", text: "Лучший вечерний унисекс-аромат в моей коллекции." }
    ]
  },
  {
    id: 2,
    name: "Bergamot Soleil",
    brand: "Maison Lumière",
    category: ["unisex", "bestseller"],
    family: "fresh",
    style: "sporty",
    occasion: "daily",
    price30: 11200,
    price50: 16800,
    price100: 24900,
    longevity: "Средняя (6-8 ч)",
    intensity: "Лёгкая • Искристая",
    season: "Весна / Лето",
    rating: 4.8,
    tag: "Новинка",
    color: "linear-gradient(180deg, rgba(246,232,166,0.5), rgba(196,174,88,0.75))",
    desc: "Солнечный калабрийский бергамот, морской бриз и белый мускус. Ощущение свежего утра на побережье Амальфи.",
    notes: {
      top: ["Бергамот", "Нероли", "Юзу"],
      heart: ["Зелёный чай", "Жасмин", "Морская соль"],
      base: ["Белый кедр", "Ветивер", "Мускус"]
    },
    reviews: [
      { author: "Екатерина С.", text: "Чистота и энергия во флаконе, идеален в офис и на каждый день." }
    ]
  },
  {
    id: 3,
    name: "Velvet Rose Oud",
    brand: "Velours Grasse",
    category: ["women", "niche", "oriental"],
    family: "floral",
    style: "elegant",
    occasion: "date",
    price30: 15900,
    price50: 23400,
    price100: 34500,
    longevity: "Высокая (12+ ч)",
    intensity: "Выразительная • Бархатная",
    season: "Осень / Весна",
    rating: 5.0,
    tag: "Выбор парфюмера",
    color: "linear-gradient(180deg, rgba(195,95,110,0.45), rgba(110,32,48,0.85))",
    desc: "Королевская дамасская роза из Грасса, окутанная дымкой пралине, гвоздики и благородного уда.",
    notes: {
      top: ["Личи", "Бергамот", "Малина"],
      heart: ["Роза", "Пион", "Фиалка"],
      base: ["Уд", "Ваниль", "Пачули"]
    },
    reviews: [
      { author: "София Р.", text: "Чувственный, женственный и совсем не приторный." }
    ]
  },
  {
    id: 4,
    name: "Cedar & Smoke",
    brand: "Atelier Noir",
    category: ["men", "niche"],
    family: "woody",
    style: "classic",
    occasion: "business",
    price30: 13800,
    price50: 19900,
    price100: 29500,
    longevity: "Высокая (12+ ч)",
    intensity: "Строгая • Благородная",
    season: "Всесезонный",
    rating: 4.9,
    tag: "Классика",
    color: "linear-gradient(180deg, rgba(130,115,95,0.5), rgba(58,48,38,0.88))",
    desc: "Атласский кедр, копчёный ветивер, чёрный кардамон и мягкая замша. Воплощение уверенности и безупречного вкуса.",
    notes: {
      top: ["Кардамон", "Бергамот", "Кипарис"],
      heart: ["Атласский кедр", "Ирис", "Кожа"],
      base: ["Ветивер", "Амбра", "Сандал"]
    },
    reviews: [
      { author: "Дмитрий Л.", text: "Статусный мужской парфюм без лишней резкости." }
    ]
  },
  {
    id: 5,
    name: "Amber Mystique",
    brand: "Scentoria Privé",
    category: ["women", "oriental", "bestseller"],
    family: "sweet",
    style: "mysterious",
    occasion: "evening",
    price30: 14900,
    price50: 22000,
    price100: 33200,
    longevity: "Экстра (24+ ч)",
    intensity: "Обволакивающая",
    season: "Зима / Осень",
    rating: 4.9,
    tag: "Extrait",
    color: "linear-gradient(180deg, rgba(230,145,56,0.55), rgba(145,68,14,0.88))",
    desc: "Тягучая золотая амбра, бобы тонка, пряная корица и бурбонская ваниль. Тёплый кашемировый кокон.",
    notes: {
      top: ["Шафран", "Корица", "Мандарин"],
      heart: ["Бобы тонка", "Орхидея", "Бензоин"],
      base: ["Амбра", "Ваниль", "Сандал"]
    },
    reviews: [
      { author: "Мария Т.", text: "Собираю комплименты каждый раз, когда надеваю этот аромат." }
    ]
  },
  {
    id: 6,
    name: "Santal Royale",
    brand: "Atelier Noir",
    category: ["men", "unisex", "niche"],
    family: "woody",
    style: "elegant",
    occasion: "daily",
    price30: 15200,
    price50: 22800,
    price100: 34000,
    longevity: "Высокая (12+ ч)",
    intensity: "Сбалансированная",
    season: "Всесезонный",
    rating: 4.8,
    tag: "Ниша",
    color: "linear-gradient(180deg, rgba(205,175,130,0.48), rgba(125,95,58,0.82))",
    desc: "Сливочный австралийский сандал, зелёный инжир и кардамон. Современная нишевая эстетика.",
    notes: {
      top: ["Инжир", "Кардамон", "Бергамот"],
      heart: ["Сандал", "Фиалка", "Папирус"],
      base: ["Амбра", "Кедр", "Мускус"]
    },
    reviews: [
      { author: "Игорь П.", text: "Очень комфортный древесно-сливочный аромат." }
    ]
  }
];

// Словарь описаний ингредиентов для интерактивной пирамиды нот
const ingredientDescriptions = {
  "Бергамот": "Калабрийский цитрус с благородной горчинкой — придаёт старту аромата сияющую свежесть.",
  "Шафран": "Драгоценная восточная специя («красное золото») с тёплым пряно-кожаным оттенком.",
  "Розовый перец": "Искристый пряный акцент, добавляющий композиции динамику и лёгкую остроту.",
  "Нероли": "Эфирное масло цветков горького апельсина с медово-цветочной свежестью.",
  "Юзу": "Японский цитрус с ярким, бодрящим и кристально чистым звучанием.",
  "Личи": "Сочная экзотическая нота с тонким оттенком лепестков розы.",
  "Малина": "Бархатистая ягодная кислинка, смягчающая насыщенные древесные аккорды.",
  "Кардамон": "Ароматная прохладная специя с бальзамическими и эвкалиптовыми нюансами.",
  "Корица": "Тёплая цейлонская пряность, создающая уютное гурманское сердце.",
  "Мандарин": "Сладкий солнечный цитрус, пробуждающий радостное настроение.",
  "Инжир": "Зелёно-сливочная нота спелого инжира и его терпких листьев.",
  "Роза": "Абсолют дамасской розы из Грасса — бархатный, глубокий и многогранный.",
  "Ладан": "Дымная смола, придающая композиции медитативную глубину и таинственность.",
  "Кашемировое дерево": "Мягкий древесно-мускусный аккорд, напоминающий прикосновение кашемира.",
  "Зелёный чай": "Тонкий тонизирующий аккорд свежезаваренных чайных листьев.",
  "Жасмин": "Чувственные белые цветы, собранные на рассвете для максимальной чистоты звучания.",
  "Морская соль": "Минеральный аккорд океанского бриза.",
  "Пион": "Нежный, воздушный цветочный аккорд с лёгкой росистой свежестью.",
  "Фиалка": "Пудровая бархатистая нота с зелёным акцентом фиалкового листа.",
  "Атласский кедр": "Сухая, благородная хвойно-древесная нота с теплым оттенком.",
  "Ирис": "Драгоценное масло корня ириса с аристократичным пудровым шлейфом.",
  "Кожа": "Тонкая выделка замши, придающая аромату характер и стойкость.",
  "Бобы тонка": "Тёплый орехово-карамельный аккорд с оттенком миндаля и сена.",
  "Орхидея": "Экзотический кремово-цветочный нюанс.",
  "Бензоин": "Сладковатая сиамская смола с бальзамическим ванильным оттенком.",
  "Сандал": "Кремовая, обволакивающая древесина с молочно-медовым шлейфом.",
  "Папирус": "Сухая пряно-древесная нота с лёгким дымным характером.",
  "Уд": "Редкое агаровое дерево с глубоким дымно-смолистым и гипнотическим шлейфом.",
  "Ваниль": "Натуральный стручок мадагаскарской ванили — тёплый, не приторный афродизиак.",
  "Амбра": "Тёплый, солоновато-смолистый аккорд, фиксирующий аромат на коже до 24 часов.",
  "Белый кедр": "Чистая древесная база, продлевающая свежесть верхних нот.",
  "Ветивер": "Благородные корни с землисто-дымным и прохладным древесным характером.",
  "Мускус": "Чувственный «аромат второй кожи», объединяющий все ноты пирамиды.",
  "Пачули": "Глубокие выдержанные листья пачули с шоколадно-землистым оттенком."
};

// Состояние приложения
let state = {
  category: "all",
  favorites: JSON.parse(localStorage.getItem("scentoria_favs")) || [1],
  cart: JSON.parse(localStorage.getItem("scentoria_cart")) || [],
  finderStep: 0,
  finderAnswers: {}
};

// Вопросы для Aroma Finder
const finderQuestions = [
  {
    key: "style",
    title: "1. Какой стиль и характер вам ближе?",
    options: [
      { value: "classic", label: "Классический", desc: "Безупречность, статус и гармония" },
      { value: "sporty", label: "Свежий и активный", desc: "Лёгкость, энергия и свобода" },
      { value: "elegant", label: "Элегантный", desc: "Утончённость, шарм и эстетика" },
      { value: "mysterious", label: "Загадочный", desc: "Глубина, магнетизм и страсть" }
    ]
  },
  {
    key: "family",
    title: "2. Какие аккорды вызывают у вас отклик?",
    options: [
      { value: "woody", label: "Древесные", desc: "Кедр, сандал, ветивер и замша" },
      { value: "sweet", label: "Сладкие и амбровые", desc: "Ваниль, бобы тонка, тёплая смола" },
      { value: "fresh", label: "Свежие и цитрусовые", desc: "Бергамот, морской бриз, чай" },
      { value: "floral", label: "Цветочные и восточные", desc: "Дамасская роза, жасмин, шафран" }
    ]
  },
  {
    key: "occasion",
    title: "3. Для какого случая вы ищете аромат?",
    options: [
      { value: "daily", label: "На каждый день", desc: "Универсальный спутник с утра до вечера" },
      { value: "evening", label: "Особый вечер", desc: "Торжество, театр, яркий выход" },
      { value: "date", label: "Романтическое свидание", desc: "Чувственный шлейф для двоих" },
      { value: "business", label: "Деловые встречи", desc: "Уверенность и сдержанная сила" }
    ]
  },
  {
    key: "budget",
    title: "4. Какой бюджет за флакон 50 мл комфортен?",
    options: [
      { value: 20000, label: "До 20 000 ₽", desc: "Изысканная коллекция на каждый день" },
      { value: 25000, label: "До 25 000 ₽", desc: "Авторские нишевые композиции" },
      { value: 50000, label: "Без ограничений", desc: "Редкие экстракты Scentoria Privé" }
    ]
  }
];

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndParallax();
  initNavigationTransitions();
  renderCatalog();
  renderFinder();
  updateCounters();
  bindFilterEvents();
});

// 1. Параллакс 3D-флакона при прокрутке и движении мыши
function initHeaderAndParallax() {
  const header = document.getElementById("header");
  const bottle = document.getElementById("heroBottle3D");
  const stage = document.getElementById("heroBottleStage");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 40);

    if (bottle && scrollY < 900) {
      const translateY = scrollY * 0.16;
      const rotateY = scrollY * 0.04;
      bottle.style.transform = `translateY(${translateY}px) rotateY(${rotateY}deg)`;
    }
  });

  if (stage && bottle) {
    stage.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      bottle.style.transform = `rotateY(${x * 28}deg) rotateX(${-y * 18}deg)`;
    });
    stage.addEventListener("mouseleave", () => {
      bottle.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });
  }
}

// Анимированный переход по якорным ссылкам
function initNavigationTransitions() {
  const transition = document.getElementById("pageTransition");
  document.querySelectorAll("[data-nav]").forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        e.preventDefault();
        transition.classList.add("active");
        setTimeout(() => {
          const targetEl = document.querySelector(targetId);
          if (targetEl) targetEl.scrollIntoView({ behavior: "instant" });
          setTimeout(() => transition.classList.remove("active"), 220);
        }, 260);
      }
    });
  });
}

// 2. Рендер каталога и фильтрация
function bindFilterEvents() {
  document.querySelectorAll("#categoryTabs .tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#categoryTabs .tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.category = btn.dataset.cat;
      renderCatalog();
    });
  });

  ["searchInput", "filterFamily", "filterBrand", "filterLongevity", "filterVolume", "filterNote"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderCatalog);
  });

  const priceInput = document.getElementById("filterPrice");
  priceInput.addEventListener("input", () => {
    document.getElementById("priceValue").textContent = Number(priceInput.value).toLocaleString("ru-RU") + " ₽";
    renderCatalog();
  });

  document.getElementById("resetFilters").addEventListener("click", () => {
    state.category = "all";
    document.querySelectorAll("#categoryTabs .tab-btn").forEach((b, i) => b.classList.toggle("active", i === 0));
    document.getElementById("searchInput").value = "";
    document.getElementById("filterFamily").value = "all";
    document.getElementById("filterBrand").value = "all";
    document.getElementById("filterLongevity").value = "all";
    document.getElementById("filterVolume").value = "all";
    document.getElementById("filterNote").value = "all";
    priceInput.value = 45000;
    document.getElementById("priceValue").textContent = "45 000 ₽";
    renderCatalog();
  });
}

function renderCatalog() {
  const grid = document.getElementById("productsGrid");
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const family = document.getElementById("filterFamily").value;
  const brand = document.getElementById("filterBrand").value;
  const longevity = document.getElementById("filterLongevity").value;
  const note = document.getElementById("filterNote").value;
  const maxPrice = Number(document.getElementById("filterPrice").value);

  const filtered = perfumes.filter(p => {
    const matchCat = state.category === "all" || p.category.includes(state.category);
    const matchFamily = family === "all" || p.family === family;
    const matchBrand = brand === "all" || p.brand === brand;
    const matchLong = longevity === "all" || p.longevity === longevity;
    const allNotes = [...p.notes.top, ...p.notes.heart, ...p.notes.base];
    const matchNote = note === "all" || allNotes.includes(note);
    const matchPrice = p.price50 <= maxPrice;
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search) ||
      p.brand.toLowerCase().includes(search) ||
      allNotes.some(n => n.toLowerCase().includes(search));

    return matchCat && matchFamily && matchBrand && matchLong && matchNote && matchPrice && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:40px;">По выбранным фильтрам ароматы не найдены. Попробуйте смягчить критерии поиска.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const isFav = state.favorites.includes(p.id);
    return `
      <article class="product-card">
        <div class="card-top-bar">
          <span class="card-tag">${p.tag}</span>
          <button class="fav-toggle ${isFav ? 'active' : ''}" onclick="toggleFavorite(${p.id})" title="В избранное">♥</button>
        </div>
        <div class="card-bottle-preview" onclick="openProductModal(${p.id})">
          <div class="mini-bottle" style="background:${p.color}">
            <div class="mini-bottle-label">
              <span>SCENTORIA</span>
              <span>${p.name}</span>
            </div>
          </div>
        </div>
        <div class="card-body">
          <span class="card-brand">${p.brand}</span>
          <h3 class="card-title" onclick="openProductModal(${p.id})">${p.name}</h3>
          <p class="card-notes">${p.notes.top[0]} • ${p.notes.heart[0]} • ${p.notes.base[0]}</p>
          <div class="card-meta">
            <span class="card-price">${p.price50.toLocaleString("ru-RU")} ₽ <small style="font-weight:400;color:#666">/ 50 мл</small></span>
            <span class="card-rating">★ ${p.rating}</span>
          </div>
          <div class="card-actions">
            <button class="btn-card-add" onclick="addToCart(${p.id}, 50)">В корзину</button>
            <button class="btn-card-view" onclick="openProductModal(${p.id})">360°</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// 3. AROMA FINDER (Интерактивный подбор аромата)
function renderFinder() {
  const container = document.getElementById("finderStepContent");
  const progress = document.getElementById("finderProgress");

  if (state.finderStep < finderQuestions.length) {
    const q = finderQuestions[state.finderStep];
    progress.style.width = `${((state.finderStep + 1) / finderQuestions.length) * 100}%`;

    container.innerHTML = `
      <h3 class="finder-step-title">${q.title}</h3>
      <div class="finder-options">
        ${q.options.map(opt => `
          <button class="finder-option" onclick="selectFinderOption('${q.key}', '${opt.value}')">
            <strong>${opt.label}</strong>
            <span>${opt.desc}</span>
          </button>
        `).join("")}
      </div>
    `;
  } else {
    progress.style.width = "100%";
    const recs = perfumes
      .map(p => {
        let score = 0;
        if (p.style === state.finderAnswers.style) score += 3;
        if (p.family === state.finderAnswers.family) score += 3;
        if (p.occasion === state.finderAnswers.occasion) score += 2;
        if (p.price50 <= Number(state.finderAnswers.budget)) score += 1;
        return { ...p, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    container.innerHTML = `
      <span class="eyebrow">ВАША ОЛЬФАКТОРНАЯ ФОРМУЛА ГОТОВА</span>
      <h3 class="finder-step-title">Персональная подборка Scentoria</h3>
      <div class="finder-results-grid">
        ${recs.map(p => `
          <div class="product-card">
            <div class="card-top-bar">
              <span class="card-tag">Совпадение ${Math.min(99, 76 + p.score * 3)}%</span>
            </div>
            <div class="card-body">
              <span class="card-brand">${p.brand}</span>
              <h4 class="card-title" onclick="openProductModal(${p.id})">${p.name}</h4>
              <p class="card-notes">${p.notes.top.join(", ")} • ${p.notes.base.join(", ")}</p>
              <div class="card-meta">
                <span class="card-price">${p.price50.toLocaleString("ru-RU")} ₽</span>
                <span class="card-rating">★ ${p.rating}</span>
              </div>
              <div class="card-actions">
                <button class="btn-card-add" onclick="addToCart(${p.id}, 50)">В корзину</button>
                <button class="btn-card-view" onclick="openProductModal(${p.id})">Открыть</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
      <div style="margin-top:28px;text-align:center;">
        <button class="btn btn-outline" onclick="restartFinder()">Пройти тест заново</button>
      </div>
    `;
  }
}

function selectFinderOption(key, value) {
  state.finderAnswers[key] = value;
  state.finderStep++;
  renderFinder();
}

function restartFinder() {
  state.finderStep = 0;
  state.finderAnswers = {};
  renderFinder();
}

// 4. СТРАНИЦА АРОМАТА (360° вращение + интерактивная пирамида нот + выбор объёма)
let currentVolume = 50;
let currentAngle = 0;

function openProductModal(id) {
  const p = perfumes.find(item => item.id === id);
  if (!p) return;
  currentVolume = 50;
  currentAngle = 0;

  const modal = document.getElementById("productModal");
  const body = document.getElementById("productModalBody");

  body.innerHTML = `
    <div class="product-detail-grid">
      <div>
        <div class="viewer-360-box" id="viewer360Box">
          <div class="bottle-360-stage">
            <div class="bottle-360-model" id="bottle360Model" style="background:${p.color}">
              <div class="mini-bottle-label" style="width:86px;padding:12px 6px;">
                <span>SCENTORIA</span>
                <span style="font-size:0.75rem;margin-top:4px;">${p.name}</span>
              </div>
            </div>
          </div>
          <p class="rotate-hint">↻ Потяните флакон мышью для вращения на 360°</p>
        </div>
        <div style="margin-top:20px;">
          <h4 style="font-family:var(--font-serif);color:var(--gold);margin-bottom:8px;">Отзывы ценителей (${p.reviews.length})</h4>
          ${p.reviews.map(r => `
            <div style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:0.84rem;">
              <strong style="color:var(--gold-light)">${r.author}:</strong> <span style="color:var(--text-muted)">${r.text}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div>
        <span class="eyebrow">${p.brand} • ★ ${p.rating}</span>
        <h2 style="font-family:var(--font-serif);font-size:2.6rem;line-height:1.1;">${p.name}</h2>
        <p style="color:var(--text-muted);margin-top:12px;font-size:0.92rem;">${p.desc}</p>

        <div class="specs-pills">
          <span>Стойкость: ${p.longevity}</span>
          <span>${p.intensity}</span>
          <span>Сезон: ${p.season}</span>
        </div>

        <!-- Интерактивная пирамида ароматических нот -->
        <div class="pyramid-box">
          <div class="pyramid-row">
            <span class="tier-label">Верхние ноты</span>
            <div class="note-chips">
              ${p.notes.top.map(n => `<button class="note-chip" onclick="showNoteInfo('${n}', this)">${n}</button>`).join("")}
            </div>
          </div>
          <div class="pyramid-row">
            <span class="tier-label">Ноты сердца</span>
            <div class="note-chips">
              ${p.notes.heart.map(n => `<button class="note-chip" onclick="showNoteInfo('${n}', this)">${n}</button>`).join("")}
            </div>
          </div>
          <div class="pyramid-row" style="margin-bottom:0;">
            <span class="tier-label">Базовые ноты</span>
            <div class="note-chips">
              ${p.notes.base.map(n => `<button class="note-chip" onclick="showNoteInfo('${n}', this)">${n}</button>`).join("")}
            </div>
          </div>
          <div class="note-tooltip-box" id="noteTooltipBox">
            Нажмите на любую ноту пирамиды, чтобы раскрыть её происхождение и звучание.
          </div>
        </div>

        <!-- Выбор объёма -->
        <label style="font-size:0.75rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--gold-light);">Выберите объём:</label>
        <div class="volume-selector" id="volumeSelector">
          <button class="vol-btn" data-vol="30" onclick="selectVolume(${p.id}, 30)">30 мл — ${p.price30.toLocaleString("ru-RU")} ₽</button>
          <button class="vol-btn active" data-vol="50" onclick="selectVolume(${p.id}, 50)">50 мл — ${p.price50.toLocaleString("ru-RU")} ₽</button>
          <button class="vol-btn" data-vol="100" onclick="selectVolume(${p.id}, 100)">100 мл — ${p.price100.toLocaleString("ru-RU")} ₽</button>
        </div>

        <button class="btn btn-gold full-width" id="modalAddBtn" onclick="addToCart(${p.id}, currentVolume)">
          Добавить в корзину — ${p.price50.toLocaleString("ru-RU")} ₽
        </button>
      </div>
    </div>
  `;

  modal.classList.add("open");
  init360Drag();
}

function init360Drag() {
  const box = document.getElementById("viewer360Box");
  const model = document.getElementById("bottle360Model");
  let dragging = false;
  let startX = 0;

  box.addEventListener("mousedown", (e) => {
    dragging = true;
    startX = e.clientX;
  });
  window.addEventListener("mouseup", () => dragging = false);
  window.addEventListener("mousemove", (e) => {
    if (!dragging || !model) return;
    const dx = e.clientX - startX;
    startX = e.clientX;
    currentAngle += dx * 1.4;
    model.style.transform = `rotateY(${currentAngle}deg)`;
  });
}

function showNoteInfo(noteName, btnEl) {
  document.querySelectorAll(".note-chip").forEach(c => c.classList.remove("active"));
  btnEl.classList.add("active");
  const tooltip = document.getElementById("noteTooltipBox");
  const desc = ingredientDescriptions[noteName] || "Редкий парфюмерный ингредиент высокой очистки.";
  tooltip.innerHTML = `<strong>${noteName}:</strong> ${desc}`;
}

function selectVolume(productId, vol) {
  currentVolume = vol;
  const p = perfumes.find(item => item.id === productId);
  const price = p["price" + vol];
  document.querySelectorAll("#volumeSelector .vol-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.vol) === vol);
  });
  document.getElementById("modalAddBtn").textContent = `Добавить в корзину — ${price.toLocaleString("ru-RU")} ₽`;
}

document.getElementById("closeProductModal").addEventListener("click", () => {
  document.getElementById("productModal").classList.remove("open");
});

// 5. ИЗБРАННОЕ, ПОДАРОЧНАЯ УПАКОВКА И КОРЗИНА
function toggleFavorite(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(favId => favId !== id);
    showToast("Удалено из избранного");
  } else {
    state.favorites.push(id);
    showToast("Аромат сохранён в избранное");
  }
  localStorage.setItem("scentoria_favs", JSON.stringify(state.favorites));
  updateCounters();
  renderCatalog();
}

function addToCart(id, volume = 50) {
  const p = perfumes.find(item => item.id === id);
  if (!p) return;
  const price = p["price" + volume];
  const key = `${id}-${volume}`;
  const existing = state.cart.find(item => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      name: `${p.name} (${volume} мл)`,
      price,
      qty: 1
    });
  }
  saveCart();
  showToast(`«${p.name}» (${volume} мл) добавлен в корзину`);
}

function addGiftToCart(title, price) {
  const existing = state.cart.find(item => item.name === title);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key: "gift-" + Date.now(),
      name: title,
      price,
      qty: 1
    });
  }
  saveCart();
  showToast(`«${title}» добавлен в корзину`);
}

function openGiftModal() {
  document.getElementById("giftModal").classList.add("open");
}
function closeGiftModal() {
  document.getElementById("giftModal").classList.remove("open");
}
function confirmGiftWrap() {
  const note = document.getElementById("giftCardText").value.trim();
  const label = note
    ? `Подарочная коробка + открытка («${note.slice(0, 28)}...»)`
    : "Подарочная бархатная коробка с открыткой";
  addGiftToCart(label, 1500);
  closeGiftModal();
}

function saveCart() {
  localStorage.setItem("scentoria_cart", JSON.stringify(state.cart));
  updateCounters();
  renderCartDrawer();
}

function updateCounters() {
  document.getElementById("favCount").textContent = state.favorites.length;
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
}

// Боковые панели
const drawerOverlay = document.getElementById("drawerOverlay");
const favDrawer = document.getElementById("favDrawer");
const cartDrawer = document.getElementById("cartDrawer");

document.getElementById("favBtn").addEventListener("click", () => {
  renderFavDrawer();
  drawerOverlay.classList.add("open");
  favDrawer.classList.add("open");
});
document.getElementById("cartBtn").addEventListener("click", () => {
  renderCartDrawer();
  drawerOverlay.classList.add("open");
  cartDrawer.classList.add("open");
});

function closeDrawers() {
  drawerOverlay.classList.remove("open");
  favDrawer.classList.remove("open");
  cartDrawer.classList.remove("open");
}
document.getElementById("closeFavDrawer").addEventListener("click", closeDrawers);
document.getElementById("closeCartDrawer").addEventListener("click", closeDrawers);
drawerOverlay.addEventListener("click", closeDrawers);

function renderFavDrawer() {
  const list = document.getElementById("favList");
  const items = perfumes.filter(p => state.favorites.includes(p.id));
  if (!items.length) {
    list.innerHTML = `<p style="color:var(--text-muted)">Список избранного пуст.</p>`;
    return;
  }
  list.innerHTML = items.map(p => `
    <div class="cart-item">
      <div>
        <strong style="font-family:var(--font-serif);font-size:1.2rem;">${p.name}</strong>
        <div style="font-size:0.8rem;color:var(--text-muted)">${p.price50.toLocaleString("ru-RU")} ₽ / 50 мл</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn-card-add" onclick="addToCart(${p.id}, 50)">В корзину</button>
        <button class="qty-controls" style="background:none;border:none;color:var(--gold);cursor:pointer;" onclick="toggleFavorite(${p.id});renderFavDrawer();">✕</button>
      </div>
    </div>
  `).join("");
}

function renderCartDrawer() {
  const list = document.getElementById("cartList");
  const footer = document.getElementById("cartFooter");

  if (!state.cart.length) {
    list.innerHTML = `<p style="color:var(--text-muted)">Ваша корзина пока пуста. Откройте коллекцию или пройдите Aroma Finder.</p>`;
    footer.innerHTML = "";
    return;
  }

  list.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <div>
        <strong style="font-size:0.92rem;">${item.name}</strong>
        <div style="font-size:0.82rem;color:var(--gold-light)">${(item.price * item.qty).toLocaleString("ru-RU")} ₽</div>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${idx}, -1)">−</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");

  const total = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  footer.innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;font-size:1.1rem;">
      <span>Итого:</span>
      <strong style="color:var(--gold)">${total.toLocaleString("ru-RU")} ₽</strong>
    </div>
    <input type="text" class="checkout-input" id="checkoutName" placeholder="Ваше имя и телефон для консьерж-доставки" />
    <button class="btn btn-gold full-width" onclick="completeOrder()">Оформить заказ</button>
  `;
}

function changeQty(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
}

function completeOrder() {
  const client = document.getElementById("checkoutName").value.trim();
  if (!client) {
    showToast("Укажите имя и телефон для подтверждения");
    return;
  }
  state.cart = [];
  saveCart();
  closeDrawers();
  showToast("Благодарим за заказ! Консьерж Scentoria свяжется с вами в течение 10 минут.");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}
