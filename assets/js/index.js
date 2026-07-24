document.addEventListener("DOMContentLoaded", function () {
  initThemeToggle();
  initMobileMenu();
  initActiveNavLink();
  initScrollToTop();
  initSettingsSidebar();
  initFontSwitcher();
  initColorSwitcher();
  initResetSettings();
  initPortfolioFilter();
  initTestimonialsCarousel();
  initCustomSelects();
  initContactForm();
});



function initThemeToggle() {
  var html = document.documentElement;
  var toggleBtn = document.getElementById("theme-toggle-button");

  var savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    html.classList.remove("dark");
  } else if (savedTheme === "dark") {
    html.classList.add("dark");
  }

  updateThemeButton();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      html.classList.toggle("dark");
      var isDark = html.classList.contains("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      updateThemeButton();
    });
  }

  function updateThemeButton() {
    if (!toggleBtn) return;
    var isDark = html.classList.contains("dark");
    toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  }
}

function initMobileMenu() {
  var menuBtn = document.getElementById("mobile-menu-btn");
  var navLinks = document.getElementById("nav-links");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    var icon = menuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }
  });

  var links = navLinks.querySelectorAll("a");
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      navLinks.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
      var icon = menuBtn.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
      }
    });
  }
}

function initActiveNavLink() {
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll("#nav-links a");

  if (sections.length === 0 || navAnchors.length === 0) return;

  window.addEventListener("scroll", onScroll);
  onScroll();

  function onScroll() {
    var scrollPos = window.scrollY + 120; // small offset for the fixed nav
    var currentId = "";

    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    }

    for (var j = 0; j < navAnchors.length; j++) {
      var anchor = navAnchors[j];
      var href = anchor.getAttribute("href").replace("#", "");
      if (href === currentId) {
        anchor.classList.add("active");
      } else {
        anchor.classList.remove("active");
      }
    }
  }
}

function initScrollToTop() {
  var btn = document.getElementById("scroll-to-top");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      btn.classList.remove("opacity-0", "invisible");
    } else {
      btn.classList.add("opacity-0", "invisible");
    }
  });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initSettingsSidebar() {
  var openBtn = document.getElementById("settings-toggle");
  var closeBtn = document.getElementById("close-settings");
  var sidebar = document.getElementById("settings-sidebar");

  if (!openBtn || !closeBtn || !sidebar) return;

  openBtn.addEventListener("click", function () {
    sidebar.classList.remove("translate-x-full");
    sidebar.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
  });

  closeBtn.addEventListener("click", closeSidebar);

  document.addEventListener("click", function (event) {
    var clickedInsideSidebar = sidebar.contains(event.target);
    var clickedOpenBtn = openBtn.contains(event.target);
    if (!clickedInsideSidebar && !clickedOpenBtn) {
      closeSidebar();
    }
  });

  function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    sidebar.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
  }
}

function initFontSwitcher() {
  var fontButtons = document.querySelectorAll(".font-option");
  var body = document.body;
  var fontClasses = ["font-alexandria", "font-tajawal", "font-cairo"];

  if (fontButtons.length === 0) return;

  var savedFont = localStorage.getItem("siteFont") || "tajawal";
  applyFont(savedFont);

  for (var i = 0; i < fontButtons.length; i++) {
    fontButtons[i].addEventListener("click", function () {
      var font = this.getAttribute("data-font");
      applyFont(font);
      localStorage.setItem("siteFont", font);
    });
  }

  function applyFont(font) {
    for (var i = 0; i < fontClasses.length; i++) {
      body.classList.remove(fontClasses[i]);
    }
    body.classList.add("font-" + font);

    for (var j = 0; j < fontButtons.length; j++) {
      var btn = fontButtons[j];
      var isActive = btn.getAttribute("data-font") === font;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", isActive ? "true" : "false");
    }
  }
}

