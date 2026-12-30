chrome.action.onClicked.addListener(async tab => {
  const tabId = tab.id;
  try {
    await chrome.scripting.executeScript({target: {tabId}, files: ["review.js"]});
    await chrome.action.setBadgeText({tabId, text: ""});
  } catch {
    await chrome.action.setBadgeText({tabId, text: "!"});
    await chrome.action.setTitle({tabId, title: "Open a regular website to use Browser Comment"});
  }
});
