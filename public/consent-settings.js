// Reopens the Google Privacy & messaging consent choice.
// AdSense docs: googlefc.callbackQueue.push(googlefc.showRevocationMessage)
// https://support.google.com/adsense/answer/10959060
(function () {
  function openConsentSettings(event) {
    window.googlefc = window.googlefc || {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    if (typeof window.googlefc.showRevocationMessage === "function") {
      if (event) event.preventDefault();
      window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
    }
  }

  document.querySelectorAll("[data-consent-settings]").forEach(function (el) {
    el.addEventListener("click", openConsentSettings);
  });
})();
