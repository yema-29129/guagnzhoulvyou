const spots = window.GUANGZHOU_SPOTS || [];

const cardGrid = document.getElementById("card-grid");
const districtFilter = document.getElementById("district-filter");
const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("search-input");
const quickFilters = document.getElementById("quick-filters");
const spotCount = document.getElementById("spot-count");
const searchButton = document.querySelector(".search-button");
const heroCarousel = document.getElementById("hero-carousel");
const heroDots = document.getElementById("hero-dots");

const heroSlides = [
  {
    title: "广州塔",
    image: "https://source.unsplash.com/1600x900/?guangzhou,canton,tower&sig=11"
  },
  {
    title: "珠江夜景",
    image: "https://source.unsplash.com/1600x900/?guangzhou,night,city&sig=12"
  },
  {
    title: "广州老城",
    image: "https://source.unsplash.com/1600x900/?guangzhou,old,street&sig=13"
  }
];

const categoryEmojiMap = {
  城市地标: "🗼",
  自然山水: "🌳",
  历史建筑: "🏛️",
  老城街区: "🏘️",
  亲子乐园: "🐼",
  主题乐园: "🎢",
  博物馆: "🏺",
  城市公园: "🌆",
  园林古建: "🏯",
  滨海景点: "🌊",
  自然生态: "🌿",
  红色文化: "🎖️",
  夜游体验: "🚢"
};

function uniqueValues(key) {
  return [...new Set(spots.map((spot) => spot[key]))].sort((a, b) => a.localeCompare(b, "zh-CN"));
}

function fillSelect(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function detailUrl(id) {
  return `./detail.html?id=${encodeURIComponent(id)}`;
}

function categoryEmoji(category) {
  return categoryEmojiMap[category] || "📍";
}

function setupCarousel(container, dotsContainer, slides, interval = 4500) {
  if (!container || !dotsContainer || !slides.length) {
    return;
  }

  let currentIndex = 0;

  container.innerHTML = slides
    .map(
      (slide, index) => `
        <div
          class="carousel-slide${index === 0 ? " is-active" : ""}"
          style="background-image: url('${slide.image}')"
          aria-label="${slide.title}"
        ></div>
      `
    )
    .join("");

  dotsContainer.innerHTML = slides
    .map(
      (_, index) =>
        `<button class="carousel-dot${index === 0 ? " is-active" : ""}" type="button" data-index="${index}" aria-label="切换到第${index + 1}张"></button>`
    )
    .join("");

  const slideNodes = [...container.querySelectorAll(".carousel-slide")];
  const dotNodes = [...dotsContainer.querySelectorAll(".carousel-dot")];

  function render(index) {
    currentIndex = index;
    slideNodes.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    dotNodes.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
    });
  }

  dotsContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".carousel-dot");
    if (!button) {
      return;
    }
    render(Number(button.dataset.index));
  });

  window.setInterval(() => {
    render((currentIndex + 1) % slides.length);
  }, interval);
}

function createQuickFilters() {
  const categories = uniqueValues("category").slice(0, 8);
  quickFilters.innerHTML = `
    <button class="pill is-active" type="button" data-category="all">全部</button>
    ${categories
      .map((category) => `<button class="pill" type="button" data-category="${category}">${category}</button>`)
      .join("")}
  `;
}

function renderCards(list) {
  if (!list.length) {
    cardGrid.innerHTML = `
      <div class="empty-state">
        <h3>没有匹配到景点</h3>
        <p>请更换关键词，或者把筛选恢复到“全部”。</p>
      </div>
    `;
    return;
  }

  cardGrid.innerHTML = list
    .map((spot, index) => {
      const badges = [spot.district, spot.level].map((item) => `<span class="card-chip">${item}</span>`).join("");
      const href = detailUrl(spot.id);
      return `
        <a class="spot-card tone-${(index % 6) + 1}" href="${href}" data-link="${href}">
          <div class="card-visual">
            <div class="card-score">${spot.category}</div>
            <div class="card-emoji">${categoryEmoji(spot.category)}</div>
          </div>
          <div class="card-body">
            <h3 class="spot-title">${spot.name}</h3>
            <p class="spot-summary">${spot.summary}</p>
            <div class="card-chip-row">${badges}</div>
            <div class="card-footer">
              <span class="detail-entry">查看详情</span>
            </div>
          </div>
        </a>
      `;
    })
    .join("");
}

function getFilteredSpots() {
  const keyword = searchInput.value.trim().toLowerCase();
  const district = districtFilter.value;
  const category = categoryFilter.value;

  return spots.filter((spot) => {
    const matchDistrict = district === "all" || spot.district === district;
    const matchCategory = category === "all" || spot.category === category;
    const searchableText = [
      spot.name,
      spot.district,
      spot.category,
      spot.level,
      spot.summary,
      spot.detail,
      spot.highlights.join(" ")
    ]
      .join(" ")
      .toLowerCase();
    const matchKeyword = !keyword || searchableText.includes(keyword);

    return matchDistrict && matchCategory && matchKeyword;
  });
}

function updateView() {
  const result = getFilteredSpots();
  spotCount.textContent = String(result.length);
  renderCards(result);
}

function syncQuickFilter(category) {
  document.querySelectorAll(".pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.category === category);
  });
}

fillSelect(districtFilter, uniqueValues("district"));
fillSelect(categoryFilter, uniqueValues("category"));
createQuickFilters();
setupCarousel(heroCarousel, heroDots, heroSlides, 5000);
spotCount.textContent = String(spots.length);
renderCards(spots);

[districtFilter, categoryFilter].forEach((node) => node.addEventListener("change", () => {
  syncQuickFilter(categoryFilter.value);
  updateView();
}));

searchInput.addEventListener("input", updateView);
searchButton.addEventListener("click", updateView);

quickFilters.addEventListener("click", (event) => {
  const button = event.target.closest(".pill");
  if (!button) {
    return;
  }
  const { category } = button.dataset;
  categoryFilter.value = category;
  syncQuickFilter(category);
  updateView();
});

cardGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".spot-card");
  if (!card) {
    return;
  }
  event.preventDefault();
  window.location.href = card.dataset.link;
});
