/* SITE SETTINGS: fill these in, then the form and the email link start working. */
const CONFIG = {
  email: "flanelacriativa@gmail.com",
  formEndpoint: "https://formspree.io/f/mpprbdbl",
};
{
  const form = document.getElementById("contact-form");
  document.querySelectorAll("[data-mail]").forEach((a) => {
    if (!CONFIG.email) return;
    a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; a.hidden = false;
  });
  if (form) {
    const say = form.dataset, status = document.getElementById("status"), when = document.getElementById("when");
    const button = form.querySelector("button");
    form.addEventListener("change", () => { when.hidden = form.elements.start.value !== "call"; });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.elements._gotcha.value) return;
      if (!form.checkValidity()) { status.textContent = say.missing; form.querySelector(":invalid").focus(); return; }
      if (!CONFIG.formEndpoint) { status.textContent = say.off; return; }
      button.disabled = true; status.textContent = say.sending;
      try {
        const r = await fetch(CONFIG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!r.ok) throw r;
        form.reset(); when.hidden = true; status.textContent = say.ok;
      } catch { status.textContent = say.fail; }
      button.disabled = false;
    });
  }
  // First visit from a Portuguese browser goes to the Portuguese page. The PT/EN link is remembered.
  try {
    document.querySelector(".lang").addEventListener("click", () => localStorage.setItem("lang", "chosen"));
    const home = /^\/(index\.html)?$/.test(location.pathname) && /flanelacriativa\.com$/.test(location.hostname);
    if (home && !localStorage.getItem("lang") && /^pt/i.test(navigator.language)) { localStorage.setItem("lang", "chosen"); location.replace("pt/" + location.hash); }
  } catch {}
}
