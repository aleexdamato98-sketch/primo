/* NormeCyber — rendering, ricerca e filtri (vanilla JS) */
(function () {
  "use strict";

  var DATA = window.SITE_DATA;
  if (!DATA) { return; }

  var els = {
    sectorsGrid: document.getElementById("sectors-grid"),
    sectorsEmpty: document.getElementById("sectors-empty"),
    euGrid: document.getElementById("eu-grid"),
    euEmpty: document.getElementById("eu-empty"),
    itGrid: document.getElementById("it-grid"),
    itEmpty: document.getElementById("it-empty"),
    insightsList: document.getElementById("insights-list"),
    insightsEmpty: document.getElementById("insights-empty"),
    search: document.getElementById("search"),
    clear: document.getElementById("search-clear"),
    status: document.getElementById("search-status")
  };

  /* ---------- helpers ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function searchText(parts) {
    return norm(parts.filter(Boolean).join(" "));
  }

  /* ---------- render: settori ---------- */
  function renderSectors() {
    var order = 0;
    els.sectorsGrid.innerHTML = DATA.sectors.map(function (s) {
      order += 1;
      var isHigh = s.group === "alta";
      var badge = isHigh
        ? '<span class="badge badge-high">Altamente critico</span>'
        : '<span class="badge badge-crit">Critico</span>';
      var tags = (s.tags || []).map(function (t) {
        return '<span class="tag">' + esc(t) + "</span>";
      }).join("");
      var text = searchText([s.name, s.summary, s.tags.join(" "), s.note, "NIS2 settore"]);
      return (
        '<article class="card sector-card" id="' + esc(s.id) + '" data-sector-group="' + esc(s.group) + '" data-search="' + esc(text) + '">' +
          '<div class="card-top"><span class="card-num">' + String(order).padStart(2, "0") + "</span>" + badge + "</div>" +
          "<h3>" + esc(s.name) + "</h3>" +
          "<p>" + esc(s.summary) + "</p>" +
          '<div class="tags">' + tags + "</div>" +
          '<p class="note">' + esc(s.note) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- render: norme ---------- */
  function renderLaws(list, container, kind) {
    container.innerHTML = list.map(function (law) {
      var badge = kind === "eu"
        ? '<span class="badge badge-eu">Unione europea</span>'
        : '<span class="badge badge-it">Italia</span>';
      var statusCls = law.statusType === "upcoming" ? "badge-status upcoming" : "badge-status in-force";
      var points = (law.points || []).map(function (p) {
        return "<li>" + esc(p) + "</li>";
      }).join("");
      var text = searchText([law.short, law.title, law.ref, law.status, law.summary, (law.points || []).join(" ")]);
      return (
        '<article class="card law-card" id="' + esc(law.id) + '" data-search="' + esc(text) + '">' +
          '<div class="card-top">' + badge + '<span class="badge ' + statusCls + '">' + esc(law.status.split("·")[0].trim()) + "</span></div>" +
          "<h3>" + esc(law.short) + " — " + esc(law.title) + "</h3>" +
          '<p class="ref">' + esc(law.ref) + "</p>" +
          '<p class="status-line"><strong>Stato:</strong> ' + esc(law.status) + "</p>" +
          "<p>" + esc(law.summary) + "</p>" +
          "<ul>" + points + "</ul>" +
          '<a class="card-link" href="' + esc(law.link) + '" target="_blank" rel="noopener">' + esc(law.linkLabel || "Fonte") + "</a>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- render: insight ACN ---------- */
  function renderInsights() {
    els.insightsList.innerHTML = DATA.insights.map(function (it) {
      var dataList = (it.data || []).map(function (d) {
        return "<li>" + esc(d) + "</li>";
      }).join("");
      var quote = it.quote
        ? '<blockquote>«' + esc(it.quote.replace(/^«|»$/g, "")) + '»' +
            (it.quoteNote ? "<footer>" + esc(it.quoteNote) + "</footer>" : "") +
          "</blockquote>"
        : "";
      var text = searchText([it.official, it.role, it.type, it.venue, it.title, it.summary, it.quote, (it.data || []).join(" "), it.dateLabel]);
      return (
        '<article class="insight" id="' + esc(it.id) + '" data-search="' + esc(text) + '">' +
          '<div class="insight-meta">' +
            '<span class="insight-date">' + esc(it.dateLabel) + "</span>" +
            '<span class="badge badge-type">' + esc(it.type) + "</span>" +
            '<span class="badge badge-acn">ACN</span>' +
          "</div>" +
          "<h3>" + esc(it.title) + "</h3>" +
          '<p class="insight-official">' + esc(it.official) + " — " + esc(it.role) + "</p>" +
          "<p>" + esc(it.summary) + "</p>" +
          quote +
          (dataList ? "<ul>" + dataList + "</ul>" : "") +
          '<a class="card-link" href="' + esc(it.source) + '" target="_blank" rel="noopener">' + esc(it.sourceLabel || "Fonte") + "</a>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- ricerca + filtro settori ---------- */
  var state = { query: "", sectorFilter: "all" };

  function applyFilters() {
    var q = norm(state.query.trim());
    var total = 0;
    var shown = 0;

    function handle(container, emptyEl, getVisible) {
      var cards = Array.prototype.slice.call(container.children);
      var visibleHere = 0;
      cards.forEach(function (card) {
        var text = card.getAttribute("data-search") || "";
        var matchesQuery = !q || text.indexOf(q) !== -1;
        var matchesSector = true;
        if (state.sectorFilter !== "all" && card.hasAttribute("data-sector-group")) {
          matchesSector = card.getAttribute("data-sector-group") === state.sectorFilter;
        }
        var show = matchesQuery && matchesSector;
        card.hidden = !show;
        if (show) { visibleHere += 1; }
        total += 1;
      });
      if (emptyEl) { emptyEl.hidden = visibleHere !== 0; }
      shown += visibleHere;
    }

    handle(els.sectorsGrid, els.sectorsEmpty);
    handle(els.euGrid, els.euEmpty);
    handle(els.itGrid, els.itEmpty);
    handle(els.insightsList, els.insightsEmpty);

    if (q || state.sectorFilter !== "all") {
      var parts = [];
      if (q) { parts.push('<strong>' + shown + "</strong> risultat" + (shown === 1 ? "o" : "i") + " per «" + esc(state.query.trim()) + "»"); }
      if (state.sectorFilter !== "all") {
        var label = state.sectorFilter === "alta" ? "settori altamente critici" : "settori critici";
        parts.push("filtro: " + label);
      }
      els.status.innerHTML = parts.join(" · ") + (shown === 0 ? " — prova con un'altra parola." : "");
      els.status.hidden = false;
      els.clear.hidden = false;
    } else {
      els.status.hidden = true;
      els.clear.hidden = true;
    }
  }

  if (els.search) {
    els.search.addEventListener("input", function () {
      state.query = els.search.value;
      applyFilters();
    });
  }
  if (els.clear) {
    els.clear.addEventListener("click", function () {
      state.query = "";
      els.search.value = "";
      els.search.focus();
      applyFilters();
    });
  }

  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-sector-filter]"));
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      state.sectorFilter = chip.getAttribute("data-sector-filter");
      applyFilters();
    });
  });

  /* ---------- init ---------- */
  renderSectors();
  renderLaws(DATA.euLaws, els.euGrid, "eu");
  renderLaws(DATA.itLaws, els.itGrid, "it");
  renderInsights();
  applyFilters();
})();
