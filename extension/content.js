(() => {
  if (window.__colorPalettePickerActive) return;
  window.__colorPalettePickerActive = true;

  const overlay = document.createElement("div");
  overlay.id = "tcp-picker-overlay";

  const tip = document.createElement("div");
  tip.id = "tcp-picker-tip";
  tip.innerHTML =
    '<span id="tcp-picker-hex">#000000</span>' +
    '<span class="tcp-picker-kbd">ESC to cancel · click to copy</span>';

  const swatch = document.createElement("div");
  swatch.id = "tcp-picker-swatch";
  overlay.appendChild(swatch);
  overlay.appendChild(tip);
  document.documentElement.appendChild(overlay);

  let running = false;
  let currentHex = "#000000";

  function colorFromElement(el) {
    if (el instanceof SVGElement) {
      const fill = window.getComputedStyle(el).fill;
      if (fill && fill !== "none" && fill.startsWith("rgb")) {
        const m = fill.match(/\d+/g);
        if (m) return rgbToHex(Number(m[0]), Number(m[1]), Number(m[2]));
      }
    }
    const style = window.getComputedStyle(el);
    const candidates = [style.backgroundColor, style.color, style.borderTopColor, style.outlineColor];
    for (const c of candidates) {
      if (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent" && c.startsWith("rgb")) {
        const m = c.match(/\d+/g);
        if (m) {
          const [r, g, b] = [Number(m[0]), Number(m[1]), Number(m[2])];
          if (r + g + b > 30) return rgbToHex(r, g, b);
        }
      }
    }
    return "#000000";
  }

  function rgbToHex(r, g, b) {
    const to = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
    return `#${to(r)}${to(g)}${to(b)}`.toUpperCase();
  }

  function onMove(e) {
    if (!running) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (el) {
      currentHex = colorFromElement(el);
      swatch.style.background = currentHex;
      const hexEl = tip.querySelector("#tcp-picker-hex");
      if (hexEl) hexEl.textContent = currentHex;
    }
    overlay.style.left = `${e.clientX}px`;
    overlay.style.top = `${e.clientY}px`;
  }

  function onKey(e) {
    if (e.key === "Escape") stop();
  }

  function onClick(e) {
    if (!running) return;
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(currentHex).catch(() => {});
    chrome.runtime.sendMessage({ type: "PICK_RESULT", hex: currentHex });
    const hexEl = tip.querySelector("#tcp-picker-hex");
    if (hexEl) hexEl.textContent = "Copied!";
    tip.style.transition = "opacity .4s ease";
    tip.style.opacity = "0";
    setTimeout(stop, 350);
  }

  function onContext(e) {
    e.preventDefault();
    stop();
  }

  function onScroll() {
    stop();
  }

  function stop() {
    if (!running) return;
    running = false;
    overlay.remove();
    document.removeEventListener("mousemove", onMove, true);
    document.removeEventListener("keydown", onKey, true);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("contextmenu", onContext, true);
    window.removeEventListener("scroll", onScroll, true);
    document.body.style.cursor = "";
    document.body.classList.remove("tcp-picking");
  }

  function start() {
    if (running) return;
    running = true;
    document.body.style.cursor = "crosshair";
    document.body.classList.add("tcp-picking");
    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("contextmenu", onContext, true);
    window.addEventListener("scroll", onScroll, true);
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg && msg.type === "START_PICK") {
      start();
      sendResponse({ ok: true });
    }
    if (msg && msg.type === "CANCEL_PICK") {
      stop();
      sendResponse({ ok: true });
    }
  });
})();