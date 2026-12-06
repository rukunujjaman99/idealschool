/* Form validation: contact, admission, newsletter, results, login */
(function () {
  "use strict";
  var $$ = function (s, c) { return Array.prototype.slice.call(c.querySelectorAll(s)); };

  function message(f) {
    var v = f.type === "checkbox" ? f.checked : f.value.trim();
    if (f.required && !v) return f.type === "checkbox" ? "Please tick this box to continue." : "This field is required.";
    if (!v) return "";
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email address, like name@example.com.";
    if (f.type === "tel" && (!/^\+?[\d\s()-]+$/.test(v) || v.replace(/\D/g, "").length < 7 || v.replace(/\D/g, "").length > 15)) return "Enter a valid phone number (7–15 digits).";
    if (f.type === "date") {
      var age = (Date.now() - new Date(v + "T00:00:00")) / 31557600000;
      if (age < 2 || age > 25) return "Check the date of birth (age should be 2–25 years).";
    }
    if (f.getAttribute("pattern") && !new RegExp("^(?:" + f.getAttribute("pattern") + ")$").test(v)) return f.dataset.msg || "Invalid format.";
    var min = Number(f.getAttribute("minlength"));
    if (min && v.length < min) return "Please enter at least " + min + " characters.";
    return "";
  }

  function check(f, form) {
    var text = message(f), out = form.querySelector('[data-for="' + f.id + '"]');
    f.classList.toggle("is-invalid", !!text);
    f.setAttribute("aria-invalid", String(!!text));
    if (out) {
      out.id = f.id + "-error";
      out.textContent = text;
      if (text) f.setAttribute("aria-describedby", out.id); else f.removeAttribute("aria-describedby");
    }
    return !text;
  }

  $$(".js-form", document).forEach(function (form) {
    var type = form.dataset.form, status = form.querySelector(".form-status");
    var fields = $$("input[required], select[required], textarea[required], input[type=email], input[type=tel]", form);
    var say = function (kind, text) { status.className = "form-status " + kind; status.textContent = text; };
    fields.forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value && f.type !== "checkbox") check(f, form); });
      f.addEventListener(f.type === "checkbox" || f.tagName === "SELECT" ? "change" : "input", function () {
        if (f.classList.contains("is-invalid")) check(f, form);
      });
    });

    if (type === "login") {
      try {
        var saved = localStorage.getItem("iscs-student-id");
        if (saved) { form.querySelector("#studentId").value = saved; form.querySelector("#remember").checked = true; }
      } catch (e) {}
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      say("", "");
      var bad = fields.filter(function (f) { return !check(f, form); });
      if (bad.length) { bad[0].focus(); say("bad", "Please correct the highlighted field" + (bad.length > 1 ? "s" : "") + "."); return; }

      if (type === "login") {
        try {
          if (form.querySelector("#remember").checked) localStorage.setItem("iscs-student-id", form.querySelector("#studentId").value.trim());
          else localStorage.removeItem("iscs-student-id");
        } catch (err) {}
        form.querySelector("#password").value = "";
        say("info", "The online student portal is not connected yet, so you have not been signed in. Please contact the school office.");
        return;
      }
      if (type === "results") { say("info", "Online results have not been published yet. Please contact the school office."); return; }

      var url = window.SCHOOL && window.SCHOOL.formEndpoint;
      if (!url) {
        say("info", "Your details look correct, but online submission is not connected yet, so nothing was sent. Please contact the school office.");
        return;
      }
      var button = form.querySelector("[type=submit]"), body = new FormData(form);
      body.append("form", type);
      button.disabled = true;
      fetch(url, { method: "POST", body: body, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say("ok", "Thank you. Your submission has been received."); })
        .catch(function () { say("bad", "Sorry, it could not be sent. Please try again or contact the school office."); })
        .then(function () { button.disabled = false; });
    });
  });

  /* Password visibility */
  $$("[data-toggle-password]", document).forEach(function (b) {
    b.addEventListener("click", function () {
      var input = document.getElementById(b.dataset.togglePassword), show = input.type === "password";
      input.type = show ? "text" : "password";
      b.setAttribute("aria-pressed", String(show));
      b.setAttribute("aria-label", show ? "Hide password" : "Show password");
      b.innerHTML = '<i class="fa-solid fa-eye' + (show ? "-slash" : "") + '" aria-hidden="true"></i>';
    });
  });
})();
