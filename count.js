// Visit counter. No cookies, nothing stored in the browser.
(function () {
  if (navigator.webdriver) return;
  var q = new URLSearchParams(location.search);
  var data = JSON.stringify({ p: location.pathname, r: document.referrer, c: q.get("campaign") || "" });
  try { navigator.sendBeacon("https://site-counter.sparkedmatter.workers.dev/hit", data); } catch (e) {}
})();
