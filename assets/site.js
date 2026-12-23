(function () {
  var THEME_KEY = "nakatom-theme";
  var root = document.documentElement;
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function isDarkActive() {
    var attr = root.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return darkQuery ? darkQuery.matches : false;
  }

  function syncThemeImages() {
    var dark = isDarkActive();
    var imgs = document.querySelectorAll("img[data-light-src][data-dark-src]");
    for (var i = 0; i < imgs.length; i += 1) {
      var wanted = dark ? imgs[i].getAttribute("data-dark-src") : imgs[i].getAttribute("data-light-src");
      if (wanted && imgs[i].getAttribute("src") !== wanted) {
        imgs[i].setAttribute("src", wanted);
      }
    }
  }

  function applyTheme(mode) {
    if (mode === "light" || mode === "dark") {
      root.setAttribute("data-theme", mode);
    } else {
      root.removeAttribute("data-theme");
      mode = "auto";
    }
    var buttons = document.querySelectorAll("[data-theme-choice]");
    for (var i = 0; i < buttons.length; i += 1) {
      var pressed = buttons[i].getAttribute("data-theme-choice") === mode;
      buttons[i].setAttribute("aria-pressed", pressed ? "true" : "false");
    }
    syncThemeImages();
  }

  var initialTheme = "auto";
  try {
    var urlTheme = new URLSearchParams(window.location.search).get("theme");
    if (urlTheme === "light" || urlTheme === "dark") {
      initialTheme = urlTheme;
    } else {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") {
        initialTheme = saved;
      }
    }
  } catch (err) {
    initialTheme = "auto";
  }
  applyTheme(initialTheme);

  if (darkQuery && darkQuery.addEventListener) {
    darkQuery.addEventListener("change", syncThemeImages);
  }

  var themeButtons = document.querySelectorAll("[data-theme-choice]");
  for (var i = 0; i < themeButtons.length; i += 1) {
    themeButtons[i].addEventListener("click", function () {
      var choice = this.getAttribute("data-theme-choice") || "auto";
      try {
        if (choice === "auto") {
          localStorage.removeItem(THEME_KEY);
        } else {
          localStorage.setItem(THEME_KEY, choice);
        }
      } catch (err) {
        // Storage unavailable
      }
      applyTheme(choice);
    });
  }

  var mobileMenu = document.querySelector(".mobile-menu");
  if (mobileMenu) {
    var links = mobileMenu.querySelectorAll("a");
    for (var m = 0; m < links.length; m += 1) {
      links[m].addEventListener("click", function () {
        mobileMenu.removeAttribute("open");
      });
    }
  }

  var tcoModes = {
    driving: {
      heading: "Поездки: стоимость самого километра пути",
      summary: "Только переменные дорожные расходы. Удобно видеть, сколько стоит езда сама по себе без сезонного сервиса и страховки.",
      footnote: "Доступно бесплатно за текущий месяц; квартал, год и все время открываются в Накатом Pro.",
      segments: [
        { name: "Топливо и зарядка", share: 76, cls: "seg-fuel" },
        { name: "Парковка и дороги", share: 14, cls: "seg-parking" },
        { name: "Мойка", share: 10, cls: "seg-wash" }
      ]
    },
    all: {
      heading: "Все траты: реальный денежный поток на авто",
      summary: "К дорожным расходам добавляются ТО, запчасти, шины, полисы ОСАГО и КАСКО, налоги, штрафы и ваши собственные категории.",
      footnote: "Показывает точную сумму, которую вы заплатили за машину в выбранном периоде.",
      segments: [
        { name: "Топливо и зарядка", share: 36, cls: "seg-fuel" },
        { name: "ТО и сервис", share: 24, cls: "seg-service" },
        { name: "Страховка", share: 14, cls: "seg-insurance" },
        { name: "Запчасти", share: 12, cls: "seg-parts" },
        { name: "Парковка и мойка", share: 8, cls: "seg-parking" },
        { name: "Шины и прочее", share: 6, cls: "seg-tires" }
      ]
    },
    full: {
      heading: "Полное владение: расходы плюс потеря цены",
      summary: "К содержанию добавляется разница между ценой покупки и текущей оценкой машины, распределенная на срок владения от 30 дней.",
      footnote: "Категории вроде кредита можно исключить в настройках категории, чтобы не складывать их с потерей цены.",
      segments: [
        { name: "Потеря цены", share: 36, cls: "seg-depr" },
        { name: "Топливо и зарядка", share: 23, cls: "seg-fuel" },
        { name: "ТО и сервис", share: 16, cls: "seg-service" },
        { name: "Страховка и налоги", share: 11, cls: "seg-insurance" },
        { name: "Запчасти и шины", share: 9, cls: "seg-parts" },
        { name: "Парковка и мойка", share: 5, cls: "seg-parking" }
      ]
    }
  };

  var tcoBtns = document.querySelectorAll("[data-tco-mode]");
  var tcoHeading = document.getElementById("tco-heading");
  var tcoSummary = document.getElementById("tco-summary");
  var tcoBar = document.getElementById("tco-bar");
  var tcoLegend = document.getElementById("tco-legend");
  var tcoFootnote = document.getElementById("tco-footnote");

  function renderTco(key) {
    var mode = tcoModes[key] || tcoModes.all;
    for (var i = 0; i < tcoBtns.length; i += 1) {
      var active = tcoBtns[i].getAttribute("data-tco-mode") === key;
      tcoBtns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
    if (tcoHeading) tcoHeading.textContent = mode.heading;
    if (tcoSummary) tcoSummary.textContent = mode.summary;
    if (tcoFootnote) tcoFootnote.textContent = mode.footnote;

    if (tcoBar) {
      tcoBar.innerHTML = "";
      for (var s = 0; s < mode.segments.length; s += 1) {
        var seg = document.createElement("span");
        seg.className = "tco-seg " + mode.segments[s].cls;
        seg.style.flexGrow = String(mode.segments[s].share);
        tcoBar.appendChild(seg);
      }
    }

    if (tcoLegend) {
      tcoLegend.innerHTML = "";
      for (var l = 0; l < mode.segments.length; l += 1) {
        var li = document.createElement("li");
        var left = document.createElement("span");
        left.className = "tco-legend-name";
        var dot = document.createElement("span");
        dot.className = "tco-swatch " + mode.segments[l].cls;
        dot.setAttribute("aria-hidden", "true");
        left.appendChild(dot);
        left.appendChild(document.createTextNode(mode.segments[l].name));

        var right = document.createElement("span");
        right.className = "tco-legend-share";
        right.textContent = mode.segments[l].share + "%";

        li.appendChild(left);
        li.appendChild(right);
        tcoLegend.appendChild(li);
      }
    }
  }

  for (var tb = 0; tb < tcoBtns.length; tb += 1) {
    tcoBtns[tb].addEventListener("click", function () {
      renderTco(this.getAttribute("data-tco-mode") || "all");
    });
  }

  var bodyLabels = {
    crossover: "Кроссовер",
    sedan: "Седан",
    hatchback: "Хэтчбек",
    moto: "Мотоцикл"
  };
  var paintLabels = {
    white: "Белый",
    silver: "Серебристый",
    graphite: "Графит",
    black: "Черный",
    cobalt: "Синий",
    red: "Красный",
    green: "Зеленый"
  };

  var selectedBody = "crossover";
  var selectedPaint = "cobalt";
  var garageImg = document.getElementById("garage-img");
  var garageCaption = document.getElementById("garage-caption");
  var bodyBtns = document.querySelectorAll("[data-body]");
  var paintBtns = document.querySelectorAll("[data-paint]");

  function renderGarage() {
    for (var i = 0; i < bodyBtns.length; i += 1) {
      bodyBtns[i].setAttribute("aria-pressed", bodyBtns[i].getAttribute("data-body") === selectedBody ? "true" : "false");
    }
    for (var j = 0; j < paintBtns.length; j += 1) {
      paintBtns[j].setAttribute("aria-pressed", paintBtns[j].getAttribute("data-paint") === selectedPaint ? "true" : "false");
    }
    var caption = (bodyLabels[selectedBody] || "") + ", цвет: " + (paintLabels[selectedPaint] || "");
    if (garageCaption) garageCaption.textContent = caption;
    if (garageImg) {
      garageImg.classList.add("is-switching");
      window.setTimeout(function () {
        garageImg.src = "assets/bodies/" + selectedBody + "-" + selectedPaint + ".webp";
        garageImg.alt = "3D-силуэт кузова в Накатом: " + caption;
        garageImg.classList.remove("is-switching");
      }, 70);
    }
  }

  for (var b = 0; b < bodyBtns.length; b += 1) {
    bodyBtns[b].addEventListener("click", function () {
      selectedBody = this.getAttribute("data-body") || "crossover";
      renderGarage();
    });
  }
  for (var p = 0; p < paintBtns.length; p += 1) {
    paintBtns[p].addEventListener("click", function () {
      selectedPaint = this.getAttribute("data-paint") || "cobalt";
      renderGarage();
    });
  }
})();
