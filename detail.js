const spots = window.GUANGZHOU_SPOTS || [];
const params = new URLSearchParams(window.location.search);
const spotId = params.get("id");
const spot = spots.find((item) => item.id === spotId);

const detailContent = document.getElementById("detail-content");
const detailMain = document.getElementById("detail-main");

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

function detailUrl(id) {
  return `./detail.html?id=${encodeURIComponent(id)}`;
}

function buildSpotGallery(currentSpot) {
  const queryMap = {
    城市地标: "guangzhou,canton,tower,skyline",
    自然山水: "guangzhou,mountain,park,nature",
    历史建筑: "guangzhou,historic,architecture,temple",
    老城街区: "guangzhou,old,street,heritage",
    亲子乐园: "guangzhou,theme,park,family",
    主题乐园: "guangzhou,amusement,park,ride",
    博物馆: "guangzhou,museum,architecture,exhibition",
    城市公园: "guangzhou,park,city,green",
    园林古建: "guangzhou,garden,chinese,architecture",
    滨海景点: "guangzhou,coast,sea,harbor",
    自然生态: "guangzhou,wetland,forest,nature",
    红色文化: "guangzhou,memorial,history,building",
    夜游体验: "guangzhou,river,night,lights"
  };
  const query = queryMap[currentSpot.category] || "guangzhou,travel,landmark";
  return [1, 2, 3].map((index) => ({
    title: `${currentSpot.name} 图片 ${index}`,
    image: `https://source.unsplash.com/1600x900/?${query}&sig=${currentSpot.id.length * 10 + index}`
  }));
}

