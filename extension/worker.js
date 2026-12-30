chrome.action.onClicked.addListener(async tab => {
  const tabId = tab.id;
  try {
    await chrome.scripting.executeScript({target: {tabId}, files: ["vendor/fflate.js", "theme.js", "capture.js", "export.js", "review.js"]});
    await chrome.action.setBadgeText({tabId, text: ""});
  } catch {
    await chrome.action.setBadgeText({tabId, text: "!"});
    await chrome.action.setTitle({tabId, title: "Open a regular website to use Browser Comment"});
  }
});

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (message !== "capture" || !sender.tab) return;
  const {id, windowId} = sender.tab;
  async function checkActive() {
    const [active] = await chrome.tabs.query({windowId,active:true});
    if (active?.id !== id) throw Error("Tab changed");
  }
  async function capture() {
    await checkActive();
    const image = await chrome.tabs.captureVisibleTab(windowId,{format:"png"});
    await checkActive();
    respond({image});
  }
  capture().catch(() => respond({error:true}));
  return true;
});
