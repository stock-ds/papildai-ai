const form = document.querySelector(".correction-form");
const status = document.querySelector("#pataisymas-busena");
const pageField = document.querySelector("#puslapis");
const defaultPage = pageField ? pageField.value : "";

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!status) return;
    status.textContent = "";
    const button = form.querySelector("button");
    if (button) button.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await response.json();
      if (response.ok && data.ok) {
        status.textContent = "Pranešimas išsiųstas. Ačiū.";
        form.reset();
        if (pageField) pageField.value = defaultPage;
        if (globalThis.turnstile) globalThis.turnstile.reset();
      } else {
        status.textContent = data.klaida || "Pranešimo išsiųsti nepavyko. Bandykite dar kartą.";
      }
    } catch {
      status.textContent = "Pranešimo išsiųsti nepavyko. Bandykite dar kartą.";
    } finally {
      if (button) button.disabled = false;
    }
  });
}
