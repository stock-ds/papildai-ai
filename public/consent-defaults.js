// Consent Mode v2 defaults must run before the AdSense tag.
// Source: https://developers.google.com/tag-platform/security/guides/consent
window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag("consent", "default", {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  wait_for_update: 500,
});

// Privacy & messaging queue. Source: https://developers.google.com/funding-choices/fc-api-docs
window.googlefc = window.googlefc || {};
window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
