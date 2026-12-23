(function () {
  var THEME_KEY = "nakatom-theme";
  var root = document.documentElement;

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
        // Ignore storage errors in restricted contexts
      }
      applyTheme(choice);
    });
  }

  var mobileMenu = document.querySelector(".mobile-menu");
  if (mobileMenu) {
    var menuLinks = mobileMenu.querySelectorAll("a");
    for (var m = 0; m < menuLinks.length; m += 1) {
      menuLinks[m].addEventListener("click", function () {
        mobileMenu.removeAttribute("open");
      });
    }
  }

  var screens = [
    {
      id: "overview",
      src: "assets/screens/01_overview.webp",
      alt: "Главный экран Обзор в Накатом: общая сумма, цена километра, средний расход и ближайшие работы по ТО",
      title: "Главный экран с ключевыми цифрами",
      desc: "На одном экране собраны расходы за период, цена одного километра, средний расход топлива и статус ближайшего ТО.",
      points: [
        "Переключение периодов: месяц, квартал, год и все время",
        "Три режима стоимости владения в одно касание: Поездки, Все траты, Владение",
        "Разбивка трат по категориям и сравнение с прошлым периодом по равному числу дней"
      ]
    },
    {
      id: "analytics",
      src: "assets/screens/02_analytics.webp",
      alt: "Экран Аналитика в Накатом: кольцевая диаграмма расходов по категориям и график расхода топлива",
      title: "Структура трат и динамика расхода",
      desc: "Графики показывают, куда уходит бюджет и как меняется расход топлива или электроэнергии от заправки к заправке.",
      points: [
        "Кольцевая диаграмма категорий и столбики по месяцам внутри одной карточки",
        "Отдельный график цены за литр или кВтч с фильтром по марке топлива",
        "Короткий итог сравнения с тем же сроком прошлого периода"
      ]
    },
    {
      id: "qr",
      src: "assets/screens/03_qr_fuel.webp",
      alt: "Экран добавления заправки и сканер QR-кода чека ФНС без интернета в Накатом",
      title: "Офлайн-сканер QR-кода ФНС",
      desc: "Камера читает российский фискальный QR прямо на iPhone и сразу подставляет сумму, дату и время чека без обращения в сеть.",
      points: [
        "Встроенный фонарик для вечерних заправок и защита от повторных чеков",
        "Автопересчет объема по цене за литр или кВтч для бензина, дизеля, газа и электро",
        "Тумблер пропущенной заправки сохраняет точный средний расход"
      ]
    },
    {
      id: "maintenance",
      src: "assets/screens/04_maintenance.webp",
      alt: "Экран ТО в Накатом: регламент замены масла, полис ОСАГО и прогноз примерной даты по пробегу",
      title: "Регламент ТО и контроль полисов",
      desc: "Приложение следит за интервалами по пробегу и дате, напоминает о продлении ОСАГО и КАСКО и ведет журнал работ.",
      points: [
        "10 готовых шаблонов, адаптированных под ДВС, гибрид и электромобиль",
        "Локальные напоминания о полисах за 14, 3 и 0 дней без push-серверов",
        "Прогноз примерной даты следующего ТО по вашему среднему пробегу в Pro"
      ]
    },
    {
      id: "pdf",
      src: "assets/screens/05_sale_pdf.webp",
      alt: "Экран предпросмотра PDF-отчета История обслуживания для продажи автомобиля в Накатом",
      title: "PDF-история для продажи машины",
      desc: "Собранный за годы журнал обслуживания и ремонтов выгружается в аккуратный PDF с датами, пробегами и списком работ.",
      points: [
        "Один тумблер скрывает личные суммы, оставляя покупателю даты, пробег и работы",
        "В шапке указываются марка, модель, госномер, VIN и период владения",
        "Файл формируется на iPhone и передается через стандартное меню Поделиться"
      ]
    },
    {
      id: "garage",
      src: "assets/screens/06_garage.webp",
      alt: "Экран Гараж в Накатом: 3D-силуэт Mazda CX-5, госномер, пробег, памятка и оценка владения",
      title: "Гараж, памятка и архив проданных",
      desc: "Все параметры машины под рукой: пробег, размер шин, вязкость масла, номера полисов ОСАГО и КАСКО, VIN с копированием в одно касание.",
      points: [
        "Студийный 3D-силуэт в выбранном цвете кузова или собственное фото автомобиля",
        "Расчет потери цены между покупкой и текущей рыночной оценкой",
        "Проданные авто переносятся в бесплатный архив с сохранением всей истории"
      ]
    }
  ];

  var screenImg = document.getElementById("showcase-img");
  var screenTitle = document.getElementById("showcase-title");
  var screenDesc = document.getElementById("showcase-desc");
  var screenPoints = document.getElementById("showcase-points");
  var screenStatus = document.getElementById("showcase-status");
  var tabButtons = document.querySelectorAll("[data-screen-index]");
  var currentScreen = 0;

  function renderScreen(index, focusTab) {
    currentScreen = (index + screens.length) % screens.length;
    var item = screens[currentScreen];
    for (var t = 0; t < tabButtons.length; t += 1) {
      var active = t === currentScreen;
      tabButtons[t].setAttribute("aria-selected", active ? "true" : "false");
      tabButtons[t].setAttribute("tabindex", active ? "0" : "-1");
      if (active && focusTab) {
        tabButtons[t].focus();
      }
    }
    if (screenImg) {
      screenImg.classList.add("is-switching");
      window.setTimeout(function () {
        screenImg.src = item.src;
        screenImg.alt = item.alt;
        screenImg.classList.remove("is-switching");
      }, 90);
    }
    if (screenTitle) screenTitle.textContent = item.title;
    if (screenDesc) screenDesc.textContent = item.desc;
    if (screenPoints) {
      screenPoints.innerHTML = "";
      for (var p = 0; p < item.points.length; p += 1) {
        var li = document.createElement("li");
        li.textContent = item.points[p];
        screenPoints.appendChild(li);
      }
    }
    if (screenStatus) {
      screenStatus.textContent = (currentScreen + 1) + " из " + screens.length;
    }
  }

  for (var t = 0; t < tabButtons.length; t += 1) {
    tabButtons[t].addEventListener("click", function () {
      var idx = parseInt(this.getAttribute("data-screen-index") || "0", 10);
      renderScreen(idx, false);
    });
    tabButtons[t].addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        renderScreen(currentScreen + 1, true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderScreen(currentScreen - 1, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        renderScreen(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        renderScreen(screens.length - 1, true);
      }
    });
  }

  var prevBtn = document.getElementById("showcase-prev");
  var nextBtn = document.getElementById("showcase-next");
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      renderScreen(currentScreen - 1, false);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      renderScreen(currentScreen + 1, false);
    });
  }

  var tcoData = {
    driving: {
      title: "Поездки: сколько стоит сам путь",
      desc: "Учитываются только переменные дорожные траты. Удобно смотреть, во сколько обходится каждый километр без страховки и сезонного ремонта.",
      formula: "Поездки = Топливо (или зарядка) + Мойка + Парковка и дороги",
      note: "Доступно бесплатно за текущий месяц; за квартал, год и все время - в Накатом Pro.",
      activeLayers: ["driving"]
    },
    all: {
      title: "Все траты: реальный денежный поток",
      desc: "К дорожным расходам добавляются ТО, запчасти, шины, полисы ОСАГО и КАСКО, налоги, штрафы, прочие траты и ваши собственные категории.",
      formula: "Все траты = Поездки + ТО + Запчасти + Шины + Страховка + Налоги + Прочее",
      note: "Показывает точную сумму, которая ушла из кошелька на машину за выбранный период.",
      activeLayers: ["driving", "ownership"]
    },
    full: {
      title: "Полное владение: расходы плюс потеря цены",
      desc: "К расходам владения прибавляется разница между ценой покупки и текущей оценкой машины, распределенная на срок владения от 30 дней.",
      formula: "Владение = Расходы владения + (Цена покупки - Текущая оценка) за период",
      note: "Категории вроде кредита или покупки авто можно исключить из этого режима в настройках категории, чтобы не считать их дважды.",
      activeLayers: ["driving", "ownership", "depreciation"]
    }
  };

  var tcoButtons = document.querySelectorAll("[data-tco-mode]");
  var tcoTitle = document.getElementById("tco-title");
  var tcoDesc = document.getElementById("tco-desc");
  var tcoFormula = document.getElementById("tco-formula");
  var tcoNote = document.getElementById("tco-note");
  var tcoLayers = document.querySelectorAll("[data-tco-layer]");
  var tcoChips = document.querySelectorAll("[data-chip-layer]");

  function applyTcoMode(modeKey) {
    var cfg = tcoData[modeKey] || tcoData.all;
    for (var b = 0; b < tcoButtons.length; b += 1) {
      var active = tcoButtons[b].getAttribute("data-tco-mode") === modeKey;
      tcoButtons[b].setAttribute("aria-pressed", active ? "true" : "false");
    }
    if (tcoTitle) tcoTitle.textContent = cfg.title;
    if (tcoDesc) tcoDesc.textContent = cfg.desc;
    if (tcoFormula) tcoFormula.textContent = cfg.formula;
    if (tcoNote) tcoNote.textContent = cfg.note;

    for (var l = 0; l < tcoLayers.length; l += 1) {
      var layerName = tcoLayers[l].getAttribute("data-tco-layer");
      var on = cfg.activeLayers.indexOf(layerName) !== -1;
      tcoLayers[l].classList.toggle("is-dimmed", !on);
    }
    for (var c = 0; c < tcoChips.length; c += 1) {
      var chipLayer = tcoChips[c].getAttribute("data-chip-layer");
      var chipOn = cfg.activeLayers.indexOf(chipLayer) !== -1;
      tcoChips[c].classList.toggle("is-dimmed", !chipOn);
    }
  }

  for (var b = 0; b < tcoButtons.length; b += 1) {
    tcoButtons[b].addEventListener("click", function () {
      applyTcoMode(this.getAttribute("data-tco-mode") || "all");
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
  var bodyButtons = document.querySelectorAll("[data-body]");
  var paintButtons = document.querySelectorAll("[data-paint]");

  function renderGarage() {
    for (var i = 0; i < bodyButtons.length; i += 1) {
      var isBody = bodyButtons[i].getAttribute("data-body") === selectedBody;
      bodyButtons[i].setAttribute("aria-pressed", isBody ? "true" : "false");
    }
    for (var j = 0; j < paintButtons.length; j += 1) {
      var isPaint = paintButtons[j].getAttribute("data-paint") === selectedPaint;
      paintButtons[j].setAttribute("aria-pressed", isPaint ? "true" : "false");
    }
    var labelText = (bodyLabels[selectedBody] || "") + ", цвет: " + (paintLabels[selectedPaint] || "");
    if (garageCaption) {
      garageCaption.textContent = labelText;
    }
    if (garageImg) {
      garageImg.classList.add("is-switching");
      window.setTimeout(function () {
        garageImg.src = "assets/bodies/" + selectedBody + "-" + selectedPaint + ".webp";
        garageImg.alt = "Студийный 3D-силуэт в Накатом: " + labelText;
        garageImg.classList.remove("is-switching");
      }, 70);
    }
  }

  for (var gb = 0; gb < bodyButtons.length; gb += 1) {
    bodyButtons[gb].addEventListener("click", function () {
      selectedBody = this.getAttribute("data-body") || "crossover";
      renderGarage();
    });
  }
  for (var gp = 0; gp < paintButtons.length; gp += 1) {
    paintButtons[gp].addEventListener("click", function () {
      selectedPaint = this.getAttribute("data-paint") || "cobalt";
      renderGarage();
    });
  }
})();
