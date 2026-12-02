/*
 * 渲染与交互逻辑
 * ------------------------------------------------------------------
 * 只负责"怎么显示"，不负责"显示什么"；数据全部来自 data.js 的 SITE_DATA。
 * 三个重点：
 *   1. 主题选择写入 localStorage，读写都包在 try/catch 里，
 *      存储不可用时网站照常显示与切换，不会因为异常停止运行。
 *   2. 分类筛选按 data.js 的 categories 生成按钮，切换后数量与列表保持一致。
 *   3. 关键词搜索与分类筛选可以叠加：先按分类缩小范围，再按名称/简介过滤。
 */
(function () {
  "use strict";

  var data = window.SITE_DATA;
  if (!data) {
    return;
  }

  var root = document.documentElement;

  /* ---------------- 本地存储：失败时静默降级 ---------------- */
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

  /* ---------------- 深浅主题 ---------------- */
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

  /* ---------------- 个人介绍与联系方式 ---------------- */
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

  /* ---------------- 技能列表 ---------------- */
  var skillList = document.getElementById("skill-list");
  if (skillList) {
    (data.skills || []).forEach(function (skill) {
      var li = document.createElement("li");
      li.className = "skill-item";

      var head = document.createElement("div");
      head.className = "skill-head";

      var name = document.createElement("span");
      name.className = "skill-name";
      name.textContent = skill.name;
      head.appendChild(name);

      var level = document.createElement("span");
      level.className = "skill-level";
      level.textContent = skill.level + "%";
      head.appendChild(level);

      var bar = document.createElement("div");
      bar.className = "skill-bar";
      bar.setAttribute("role", "img");
      bar.setAttribute("aria-label", skill.name + " 自评熟练度 " + skill.level + "%");

      var fill = document.createElement("span");
      fill.className = "skill-fill";
      fill.style.width = Math.max(0, Math.min(100, skill.level)) + "%";
      bar.appendChild(fill);

      var note = document.createElement("p");
      note.className = "skill-note";
      note.textContent = skill.note || "";

      li.appendChild(head);
      li.appendChild(bar);
      li.appendChild(note);
      skillList.appendChild(li);
    });
  }

  /* ---------------- 项目筛选与渲染 ---------------- */
  var gridEl = document.getElementById("project-grid");
  var filtersEl = document.getElementById("project-filters");
  var countEl = document.getElementById("project-count");
  var searchEl = document.getElementById("project-search");
  var emptyEl = document.getElementById("project-empty");

  var projects = data.projects || [];
  var categories = data.categories || [{ id: "all", label: "全部" }];
  var activeCategory = categories[0].id;
  var query = "";

  /* 关键词同时匹配名称与简介，忽略大小写 */
  function matchesQuery(project, keyword) {
    if (!keyword) {
      return true;
    }
    var haystack = (project.name + " " + project.summary).toLowerCase();
    return haystack.indexOf(keyword) !== -1;
  }

  /* 分类与关键词是"且"的关系：两个条件都要满足 */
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

    var tag = document.createElement("span");
    tag.className = "project-tag";
    tag.textContent = categoryLabel(project.category);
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

  buildFilters();
  renderProjects();
})();
