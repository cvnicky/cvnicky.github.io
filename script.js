(() => {
  const translations = {
    en: {
      "nav.portfolio": "Games",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.badge": "Vietnam · Web, Google Play & YouTube Playables",
      "hero.titleStart": "Crafting instant-play",
      "hero.titleAccent": "games built to scale.",
      "hero.lead": "I’m NICKY CV — an independent game developer from Vietnam with 10+ shipped titles across Google Play (CH Play), YouTube Playables, CrazyGames, Playgama, Yandex Games, Y8, and VK Play.",
      "hero.ctaGames": "Explore Game Catalog",
      "hero.ctaContact": "Contact Me",
      "hero.stat1": "Shipped Games",
      "hero.stat2": "Web, CH Play & YT Playables",
      "hero.stat3": "HTML5 / Android / PC",
      "hero.playNow": "Play ↗",
      "toc.portfolio": "Game Portfolio",
      "toc.about": "About Nicky CV",
      "toc.contact": "Contact",
      "portfolio.kicker": "01 · SELECTED HIGHLIGHTS (10+ SHIPPED)",
      "portfolio.heading": "Featured Games",
      "portfolio.sub": "Featured titles from our 10+ releases across Google Play, YouTube Playables, and global web portals. Search or filter by platform.",
      "portfolio.searchPlaceholder": "Search games, genres, or portals...",
      "portfolio.all": "All (9)",
      "portfolio.playtest": "Playtest & Mobile",
      "portfolio.empty": "No games match that search or filter yet.",
      "portfolio.reset": "Show All Games",
      "games.dragon": "High-tempo 2D anime 1v1 arena fighter with ki charging, mid-battle transformations, projectile dodges, multi-chapter bosses, and a combo training mode.",
      "games.lacoria": "Lead elemental heroes and defend the citadel of Lacoria against mythic waves and bosses with rune crafting, upgrades, and endless trials.",
      "games.smash": "Slapstick 3D physics construction-site brawler with 6 growth tiers, timed weapon-clash parries, drone hazards, and a shrinking battle-royale safe zone.",
      "games.boong": "Fast, punchy arena .io brawler built around instant bonks, rapid size growth, and high-impact smash knockouts in real time.",
      "games.ironblood": "Real-time 3D samurai and dark-fantasy slasher blending crisp melee combat, tactical RPG upgrades, and roguelite runs against relentless enemy waves.",
      "games.stickman": "Lightning-fast stickman brawler built around fluid dash combos, flashy elemental strikes, and rapid-fire wave survival for web and mobile players.",
      "games.obby": "Playful 3D obby-style simulator combining obstacle parkour, power upgrades, and chaotic food-throwing challenges tailored for instant sessions.",
      "games.squish": "Juicy, tactile 2D/3D physics merge puzzle with bouncy soft-body reactions, chain-combo drops, and high-score progression designed for high retention.",
      "games.tentacle": "Fast-paced 3D top-down action idle RPG where you cleave monster waves, devour souls for permanent stats, forge stronger weapons, and conquer four stylized worlds.",
      "games.playCrazy": "Play on CrazyGames ↗",
      "games.playPlaygama": "Play on Playgama ↗",
      "games.playYandex": "Play on Yandex ↗",
      "games.playY8": "Play on Y8 ↗",
      "games.playVK": "View on VK Play ↗",
      "games.playDemo": "Play Live Demo ↗",
      "about.kicker": "02 · CREATOR PROFILE",
      "about.heading": "About Nicky CV",
      "about.sub": "Focused on joyful game feel, lightweight builds, and smooth multi-platform gameplay across mobile and web.",
      "about.craftTitle": "10+ Shipped Titles Across Web, Mobile & Playables",
      "about.craftBody": "From crisp 2D anime fighters and physics merge puzzles to 3D .io brawlers and obby simulators, every title is tuned for immediate fun within the first 10 seconds across Google Play, YouTube Playables, and global HTML5 portals.",
      "about.craft1": "Fast-loading HTML5 / WebGL & Android builds built for retention",
      "about.craft2": "Responsive controls across PC mouse/keyboard, iPad, and mobile touch",
      "about.craft3": "Experience shipping on CH Play, YouTube Playables, CrazyGames, Playgama, Yandex, Y8 & VK Play",
      "about.profileTitle": "Developer Identity",
      "about.profileSub": "Verified public profile and direct contact channels.",
      "about.nameLabel": "Developer",
      "about.locationLabel": "Location",
      "about.trackLabel": "Track Record",
      "about.trackVal": "10+ Shipped Games",
      "about.specialtyLabel": "Platforms",
      "about.specialtyVal": "Web, CH Play & YT Playables",
      "contact.kicker": "03 · CONTACT",
      "contact.heading": "Get in touch",
      "contact.desc": "Reach out directly via Email or Telegram for questions, game feedback, or general inquiries.",
      "contact.cta": "Send Email ↗",
      "contact.emailBtn": "Email",
      "contact.tgBtn": "Message ↗",
      "contact.copy": "Copy",
      "footer.text": "Independent Game Developer · Vietnam"
    },
    vi: {
      "nav.portfolio": "Danh sách Game",
      "nav.about": "Giới thiệu",
      "nav.contact": "Liên hệ",
      "hero.badge": "Việt Nam · Web, CH Play & YouTube Playables",
      "hero.titleStart": "Kiến tạo game chơi ngay",
      "hero.titleAccent": "bứt phá quy mô toàn cầu.",
      "hero.lead": "Mình là NICKY CV — nhà phát triển game độc lập tại Việt Nam với hơn 10+ tựa game đã ra mắt trên Google Play (CH Play), YouTube Playables, CrazyGames, Playgama, Yandex Games, Y8 và VK Play.",
      "hero.ctaGames": "Khám Phá Kho Game",
      "hero.ctaContact": "Liên Hệ",
      "hero.stat1": "Game Đã Ra Mắt",
      "hero.stat2": "Web, CH Play & YT Playables",
      "hero.stat3": "HTML5 / Android / PC",
      "hero.playNow": "Chơi ngay ↗",
      "toc.portfolio": "Danh mục Game",
      "toc.about": "Về Nicky CV",
      "toc.contact": "Liên hệ",
      "portfolio.kicker": "01 · SẢN PHẨM TIÊU BIỂU (10+ GAME ĐÃ RA MẮT)",
      "portfolio.heading": "Tựa Game Nổi Bật",
      "portfolio.sub": "Các tựa game tiêu biểu trong hơn 10+ sản phẩm đã ra mắt trên CH Play, YouTube Playables và các cổng game quốc tế.",
      "portfolio.searchPlaceholder": "Tìm tên game, thể loại hoặc nền tảng...",
      "portfolio.all": "Tất cả (9)",
      "portfolio.playtest": "Playtest & Mobile",
      "portfolio.empty": "Chưa có tựa game nào khớp với từ khóa hoặc bộ lọc này.",
      "portfolio.reset": "Hiển thị tất cả",
      "games.dragon": "Game đối kháng 2D phong cách anime 1v1 nhịp độ cao với cơ chế tụ ki, biến hình giữa trận, né đòn, chiến dịch đánh boss và phòng tập combo.",
      "games.lacoria": "Chỉ huy các anh hùng nguyên tố bảo vệ thành trì Lacoria trước làn sóng quái vật, kết hợp rèn rune, nâng cấp và thử thách vô tận.",
      "games.smash": "Game đấu trường .io vật lý 3D vui nhộn tại công trường với 6 cấp tiến hóa, cơ chế đỡ đòn tung tia lửa, hòm bẫy và vòng bo thu hẹp.",
      "games.boong": "Game đấu trường .io nhịp độ nhanh xoay quanh cơ chế Bonk • Grow • Smash — đánh bật đối thủ, tăng kích thước liên tục và hạ gục cực đã tay.",
      "games.ironblood": "Game hành động chặt chém samurai 3D thời gian thực mang yếu tố RPG chiến thuật và roguelite trước làn sóng kẻ thù dồn dập.",
      "games.stickman": "Game hành động đối kháng Stickman tốc độ cao với combo lướt chém mượt mà, chiêu thức nguyên tố rực lửa và chế độ sinh tồn dồn dập.",
      "games.obby": "Game mô phỏng 3D phong cách Obby vui nhộn kết hợp vượt chướng ngại vật, nâng cấp sức mạnh và thử thách ném đồ ăn giải trí cực nhanh.",
      "games.squish": "Game giải đố ghép bóng vật lý nảy mềm cực đã mắt với chuỗi combo dây chuyền và vòng lặp đua điểm giữ chân người chơi cao.",
      "games.tentacle": "Game nhập vai hành động 3D góc nhìn từ trên xuống nhịp độ nhanh: tự động chém quái, nuốt linh hồn tăng chỉ số vĩnh viễn, rèn vũ khí mạnh hơn và chinh phục 4 thế giới.",
      "games.playCrazy": "Chơi trên CrazyGames ↗",
      "games.playPlaygama": "Chơi trên Playgama ↗",
      "games.playYandex": "Chơi trên Yandex ↗",
      "games.playY8": "Chơi trên Y8 ↗",
      "games.playVK": "Xem trên VK Play ↗",
      "games.playDemo": "Chơi thử trực tiếp ↗",
      "about.kicker": "02 · HỒ SƠ NHÀ PHÁT TRIỂN",
      "about.heading": "Về Nicky CV",
      "about.sub": "Tập trung vào cảm giác điều khiển sướng tay, bản build nhẹ và trải nghiệm mượt mà đa nền tảng web lẫn di động.",
      "about.craftTitle": "10+ Tựa Game Đã Ra Mắt Trên Web, Mobile & Playables",
      "about.craftBody": "Từ đối kháng anime 2D, ghép bóng vật lý đến đấu trường .io 3D và mô phỏng Obby, mỗi sản phẩm đều được tinh chỉnh để người chơi bắt nhịp ngay trong 10 giây đầu trên CH Play, YouTube Playables và các cổng HTML5 quốc tế.",
      "about.craft1": "Gói HTML5 / WebGL & Android tải nhanh, tối ưu giữ chân người chơi",
      "about.craft2": "Điều khiển mượt mà trên PC, iPad và màn hình cảm ứng điện thoại",
      "about.craft3": "Kinh nghiệm phát triển game trên CH Play, YouTube Playables, CrazyGames, Playgama, Yandex, Y8 & VK Play",
      "about.profileTitle": "Thông Tin Công Khai",
      "about.profileSub": "Hồ sơ công khai và kênh liên hệ trực tiếp.",
      "about.nameLabel": "Nhà phát triển",
      "about.locationLabel": "Khu vực",
      "about.trackLabel": "Kinh nghiệm",
      "about.trackVal": "10+ Game Đã Ra Mắt",
      "about.specialtyLabel": "Nền tảng",
      "about.specialtyVal": "Web, CH Play & YT Playables",
      "contact.kicker": "03 · LIÊN HỆ",
      "contact.heading": "Liên hệ trực tiếp",
      "contact.desc": "Liên hệ trực tiếp qua Email hoặc Telegram để trao đổi thông tin hoặc gửi góp ý.",
      "contact.cta": "Gửi Email Liên Hệ ↗",
      "contact.emailBtn": "Gửi Email",
      "contact.tgBtn": "Nhắn Telegram ↗",
      "contact.copy": "Sao chép",
      "footer.text": "Nhà phát triển game độc lập · Việt Nam"
    }
  };

  const featuredGames = [
    {
      title: "Dragon Fighters: Arena",
      subtitleEn: "2D Anime Fighting RPG · CrazyGames",
      subtitleVi: "Đối Kháng Anime 2D · CrazyGames",
      img: "./assets/images/dragon-fighters.jpg",
      url: "https://www.crazygames.com/game/dragon-fighters-arena"
    },
    {
      title: "Lacoria: Castle Defense",
      subtitleEn: "3D Tower Defense · Playgama & Y8",
      subtitleVi: "Thủ Thành 3D · Playgama & Y8",
      img: "./assets/images/lacoria-castle.jpg",
      url: "https://playgama.com/game/lacoria-castle-defense"
    },
    {
      title: "SmashSite.io",
      subtitleEn: "Multiplayer 3D Physics .io · Playgama & Yandex",
      subtitleVi: "Đấu Trường Vật Lý .io · Playgama & Yandex",
      img: "./assets/images/smashsite-io.jpg",
      url: "https://playgama.com/game/smashsite-io"
    },
    {
      title: "Boong.io — Bonk • Grow • Smash",
      subtitleEn: "Multiplayer .io Arena · Live Playtest",
      subtitleVi: "Đấu Trường .io · Chơi thử trực tiếp",
      img: "./assets/images/boong-io.jpg",
      url: "https://boong-playtest.cvnicky369.workers.dev/"
    }
  ];

  let currentLang = "en";
  let activeFilter = "all";
  let activeStage = 0;
  let stageTimer = null;
  let toastTimer = null;

  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const stageImage = document.getElementById("stage-image");
  const stageTitle = document.getElementById("stage-title");
  const stageSubtitle = document.getElementById("stage-subtitle");
  const stageLink = document.getElementById("stage-link");
  const stageThumbs = Array.from(document.querySelectorAll(".stage-thumb"));

  const searchInput = document.getElementById("game-search");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const gameCards = Array.from(document.querySelectorAll(".game-card"));
  const emptyState = document.getElementById("portfolio-empty");
  const resetFiltersBtn = document.getElementById("reset-filters");
  const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
  const copyButtons = Array.from(document.querySelectorAll(".copy-btn"));
  const toastEl = document.getElementById("toast");

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function renderStage(index) {
    const item = featuredGames[index];
    if (!item || !stageImage) return;
    activeStage = index;

    stageImage.style.opacity = "0.72";
    requestAnimationFrame(() => {
      stageImage.src = item.img;
      stageImage.alt = `${item.title} cover`;
      if (stageTitle) stageTitle.textContent = item.title;
      if (stageSubtitle) {
        stageSubtitle.textContent = currentLang === "vi" ? item.subtitleVi : item.subtitleEn;
      }
      if (stageLink) stageLink.href = item.url;
      stageImage.style.opacity = "1";
    });

    stageThumbs.forEach((thumb, idx) => {
      const isMatch = idx === index;
      thumb.classList.toggle("active", isMatch);
      thumb.setAttribute("aria-selected", String(isMatch));
    });
  }

  function startStageAutoplay() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(stageTimer);
    stageTimer = setInterval(() => {
      renderStage((activeStage + 1) % featuredGames.length);
    }, 5200);
  }

  stageThumbs.forEach((thumb, idx) => {
    thumb.addEventListener("click", () => {
      renderStage(idx);
      startStageAutoplay();
    });
  });

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderStage(activeStage);
  }

  function filterGames() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;

    gameCards.forEach((card) => {
      const platforms = (card.getAttribute("data-platforms") || "").split(/\s+/);
      const haystack = (
        (card.getAttribute("data-search") || "") +
        " " +
        card.textContent
      ).toLowerCase();

      const okPlatform = activeFilter === "all" || platforms.includes(activeFilter);
      const okQuery = !query || haystack.includes(query);
      const show = okPlatform && okQuery;

      card.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("visible", visible === 0);
    }
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFilter = tab.getAttribute("data-filter") || "all";
      filterTabs.forEach((t) => t.classList.toggle("active", t === tab));
      filterGames();
    });
  });

  if (searchInput) searchInput.addEventListener("input", filterGames);

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      activeFilter = "all";
      if (searchInput) searchInput.value = "";
      filterTabs.forEach((t) =>
        t.classList.toggle("active", t.getAttribute("data-filter") === "all")
      );
      filterGames();
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang") || "en");
    });
  });

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(currentLang === "vi" ? `Đã sao chép: ${value}` : `Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Mobile & iPad Drawer
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  // Lightweight GPU scroll progress + sticky navbar state
  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle("scrolled", y > 24);
      if (progressBar && docHeight > 0) {
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / docHeight))})`;
      }
      scrollTicking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Lightweight IntersectionObserver Scroll Reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Desktop-only lightweight pointer spotlight on game cards
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const grid = document.getElementById("games-grid");
    if (grid) {
      let moveQueued = false;
      let lastEvent = null;
      grid.addEventListener("mousemove", (e) => {
        lastEvent = e;
        if (moveQueued) return;
        moveQueued = true;
        requestAnimationFrame(() => {
          if (lastEvent) {
            gameCards.forEach((card) => {
              const rect = card.getBoundingClientRect();
              card.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
              card.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
            });
          }
          moveQueued = false;
        });
      }, { passive: true });
    }
  }

  // Active section highlight in nav
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => {
      const href = a.getAttribute("href");
      return href && href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  startStageAutoplay();
})();
