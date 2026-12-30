  // ---------- Call-back forms ----------
  // Sends the form to the Haldi backend; it appears in the admin dashboard under "Website leads".
  const LEADS_URL = "https://haldi-api.onrender.com/api/v1/leads";

  document.querySelectorAll(".callback-form").forEach((form) => {
    const setInvalid = (el, invalid) => {
      if (el) el.classList.toggle("is-invalid", invalid);
    };
    const button = form.querySelector('button[type="submit"]');
    const failure = document.createElement("p");
    failure.className = "field__error form-failure";
    failure.setAttribute("role", "alert");
    failure.style.display = "none";
    button.insertAdjacentElement("afterend", failure);
    const showFailure = (text) => {
      failure.textContent = text;
      failure.style.display = text ? "block" : "none";
    };

    form.addEventListener("submit", async (event) => {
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

      const value = (field) => form.querySelector(`[name="${field}"]`)?.value || undefined;
      const search = value("match_preferences");
      const lead = {
        type: "callback",
        name: name.value.trim(),
        phone: digits,
        for: value("looking_for"),
        time: value("best_time"),
        intent: search ? search.slice(0, 50) : undefined,
        page: location.href,
      };

      showFailure("");
      form.classList.remove("is-sent");
      button.disabled = true;
      try {
        const res = await fetch(LEADS_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lead),
        });
        if (res.status === 429) return showFailure("Too many tries. Please wait a few minutes and try again.");
        if (!res.ok) return showFailure("Please check your name and mobile number and try again.");
      } catch {
        return showFailure("Couldn't send right now. Please call or WhatsApp us instead.");
      } finally {
        button.disabled = false;
      }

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
      showFailure("");
    });
  });