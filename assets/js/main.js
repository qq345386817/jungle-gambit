/**
 * Gambit Parlor (formerly Jungle Gambit) — Interactive Website Polish
 * - Morphing pill navbar & circular scroll-progress back-to-top ring
 * - Live 5-device showcase synced with Light & Dark screenshots
 * - Interactive 4-Game Parlor Explorer (Chess, Xiangqi, Go, Animal Chess) + procedural Web Audio foley previews
 * - Interactive 8-Animal Food-Chain Explorer inside Animal Chess tab
 */
(function () {
  const PLATFORMS = {
    ios: {
      light: "assets/images/ios-light.jpg",
      dark: "assets/images/ios-dark.jpg",
      titleKey: "platforms.ios.title",
      descKey: "platforms.ios.desc",
      bullets: ["platforms.ios.b1", "platforms.ios.b2", "platforms.ios.b3"],
    },
    ipad: {
      light: "assets/images/ipad-light.jpg",
      dark: "assets/images/ipad-dark.jpg",
      titleKey: "platforms.ipad.title",
      descKey: "platforms.ipad.desc",
      bullets: ["platforms.ipad.b1", "platforms.ipad.b2", "platforms.ipad.b3"],
    },
    mac: {
      light: "assets/images/mac-light.jpg",
      dark: "assets/images/mac-dark.jpg",
      titleKey: "platforms.mac.title",
      descKey: "platforms.mac.desc",
      bullets: ["platforms.mac.b1", "platforms.mac.b2", "platforms.mac.b3"],
    },
    tv: {
      light: "assets/images/tv-light.jpg",
      dark: "assets/images/tv-dark.jpg",
      titleKey: "platforms.tv.title",
      descKey: "platforms.tv.desc",
      bullets: ["platforms.tv.b1", "platforms.tv.b2", "platforms.tv.b3"],
    },
    vision: {
      light: "assets/images/vision-light.jpg",
      dark: "assets/images/vision-dark.jpg",
      titleKey: "platforms.vision.title",
      descKey: "platforms.vision.desc",
      bullets: ["platforms.vision.b1", "platforms.vision.b2", "platforms.vision.b3"],
    },
    android: {
      light: "assets/images/android-light.jpg",
      dark: "assets/images/android-dark.jpg",
      titleKey: "platforms.android.title",
      descKey: "platforms.android.desc",
      bullets: ["platforms.android.b1", "platforms.android.b2", "platforms.android.b3"],
    },
  };

  const GAMES = [
    { id: "chess", emoji: "♟️", board: "8×8", titleKey: "game.chess.title", descKey: "game.chess.desc", styleKey: "game.chess.style", fxKey: "game.chess.fx", tierKey: "game.tier.pass", tierCls: "pass", sfxLabelKey: "game.chess.sfx" },
    { id: "xiangqi", emoji: "帥", board: "10×9", titleKey: "game.xiangqi.title", descKey: "game.xiangqi.desc", styleKey: "game.xiangqi.style", fxKey: "game.xiangqi.fx", tierKey: "game.tier.pass", tierCls: "pass", sfxLabelKey: "game.xiangqi.sfx" },
    { id: "go", emoji: "⚫", board: "9 / 13 / 19", titleKey: "game.go.title", descKey: "game.go.desc", styleKey: "game.go.style", fxKey: "game.go.fx", tierKey: "game.tier.pass", tierCls: "pass", sfxLabelKey: "game.go.sfx" },
    { id: "jungle", emoji: "🐘", board: "9×7", titleKey: "game.jungle.title", descKey: "game.jungle.desc", styleKey: "game.jungle.style", fxKey: "game.jungle.fx", tierKey: "game.tier.free", tierCls: "free", sfxLabelKey: "game.jungle.sfx" },
  ];

  const ANIMALS = [
    { rank: 8, emoji: "🐘" },
    { rank: 7, emoji: "🦁" },
    { rank: 6, emoji: "🐯" },
    { rank: 5, emoji: "🐆" },
    { rank: 4, emoji: "🐺" },
    { rank: 3, emoji: "🐕" },
    { rank: 2, emoji: "🐱" },
    { rank: 1, emoji: "🐭" },
  ];

  let audioCtx = null;
  function getAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playGameFoley(gameId) {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (gameId === "chess") {
        // Wooden knight hop + bright check chime
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now); osc.stop(now + 0.17);
        const chime = ctx.createOscillator();
        const cg = ctx.createGain();
        chime.type = "sine";
        chime.frequency.setValueAtTime(1046.5, now + 0.09);
        cg.gain.setValueAtTime(0.001, now + 0.09);
        cg.gain.linearRampToValueAtTime(0.12, now + 0.11);
        cg.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        chime.connect(cg); cg.connect(ctx.destination);
        chime.start(now + 0.09); chime.stop(now + 0.44);
      } else if (gameId === "xiangqi") {
        // Cannon boom + boxwood disc clack
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.24);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now); osc.stop(now + 0.30);
      } else if (gameId === "go") {
        // Crisp slate & shell stone clack
        osc.type = "sine";
        osc.frequency.setValueAtTime(1920, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.045);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.24, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now); osc.stop(now + 0.08);
      } else {
        playAnimalVoice(1);
      }
    } catch (_) {}
  }

  function playAnimalVoice(rank) {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (rank === 1) {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1450, now);
        osc.frequency.exponentialRampToValueAtTime(2250, now + 0.08);
        osc.frequency.exponentialRampToValueAtTime(1750, now + 0.16);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.16, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now); osc.stop(now + 0.19);
      } else if (rank === 2) {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.12);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.34);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now); osc.stop(now + 0.38);
      } else if (rank === 3) {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.06);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.15);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        osc.start(now); osc.stop(now + 0.18);
      } else if (rank === 4) {
        osc.type = "sine";
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(480, now + 0.45);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.17, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        osc.start(now); osc.stop(now + 0.50);
      } else if (rank === 5) {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(290, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.28);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
        osc.start(now); osc.stop(now + 0.31);
      } else if (rank === 6) {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(185, now);
        osc.frequency.exponentialRampToValueAtTime(115, now + 0.34);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        osc.start(now); osc.stop(now + 0.38);
      } else if (rank === 7) {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.10);
        osc.frequency.exponentialRampToValueAtTime(92, now + 0.45);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        osc.start(now); osc.stop(now + 0.50);
      } else {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(590, now + 0.16);
        osc.frequency.exponentialRampToValueAtTime(490, now + 0.42);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.16, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now); osc.stop(now + 0.47);
      }
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const ringBtn = document.getElementById("scroll-top-ring");
    const progCircle = ringBtn ? ringBtn.querySelector("circle.prog") : null;
    const circumference = 2 * Math.PI * 20;

    function onScroll() {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      if (ringBtn) ringBtn.classList.toggle("visible", y > 260);
      if (progCircle) progCircle.style.strokeDashoffset = String(circumference * (1 - ratio));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    document.querySelectorAll("[data-scroll-top]").forEach((b) =>
      b.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }))
    );

    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => drawer.classList.remove("open"))
      );
    }

    // Interactive 4-Game Parlor Explorer
    let activeGame = "chess";
    const parlorTabs = document.getElementById("parlor-tabs");
    const pTitle = document.getElementById("parlor-detail-title");
    const pDesc = document.getElementById("parlor-detail-desc");
    const pSpecs = document.getElementById("parlor-detail-specs");
    const pGlyph = document.getElementById("parlor-sfx-glyph");
    const pSfxLabel = document.getElementById("parlor-sfx-label");
    const pSfxBtn = document.getElementById("parlor-sfx-btn");
    const jungleDrawer = document.getElementById("jungle-animal-explorer");

    function renderParlorGames() {
      if (!parlorTabs) return;
      const t = window.JGI18n ? window.JGI18n.t : (k) => k;
      parlorTabs.innerHTML = GAMES.map(
        (g) => `
        <button type="button" class="parlor-tab ${g.id === activeGame ? "active" : ""}" data-game="${g.id}">
          <span class="parlor-tab-emoji" aria-hidden="true">${g.emoji}</span>
          <span class="parlor-tab-name">${t(g.titleKey)}</span>
          <span class="parlor-tab-meta">${g.board}</span>
        </button>`
      ).join("");
      parlorTabs.querySelectorAll(".parlor-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeGame = btn.dataset.game;
          renderParlorGames();
          playGameFoley(activeGame);
        });
      });

      const cur = GAMES.find((g) => g.id === activeGame) || GAMES[0];
      if (pTitle) pTitle.textContent = `${cur.emoji} ${t(cur.titleKey)}`;
      if (pDesc) pDesc.textContent = t(cur.descKey);
      if (pSpecs) {
        pSpecs.innerHTML = `
          <span class="parlor-spec-pill ${cur.tierCls}">${t(cur.tierKey)}</span>
          <span class="parlor-spec-pill">${cur.board}</span>
          <span class="parlor-spec-pill">${t(cur.styleKey)}</span>
          <span class="parlor-spec-pill">${t(cur.fxKey)}</span>
        `;
      }
      if (pGlyph) pGlyph.textContent = cur.emoji;
      if (pSfxLabel) pSfxLabel.textContent = t(cur.sfxLabelKey);
      if (jungleDrawer) jungleDrawer.style.display = (activeGame === "jungle") ? "block" : "none";
    }

    if (parlorTabs) {
      renderParlorGames();
      if (pSfxBtn) pSfxBtn.addEventListener("click", () => playGameFoley(activeGame));
      window.addEventListener("jg:langchange", renderParlorGames);
    }

    // Interactive Multi-Platform Stage
    let activePlatform = "mac";
    const stageImg = document.getElementById("stage-img");
    const stageTitle = document.getElementById("stage-title");
    const stageDesc = document.getElementById("stage-desc");
    const stageBullets = document.getElementById("stage-bullets");
    const stageTabs = document.querySelectorAll(".stage-tab[data-platform]");

    function renderPlatform(key) {
      if (!PLATFORMS[key] || !stageImg) return;
      activePlatform = key;
      const p = PLATFORMS[key];
      const t = window.JGI18n ? window.JGI18n.t : (k) => k;
      stageTabs.forEach((btn) => btn.classList.toggle("active", btn.dataset.platform === key));
      stageImg.dataset.lightSrc = p.light;
      stageImg.dataset.darkSrc = p.dark;
      const eff = window.JGTheme ? window.JGTheme.getEffective() : "light";
      stageImg.setAttribute("src", eff === "dark" ? p.dark : p.light);
      if (stageTitle) stageTitle.textContent = t(p.titleKey);
      if (stageDesc) stageDesc.textContent = t(p.descKey);
      if (stageBullets) {
        stageBullets.innerHTML = p.bullets.map((bk) => `<li>${t(bk)}</li>`).join("");
      }
    }

    if (stageTabs.length) {
      stageTabs.forEach((btn) =>
        btn.addEventListener("click", () => renderPlatform(btn.dataset.platform))
      );
      renderPlatform(activePlatform);
      window.addEventListener("jg:langchange", () => renderPlatform(activePlatform));
      window.addEventListener("jg:themechange", () => renderPlatform(activePlatform));
    }

    // Interactive 8-Animal Food-Chain & Voice Explorer
    let activeRank = 8;
    const rosterGrid = document.getElementById("roster-grid");
    const detailEmoji = document.getElementById("animal-detail-emoji");
    const detailTitle = document.getElementById("animal-detail-title");
    const detailDesc = document.getElementById("animal-detail-desc");
    const voiceBtn = document.getElementById("animal-voice-btn");

    function renderAnimals(playSound) {
      if (!rosterGrid) return;
      const t = window.JGI18n ? window.JGI18n.t : (k) => k;
      rosterGrid.innerHTML = ANIMALS.map(
        (a) => `
        <button type="button" class="animal-orb ${a.rank === activeRank ? "active" : ""}" data-rank="${a.rank}">
          <span class="animal-rank">#${a.rank}</span>
          <span class="animal-emoji" aria-hidden="true">${a.emoji}</span>
          <span class="animal-name">${t(`animal.${a.rank}.name`)}</span>
        </button>`
      ).join("");

      rosterGrid.querySelectorAll(".animal-orb").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeRank = Number(btn.dataset.rank);
          renderAnimals(true);
        });
      });

      const cur = ANIMALS.find((a) => a.rank === activeRank) || ANIMALS[0];
      if (detailEmoji) detailEmoji.textContent = cur.emoji;
      if (detailTitle) detailTitle.textContent = `#${cur.rank} ${t(`animal.${cur.rank}.name`)}`;
      if (detailDesc) detailDesc.textContent = t(`animal.${cur.rank}.desc`);
      if (playSound) playAnimalVoice(activeRank);
    }

    if (rosterGrid) {
      renderAnimals(false);
      if (voiceBtn) voiceBtn.addEventListener("click", () => playAnimalVoice(activeRank));
      window.addEventListener("jg:langchange", () => renderAnimals(false));
    }

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }
  });
})();
