(function () {
  "use strict";

  const CHAPTERS = [
    { id: 0, title: "Dr. Varsha & Dr. Manav", meta: "The Beginning of Our Favourite Story" },
    { id: 1, title: "Save the Date", meta: "15 Feb 2027 • Circle the Date" },
    { id: 2, title: "Wedding Invitation", meta: "Negi & Yadav Families" },
    { id: 3, title: "Green Gala (Mehndi)", meta: "14 Feb 2027 • 7:00 PM Onwards" },
    { id: 4, title: "Turmeric & Tinsel (Haldi)", meta: "15 Feb 2027 • 9:00 AM Onwards" },
    { id: 5, title: "The Golden Vows (Wedding)", meta: "15 Feb 2027 • 7:00 PM Onwards" },
    { id: 6, title: "Regards & Contact", meta: "All Negi Family & Relatives • 9582012577" },
  ];

  // ~70 seconds total across 7 scenes (10s each)
  const SCENE_DURATION_MS = 10000;

  const scenesViewport = document.getElementById("scenesViewport");
  const scenes = Array.from(document.querySelectorAll(".scene"));
  const dotsWrap = document.getElementById("sceneDots");
  const chapterList = document.getElementById("chapterList");
  const scheduleGrid = document.getElementById("scheduleGrid");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnAutoplay = document.getElementById("btnAutoplay");
  const autoplayLabel = document.getElementById("autoplayLabel");
  const btnMusic = document.getElementById("btnMusic");
  const btnEventsMenu = document.getElementById("btnEventsMenu");
  const btnInfoSheet = document.getElementById("btnInfoSheet");
  const btnOutroDetails = document.getElementById("btnOutroDetails");
  const btnReplay = document.getElementById("btnReplay");
  const swipeHint = document.getElementById("swipeHint");
  const stage = document.getElementById("stage");

  let current = 0;
  let autoplay = true;
  let sceneElapsed = 0;
  let lastTick = performance.now();
  let rafId = null;
  let isTransitioning = false;

  // Build scene dots & chapter drawer & schedule pills
  CHAPTERS.forEach((ch, idx) => {
    if (dotsWrap) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "scene-dot" + (idx === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Scene ${idx + 1}: ${ch.title}`);
      dot.addEventListener("click", () => goToScene(idx));
      dotsWrap.appendChild(dot);
    }

    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chapter-item" + (idx === 0 ? " is-current" : "");
    btn.innerHTML = `
      <span class="chapter-item__num">0${idx + 1}</span>
      <span class="chapter-item__main">
        <span class="chapter-item__title">${ch.title}</span>
        <span class="chapter-item__meta">${ch.meta}</span>
      </span>`;
    btn.addEventListener("click", () => {
      closeAllSheets();
      goToScene(idx);
    });
    li.appendChild(btn);
    chapterList.appendChild(li);

    if (idx >= 2 && idx <= 5) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "schedule-pill";
      pill.innerHTML = `<strong>${ch.title}</strong><span>${ch.meta}</span>`;
      pill.addEventListener("click", () => {
        closeAllSheets();
        goToScene(idx);
      });
      scheduleGrid.appendChild(pill);
    }
  });

  function updateUI() {
    scenes.forEach((sc, i) => {
      sc.classList.toggle("is-active", i === current);
      if (i === current) sc.classList.add("has-entered");
    });
    document.querySelectorAll(".scene-dot").forEach((d, i) => d.classList.toggle("is-active", i === current));
    document.querySelectorAll(".chapter-item").forEach((c, i) => c.classList.toggle("is-current", i === current));
    if (btnPrev) btnPrev.disabled = current === 0;
    if (btnNext) btnNext.disabled = current === scenes.length - 1;
    if (current > 0 && swipeHint) swipeHint.classList.add("is-hidden");
  }

  function goToScene(index) {
    if (index < 0 || index >= scenes.length || index === current) return;
    isTransitioning = true;
    current = index;
    sceneElapsed = 0;
    updateUI();
    scenesViewport.scrollTo({
      top: index * scenesViewport.clientHeight,
      behavior: "smooth",
    });
    setTimeout(() => {
      isTransitioning = false;
    }, 600);
  }

  function nextScene() {
    if (current < scenes.length - 1) goToScene(current + 1);
  }

  function prevScene() {
    if (current > 0) goToScene(current - 1);
  }

  // Autoplay loop (smoothly advances scenes without progress bar)
  function tick(now) {
    const dt = now - lastTick;
    lastTick = now;
    const anySheetOpen = document.querySelector(".sheet-drawer.is-open");

    if (autoplay && !anySheetOpen && current < scenes.length - 1) {
      sceneElapsed += dt;
      if (sceneElapsed >= SCENE_DURATION_MS) {
        goToScene(current + 1);
      }
    }
    rafId = requestAnimationFrame(tick);
  }

  if (btnAutoplay) {
    btnAutoplay.addEventListener("click", () => {
      autoplay = !autoplay;
      btnAutoplay.setAttribute("aria-pressed", String(autoplay));
      if (autoplayLabel) autoplayLabel.textContent = autoplay ? "Auto" : "Manual";
      sceneElapsed = 0;
    });
  }

  if (btnPrev) btnPrev.addEventListener("click", prevScene);
  if (btnNext) btnNext.addEventListener("click", nextScene);
  btnReplay.addEventListener("click", () => {
    autoplay = true;
    if (btnAutoplay) btnAutoplay.setAttribute("aria-pressed", "true");
    if (autoplayLabel) autoplayLabel.textContent = "Auto";
    goToScene(0);
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllSheets();
      return;
    }
    if (document.querySelector(".sheet-drawer.is-open")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
      e.preventDefault();
      nextScene();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      prevScene();
    }
  });

  // Subtle scroll-driven parallax depth on scene content
  function updateParallax() {
    const viewTop = scenesViewport.scrollTop;
    const viewH = scenesViewport.clientHeight || 1;
    scenes.forEach((sc) => {
      const centerDelta = (sc.offsetTop + sc.offsetHeight / 2) - (viewTop + viewH / 2);
      const norm = Math.max(-1, Math.min(1, centerDelta / viewH));
      const content = sc.querySelector(".scene-content");
      if (content) {
        content.style.setProperty("--parallax-y", `${(norm * 14).toFixed(1)}px`);
      }
    });
  }

  scenesViewport.addEventListener("scroll", () => {
    requestAnimationFrame(updateParallax);
  }, { passive: true });

  // Continuous scroll observer — reveals scenes smoothly as they enter viewport (like localhost:8080)
  const sceneObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("has-entered");
          if (!isTransitioning && entry.intersectionRatio >= 0.45) {
            const idx = Number(entry.target.getAttribute("data-scene"));
            if (!Number.isNaN(idx) && idx !== current) {
              current = idx;
              sceneElapsed = 0;
              updateUI();
            }
          }
        }
      });
    },
    { root: scenesViewport, threshold: [0.12, 0.45] }
  );

  scenes.forEach((sc) => sceneObserver.observe(sc));

  function disableAutoplayOnManualScroll() {
    if (autoplay) {
      autoplay = false;
      if (btnAutoplay) btnAutoplay.setAttribute("aria-pressed", "false");
      if (autoplayLabel) autoplayLabel.textContent = "Manual";
    }
  }

  scenesViewport.addEventListener("wheel", disableAutoplayOnManualScroll, { passive: true });
  scenesViewport.addEventListener("touchmove", disableAutoplayOnManualScroll, { passive: true });

  // Forward wheel scroll from desktop backdrop into the invitation viewport
  window.addEventListener(
    "wheel",
    (e) => {
      if (document.querySelector(".sheet-drawer.is-open")) return;
      disableAutoplayOnManualScroll();
      if (!scenesViewport.contains(e.target)) {
        scenesViewport.scrollTop += e.deltaY;
      }
    },
    { passive: true }
  );

  // Horizontal swipe support (vertical scroll is handled natively by scroll-snap)
  let touchStartX = 0;
  let touchStartY = 0;
  stage.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    },
    { passive: true }
  );

  stage.addEventListener(
    "touchend",
    (e) => {
      if (document.querySelector(".sheet-drawer.is-open")) return;
      if (e.target.closest("button, a, input, select, .sheet-panel")) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < -40) nextScene();
        else if (dx > 40) prevScene();
      }
    },
    { passive: true }
  );

  // Sheets / Modals
  function openSheet(id) {
    closeAllSheets();
    const el = document.getElementById(id);
    if (el) {
      el.classList.add("is-open");
      el.setAttribute("aria-hidden", "false");
    }
  }

  function closeAllSheets() {
    document.querySelectorAll(".sheet-drawer").forEach((s) => {
      s.classList.remove("is-open");
      s.setAttribute("aria-hidden", "true");
    });
  }

  // Interactive petal & sparkle burst on tap
  function spawnTapBurst(originEl) {
    if (!originEl || !stage) return;
    const rect = originEl.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const cx = rect.left - stageRect.left + rect.width / 2;
    const cy = rect.top - stageRect.top + rect.height / 2;

    const layer = document.createElement("div");
    layer.className = "tap-burst-layer";
    const colors = ["#F3B5BD", "#FDE68A", "#D4AF37", "#E89CA4", "#FAF0E6"];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("span");
      p.className = "tap-burst-particle";
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
      const dist = 46 + Math.random() * 68;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(angle) * dist - 18}px`);
      p.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 320)}deg`);
      layer.appendChild(p);
    }
    stage.appendChild(layer);
    setTimeout(() => layer.remove(), 1600);
  }

  const monogramWrap = document.querySelector(".monogram-wrap");
  if (monogramWrap) {
    monogramWrap.style.cursor = "pointer";
    monogramWrap.addEventListener("click", () => spawnTapBurst(monogramWrap));
  }

  if (btnEventsMenu) btnEventsMenu.addEventListener("click", () => openSheet("eventsDrawer"));
  if (btnInfoSheet) btnInfoSheet.addEventListener("click", () => openSheet("infoSheet"));
  if (btnOutroDetails) {
    btnOutroDetails.addEventListener("click", () => {
      spawnTapBurst(btnOutroDetails);
      openSheet("infoSheet");
    });
  }
  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeAllSheets);
  });

  // Save the Date (.ics & Google Calendar)
  const gcalUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent("Dr. Varsha & Dr. Manav Wedding Celebrations") +
    "&dates=20270214T133000Z/20270215T173000Z" +
    "&location=" + encodeURIComponent("Hotel Sun Park Inn, GMS Road, Dehradun") +
    "&details=" + encodeURIComponent("14 Feb: Green Gala (Mehndi) 7:00 PM at Heritage DS Farms. 15 Feb 2027: Haldi 9:00 AM & Mangal Snaan 10:00 AM; Baraat Swagat 7:00 PM & Dinner 8:00 PM at Hotel Sun Park Inn.");
  document.getElementById("btnGoogleCal").href = gcalUrl;

  document.getElementById("btnDownloadICS").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//VarshaAndManav//WeddingInvite//EN",
      "BEGIN:VEVENT",
      "SUMMARY:Dr. Varsha & Dr. Manav Wedding Celebrations",
      "DTSTART:20270214T190000",
      "DTEND:20270215T230000",
      "LOCATION:Hotel Sun Park Inn, GMS Road, Dehradun",
      "DESCRIPTION:14 Feb: Green Gala (Mehndi) 7:00 PM at Heritage DS Farms, Vikasnagar. 15 Feb 2027: Haldi 9:00 AM & Mangal Snaan 10:00 AM at Own Residence, Shyampur; Wedding (Baraat Swagat 7:00 PM, Dinner 8:00 PM) at Hotel Sun Park Inn, GMS Road, Dehradun.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Dr-Varsha-Dr-Manav-Wedding-Dehradun.ics";
    a.click();
    URL.revokeObjectURL(url);
  });

  // Quick RSVP form
  document.getElementById("rsvpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("rsvpName").value.trim();
    const status = document.getElementById("rsvpStatus").value;
    const feedback = document.getElementById("rsvpFeedback");
    if (!name) return;
    feedback.textContent = `Thank you, ${name}! Recorded as "${status}" for Dehradun.`;
    e.target.reset();
  });

  // Background music: plays extracted audio (assets/music.mp3) with Web Audio fallback
  let bgAudio = null;
  let audioCtx = null;
  let masterGain = null;
  let musicPlaying = false;
  let melodyTimer = null;

  const MELODY_NOTES = [293.66, 329.63, 369.99, 440.0, 493.88, 440.0, 369.99, 329.63];
  const PATTERN = [0, 1, 2, 3, 4, 3, 2, 1, 0, 2, 3, 5, 4, 3, 2, 0];
  let stepIdx = 0;

  function playPluck(freq, duration = 1.6, vol = 0.08) {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc2.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    osc2.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  function startFallbackSynth() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) {
      audioCtx = new AudioContext();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.001;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.65, audioCtx.currentTime + 0.8);

    playPluck(146.83, 3.2, 0.05);
    melodyTimer = setInterval(() => {
      const note = MELODY_NOTES[PATTERN[stepIdx % PATTERN.length] % MELODY_NOTES.length];
      playPluck(note, 1.8, 0.075);
      if (stepIdx % 4 === 0) playPluck(146.83, 2.8, 0.045);
      stepIdx++;
    }, 680);
  }

  function startMusic() {
    if (!bgAudio) {
      bgAudio = new Audio("assets/music.mp3");
      bgAudio.loop = true;
      bgAudio.volume = 0.75;
    }
    bgAudio.play().catch(() => {
      startFallbackSynth();
    });
  }

  function stopMusic() {
    if (bgAudio) {
      bgAudio.pause();
    }
    clearInterval(melodyTimer);
    melodyTimer = null;
    if (audioCtx && masterGain) {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.45);
    }
  }

  btnMusic.addEventListener("click", () => {
    musicPlaying = !musicPlaying;
    btnMusic.setAttribute("aria-pressed", String(musicPlaying));
    if (musicPlaying) startMusic();
    else stopMusic();
  });

  requestAnimationFrame(() => {
    updateUI();
  });
  rafId = requestAnimationFrame(tick);
})();
