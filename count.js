// Visit counter. No cookies, nothing stored in the browser.
(function () {
  if (navigator.webdriver) return;
  var campaign = new URLSearchParams(location.search).get("campaign") || "";
  function send(kind) {
    try {
      navigator.sendBeacon("https://site-counter.sparkedmatter.workers.dev/hit",
        JSON.stringify({ p: location.pathname, r: document.referrer, c: campaign, k: kind }));
    } catch (e) {}
  }
  send("view");

  var links = [["mailto:", "email"], ["tel:", "call"], ["sms:", "text"], ["https://cal.com/", "book"], ["/New_Profile.pdf", "profile"],
    ["https://www.linkedin.com/", "linkedin"], ["https://www.youtube.com/", "youtube"]];
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    links.forEach(function (l) { if (href.indexOf(l[0]) === 0) send(l[1]); });
  }, true);

  // Contact form: only that someone started it or it was sent, never what they typed.
  var form = document.getElementById("contact-form"), ok = document.querySelector("[data-fs-success]");
  if (!form || !ok) return;
  form.addEventListener("input", function () { send("form-start"); }, { once: true });
  var seen = new MutationObserver(function () {
    if (ok.hasAttribute("data-fs-active")) { seen.disconnect(); send("form-sent"); }
  });
  seen.observe(ok, { attributes: true, childList: true });
})();
