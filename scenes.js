(function () {
  "use strict";

  const svgWrap = (inner, extra = "") =>
    `<svg viewBox="0 0 450 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" ${extra}>${inner}</svg>`;

  function hangingLantern(x, y, ropeLen, scale = 1, cls = "sway-slow") {
    return `
      <g class="${cls}" transform="translate(${x}, ${y}) scale(${scale})">
        <line x1="0" y1="0" x2="0" y2="${ropeLen}" stroke="#8C6214" stroke-width="1.4" />
        <g transform="translate(0, ${ropeLen})">
          <circle cx="0" cy="0" r="3" fill="url(#brass-lantern)" />
          <path d="M-8 6 L0 0 L8 6 Z" fill="url(#brass-lantern)" />
          <rect x="-7" y="6" width="14" height="18" rx="2" fill="rgba(255, 224, 130, 0.35)" stroke="#9A6B16" stroke-width="1.3" />
          <ellipse cx="0" cy="15" rx="4.5" ry="6.5" fill="#FFE082" class="lantern-glow" filter="url(#soft-glow)" />
          <ellipse cx="0" cy="15" rx="2.2" ry="3.8" fill="#FFFDF2" />
          <path d="M-9 24 L9 24 L6 28 L-6 28 Z" fill="url(#brass-lantern)" />
        </g>
      </g>`;
  }

  function floorLantern(x, y, scale = 1) {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <rect x="-10" y="0" width="20" height="26" rx="2" fill="rgba(255, 218, 121, 0.35)" stroke="#8B5E14" stroke-width="1.4" />
        <path d="M-12 0 L0 -8 L12 0 Z" fill="url(#brass-lantern)" />
        <circle cx="0" cy="-10" r="2.2" fill="#D4AF37" />
        <ellipse cx="0" cy="14" rx="5" ry="7" fill="#FFD56B" class="lantern-glow" filter="url(#soft-glow)" />
        <ellipse cx="0" cy="14" rx="2.4" ry="4" fill="#FFFDF0" />
        <rect x="-12" y="26" width="24" height="4" rx="1" fill="#7D5610" />
      </g>`;
  }

  function pineTree(x, y, scale = 1, color = "#2F4F3E") {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})" opacity="0.9">
        <path d="M0 -56 L-16 -24 L-7 -24 L-22 4 L-10 4 L-26 34 L26 34 L10 4 L22 4 L7 -24 L16 -24 Z" fill="${color}" />
        <rect x="-3" y="34" width="6" height="12" fill="#4B3621" />
      </g>`;
  }

  function birdFlock(x, y, cls = "bird-flock", color = "#5C4438") {
    return `
      <g class="${cls}" transform="translate(${x}, ${y})" fill="none" stroke="${color}" stroke-width="1.35" stroke-linecap="round">
        <path d="M0 0 Q4 -5 8 0 Q12 -5 16 0" />
        <path d="M22 -10 Q25 -14 28 -10 Q31 -14 34 -10" />
        <path d="M14 11 Q17 7 20 11 Q23 7 26 11" />
        <path d="M36 -3 Q38 -6 40 -3 Q42 -6 44 -3" />
      </g>`;
  }

  function floralCornerLeft(palette = "rose") {
    const c1 = palette === "marigold" ? "#F59E0B" : "#C94C58";
    const c2 = palette === "marigold" ? "#FBBF24" : "#F3B5BD";
    const c3 = palette === "marigold" ? "#EA580C" : "#FAF0E6";
    return `
      <g class="sway-branch-left">
        <path d="M-10 -10 Q42 18 85 45 Q125 22 162 -6" fill="none" stroke="#3F5E45" stroke-width="4" />
        <ellipse cx="28" cy="24" rx="18" ry="8" transform="rotate(28 28 24)" fill="#4D7253" />
        <ellipse cx="58" cy="36" rx="17" ry="7" transform="rotate(-15 58 36)" fill="#5E8563" />
        <ellipse cx="95" cy="24" rx="19" ry="8" transform="rotate(18 95 24)" fill="#44684A" />
        <ellipse cx="130" cy="14" rx="16" ry="7" transform="rotate(-24 130 14)" fill="#628A67" />
        <circle cx="24" cy="16" r="14" fill="${c1}" />
        <circle cx="24" cy="16" r="6" fill="${c2}" />
        <circle cx="52" cy="28" r="11" fill="${c2}" />
        <circle cx="76" cy="14" r="13" fill="${c3}" />
        <circle cx="110" cy="18" r="10" fill="${c1}" />
        <circle cx="14" cy="46" r="10" fill="${c2}" />
      </g>`;
  }

  function floralCornerRight(palette = "rose") {
    return `<g transform="translate(450, 0) scale(-1, 1)">${floralCornerLeft(palette)}</g>`;
  }

  function snowMountains() {
    return `
      <g class="layer-mountains">
        <!-- Far misty peaks -->
        <path d="M-20 620 L65 515 L145 570 L235 485 L325 560 L405 505 L470 595 L470 800 L-20 800 Z" fill="#C7D3DC" opacity="0.72" />
        <!-- Snow caps -->
        <path d="M235 485 L205 524 L224 518 L238 532 L254 516 L272 528 Z" fill="#FFFFFF" opacity="0.9" />
        <path d="M65 515 L44 544 L60 538 L72 548 L88 539 Z" fill="#FFFFFF" opacity="0.85" />
        <path d="M405 505 L384 534 L398 529 L412 539 L426 530 Z" fill="#FFFFFF" opacity="0.85" />
        <!-- Mid pine ridge -->
        <path d="M-20 650 Q90 590 215 635 T470 625 L470 800 L-20 800 Z" fill="#7D9B8A" opacity="0.85" />
        <!-- Foreground meadow -->
        <path d="M-20 695 Q130 660 270 688 T470 680 L470 800 L-20 800 Z" fill="#5D7D63" />
      </g>`;
  }

  function floralMandapArch(x = 225, y = 665) {
    return `
      <g class="layer-decor" transform="translate(${x}, ${y})">
        <!-- Wooden / gold pillars -->
        <rect x="-78" y="-118" width="8" height="122" rx="3" fill="#B8860B" />
        <rect x="70" y="-118" width="8" height="122" rx="3" fill="#B8860B" />
        <!-- Draped cream fabric -->
        <path d="M-74 -116 Q0 -150 74 -116 Q38 -96 0 -116 Q-38 -96 -74 -116 Z" fill="#FAF0E1" stroke="#DFC8A2" stroke-width="1.2" />
        <!-- Floral arch -->
        <path d="M-82 -112 Q0 -168 82 -112" fill="none" stroke="#4D7253" stroke-width="11" stroke-linecap="round" />
        <circle cx="-68" cy="-118" r="10" fill="#C94C58" />
        <circle cx="-44" cy="-134" r="11" fill="#F3B5BD" />
        <circle cx="-18" cy="-143" r="12" fill="#FFF5EA" />
        <circle cx="12" cy="-143" r="11" fill="#C94C58" />
        <circle cx="40" cy="-135" r="11" fill="#F3B5BD" />
        <circle cx="66" cy="-119" r="10" fill="#FFF5EA" />
        ${hangingLantern(-46, -124, 24, 0.72, "sway-slow")}
        ${hangingLantern(46, -124, 24, 0.72, "sway-alt")}
      </g>`;
  }

  function floatingPetals(colors = ["#F59E0B", "#FBBF24", "#FDE047"]) {
    const pts = [
      [140, 120, 0], [220, 80, 1.4], [310, 150, 2.6],
      [370, 210, 0.8], [180, 270, 3.2], [280, 320, 1.9],
      [395, 110, 4.1], [245, 215, 2.2]
    ];
    return pts
      .map(([x, y, delay], i) => {
        const c = colors[i % colors.length];
        return `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="2.6" fill="${c}" opacity="0.82" class="petal-drift" style="animation-delay:${delay}s" />`;
      })
      .join("");
  }

  function butterfly(x, y, cls = "butterfly-glide", color = "#E8B86D", accent = "#FFF6E5") {
    return `
      <g class="${cls}" transform="translate(${x}, ${y})">
        <g class="butterfly-wings">
          <!-- Delicate watercolor forewings & hindwings -->
          <path d="M0 -1 C-6 -12 -18 -11 -16 -1 C-15 5 -6 4 0 1 Z" fill="${color}" opacity="0.82" />
          <path d="M0 -1 C6 -12 18 -11 16 -1 C15 5 6 4 0 1 Z" fill="${color}" opacity="0.82" />
          <path d="M-2 -2 C-6 -9 -14 -8 -13 -2 C-12 2 -6 2 -2 0 Z" fill="${accent}" opacity="0.45" />
          <path d="M2 -2 C6 -9 14 -8 13 -2 C12 2 6 2 2 0 Z" fill="${accent}" opacity="0.45" />
          <path d="M0 1 C-5 3 -12 11 -6 14 C-2 15 0 8 0 1 Z" fill="${color}" opacity="0.68" />
          <path d="M0 1 C5 3 12 11 6 14 C2 15 0 8 0 1 Z" fill="${color}" opacity="0.68" />
          <!-- Body & antennae -->
          <line x1="0" y1="-4" x2="0" y2="9" stroke="#5A3D28" stroke-width="1.1" stroke-linecap="round" />
          <path d="M0 -4 Q-3 -8 -5 -9 M0 -4 Q3 -8 5 -9" fill="none" stroke="#5A3D28" stroke-width="0.7" stroke-linecap="round" />
        </g>
      </g>`;
  }

  function warmGlowHalo(cx, cy, r = 18, cls = "lantern-glow") {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(255, 224, 130, 0.55)" class="${cls}" filter="url(#soft-glow)" />`;
  }

  function floatingSparkles(color = "#FDE68A", count = 8, cls = "sparkle-rise") {
    const pts = [
      [58, 130, 0], [392, 145, 1.2], [75, 490, 2.4], [375, 465, 0.7],
      [115, 620, 1.8], [340, 605, 3.1], [210, 560, 2.1], [275, 190, 1.4],
      [145, 680, 0.9], [305, 665, 2.7]
    ];
    return pts.slice(0, count).map(([x, y, delay], i) =>
      `<circle cx="${x}" cy="${y}" r="${i % 2 === 0 ? 2.0 : 1.4}" fill="${color}" class="${cls}" style="animation-delay:${delay}s" />`
    ).join("");
  }

  function poolShimmer() {
    return `
      <g class="water-shimmer">
        <ellipse cx="155" cy="658" rx="34" ry="3" fill="#FFFBE6" />
        <ellipse cx="310" cy="672" rx="42" ry="3.2" fill="#FFFBE6" style="animation-delay:0.8s" />
        <ellipse cx="220" cy="702" rx="48" ry="3.4" fill="#FFFDF2" style="animation-delay:1.5s" />
        <ellipse cx="135" cy="734" rx="30" ry="2.8" fill="#FFFBE6" style="animation-delay:2.1s" />
        <ellipse cx="335" cy="744" rx="38" ry="3" fill="#FFFDF2" style="animation-delay:0.4s" />
        <ellipse cx="245" cy="772" rx="44" ry="3.2" fill="#FFFBE6" style="animation-delay:1.9s" />
      </g>`;
  }

  const artMap = {
    monogram: () => `
      <img class="monogram-img" src="assets/vm-logo.png?v=1" alt="VM Monogram" />
    `,

    scene1: () => `
      <img class="scene-bg-img layer-sky" src="assets/scene1-bg.jpg?v=3" alt="" />
      ${svgWrap(`
        ${floatingPetals(["#F7D6DA", "#FAF0E6", "#FDE68A"])}
        ${floatingSparkles("#FDE68A", 8)}
        ${warmGlowHalo(27, 150, 14, "lantern-glow")}
        ${warmGlowHalo(422, 168, 14, "lantern-glow")}
        ${warmGlowHalo(55, 52, 8, "twinkle")}
        ${warmGlowHalo(112, 34, 8, "twinkle-2")}
        ${warmGlowHalo(338, 34, 8, "twinkle-3")}
        ${warmGlowHalo(395, 52, 8, "twinkle")}
        ${birdFlock(75, 420, "bird-flock", "#7C5E4E")}
        ${birdFlock(290, 380, "bird-flock-slow", "#7C5E4E")}
      `, 'class="scene-overlay-svg"')}
    `,

    scene2: () => `
      <img class="scene-bg-img layer-sky" src="assets/scene3-bg.jpg?v=3" alt="" />
      ${svgWrap(`
        ${floatingPetals(["#FDE68A", "#FAF0E6", "#FCD34D"])}
        ${floatingSparkles("#FFFDF2", 6)}
        ${butterfly(92, 235, "butterfly-glide", "#F3C677")}
        <circle cx="95" cy="180" r="2.2" fill="#FFFDF2" class="twinkle" />
        <circle cx="210" cy="145" r="2.6" fill="#FFFDF2" class="twinkle-2" />
        <circle cx="330" cy="195" r="2" fill="#FFFDF2" class="twinkle-3" />
        ${birdFlock(85, 365, "bird-flock", "#5C6F7D")}
      `, 'class="scene-overlay-svg"')}
    `,

    scene3: () => `
      <img class="scene-bg-img layer-sky" src="assets/scene2-bg.jpg?v=3" alt="" />
      ${svgWrap(`
        ${floatingPetals(["#F5C6CC", "#FAF0E6", "#EBD8B7"])}
        ${floatingSparkles("#FFF7D6", 8)}
        ${warmGlowHalo(28, 150, 14, "lantern-glow")}
        ${warmGlowHalo(422, 168, 14, "lantern-glow")}
        ${warmGlowHalo(55, 52, 8, "twinkle")}
        ${warmGlowHalo(395, 52, 8, "twinkle-2")}
        ${birdFlock(120, 415, "bird-flock-slow", "#5E7280")}
      `, 'class="scene-overlay-svg"')}
    `,

    scene4: () => `
      <img class="scene-bg-img layer-sky" src="assets/scene4-bg.jpg" alt="" />
      ${svgWrap(`
        ${floatingSparkles("#FDE68A", 10, "firefly-drift")}
      `, 'class="scene-overlay-svg"')}
    `,

    scene5: () => `
      <img class="scene-bg-img layer-sky" src="assets/scene5-bg.jpg" alt="" />
      ${svgWrap(`
        ${floatingPetals(["#F59E0B", "#FBBF24", "#FDE047"])}
        ${poolShimmer()}
        ${warmGlowHalo(172, 616, 10, "lantern-glow")}
        ${warmGlowHalo(206, 616, 10, "lantern-glow")}
        ${warmGlowHalo(242, 616, 10, "lantern-glow")}
        ${birdFlock(365, 425, "bird-flock", "#6B5E42")}
      `, 'class="scene-overlay-svg"')}
    `,

    scene6: () => `
      <img class="scene-bg-img layer-sky" src="assets/scene6-bg.jpg" alt="" />
      ${svgWrap(`
        ${floatingPetals(["#F3B5BD", "#FAF0E6", "#E89CA4"])}
        ${floatingSparkles("#FFF7D6", 6)}
        ${butterfly(335, 250, "butterfly-glide-alt", "#F4B6C2")}
        ${birdFlock(360, 395, "bird-flock", "#7A5252")}
      `, 'class="scene-overlay-svg"')}
    `,

    scene7: () => `
      <img class="scene-bg-img layer-sky" src="assets/scene7-bg.jpg" alt="" />
      ${svgWrap(`
        ${floatingPetals(["#F7D6DA", "#FAF0E6", "#FDE68A"])}
        ${floatingSparkles("#FDE68A", 8)}
        ${warmGlowHalo(27, 150, 14, "lantern-glow")}
        ${warmGlowHalo(422, 168, 14, "lantern-glow")}
        ${warmGlowHalo(55, 52, 8, "twinkle")}
        ${warmGlowHalo(395, 52, 8, "twinkle-2")}
        ${birdFlock(195, 425, "bird-flock-slow", "#7C5E4E")}
      `, 'class="scene-overlay-svg"')}
    `,
  };

  document.querySelectorAll("[data-art]").forEach((el) => {
    const key = el.getAttribute("data-art");
    if (artMap[key]) {
      el.innerHTML = artMap[key]();
    }
  });
})();
