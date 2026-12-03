(function () {
  "use strict";

  const D = window.REDLINE_DATA;
  if (!D) return;

  // ── 1. 顶部导航滚动状态 & 移动端抽屉 ──────────────────────────
  const header = document.getElementById("site-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function syncHeaderScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileDrawer.hidden = !mobileDrawer.hidden;
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.hidden = true;
      });
    });
  }

  // ── 2. 贯穿全页的 SVG 命运红线进度联动 ────────────────────────
  const threadPath = document.getElementById("red-thread-progress");
  const threadPulse = document.getElementById("thread-pulse");

  if (threadPath) {
    const pathLen = threadPath.getTotalLength();
    threadPath.style.strokeDasharray = `${pathLen}`;
    threadPath.style.strokeDashoffset = `${pathLen}`;

    const updateThread = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      threadPath.style.strokeDashoffset = `${pathLen * (1 - ratio)}`;
      if (threadPulse) {
        threadPulse.style.transform = `translateY(${ratio * (window.innerHeight - 16)}px)`;
      }
    };

    window.addEventListener("scroll", updateThread, { passive: true });
    window.addEventListener("resize", updateThread);
    updateThread();
  }

  // ── 3. 首屏 Canvas 2D 雨夜粒子特效 ──────────────────────────
  const rainCanvas = document.getElementById("rain-canvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (rainCanvas && !prefersReducedMotion) {
    const ctx = rainCanvas.getContext("2d");
    let drops = [];
    let w = 0;
    let h = 0;

    const initRain = () => {
      const rect = rainCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      rainCanvas.width = w * dpr;
      rainCanvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 768 ? 65 : 140;
      drops = Array.from({ length: count }, () => ({
        x: Math.random() * (w + 180) - 90,
        y: Math.random() * h,
        len: 14 + Math.random() * 26,
        speed: 9 + Math.random() * 11,
        alpha: 0.08 + Math.random() * 0.24,
        width: Math.random() > 0.8 ? 1.4 : 0.8
      }));
    };

    const tickRain = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        ctx.strokeStyle = `rgba(225, 232, 244, ${d.alpha})`;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.len * 0.22, d.y + d.len);
        ctx.stroke();

        d.x -= d.speed * 0.22;
        d.y += d.speed;
        if (d.y > h + 30) {
          d.y = -30;
          d.x = Math.random() * (w + 220);
        }
      }
      requestAnimationFrame(tickRain);
    };

    initRain();
    window.addEventListener("resize", initRain);
    requestAnimationFrame(tickRain);
  }

  // ── 4. 滚动渐显 Observer ────────────────────────────────────
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // ── 5. 序章迷你视觉小说互动剧场 ──────────────────────────────
  let vnIndex = 0;
  const vnBg = document.getElementById("vn-bg");
  const vnSprite = document.getElementById("vn-sprite");
  const vnSpeaker = document.getElementById("vn-speaker");
  const vnText = document.getElementById("vn-text");
  const vnSceneTag = document.getElementById("vn-scene-tag");
  const vnProgress = document.getElementById("vn-progress");
  const vnPrev = document.getElementById("vn-prev");
  const vnNext = document.getElementById("vn-next");
  const vnActBtns = document.querySelectorAll(".vn-act-btn");

  function renderVN(idx) {
    const scenes = D.prologueScenes;
    vnIndex = (idx + scenes.length) % scenes.length;
    const item = scenes[vnIndex];

    if (vnBg && vnBg.getAttribute("src") !== item.bg) {
      vnBg.src = item.bg;
    }
    if (vnSprite) {
      vnSprite.src = item.sprite;
    }
    if (vnSpeaker) {
      vnSpeaker.textContent = item.speaker;
      vnSpeaker.style.setProperty("--speaker-color", item.speakerColor);
    }
    if (vnText) {
      vnText.textContent = item.text;
      vnText.classList.toggle("is-action", Boolean(item.isAction));
    }
    if (vnSceneTag) vnSceneTag.textContent = item.actLabel;
    if (vnProgress) vnProgress.textContent = `${vnIndex + 1} / ${scenes.length}`;

    vnActBtns.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.act) === item.actIndex);
    });
  }

  vnActBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetAct = Number(btn.dataset.act);
      const foundIdx = D.prologueScenes.findIndex((s) => s.actIndex === targetAct);
      if (foundIdx >= 0) renderVN(foundIdx);
    });
  });

  if (vnPrev) vnPrev.addEventListener("click", () => renderVN(vnIndex - 1));
  if (vnNext) vnNext.addEventListener("click", () => renderVN(vnIndex + 1));
  renderVN(0);

  // ── 6. 人物档案与立绘差分切换 ────────────────────────────────
  const charTabsEl = document.getElementById("char-tabs");
  const charStageEl = document.getElementById("char-stage");
  const charSpriteEl = document.getElementById("char-sprite");
  const charExprEl = document.getElementById("char-expressions");
  const charCodeEl = document.getElementById("char-code");
  const charRoleEl = document.getElementById("char-role");
  const charNameEl = document.getElementById("char-name");
  const charTagsEl = document.getElementById("char-tags");
  const charQuoteEl = document.getElementById("char-quote");
  const charBioEl = document.getElementById("char-bio");

  let activeCharIdx = 0;

  function renderCharacter(cIdx, exprIdx = 0) {
    activeCharIdx = cIdx;
    const ch = D.characters[cIdx];
    if (!ch) return;

    if (charStageEl) {
      charStageEl.style.setProperty("--active-char-color", ch.color);
    }
    if (charCodeEl) charCodeEl.textContent = ch.code;
    if (charRoleEl) charRoleEl.textContent = ch.role;
    if (charNameEl) charNameEl.textContent = ch.name;
    if (charQuoteEl) charQuoteEl.textContent = ch.quote;
    if (charBioEl) charBioEl.textContent = ch.bio;

    if (charTagsEl) {
      charTagsEl.innerHTML = ch.tags.map((t) => `<span>${t}</span>`).join("");
    }

    if (charSpriteEl && ch.expressions[exprIdx]) {
      charSpriteEl.src = ch.expressions[exprIdx].src;
      charSpriteEl.alt = `${ch.name} - ${ch.expressions[exprIdx].label}`;
    }

    if (charExprEl) {
      charExprEl.innerHTML = ch.expressions
        .map(
          (ex, i) =>
            `<button type="button" class="expr-btn ${i === exprIdx ? "active" : ""}" data-expr="${i}">${ex.label}</button>`
        )
        .join("");

      charExprEl.querySelectorAll(".expr-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          renderCharacter(activeCharIdx, Number(btn.dataset.expr));
        });
      });
    }

    if (charTabsEl) {
      charTabsEl.querySelectorAll(".char-tab").forEach((tab, i) => {
        tab.classList.toggle("active", i === activeCharIdx);
      });
    }
  }

  if (charTabsEl) {
    charTabsEl.innerHTML = D.characters
      .map(
        (ch, idx) => `
        <button type="button" class="char-tab ${idx === 0 ? "active" : ""}" style="--char-color:${ch.color};" data-char="${idx}" role="tab">
          <span class="char-tab-dot"></span>
          <span>${ch.name}</span>
        </button>`
      )
      .join("");

    charTabsEl.querySelectorAll(".char-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderCharacter(Number(btn.dataset.char), 0);
      });
    });
    renderCharacter(0, 0);
  }

  // ── 7. 剧情图谱 & 第 04 场抉择沙盒 + 成就弹窗 ───────────────────
  const flowTimelineEl = document.getElementById("flow-timeline");
  if (flowTimelineEl) {
    flowTimelineEl.innerHTML = D.flowNodes
      .map(
        (node) => `
        <div class="flow-node ${node.type}">
          <span class="flow-node-id">CH.${node.id}</span>
          <h4>${node.title}</h4>
          <p>${node.desc}</p>
          ${node.branch ? `<span class="flow-branch-pill">${node.branch}</span>` : ""}
        </div>`
      )
      .join("");
  }

  const achToast = document.getElementById("ach-toast");
  const achToastImg = document.getElementById("ach-toast-img");
  const achToastTitle = document.getElementById("ach-toast-title");
  const achToastDesc = document.getElementById("ach-toast-desc");
  let achTimer = null;

  function showAchievement(title, desc, img) {
    if (!achToast) return;
    if (achToastImg) achToastImg.src = img;
    if (achToastTitle) achToastTitle.textContent = title;
    if (achToastDesc) achToastDesc.textContent = desc;
    achToast.hidden = false;
    clearTimeout(achTimer);
    achTimer = setTimeout(() => {
      achToast.hidden = true;
    }, 4500);
  }

  const btnRunRed = document.getElementById("choice-run-red");
  const btnWaitGreen = document.getElementById("choice-wait-green");
  const choiceResult = document.getElementById("choice-result");

  if (btnRunRed && choiceResult) {
    btnRunRed.addEventListener("click", () => {
      choiceResult.innerHTML =
        `<strong style="color:#D43A3A;">[进入支线一 · 4-1 街头红灯]</strong> 刺耳的鸣笛声骤然逼近！你解锁了「开局杀」隐藏结局与专属主创吐槽彩蛋。`;
      showAchievement("我还以为是减速带呢", "在街头斑马线丧失耐心闯红灯", "assets/ach/ach_speed_bump.jpg");
    });
  }

  if (btnWaitGreen && choiceResult) {
    btnWaitGreen.addEventListener("click", () => {
      choiceResult.innerHTML =
        `<strong style="color:#7CC08F;">[回归主线 · CH.05 咖啡厅]</strong> 良久红灯终于变绿。小帅平安穿过斑马线，即将遇见头顶连着粗壮红线的小美……`;
    });
  }

  // ── 8. 「翌日・夜路」手电筒鼠标追踪 ────────────────────────────
  const flashlightBox = document.getElementById("flashlight-box");
  if (flashlightBox) {
    const updateSpot = (clientX, clientY) => {
      const rect = flashlightBox.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      flashlightBox.style.setProperty("--mx", `${x.toFixed(1)}%`);
      flashlightBox.style.setProperty("--my", `${y.toFixed(1)}%`);
    };

    flashlightBox.addEventListener("mousemove", (e) => updateSpot(e.clientX, e.clientY));
    flashlightBox.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches[0]) updateSpot(e.touches[0].clientX, e.touches[0].clientY);
      },
      { passive: true }
    );
  }

  // ── 9. 八大舞台互动世界地图 ──────────────────────────────────
  const mapHotspotsEl = document.getElementById("worldmap-hotspots");
  const inspectorImg = document.getElementById("inspector-img");
  const inspectorTag = document.getElementById("inspector-tag");
  const inspectorName = document.getElementById("inspector-name");
  const inspectorDesc = document.getElementById("inspector-desc");

  function selectSpot(idx) {
    const spot = D.worldSpots[idx];
    if (!spot) return;
    if (inspectorImg) inspectorImg.src = spot.bg;
    if (inspectorTag) inspectorTag.textContent = spot.tag;
    if (inspectorName) inspectorName.textContent = spot.name;
    if (inspectorDesc) inspectorDesc.textContent = spot.desc;

    if (mapHotspotsEl) {
      mapHotspotsEl.querySelectorAll(".map-spot").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
    }
  }

  if (mapHotspotsEl) {
    mapHotspotsEl.innerHTML = D.worldSpots
      .map(
        (s, idx) => `
        <button type="button" class="map-spot ${idx === 0 ? "active" : ""}" style="left:${s.x}%; top:${s.y}%;" data-spot="${idx}" aria-label="查看${s.name}">
          <span class="map-spot-label">${s.name}</span>
        </button>`
      )
      .join("");

    mapHotspotsEl.querySelectorAll(".map-spot").forEach((btn) => {
      btn.addEventListener("click", () => selectSpot(Number(btn.dataset.spot)));
    });
    selectSpot(0);
  }

  // ── 10. 实机演示截屏、场景画廊 & Lightbox 弹窗 ─────────────────
  const shotsGrid = document.getElementById("gameplay-shots-grid");
  const gameplayVideo = document.getElementById("gameplay-video");
  const galleryGrid = document.getElementById("gallery-grid");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxScene = document.getElementById("lightbox-scene");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let activeLightboxList = D.gallery;
  let lbIdx = 0;

  function openLightbox(idx, list = activeLightboxList) {
    activeLightboxList = list && list.length ? list : D.gallery;
    lbIdx = (idx + activeLightboxList.length) % activeLightboxList.length;
    const item = activeLightboxList[lbIdx];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.title;
    }
    if (lightboxScene) lightboxScene.textContent = item.scene;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxModal) lightboxModal.hidden = false;
  }

  if (shotsGrid && D.gameplay && Array.isArray(D.gameplay.screenshots)) {
    shotsGrid.innerHTML = D.gameplay.screenshots
      .map(
        (s, idx) => `
        <button type="button" class="shot-card" data-shot="${idx}">
          <img src="${s.src}" alt="${s.title}" loading="lazy" />
          <span class="shot-badge">实机画面</span>
          <div class="gallery-overlay">
            <span>${s.scene}</span>
            <strong>${s.title}</strong>
          </div>
        </button>`
      )
      .join("");

    shotsGrid.querySelectorAll(".shot-card").forEach((btn) => {
      btn.addEventListener("click", () =>
        openLightbox(Number(btn.dataset.shot), D.gameplay.screenshots)
      );
    });
  }

  if (galleryGrid) {
    galleryGrid.innerHTML = D.gallery
      .map(
        (g, idx) => `
        <button type="button" class="gallery-card" data-gal="${idx}">
          <img src="${g.src}" alt="${g.title}" loading="lazy" />
          <div class="gallery-overlay">
            <span>${g.scene}</span>
            <strong>${g.title}</strong>
          </div>
        </button>`
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery-card").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.gal), D.gallery));
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", () => (lightboxModal.hidden = true));
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => openLightbox(lbIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => openLightbox(lbIdx + 1));
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) lightboxModal.hidden = true;
    });
  }

  // ── 11. 四重封印结局海报墙 ────────────────────────────────────
  const sealedGrid = document.getElementById("sealed-grid");
  if (sealedGrid) {
    sealedGrid.innerHTML = D.endings
      .map(
        (end) => `
        <article class="sealed-card">
          <div class="sealed-media">
            <img src="${end.poster}" alt="${end.name} 封印海报" loading="lazy" />
            <div class="sealed-ribbon"><span>SEALED // 通关解锁</span></div>
          </div>
          <div class="sealed-body">
            <span class="mono-tag">${end.code}</span>
            <h4>${end.name}</h4>
            <p>${end.hint}</p>
          </div>
        </article>`
      )
      .join("");
  }

  // ── 12. 全局三轨 BGM 声景播放器 ──────────────────────────────
  const audioEl = document.getElementById("bgm-audio");
  const trackListEl = document.getElementById("track-list");
  const playerStatusEl = document.getElementById("player-status");
  const playerTitleEl = document.getElementById("player-current-title");
  const playerSeekEl = document.getElementById("player-seek");
  const playerVolEl = document.getElementById("player-volume");
  const playerTimeCur = document.getElementById("player-time-cur");
  const playerTimeDur = document.getElementById("player-time-dur");
  const navAudioPill = document.getElementById("nav-audio-pill");
  const navAudioToggle = document.getElementById("nav-audio-toggle");
  const navAudioNext = document.getElementById("nav-audio-next");
  const navAudioLabel = document.getElementById("nav-audio-label");

  let currentTrackIdx = 0;
  let isPlaying = false;

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function syncAudioUI() {
    const tr = D.tracks[currentTrackIdx];
    if (navAudioPill) navAudioPill.classList.toggle("playing", isPlaying);
    if (navAudioLabel) {
      const shortName = tr.title.split("·")[0].trim();
      navAudioLabel.textContent = isPlaying ? `播放中：${shortName}` : "声景：静音";
    }
    if (playerStatusEl) playerStatusEl.textContent = isPlaying ? "PLAYING" : "PAUSED";
    if (playerTitleEl) playerTitleEl.textContent = tr.title;

    if (trackListEl) {
      trackListEl.querySelectorAll(".track-btn").forEach((btn, i) => {
        btn.classList.toggle("active", i === currentTrackIdx && isPlaying);
      });
    }
  }

  function playTrack(idx, toggleIfSame = false) {
    if (!audioEl) return;
    if (toggleIfSame && idx === currentTrackIdx && isPlaying) {
      audioEl.pause();
      isPlaying = false;
      syncAudioUI();
      return;
    }
    currentTrackIdx = (idx + D.tracks.length) % D.tracks.length;
    const tr = D.tracks[currentTrackIdx];
    if (audioEl.getAttribute("src") !== tr.src) {
      audioEl.src = tr.src;
    }
    audioEl.loop = true;
    audioEl.volume = playerVolEl ? Number(playerVolEl.value) : 0.7;
    audioEl
      .play()
      .then(() => {
        isPlaying = true;
        syncAudioUI();
      })
      .catch(() => {
        isPlaying = false;
        syncAudioUI();
      });
  }

  if (trackListEl) {
    trackListEl.innerHTML = D.tracks
      .map(
        (tr, idx) => `
        <button type="button" class="track-btn" data-track="${idx}">
          <strong>${tr.title}</strong>
          <span>${tr.durationHint}</span>
        </button>`
      )
      .join("");

    trackListEl.querySelectorAll(".track-btn").forEach((btn) => {
      btn.addEventListener("click", () => playTrack(Number(btn.dataset.track), true));
    });
  }

  if (navAudioToggle) {
    navAudioToggle.addEventListener("click", () => {
      if (isPlaying) {
        audioEl.pause();
        isPlaying = false;
        syncAudioUI();
      } else {
        playTrack(currentTrackIdx, false);
      }
    });
  }

  if (navAudioNext) {
    navAudioNext.addEventListener("click", () => playTrack(currentTrackIdx + 1, false));
  }

  if (audioEl) {
    audioEl.addEventListener("timeupdate", () => {
      if (playerTimeCur) playerTimeCur.textContent = fmtTime(audioEl.currentTime);
      if (playerTimeDur) playerTimeDur.textContent = fmtTime(audioEl.duration);
      if (playerSeekEl && audioEl.duration) {
        playerSeekEl.value = String((audioEl.currentTime / audioEl.duration) * 100);
      }
    });
  }

  if (playerSeekEl && audioEl) {
    playerSeekEl.addEventListener("input", () => {
      if (audioEl.duration) {
        audioEl.currentTime = (Number(playerSeekEl.value) / 100) * audioEl.duration;
      }
    });
  }

  if (playerVolEl && audioEl) {
    playerVolEl.addEventListener("input", () => {
      audioEl.volume = Number(playerVolEl.value);
    });
  }

  syncAudioUI();

  if (gameplayVideo && audioEl) {
    gameplayVideo.addEventListener("play", () => {
      if (isPlaying) {
        audioEl.pause();
        isPlaying = false;
        syncAudioUI();
      }
    });
  }

  // ── 13. 七位主创团队卡片渲染 ──────────────────────────────────
  const staffGrid = document.getElementById("staff-grid");
  if (staffGrid) {
    staffGrid.innerHTML = D.staff
      .map(
        (s) => `
        <article class="staff-card" style="--staff-color:${s.color};">
          <div class="staff-portrait">
            <img src="${s.avatar}" alt="${s.name} 立绘" loading="lazy" />
          </div>
          <div class="staff-info">
            <span class="mono-tag">${s.code}</span>
            <h4>${s.name}</h4>
            <div class="staff-role">${s.role}</div>
            <p class="staff-quote">${s.tag}</p>
          </div>
        </article>`
      )
      .join("");
  }

  // ── 14. 隐藏彩蛋：开发者工作室互动小剧场 ─────────────────────
  const devTrigger = document.getElementById("dev-studio-trigger");
  const devModal = document.getElementById("devstudio-modal");
  const devDialog = document.getElementById("devstudio-dialog");
  const devClose = document.getElementById("devstudio-close");
  const devSprite = document.getElementById("devstudio-sprite");
  const devSpeaker = document.getElementById("devstudio-speaker");
  const devText = document.getElementById("devstudio-text");
  const devProgress = document.getElementById("devstudio-progress");
  const devNext = document.getElementById("devstudio-next");
  const devReplay = document.getElementById("devstudio-replay");
  let devIdx = 0;

  function renderDevLine(idx) {
    const lines = D.devStudioDialogue;
    devIdx = idx % lines.length;
    const item = lines[devIdx];

    if (devSpeaker) {
      devSpeaker.textContent = item.speaker;
      devSpeaker.style.setProperty("--speaker-color", item.color);
    }
    if (devText) devText.textContent = item.text;
    if (devProgress) devProgress.textContent = `${devIdx + 1} / ${lines.length}`;

    if (devSprite) {
      if (item.avatar) {
        devSprite.src = item.avatar;
        devSprite.alt = item.speaker;
        devSprite.hidden = false;
      } else {
        devSprite.hidden = true;
      }
    }

    if (devDialog && item.shake) {
      devDialog.classList.remove("shake");
      void devDialog.offsetWidth;
      devDialog.classList.add("shake");
    }
  }

  if (devTrigger && devModal) {
    devTrigger.addEventListener("click", () => {
      devModal.hidden = false;
      renderDevLine(0);
      if (isPlaying) playTrack(2, false);
    });
  }
  if (devClose) devClose.addEventListener("click", () => (devModal.hidden = true));
  if (devNext) devNext.addEventListener("click", () => renderDevLine(devIdx + 1));
  if (devReplay) devReplay.addEventListener("click", () => renderDevLine(0));
  if (devModal) {
    devModal.addEventListener("click", (e) => {
      if (e.target === devModal) devModal.hidden = true;
    });
  }

  // ── 15. 本地运行指南弹窗 & ESC 全局键盘关闭 ───────────────────
  const guideModal = document.getElementById("guide-modal");
  const guideClose = document.getElementById("guide-close");
  const guideOk = document.getElementById("guide-ok");
  const openGuideBtns = [
    document.getElementById("open-guide-btn"),
    document.getElementById("open-guide-btn-2")
  ];

  openGuideBtns.forEach((b) => {
    if (b && guideModal) {
      b.addEventListener("click", () => {
        guideModal.hidden = false;
      });
    }
  });
  if (guideClose) guideClose.addEventListener("click", () => (guideModal.hidden = true));
  if (guideOk) guideOk.addEventListener("click", () => (guideModal.hidden = true));
  if (guideModal) {
    guideModal.addEventListener("click", (e) => {
      if (e.target === guideModal) guideModal.hidden = true;
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal) lightboxModal.hidden = true;
      if (devModal) devModal.hidden = true;
      if (guideModal) guideModal.hidden = true;
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
      if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
    }
  });
})();
