(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) {
    return;
  }

  var root = document.documentElement;

  var storage = {
    get: function (key) {
      try {
        return window.localStorage.getItem(key);
      } catch (err) {
        return null;
      }
    },
    set: function (key, value) {
      try {
        window.localStorage.setItem(key, value);
        return true;
      } catch (err) {
        return false;
      }
    }
  };

  var THEME_KEY = "deepblue.theme";
  var themeButton = document.getElementById("theme-toggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeButton) {
      themeButton.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }

  function systemPrefersDark() {
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }

  var savedTheme = storage.get(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else {
    applyTheme(systemPrefersDark() ? "dark" : "light");
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      storage.set(THEME_KEY, next);
    });
  }

  var profile = data.profile || {};

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el && text) {
      el.textContent = text;
    }
  }

  setText("profile-name", profile.nickname);
  setText("profile-tagline", profile.tagline);
  setText("profile-intro", profile.intro);

  var emailLink = document.getElementById("contact-email");
  if (emailLink && profile.email) {
    emailLink.textContent = profile.email;
    emailLink.setAttribute("href", "mailto:" + profile.email);
  }

  var githubLink = document.getElementById("contact-github");
  if (githubLink && profile.github) {
    githubLink.textContent = profile.github.replace(/^https?:\/\//, "");
    githubLink.setAttribute("href", profile.github);
  }

  setText("year", String(new Date().getFullYear()));

  var skillList = document.getElementById("skill-list");
  if (skillList) {
    (data.skills || []).forEach(function (skill, index) {
      var li = document.createElement("li");
      li.className = "skill-card";
      li.style.animationDelay = (index * 70) + "ms";
      li.style.setProperty("--focus", skill.focus || "50% 22%");
      li.setAttribute("data-effect", skill.effect || "gif");

      var thumb = document.createElement("div");
      thumb.className = "skill-thumb";

      var img = document.createElement("img");
      img.src = skill.image;
      img.alt = skill.name + "的表情";
      img.width = 200;
      img.height = 200;
      img.loading = "lazy";
      thumb.appendChild(img);

      if (skill.gif) {
        li.addEventListener("mouseenter", function () {
          img.src = skill.gif;
        });
        li.addEventListener("mouseleave", function () {
          img.src = skill.image;
        });
      }

      var name = document.createElement("h3");
      name.className = "skill-name";
      name.textContent = skill.name;

      var desc = document.createElement("p");
      desc.className = "skill-desc";
      desc.textContent = skill.desc || "";

      li.appendChild(thumb);
      li.appendChild(name);
      li.appendChild(desc);
      skillList.appendChild(li);
    });
  }

  var gridEl = document.getElementById("project-grid");
  var filtersEl = document.getElementById("project-filters");
  var countEl = document.getElementById("project-count");
  var searchEl = document.getElementById("project-search");
  var emptyEl = document.getElementById("project-empty");

  var projects = data.projects || [];
  var categories = data.categories || [{ id: "all", label: "全部" }];
  var activeCategory = categories[0].id;
  var query = "";

  function matchesQuery(project, keyword) {
    if (!keyword) {
      return true;
    }
    var haystack = (project.name + " " + project.summary).toLowerCase();
    return haystack.indexOf(keyword) !== -1;
  }

  function visibleProjects() {
    return projects.filter(function (item) {
      var inCategory = activeCategory === "all" || item.category === activeCategory;
      return inCategory && matchesQuery(item, query);
    });
  }

  function categoryLabel(categoryId) {
    for (var i = 0; i < categories.length; i++) {
      if (categories[i].id === categoryId) {
        return categories[i].label;
      }
    }
    return categoryId;
  }

  function buildCard(project) {
    var li = document.createElement("li");
    li.className = "project-card";

    var top = document.createElement("div");
    top.className = "project-top";

    var tag = document.createElement("button");
    tag.type = "button";
    tag.className = "project-tag";
    tag.textContent = categoryLabel(project.category);
    tag.addEventListener("click", function () {
      activeCategory = project.category;
      syncFilterState();
      renderProjects();
    });
    top.appendChild(tag);

    var h3 = document.createElement("h3");
    h3.className = "project-name";
    h3.textContent = project.name;
    top.appendChild(h3);

    var desc = document.createElement("p");
    desc.className = "project-summary";
    desc.textContent = project.summary;

    var foot = document.createElement("p");
    foot.className = "project-link";

    if (project.link) {
      var a = document.createElement("a");
      a.href = project.link;
      a.textContent = "查看项目";
      a.rel = "noopener noreferrer";
      foot.appendChild(a);
    } else {
      var span = document.createElement("span");
      span.className = "is-muted";
      span.textContent = "暂无链接";
      foot.appendChild(span);
    }

    li.appendChild(top);
    li.appendChild(desc);
    li.appendChild(foot);
    return li;
  }

  function renderProjects() {
    if (!gridEl) {
      return;
    }

    var visible = visibleProjects();

    gridEl.textContent = "";
    visible.forEach(function (project) {
      gridEl.appendChild(buildCard(project));
    });

    if (emptyEl) {
      emptyEl.hidden = visible.length !== 0;
    }

    if (countEl) {
      countEl.textContent =
        "当前显示 " + visible.length + " 个，共 " + projects.length + " 个项目";
    }
  }

  function syncFilterState() {
    if (!filtersEl) {
      return;
    }
    var buttons = filtersEl.querySelectorAll(".filter-btn");
    for (var i = 0; i < buttons.length; i++) {
      var isActive = buttons[i].getAttribute("data-category") === activeCategory;
      buttons[i].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function buildFilters() {
    if (!filtersEl) {
      return;
    }
    categories.forEach(function (category) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "filter-btn";
      button.setAttribute("data-category", category.id);
      button.textContent = category.label;
      button.addEventListener("click", function () {
        activeCategory = category.id;
        syncFilterState();
        renderProjects();
      });
      filtersEl.appendChild(button);
    });
    syncFilterState();
  }

  if (searchEl) {
    searchEl.addEventListener("input", function () {
      query = searchEl.value.trim().toLowerCase();
      renderProjects();
    });
  }

  var isScrolled = false;

  function syncHero() {
    var next = window.scrollY > 60;
    if (next !== isScrolled) {
      isScrolled = next;
      document.body.classList.toggle("is-scrolled", next);
    }
  }

  window.addEventListener("scroll", syncHero, { passive: true });
  syncHero();

  buildFilters();
  renderProjects();
})();
