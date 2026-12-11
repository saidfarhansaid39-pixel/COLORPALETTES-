chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === "PICK_COLOR") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (!tab?.id) {
        sendResponse({ ok: false, error: "no-tab" });
        return;
      }
      chrome.tabs.sendMessage(tab.id, { type: "START_PICK" }, () => {
        if (chrome.runtime.lastError) {
          sendResponse({ ok: false, error: chrome.runtime.lastError.message ?? "inject-failed" });
          return;
        }
        sendResponse({ ok: true });
      });
    });
    return true;
  }
  if (msg?.type === "PICK_RESULT") {
    chrome.storage.local.set({ lastColor: msg.hex, lastAt: Date.now() });
    chrome.runtime.sendMessage({ type: "PICK_RESULT", hex: msg.hex });
  }
  if (msg?.type === "GET_STATE") {
    chrome.storage.local.get(["lastColor", "lastAt"], (data) => {
      sendResponse(data);
    });
    return true;
  }
});