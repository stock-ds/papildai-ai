const form = document.querySelector(".correction-form");
const statusEl = document.querySelector("#pataisymas-busena");
const pageField = document.querySelector("#puslapis");
const widgetBox = document.querySelector("#turnstile-box");
const defaultPage = pageField ? pageField.value : "";

let scriptPromise = null;
let widgetId = null;
let token = "";
let widgetFailed = false;
let pending = [];

function loadScript() {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("load"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

function settle(error) {
  const waiters = pending;
  pending = [];
  waiters.forEach((waiter) => {
    if (error) waiter.reject(error);
    else waiter.resolve(token);
  });
}

function renderWidget() {
  if (widgetId !== null || !widgetBox || !globalThis.turnstile) return;
  const sitekey = widgetBox.getAttribute("data-sitekey");
  if (!sitekey) return;
  widgetBox.hidden = false;
  widgetId = globalThis.turnstile.render(widgetBox, {
    sitekey,
    action: "pataisymas",
    callback(value) {
      token = value;
      widgetFailed = false;
      settle();
    },
    "error-callback"() {
      token = "";
      widgetFailed = true;
      settle(new Error("check"));
    },
    "expired-callback"() {
      token = "";
    },
  });
}

async function ensureWidget() {
  await loadScript();
  renderWidget();
}

function waitForToken() {
  if (token) return Promise.resolve(token);
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), 60000);
    pending.push({
      resolve(value) {
        clearTimeout(timer);
        resolve(value);
      },
      reject(error) {
        clearTimeout(timer);
        reject(error);
      },
    });
  });
}

function arm() {
  ensureWidget().catch(() => {});
}

if (form) {
  form.addEventListener("focusin", arm);
  form.addEventListener("focus", arm, true);
  form.addEventListener("input", arm);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!statusEl) return;
    statusEl.textContent = "";
    const button = form.querySelector("button");
    if (button) button.disabled = true;
    try {
      if (!token) {
        statusEl.textContent = "Palaukite patikros.";
        await ensureWidget();
        if (widgetFailed && globalThis.turnstile && widgetId !== null) {
          widgetFailed = false;
          globalThis.turnstile.reset(widgetId);
        }
        await waitForToken();
        statusEl.textContent = "";
      }
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await response.json();
      if (response.ok && data.ok) {
        statusEl.textContent = "Pranešimas išsiųstas. Ačiū.";
        form.reset();
        if (pageField) pageField.value = defaultPage;
        token = "";
        if (globalThis.turnstile && widgetId !== null) globalThis.turnstile.reset(widgetId);
      } else {
        statusEl.textContent = data.klaida || "Pranešimo išsiųsti nepavyko. Bandykite dar kartą.";
      }
    } catch {
      statusEl.textContent = "Pranešimo išsiųsti nepavyko. Bandykite dar kartą.";
    } finally {
      if (button) button.disabled = false;
    }
  });
}