var themeColors = [
  { name: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
  { name: "أزرق", primary: "#3b82f6", secondary: "#06b6d4", accent: "#8b5cf6" },
  { name: "أخضر", primary: "#10b981", secondary: "#22c55e", accent: "#0ea5e9" },
  { name: "برتقالي", primary: "#f97316", secondary: "#f59e0b", accent: "#ef4444" },
  { name: "وردي", primary: "#ec4899", secondary: "#f43f5e", accent: "#a855f7" },
  { name: "بحري", primary: "#0891b2", secondary: "#0284c7", accent: "#6366f1" },
  { name: "أحمر", primary: "#ef4444", secondary: "#f97316", accent: "#dc2626" },
  { name: "رمادي", primary: "#475569", secondary: "#64748b", accent: "#334155" }
];

function initColorSwitcher() {
  var grid = document.getElementById("theme-colors-grid");
  if (!grid) return;

  var root = document.documentElement;
  var savedColor = localStorage.getItem("themeColorIndex");
  var activeIndex = savedColor !== null ? parseInt(savedColor, 10) : 0;

  buildSwatches();
  applyColor(activeIndex, false);

  function buildSwatches() {
    for (var i = 0; i < themeColors.length; i++) {
      var color = themeColors[i];
      var swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = "color-swatch w-full aspect-square rounded-xl border-2 border-slate-200 dark:border-slate-700 transition-all";
      swatch.style.background = "linear-gradient(135deg, " + color.primary + ", " + color.secondary + ")";
      swatch.setAttribute("data-index", i);
      swatch.setAttribute("aria-label", color.name);
      swatch.setAttribute("title", color.name);

      swatch.addEventListener("click", function () {
        var index = parseInt(this.getAttribute("data-index"), 10);
        applyColor(index, true);
      });

      grid.appendChild(swatch);
    }
  }

  function applyColor(index, shouldSave) {
    var color = themeColors[index];
    if (!color) return;

    root.style.setProperty("--color-primary", color.primary);
    root.style.setProperty("--color-secondary", color.secondary);
    root.style.setProperty("--color-accent", color.accent);

    var swatches = grid.querySelectorAll(".color-swatch");
    for (var i = 0; i < swatches.length; i++) {
      var isActive = parseInt(swatches[i].getAttribute("data-index"), 10) === index;
      swatches[i].classList.toggle("border-slate-800", isActive);
      swatches[i].classList.toggle("dark:border-white", isActive);
    }

    if (shouldSave) {
      localStorage.setItem("themeColorIndex", index);
    }
  }
}

function initResetSettings() {
  var resetBtn = document.getElementById("reset-settings");
  if (!resetBtn) return;

  resetBtn.addEventListener("click", function () {
    localStorage.removeItem("siteFont");
    localStorage.removeItem("themeColorIndex");

    var root = document.documentElement;
    root.style.removeProperty("--color-primary");
    root.style.removeProperty("--color-secondary");
    root.style.removeProperty("--color-accent");

    document.body.className = document.body.className.replace(/font-\w+/g, "").trim();
    document.body.classList.add("font-tajawal");

    var fontButtons = document.querySelectorAll(".font-option");
    for (var i = 0; i < fontButtons.length; i++) {
      var isDefault = fontButtons[i].getAttribute("data-font") === "tajawal";
      fontButtons[i].classList.toggle("active", isDefault);
      fontButtons[i].setAttribute("aria-checked", isDefault ? "true" : "false");
    }

    var swatches = document.querySelectorAll(".color-swatch");
    for (var j = 0; j < swatches.length; j++) {
      var isFirst = j === 0;
      swatches[j].classList.toggle("border-slate-800", isFirst);
      swatches[j].classList.toggle("dark:border-white", isFirst);
    }
  });
}

function initPortfolioFilter() {
  var filterButtons = document.querySelectorAll(".portfolio-filter");
  var items = document.querySelectorAll(".portfolio-item");

  if (filterButtons.length === 0 || items.length === 0) return;

  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      var filter = this.getAttribute("data-filter");

      for (var b = 0; b < filterButtons.length; b++) {
        filterButtons[b].classList.remove("active");
        filterButtons[b].setAttribute("aria-pressed", "false");
      }
      this.classList.add("active");
      this.setAttribute("aria-pressed", "true");

      for (var k = 0; k < items.length; k++) {
        var item = items[k];
        var category = item.getAttribute("data-category");
        if (filter === "all" || filter === category) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      }
    });
  }
}

