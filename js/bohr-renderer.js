/* Animated HiDPI Bohr Atom & Electron Shell Visualizer */
(function () {
  window.PTApp = window.PTApp || {};

  let animFrameId = null;
  let isPlaying = true;
  let angle = 0;
  let currentCanvas = null;
  let currentElement = null;

  const SHELL_NAMES = ["K", "L", "M", "N", "O", "P", "Q"];

  function stopBohr() {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  }

  function renderFrame() {
    if (!currentCanvas || !currentElement) return;
    const ctx = currentCanvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const size = 270;
    if (currentCanvas.width !== size * dpr) {
      currentCanvas.width = size * dpr;
      currentCanvas.height = size * dpr;
      currentCanvas.style.width = size + "px";
      currentCanvas.style.height = size + "px";
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const cx = size / 2;
    const cy = size / 2;
    const shells = currentElement.shells || [1];
    const numShells = shells.length;
    const catInfo = window.PTApp.CATEGORIES[currentElement.cat] || { color: "#38bdf8" };
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    const maxR = size / 2 - 16;
    const minR = 26;
    const step = numShells > 1 ? (maxR - minR) / (numShells - 1) : 0;

    // Draw orbital rings & electrons
    shells.forEach((eCount, idx) => {
      const r = numShells === 1 ? 56 : minR + idx * step;
      const isValence = idx === numShells - 1;

      // Orbit ring
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = isValence
        ? (isLight ? "rgba(14, 165, 233, 0.55)" : "rgba(56, 189, 248, 0.55)")
        : (isLight ? "rgba(15, 23, 42, 0.16)" : "rgba(148, 163, 184, 0.22)");
      ctx.lineWidth = isValence ? 1.5 : 1;
      ctx.stroke();

      // Shell letter label at top-right tiny marker
      if (numShells <= 5 || idx % 2 === 0 || isValence) {
        ctx.font = "600 9px system-ui, -apple-system, sans-serif";
        ctx.fillStyle = isLight ? "rgba(15,23,42,0.45)" : "rgba(148,163,184,0.55)";
        ctx.fillText(SHELL_NAMES[idx] || "", cx + 3, cy - r - 2);
      }

      // Electrons orbiting (alternate direction, faster inner shells)
      const dir = idx % 2 === 0 ? 1 : -1;
      const speed = 0.012 / (1 + idx * 0.45);
      const baseAngle = angle * speed * dir * 60 + idx * 0.8;

      for (let e = 0; e < eCount; e++) {
        const theta = baseAngle + (e / eCount) * Math.PI * 2;
        const ex = cx + Math.cos(theta) * r;
        const ey = cy + Math.sin(theta) * r;

        ctx.beginPath();
        ctx.arc(ex, ey, isValence ? 4.2 : 3.0, 0, Math.PI * 2);
        ctx.fillStyle = isValence ? "#38bdf8" : (isLight ? "#64748b" : "#cbd5e1");
        if (isValence) {
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 8;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });

    // Draw Nucleus glow
    const grad = ctx.createRadialGradient(cx - 3, cy - 3, 2, cx, cy, 18);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.35, catInfo.color);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.fillStyle = catInfo.color;
    ctx.fill();

    // Symbol inside nucleus
    ctx.font = "800 11px system-ui, -apple-system, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(currentElement.sym, cx, cy + 0.5);
    ctx.textAlign = "start";
    ctx.textBaseline = "alphabetic";

    if (isPlaying) {
      angle += 0.018;
      animFrameId = requestAnimationFrame(renderFrame);
    }
  }

  function startBohr(canvas, element) {
    stopBohr();
    currentCanvas = canvas;
    currentElement = element;
    angle = 0;
    isPlaying = true;
    renderFrame();
  }

  function toggleBohr() {
    isPlaying = !isPlaying;
    if (isPlaying) {
      renderFrame();
    } else {
      stopBohr();
      renderFrame();
    }
    return isPlaying;
  }

  window.PTApp.startBohr = startBohr;
  window.PTApp.stopBohr = stopBohr;
  window.PTApp.toggleBohr = toggleBohr;
})();