function setupCarousel(container, dotsContainer, slides, interval = 4200) {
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

function contactText(currentSpot) {
  return currentSpot.contactPhone || "请通过官网查询最新联系电话";
}

function nearbyFood(currentSpot) {
  const districtFoods = {
    荔湾区: ["荔湾湖公园附近老字号", "上下九步行街美食", "西关小吃"],
    越秀区: ["北京路附近粤菜", "文明路甜品", "老城区广式点心"],
    天河区: ["珠江新城粤菜馆", "天河商圈茶餐厅", "花城广场周边餐饮"],
    海珠区: ["广州塔周边餐厅", "海珠湖附近简餐", "江边夜景餐吧"],
    番禺区: ["长隆周边亲子餐厅", "番禺本地农庄菜", "沙湾特色小吃"],
    黄埔区: ["长洲岛农家菜", "黄埔古港小吃", "庙头周边海鲜"],
    白云区: ["白云山脚粤菜", "云台花园附近餐饮", "本地烧腊店"],
    南沙区: ["南沙海鲜", "滨海简餐", "港式茶点"]
  };
  return currentSpot.foods || districtFoods[currentSpot.district] || ["景区周边本地粤菜", "广式点心", "糖水甜品"];
}

function routeSuggestion(currentSpot) {
  const districtRoutes = {
    荔湾区: `上午：${currentSpot.name} → 中午：西关午餐 → 下午：永庆坊/荔枝湾涌 → 晚上：沙面岛`,
    越秀区: `上午：${currentSpot.name} → 中午：北京路用餐 → 下午：北京路/南越王博物院 → 晚上：海珠广场夜景`,
    天河区: `上午：${currentSpot.name} → 中午：珠江新城用餐 → 下午：花城广场 → 晚上：广州塔夜景`,
    海珠区: `上午：${currentSpot.name} → 中午：海珠本地餐厅 → 下午：海珠湿地/小洲村 → 晚上：珠江夜游`,
    番禺区: `上午：${currentSpot.name} → 中午：番禺用餐 → 下午：周边园区继续游玩 → 晚上：返回市区`,
    黄埔区: `上午：${currentSpot.name} → 中午：黄埔本地餐厅 → 下午：黄埔古港/南海神庙 → 晚上：返程`,
    白云区: `上午：${currentSpot.name} → 中午：山下用餐 → 下午：城市休闲线路 → 晚上：珠江新城夜景`,
    南沙区: `上午：${currentSpot.name} → 中午：滨海海鲜 → 下午：南沙海边公园 → 晚上：返程`
  };
  return currentSpot.routePlan || districtRoutes[currentSpot.district] || `上午：${currentSpot.name} → 中午：附近用餐 → 下午：周边顺路景点 → 晚上：城市夜景`;
}

function relatedSpots(currentSpot) {
  return spots
    .filter((item) => item.id !== currentSpot.id)
    .sort((left, right) => {
      const leftScore =
        (left.category === currentSpot.category ? 2 : 0) +
        (left.district === currentSpot.district ? 1 : 0);
      const rightScore =
        (right.category === currentSpot.category ? 2 : 0) +
        (right.district === currentSpot.district ? 1 : 0);
      return rightScore - leftScore;
    })
    .slice(0, 3);
}

if (!spot) {
  document.title = "景点未找到";
  detailContent.innerHTML = `
    <div class="not-found">
      <h1>没有找到这个景点</h1>
      <p>请返回首页重新选择景点。</p>
      <a class="hero-cta" href="./index.html">回到首页</a>
    </div>
  `;
} else {
  document.title = `${spot.name} | 广州旅游`;

  detailContent.innerHTML = `
    <div class="detail-hero-card">
      <div class="detail-carousel" id="detail-carousel"></div>
      <div class="detail-carousel-overlay"></div>
      <a class="back-link" href="./index.html#spots">← 返回景点列表</a>
      <div class="detail-hero-copy detail-hero-centered">
        <div class="detail-icon">${categoryEmojiMap[spot.category] || "📍"}</div>
        <h1>${spot.name}</h1>
        <p>${spot.summary}</p>
        <div class="detail-tag-row">
          <span>${spot.category}</span>
        </div>
        <div class="detail-action-row center-actions">
          <a class="hero-cta" href="${spot.officialUrl}" target="_blank" rel="noreferrer">${spot.officialLabel}</a>
          <a class="ghost-cta" href="./index.html#spots">继续浏览</a>
        </div>
      </div>
      <div class="carousel-dots detail-dots" id="detail-dots"></div>
    </div>
  `;

  detailMain.innerHTML = `
    <section class="detail-section-card">
      <h3>📖 景点简介</h3>
      <p>${spot.summary}</p>
      <p>${spot.detail}</p>
    </section>

    <section class="detail-section-card">
      <h3>📍 实用信息</h3>
      <div class="practical-grid">
        <article class="transport-card practical-card">
          <strong>🕘 开放时间</strong>
          <p>${spot.hours}</p>
        </article>
        <article class="transport-card practical-card">
          <strong>🎫 参考门票</strong>
          <p>${spot.tickets}</p>
        </article>
        <article class="transport-card practical-card">
          <strong>📍 地址</strong>
          <p>${spot.address}</p>
        </article>
        <article class="transport-card practical-card">
          <strong>📞 联系电话</strong>
          <p>${contactText(spot)}</p>
        </article>
      </div>
    </section>

    <section class="detail-section-card">
      <h3>🚇 交通路线</h3>
      <div class="transport-grid">
        <article class="transport-card"><strong>地铁</strong><p>${spot.transport.metro}</p></article>
        <article class="transport-card"><strong>公交</strong><p>${spot.transport.bus}</p></article>
        <article class="transport-card"><strong>自驾</strong><p>${spot.transport.drive}</p></article>
      </div>
    </section>

    <section class="detail-section-card">
      <h3>✨ 游玩亮点</h3>
      <div class="detail-highlight-grid">
        ${spot.highlights.map((item) => `<div class="detail-highlight">${item}</div>`).join("")}
      </div>
    </section>

    <section class="detail-section-card">
      <h3>💡 游玩小贴士</h3>
      <div class="tips-note">
        <ul class="detail-list">
          <li>${spot.tip}</li>
          <li>建议预留 1 到 3 小时游览时间，热门景点尽量错峰。</li>
          <li>如遇节假日、夜场或预约制安排，出发前请先查看官网。</li>
          <li>喜欢摄影的朋友建议带上相机，广州很多景点都很适合拍照。</li>
        </ul>
      </div>
    </section>

    <section class="detail-section-card">
      <h3>🍽️ 周边美食推荐</h3>
      <ul class="detail-list">
        ${nearbyFood(spot).map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </section>

    <section class="detail-section-card">
      <h3>🗺️ 推荐游玩路线</h3>
      <div class="route-box">${routeSuggestion(spot)}</div>
    </section>

    <section class="detail-section-card">
      <h3>🔗 官方信息</h3>
      <p><strong>适合人群：</strong>${spot.bestFor}</p>
      <p><strong>官网入口：</strong><a href="${spot.officialUrl}" target="_blank" rel="noreferrer">${spot.officialLabel}</a></p>
    </section>

    <section class="detail-section-card">
      <div class="section-title left-align no-margin">
        <h2>相关景点推荐</h2>
        <p>继续顺路玩，不用来回折返</p>
      </div>
      <div class="related-grid">
        ${relatedSpots(spot)
          .map(
            (item) => `
              <a class="related-card" href="${detailUrl(item.id)}">
                <span>${categoryEmojiMap[item.category] || "📍"}</span>
                <strong>${item.name}</strong>
                <p>${item.summary}</p>
              </a>
            `
          )
          .join("")}
      </div>
    </section>
  `;

  setupCarousel(
    document.getElementById("detail-carousel"),
    document.getElementById("detail-dots"),
    buildSpotGallery(spot),
    4800
  );
}