function initTestimonialsCarousel() {
  var track = document.getElementById("testimonials-carousel");
  var nextBtn = document.getElementById("next-testimonial");
  var prevBtn = document.getElementById("prev-testimonial");
  var indicators = document.querySelectorAll(".carousel-indicator");

  if (!track) return;

  var slides = track.querySelectorAll(".testimonial-card");
  var currentIndex = 0;
  var autoplayTimer = null;

  goToSlide(0);
  startAutoplay();

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goToSlide(currentIndex + 1);
      restartAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      goToSlide(currentIndex - 1);
      restartAutoplay();
    });
  }

  for (var i = 0; i < indicators.length; i++) {
    indicators[i].addEventListener("click", function () {
      var index = parseInt(this.getAttribute("data-index"), 10);
      goToSlide(index);
      restartAutoplay();
    });
  }

  function getVisibleCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function getMaxIndex() {
    var visible = getVisibleCount();
    return Math.max(slides.length - visible, 0);
  }

  function goToSlide(index) {
    var maxIndex = getMaxIndex();

    if (index > maxIndex) index = 0;
    if (index < 0) index = maxIndex;

    currentIndex = index;

    var slideWidthPercent = 100 / getVisibleCount();
    // RTL layout, so sliding "forward" moves the track to the left visually
    track.style.transform = "translateX(" + currentIndex * slideWidthPercent + "%)";

    for (var i = 0; i < indicators.length; i++) {
      var isActive = i === currentIndex;
      indicators[i].setAttribute("aria-selected", isActive ? "true" : "false");
      indicators[i].classList.toggle("bg-accent", isActive);
      indicators[i].classList.toggle("bg-slate-400", !isActive);
    }
  }

  function startAutoplay() {
    autoplayTimer = setInterval(function () {
      goToSlide(currentIndex + 1);
    }, 6000);
  }

  function restartAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  window.addEventListener("resize", function () {
    goToSlide(currentIndex);
  });
}

function initCustomSelects() {
  var wrappers = document.querySelectorAll(".custom-select-wrapper");

  for (var i = 0; i < wrappers.length; i++) {
    setupSelect(wrappers[i]);
  }

  document.addEventListener("click", function (event) {
    for (var i = 0; i < wrappers.length; i++) {
      var wrapper = wrappers[i];
      if (!wrapper.contains(event.target)) {
        closeOptions(wrapper);
      }
    }
  });

  function setupSelect(wrapper) {
    var select = wrapper.querySelector(".custom-select");
    var options = wrapper.querySelector(".custom-options");
    var selectedText = wrapper.querySelector(".selected-text");
    var optionItems = wrapper.querySelectorAll(".custom-option");

    if (!select || !options) return;

    select.addEventListener("click", function () {
      var isOpen = !options.classList.contains("hidden");
      // close every other open dropdown first
      var allWrappers = document.querySelectorAll(".custom-select-wrapper");
      for (var i = 0; i < allWrappers.length; i++) {
        closeOptions(allWrappers[i]);
      }
      if (!isOpen) {
        openOptions(wrapper);
      }
    });

    select.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select.click();
      }
    });

    for (var j = 0; j < optionItems.length; j++) {
      optionItems[j].addEventListener("click", function () {
        var value = this.getAttribute("data-value");
        selectedText.textContent = value;
        selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
        selectedText.classList.add("text-slate-800", "dark:text-white");
        wrapper.setAttribute("data-selected-value", value);
        closeOptions(wrapper);
      });
    }
  }

  function openOptions(wrapper) {
    var select = wrapper.querySelector(".custom-select");
    var options = wrapper.querySelector(".custom-options");
    var icon = select.querySelector("i");
    options.classList.remove("hidden");
    select.setAttribute("aria-expanded", "true");
    if (icon) icon.style.transform = "rotate(180deg)";
  }

  function closeOptions(wrapper) {
    var select = wrapper.querySelector(".custom-select");
    var options = wrapper.querySelector(".custom-options");
    var icon = select.querySelector("i");
    options.classList.add("hidden");
    select.setAttribute("aria-expanded", "false");
    if (icon) icon.style.transform = "rotate(0deg)";
  }
}

function initContactForm() {
  var form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nameInput = document.getElementById("full-name");
    var emailInput = document.getElementById("email");
    var detailsInput = document.getElementById("project-details");

    if (!nameInput.value.trim() || !emailInput.value.trim() || !detailsInput.value.trim()) {
      alert("من فضلك املأ كل الحقول المطلوبة قبل الإرسال.");
      return;
    }

    alert("تم استلام رسالتك، هرد عليك في أقرب وقت. شكراً لتواصلك!");
    form.reset();

    var selects = form.querySelectorAll(".selected-text");
    for (var i = 0; i < selects.length; i++) {
      selects[i].textContent = selects[i].getAttribute("data-default") || selects[i].textContent;
    }
  });
}