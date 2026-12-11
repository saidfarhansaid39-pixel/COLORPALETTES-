const pickBtn = document.getElementById("pick") as HTMLButtonElement;
const result = document.getElementById("result") as HTMLElement;
const swatch = document.getElementById("swatch") as HTMLElement;
const hexEl = document.getElementById("hex") as HTMLElement;
const copyBtn = document.getElementById("copy") as HTMLButtonElement;
const openLink = document.getElementById("open") as HTMLAnchorElement;

const SITE_URL = "https://the-colorpalette.com";

let lastHex = null;

chrome.runtime.sendMessage({ type: "GET_STATE" }, (state) => {
  if (state?.lastColor && typeof state.lastColor === "string") {
    showResult(state.lastColor);
  }
});

pickBtn.addEventListener("click", () => {
  pickBtn.classList.add("picking");
  pickBtn.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></svg> Click a color on the page…';

  chrome.runtime.sendMessage({ type: "PICK_COLOR" }, (res) => {
    if (!res || !res.ok) {
      pickBtn.classList.remove("picking");
      resetPickBtn();
    }
  });
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type === "PICK_RESULT") {
    showResult(msg.hex);
    pickBtn.classList.remove("picking");
    resetPickBtn();
  }
});

function resetPickBtn() {
  pickBtn.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 3 9 15M21 3l-6.5 13.5L9 15l-1.5 5.5L3 17z" /></svg> Pick a color from screen';
}

function showResult(hex) {
  lastHex = hex;
  swatch.style.background = hex;
  hexEl.textContent = hex;
  copyBtn.textContent = "Copy";
  copyBtn.classList.remove("copied");
  openLink.href = `${SITE_URL}/color/hex/${hex.replace("#", "")}`;
  result.classList.remove("hidden");
}

copyBtn.addEventListener("click", async () => {
  if (!lastHex) return;
  await navigator.clipboard.writeText(lastHex);
  copyBtn.textContent = "Copied!";
  copyBtn.classList.add("copied");
  setTimeout(() => {
    copyBtn.textContent = "Copy";
    copyBtn.classList.remove("copied");
  }, 1400);
});