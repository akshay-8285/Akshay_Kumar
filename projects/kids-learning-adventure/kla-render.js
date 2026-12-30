/**
 * Reusable dynamic renderer for Kids Learning Adventure:
 * - Collection page (`index.html`)
 * - Individual game detail page (`game.html?game=<slug>`)
 *
 * Uses safe DOM creation (no unsafe HTML injection from data fields).
 */
(function () {
  "use strict";

  const data = window.KIDS_LEARNING_DATA;
  if (!data || !Array.isArray(data.games)) return;

  const ICONS = {
    math: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 9h4M10 7v4M14 9h2M8 15l3 3M11 15l-3 3M14 16.5h2.5"/></svg>`,
    phonics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="10" r="4"/><circle cx="17" cy="7" r="2.5"/><circle cx="16" cy="15.5" r="3.5"/><path d="M8 11l1-2 1 2M8.3 10.4h1.4"/></svg>`,
    science: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.75 3h10.5A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/></svg>`,
    words: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="3" y="13" width="7" height="7" rx="1.5"/><rect x="14" y="13" width="7" height="7" rx="1.5"/></svg>`,
    default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12h4M8 10v4"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function isSafeUrl(url) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) return true;
    // Allow relative local asset paths (no protocol)
    return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  }

  function getStatusMeta(statusKey) {
    const cfg = (data.statusConfig && data.statusConfig[statusKey]) || {
      label: statusKey || "Coming Soon",
      className: "kla-status--upcoming",
      isReleased: false
    };
    return cfg;
  }

  function createStatusBadge(statusKey) {
    const meta = getStatusMeta(statusKey);
    return el("span", `kla-status ${meta.className}`, meta.label);
  }

  function createTechBadges(techList) {
    const wrap = el("div", "kla-tech-list");
    (techList || []).forEach(tech => {
      wrap.appendChild(el("span", "kla-tech-badge", tech));
    });
    return wrap;
  }

  function createCoverElement(game, isLarge) {
    const accent = game.accent || "teal";
    const cover = el("div", `kla-cover kla-cover--${accent}${isLarge ? " kla-cover--large" : ""}`);

    const iconWrap = el("div", "kla-cover-icon");
    iconWrap.innerHTML = ICONS[game.icon] || ICONS.default;
    cover.appendChild(iconWrap);

    cover.appendChild(el("span", "kla-cover-label", game.category || "Educational Mini-Game"));

    if (isLarge) {
      const statusMeta = getStatusMeta(game.status);
      cover.appendChild(
        el(
          "span",
          "kla-cover-sublabel",
          statusMeta.isReleased
            ? "Gameplay preview media will appear here."
            : "This mini-game is currently in planning. Gameplay demo and builds will be added when ready."
        )
      );
    }

    return cover;
  }

  function createThumbnail(game) {
    const wrap = el("div", "kla-thumb-wrap");
    if (isSafeUrl(game.thumbnail)) {
      const img = document.createElement("img");
      img.src = game.thumbnail;
      img.alt = game.isConceptArt
        ? `${game.title} concept artwork`
        : `${game.title} gameplay screenshot`;
      img.loading = "lazy";
      wrap.appendChild(img);
      if (game.isConceptArt) {
        wrap.appendChild(el("span", "kla-thumb-tag", "Concept Art"));
      }
    } else {
      wrap.appendChild(createCoverElement(game, false));
    }
    return wrap;
  }

  function createGameCard(game) {
    const card = el(
      "article",
      `kla-game-card${game.featured ? " kla-game-card--featured" : ""}`
    );

    card.appendChild(createThumbnail(game));

    const body = el("div", "kla-game-body");

    const meta = el("div", "kla-game-meta");
    meta.appendChild(el("span", "kla-game-category", game.category || "Mini-Game"));
    meta.appendChild(createStatusBadge(game.status));
    body.appendChild(meta);

    body.appendChild(el("h3", "kla-game-title", game.title));
    body.appendChild(el("p", "kla-game-desc", game.shortDescription || game.description || ""));

    const footer = el("div", "kla-card-footer");
    footer.appendChild(
      el("span", "kla-card-tech", (game.technologies || []).slice(0, 3).join(" • "))
    );

    const statusMeta = getStatusMeta(game.status);
    const link = el(
      "a",
      "kla-card-link",
      statusMeta.isReleased ? "View Game →" : "Explore Game →"
    );
    link.href = `game.html?game=${encodeURIComponent(game.slug || game.id)}`;
    footer.appendChild(link);

    body.appendChild(footer);
    card.appendChild(body);
    return card;
  }

  function createActionLink(label, url, styleClass, isExternal) {
    const a = el("a", `kla-btn ${styleClass}`, label);
    a.href = url;
    if (isExternal) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  /* ------------------------------------------------------------------------
     Collection Page Renderer
     ------------------------------------------------------------------------ */
  function renderCollectionPage() {
    const project = data.project;

    const titleEl = document.getElementById("kla-project-title");
    const taglineEl = document.getElementById("kla-project-tagline");
    const descEl = document.getElementById("kla-project-desc");
    const overviewEl = document.getElementById("kla-project-overview");
    const techEl = document.getElementById("kla-project-tech");
    const statsEl = document.getElementById("kla-project-stats");
    const actionsEl = document.getElementById("kla-project-actions");
    const filterEl = document.getElementById("kla-filters");
    const gridEl = document.getElementById("kla-game-grid");

    if (titleEl) titleEl.textContent = project.title;
    if (taglineEl) taglineEl.textContent = project.tagline;
    if (descEl) descEl.textContent = project.description;
    if (overviewEl) overviewEl.textContent = project.overview || "";
    if (techEl) {
      techEl.replaceChildren(createTechBadges(project.technologies));
    }

    if (actionsEl && isSafeUrl(project.githubUrl)) {
      actionsEl.appendChild(
        createActionLink("View Repository on GitHub", project.githubUrl, "kla-btn--primary", true)
      );
      actionsEl.appendChild(
        createActionLink("← Back to Portfolio", "../../index.html#projects", "kla-btn--subtle", false)
      );
    }

    // Dynamic counts calculated from config
    const totalCount = data.games.length;
    const releasedCount = data.games.filter(g => getStatusMeta(g.status).isReleased).length;
    const upcomingCount = totalCount - releasedCount;

    if (statsEl) {
      const stats = [
        { value: totalCount, label: totalCount === 1 ? "Game Module" : "Game Modules" },
        { value: releasedCount, label: "Demo Available" },
        { value: upcomingCount, label: "Coming Soon" }
      ];
      stats.forEach(s => {
        const pill = el("div", "kla-stat-pill");
        pill.appendChild(el("strong", null, String(s.value)));
        pill.appendChild(document.createTextNode(` ${s.label}`));
        statsEl.appendChild(pill);
      });
    }

    function paintGrid(filterKey) {
      if (!gridEl) return;
      gridEl.replaceChildren();
      const filtered =
        filterKey === "all"
          ? data.games
          : data.games.filter(g => g.status === filterKey);

      if (filtered.length === 0) {
        gridEl.appendChild(
          el("p", "kla-game-desc", "No games match this filter yet.")
        );
        return;
      }

      filtered.forEach(game => {
        gridEl.appendChild(createGameCard(game));
      });
    }

    // Dynamic filter buttons built strictly from statuses present in config
    if (filterEl) {
      const presentStatuses = Array.from(new Set(data.games.map(g => g.status)));
      if (presentStatuses.length > 1) {
        const filters = [
          { key: "all", label: `All (${totalCount})` },
          ...presentStatuses.map(statusKey => ({
            key: statusKey,
            label: `${getStatusMeta(statusKey).label} (${
              data.games.filter(g => g.status === statusKey).length
            })`
          }))
        ];

        filters.forEach((f, idx) => {
          const btn = el(
            "button",
            `kla-filter-btn${idx === 0 ? " is-active" : ""}`,
            f.label
          );
          btn.type = "button";
          btn.dataset.filter = f.key;
          btn.addEventListener("click", () => {
            filterEl.querySelectorAll(".kla-filter-btn").forEach(b => {
              b.classList.remove("is-active");
            });
            btn.classList.add("is-active");
            paintGrid(f.key);
          });
          filterEl.appendChild(btn);
        });
      }
    }

    paintGrid("all");
  }

  /* ------------------------------------------------------------------------
     Individual Game Detail Page Renderer
     ------------------------------------------------------------------------ */
  function createVideoMedia(game) {
    const mediaCard = el("div", "kla-media-card");
    const videoUrl = game.demoVideoUrl;

    if (isSafeUrl(videoUrl)) {
      const frame = el("div", "kla-video-frame");
      const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl);

      if (isDirectVideo) {
        const video = document.createElement("video");
        video.src = videoUrl;
        video.controls = true;
        video.preload = "metadata";
        if (isSafeUrl(game.thumbnail)) video.poster = game.thumbnail;
        frame.appendChild(video);
      } else {
        const iframe = document.createElement("iframe");
        iframe.src = videoUrl;
        iframe.title = `${game.title} Gameplay Demo`;
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        frame.appendChild(iframe);
      }

      mediaCard.appendChild(frame);

      const caption = el("div", "kla-media-caption");
      caption.appendChild(el("span", null, `${game.title} — Gameplay Demo`));
      if (isSafeUrl(game.demoVideoFallbackUrl)) {
        const fallback = el("a", null, "Watch on Google Drive ↗");
        fallback.href = game.demoVideoFallbackUrl;
        fallback.target = "_blank";
        fallback.rel = "noopener noreferrer";
        caption.appendChild(fallback);
      }
      mediaCard.appendChild(caption);
      return mediaCard;
    }

    if (isSafeUrl(game.thumbnail)) {
      const thumbWrap = el("div", "kla-video-frame kla-concept-frame");
      const img = document.createElement("img");
      img.src = game.thumbnail;
      img.alt = game.isConceptArt
        ? `${game.title} concept artwork`
        : `${game.title} preview`;
      thumbWrap.appendChild(img);
      if (game.isConceptArt) {
        thumbWrap.appendChild(el("span", "kla-thumb-tag kla-thumb-tag--lg", "Concept Art"));
      }
      mediaCard.appendChild(thumbWrap);

      const statusMeta = getStatusMeta(game.status);
      const caption = el("div", "kla-media-caption");
      caption.appendChild(
        el(
          "span",
          null,
          game.isConceptArt
            ? `Concept artwork preview — ${statusMeta.label.toLowerCase()}. Gameplay demo and builds will be added once developed.`
            : `${game.title} — ${statusMeta.label}`
        )
      );
      mediaCard.appendChild(caption);
      return mediaCard;
    }

    const frame = el("div", "kla-video-frame");
    const cover = createCoverElement(game, true);
    cover.style.position = "absolute";
    cover.style.inset = "0";
    frame.appendChild(cover);
    mediaCard.appendChild(frame);

    const statusMeta = getStatusMeta(game.status);
    const caption = el("div", "kla-media-caption");
    caption.appendChild(
      el(
        "span",
        null,
        statusMeta.isReleased
          ? "Preview available soon."
          : `${statusMeta.label} — No gameplay video released yet.`
      )
    );
    mediaCard.appendChild(caption);
    return mediaCard;
  }

  function renderGameDetailPage() {
    const root = document.getElementById("kla-game-detail");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const query = (params.get("game") || params.get("id") || "").trim().toLowerCase();

    const game = data.games.find(
      g =>
        (g.slug && g.slug.toLowerCase() === query) ||
        (g.id && g.id.toLowerCase() === query)
    );

    if (!game) {
      document.title = "Game Not Found | Kids Learning Adventure";
      const box = el("div", "kla-not-found");
      box.appendChild(el("h1", null, "Game Not Found"));
      box.appendChild(
        el(
          "p",
          null,
          "We could not find the requested game module in the Kids Learning Adventure collection. It may have been moved or does not exist yet."
        )
      );
      const actions = el("div", "kla-actions");
      actions.style.justifyContent = "center";
      actions.appendChild(
        createActionLink("← Back to All Games", "index.html", "kla-btn--primary", false)
      );
      actions.appendChild(
        createActionLink("Portfolio Home", "../../index.html#projects", "kla-btn--subtle", false)
      );
      box.appendChild(actions);
      root.replaceChildren(box);
      return;
    }

    document.title = `${game.title} | ${data.project.title}`;

    const crumbCurrent = document.getElementById("kla-breadcrumb-current");
    if (crumbCurrent) crumbCurrent.textContent = game.title;

    const frag = document.createDocumentFragment();

    // Header
    const header = el("header", "kla-detail-header");
    const meta = el("div", "kla-detail-meta");
    meta.appendChild(el("span", "kla-game-category", game.category || "Educational Mini-Game"));
    meta.appendChild(createStatusBadge(game.status));
    header.appendChild(meta);
    header.appendChild(el("h1", null, game.title));
    header.appendChild(createTechBadges(game.technologies));
    frag.appendChild(header);

    // Main 2-col detail grid
    const grid = el("div", "kla-detail-grid");
    const mediaStack = el("div", "kla-media-stack");
    mediaStack.appendChild(createVideoMedia(game));

    // Optional real screenshot showcase below embedded video (e.g., Math Monster Adventure)
    const shots = Array.isArray(game.screenshots)
      ? game.screenshots.filter(s => s && isSafeUrl(s.src))
      : [];
    if (isSafeUrl(game.demoVideoUrl) && shots.length > 0) {
      const strip = el("div", "kla-screenshot-strip");
      shots.forEach(shot => {
        const fig = el("figure", "kla-screenshot-card");
        const frame = el("div", "kla-thumb-wrap");
        const img = document.createElement("img");
        img.src = shot.src;
        img.alt = shot.caption || `${game.title} screenshot`;
        img.loading = "lazy";
        frame.appendChild(img);
        fig.appendChild(frame);
        if (shot.caption) {
          fig.appendChild(el("figcaption", "kla-screenshot-caption", shot.caption));
        }
        strip.appendChild(fig);
      });
      mediaStack.appendChild(strip);
    }

    grid.appendChild(mediaStack);

    // Info & actions panel
    const panel = el("aside", "kla-info-panel");

    const overviewBlock = el("div");
    overviewBlock.appendChild(el("h2", null, "About This Game"));
    overviewBlock.appendChild(el("p", null, game.description || game.shortDescription || ""));

    if (Array.isArray(game.highlights) && game.highlights.length > 0) {
      const list = el("ul", "kla-highlights");
      game.highlights.forEach(item => {
        list.appendChild(el("li", null, item));
      });
      overviewBlock.appendChild(list);
    }
    panel.appendChild(overviewBlock);

    const statusMeta = getStatusMeta(game.status);
    const hasWebgl = isSafeUrl(game.webglUrl);
    const hasApk = isSafeUrl(game.androidApkUrl);
    const hasFallbackVideo = isSafeUrl(game.demoVideoFallbackUrl);
    const repoUrl = isSafeUrl(game.githubUrl) ? game.githubUrl : data.project.githubUrl;

    if (!statusMeta.isReleased) {
      const notice = el("div", "kla-coming-soon-box");
      notice.appendChild(el("strong", null, `${statusMeta.label}`));
      notice.appendChild(
        el(
          "p",
          null,
          "This educational mini-game is planned for a future update of Kids Learning Adventure. Demo video, WebGL play link, and Android build will be published here once ready."
        )
      );
      panel.appendChild(notice);
    }

    // Action buttons (strictly conditional — never fake or dead links)
    const actions = el("div", "kla-detail-actions");
    if (hasWebgl) {
      actions.appendChild(
        createActionLink("Play WebGL Build", game.webglUrl, "kla-btn--primary", true)
      );
    }
    if (hasApk) {
      actions.appendChild(
        createActionLink("Download Android APK", game.androidApkUrl, "kla-btn--secondary", true)
      );
    }
    if (hasFallbackVideo && !hasWebgl) {
      actions.appendChild(
        createActionLink(
          "Watch Demo on Google Drive ↗",
          game.demoVideoFallbackUrl,
          "kla-btn--primary",
          true
        )
      );
    } else if (hasFallbackVideo) {
      actions.appendChild(
        createActionLink(
          "Watch Demo on Google Drive ↗",
          game.demoVideoFallbackUrl,
          "kla-btn--subtle",
          true
        )
      );
    }
    if (isSafeUrl(repoUrl)) {
      actions.appendChild(
        createActionLink("Source Code on GitHub", repoUrl, "kla-btn--secondary", true)
      );
    }
    actions.appendChild(
      createActionLink("← Back to All Games", "index.html", "kla-btn--subtle", false)
    );
    panel.appendChild(actions);

    panel.appendChild(el("hr", "kla-panel-divider"));

    const techBlock = el("div");
    techBlock.appendChild(el("p", "kla-panel-label", "Technologies Used"));
    techBlock.appendChild(createTechBadges(game.technologies));
    panel.appendChild(techBlock);

    grid.appendChild(panel);
    frag.appendChild(grid);

    // More games in collection
    const others = data.games.filter(g => g.id !== game.id);
    if (others.length > 0) {
      const more = el("section", "kla-more-section");
      const head = el("div", "kla-section-head");
      const titleWrap = el("div");
      titleWrap.appendChild(el("h2", null, "More in This Collection"));
      titleWrap.appendChild(
        el("p", null, "Explore other current and upcoming mini-games in Kids Learning Adventure.")
      );
      head.appendChild(titleWrap);
      more.appendChild(head);

      const moreGrid = el("div", "kla-game-grid");
      others.forEach(other => {
        moreGrid.appendChild(createGameCard(other));
      });
      more.appendChild(moreGrid);
      frag.appendChild(more);
    }

    root.replaceChildren(frag);
  }

  // Boot according to current page
  const pageType = document.body.dataset.klaPage;
  if (pageType === "collection") {
    renderCollectionPage();
  } else if (pageType === "detail") {
    renderGameDetailPage();
  }
})();
