// Haldi Matrimony — small interactions (no libraries needed)

document.addEventListener("DOMContentLoaded", () => {
  // ---------- Mobile menu ----------
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- "See all six reasons" (mobile home) ----------
  const seeAll = document.querySelector(".see-all");
  const whyGrid = document.querySelector(".why-grid");

  if (seeAll && whyGrid) {
    seeAll.addEventListener("click", () => {
      const expanded = whyGrid.classList.toggle("is-expanded");
      seeAll.setAttribute("aria-expanded", String(expanded));
      seeAll.textContent = expanded ? "Show fewer ↑" : "See all six reasons →";
    });
  }

  // ---------- Match search (home hero) ----------
  // There is no results page yet, so the choices go into the call-back form.
  // When search exists, send the visitor to it here instead.
  const search = document.querySelector(".match-search");
  const callback = document.getElementById("register");

  if (search && callback) {
    search.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(search);
      const summary = [
        data.get("search_for"),
        `age: ${data.get("age")}`,
        `living in: ${data.get("living_in")}`,
        `profession: ${data.get("profession")}`,
      ].join(" · ");

      callback.querySelector('input[name="match_preferences"]').value = summary;
      const note = callback.querySelector(".callback-form__search");
      note.hidden = false;
      note.textContent = `Your search: ${summary}. Leave your number and a matchmaker will call you with matches.`;

      callback.scrollIntoView();
      callback.querySelector('input[name="name"]').focus({ preventScroll: true });
    });
  }

  // ---------- Call-back forms ----------
  document.querySelectorAll(".callback-form").forEach((form) => {
    const setInvalid = (el, invalid) => {
      if (el) el.classList.toggle("is-invalid", invalid);
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.querySelector('input[name="name"]');
      const mobile = form.querySelector('input[name="mobile"]');
      const consent = form.querySelector('input[name="consent"]');

      const digits = mobile.value.replace(/\D/g, "");
      const nameOk = name.value.trim().length >= 2;
      const mobileOk = /^[6-9]\d{9}$/.test(digits);
      const consentOk = consent.checked;

      setInvalid(name.closest(".field"), !nameOk);
      setInvalid(mobile.closest(".field"), !mobileOk);
      setInvalid(consent.closest(".consent"), !consentOk);

      if (!nameOk) return name.focus();
      if (!mobileOk) return mobile.focus();
      if (!consentOk) return consent.focus();

      // TODO: send the data to your backend / CRM here, e.g.
      // fetch("/api/callback", { method: "POST", body: new FormData(form) });
      form.classList.add("is-sent");
      form.reset();
      const note = form.querySelector(".callback-form__search");
      if (note) {
        note.hidden = true;
        form.querySelector('input[name="match_preferences"]').value = ""; // reset() skips hidden inputs
      }
      const success = form.querySelector(".form-success");
      if (success) success.focus();
    });

    // Clear an error as soon as the person fixes it
    form.addEventListener("input", (event) => {
      const field = event.target.closest(".field, .consent");
      if (field) field.classList.remove("is-invalid");
      form.classList.remove("is-sent");
    });
  });

  // ---------- Footer year ----------
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
