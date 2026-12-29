// Visitor stats for awarenessflame.com: PostHog (EU), no cookies, no recordings. The token is public by design.
(function () {
  if (!/(^|\.)awarenessflame\.com$/.test(location.hostname)) return; // never count local previews
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once unregister identify reset set_config captureException get_distinct_id opt_in_capturing opt_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init("phc_ysWVS2bFhxUM5LMCq8bRy9e3GLKstXJuuyqQUGpX2V2u", {
    api_host: "https://eu.i.posthog.com",
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    disable_session_recording: true,
    disable_surveys: true
  });

  // One clear event per click to a shop or the email form, so clicks per book are easy to read.
  var SHOPS = [["amazon.", "amazon"], ["etsy.com", "etsy"], ["payhip.com", "payhip"], ["myspreadshop", "spreadshop"], ["subscribepage.io", "email_form"]];
  var BOOKS = { B0HPBDYNX2: "90-Day Stillness", B0HVDBSWD2: "Calm Body", B0HVDFRWFM: "The Gentle No", B0HVKBSXVM: "Steady Within", B0HV4392C7: "Inner Child", B0HVXZZBNM: "What Stays", B0HWNRC1H7: "The Slow Return", B0HWZRF72N: "After the Ending", B0HWZGK376: "Clear Days", B0HY4TZ251: "Letting Go of Us", B0HY4NBMK7: "One Breath Free" };
  function track(e) {
    if (e.type === "auxclick" && e.button !== 1) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var pdf = /\.pdf$/.test(a.pathname);
    var shop = SHOPS.find(function (s) { return a.hostname.indexOf(s[0]) > -1; });
    if (!shop && !pdf) return;
    var asin = (a.pathname.match(/\/dp\/([A-Z0-9]{10})/) || [])[1];
    posthog.capture("shop_click", {
      shop: pdf ? "pdf_download" : shop[1],
      product: BOOKS[asin] || asin || a.pathname + (a.hostname.indexOf("amazon.") > -1 ? " " + (new URLSearchParams(a.search).get("k") || "") : ""),
      button: a.textContent.trim().slice(0, 60)
    });
  }
  document.addEventListener("click", track);
  document.addEventListener("auxclick", track);
})();
