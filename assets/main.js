/* ChartDesk Studio — shared site interactions */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("mobile-nav");

  if (toggle && panel) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.classList.toggle("is-open", open);
      panel.hidden = !open;
    };

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    Array.prototype.forEach.call(panel.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768) setOpen(false);
    });
  }

  /* ---------- Footer year ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Active nav highlighting ---------- */
  var path = window.location.pathname.replace(/\/+$/, "") || "/";
  Array.prototype.forEach.call(document.querySelectorAll(".nav-link"), function (link) {
    var href = link.getAttribute("href");
    if (href === path) link.classList.add("is-active");
  });

  /* ---------- Contact form ---------- */
  var form = document.querySelector("form[data-contact-form]");
  if (form) {
    var success = document.querySelector("[data-contact-success]");
    var supportEmail = form.getAttribute("data-support-email") || "support@chartdeskstudio.com";

    var fields = ["name", "email", "subject", "message"];

    // Prefill from ?plan= query string.
    var params = new URLSearchParams(window.location.search);
    var plan = params.get("plan");
    if (plan) {
      var planNames = { starter: "Starter", pro: "Pro", lifetime: "Lifetime" };
      var planName = planNames[plan.toLowerCase()];
      if (planName) {
        var subject = form.querySelector('[name="subject"]');
        var message = form.querySelector('[name="message"]');
        if (subject && !subject.value) subject.value = "Question about the " + planName + " plan";
        if (message && !message.value) message.value = "Hi, I have a question about the " + planName + " plan. ";
      }
    }

    var isValidEmail = function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    };

    var clearError = function (name) {
      var field = form.querySelector('[name="' + name + '"]');
      var error = form.querySelector('[data-error-for="' + name + '"]');
      if (field) field.closest(".field").classList.remove("has-error");
      if (error) error.hidden = true;
    };

    var setError = function (name, message) {
      var field = form.querySelector('[name="' + name + '"]');
      var error = form.querySelector('[data-error-for="' + name + '"]');
      if (field) field.closest(".field").classList.add("has-error");
      if (error) {
        error.textContent = message;
        error.hidden = false;
      }
    };

    fields.forEach(function (name) {
      var field = form.querySelector('[name="' + name + '"]');
      if (field) {
        field.addEventListener("input", function () {
          clearError(name);
        });
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var values = {};
      fields.forEach(function (name) {
        var field = form.querySelector('[name="' + name + '"]');
        values[name] = field ? field.value.trim() : "";
      });

      var firstInvalid = null;

      if (!values.name) {
        setError("name", "Please enter your name.");
        firstInvalid = firstInvalid || "name";
      }
      if (!values.email) {
        setError("email", "Please enter your email address.");
        firstInvalid = firstInvalid || "email";
      } else if (!isValidEmail(values.email)) {
        setError("email", "Please enter a valid email address.");
        firstInvalid = firstInvalid || "email";
      }
      if (!values.subject) {
        setError("subject", "Please add a short subject.");
        firstInvalid = firstInvalid || "subject";
      }
      if (!values.message) {
        setError("message", "Please enter a message.");
        firstInvalid = firstInvalid || "message";
      }

      if (firstInvalid) {
        var field = form.querySelector('[name="' + firstInvalid + '"]');
        if (field) field.focus();
        return;
      }

      var body = "Name: " + values.name + "\nEmail: " + values.email + "\n\n" + values.message;
      var href =
        "mailto:" + supportEmail +
        "?subject=" + encodeURIComponent(values.subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = href;

      if (success) {
        form.hidden = true;
        success.hidden = false;
      }
    });

    var again = document.querySelector("[data-contact-again]");
    if (again && success) {
      again.addEventListener("click", function () {
        success.hidden = true;
        form.hidden = false;
        form.reset();
      });
    }
  }
})();
