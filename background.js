// Each click: normal -> sideways -> other sideways -> upside down -> normal
const order = [90, -90];
chrome.action.onClicked.addListener((tab) => {
  const base = chrome.runtime.getURL("rotate.html");
  const url = tab.url || "";
  if (url.startsWith(base)) {
    const p = new URL(url).searchParams;
    const u = p.get("u") || "https://www.tiktok.com/foryou";
    const i = order.indexOf(Number(p.get("deg") || 90));
    if (i === -1 || i === order.length - 1) {
      chrome.tabs.update(tab.id, { url: u });
    } else {
      chrome.tabs.update(tab.id, { url: base + "?deg=" + order[i + 1] + "&u=" + encodeURIComponent(u) });
    }
  } else {
    const target = url.startsWith("http") ? url : "https://www.tiktok.com/foryou";
    chrome.tabs.update(tab.id, { url: base + "?deg=90&u=" + encodeURIComponent(target) });
  }
});
