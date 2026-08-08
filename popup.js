import { cleanUrl } from "./clean-url.js";

const copyButton = document.querySelector("#copy-button");
const copyButtonLabel = copyButton.querySelector("span");
const cleanUrlElement = document.querySelector("#clean-url");
const removedCountElement = document.querySelector("#removed-count");
const removedListElement = document.querySelector("#removed-list");
const resultLabelElement = document.querySelector("#result-label");
const statusElement = document.querySelector("#status");

let urlToCopy = "";

function showError(message) {
  resultLabelElement.textContent = "Link unavailable";
  cleanUrlElement.textContent = message;
  statusElement.textContent = "Try this on a regular website.";
  statusElement.className = "status error";
}

function renderRemovedParameters(removed) {
  removedListElement.replaceChildren();

  for (const parameter of removed) {
    const chip = document.createElement("span");
    chip.textContent = parameter;
    chip.title = parameter;
    removedListElement.append(chip);
  }

  removedListElement.hidden = removed.length === 0;
}

async function loadCurrentLink() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab?.url || !/^https?:/i.test(tab.url)) {
      showError("Chrome does not expose a copyable web address on this page.");
      return;
    }

    const { cleanedUrl, removed } = cleanUrl(tab.url);
    urlToCopy = cleanedUrl;

    cleanUrlElement.textContent = cleanedUrl;
    cleanUrlElement.title = cleanedUrl;
    resultLabelElement.textContent = removed.length
      ? "Clean link ready"
      : "Already clean";
    removedCountElement.textContent = removed.length
      ? `${removed.length} removed`
      : "No trackers";
    renderRemovedParameters(removed);
    copyButton.disabled = false;
  } catch {
    showError("LinkScrub could not read this tab's address.");
  }
}

copyButton.addEventListener("click", async () => {
  if (!urlToCopy) return;

  try {
    await navigator.clipboard.writeText(urlToCopy);
    copyButtonLabel.textContent = "Copied";
    statusElement.textContent = "Clean link copied to your clipboard.";
    statusElement.className = "status success";

    window.setTimeout(() => {
      copyButtonLabel.textContent = "Copy clean link";
    }, 1400);
  } catch {
    statusElement.textContent = "Could not access the clipboard.";
    statusElement.className = "status error";
  }
});

loadCurrentLink();
