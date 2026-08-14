document.addEventListener("DOMContentLoaded", function () {

  /* =========================================================
     REVEAL ANIMATIONS
     ========================================================= */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }
  /* =========================================================
     COUNTERS
     ========================================================= */
  var counters = document.querySelectorAll(".count");
  if ("IntersectionObserver" in window && counters.length) {
    var io2 = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseInt(
            el.getAttribute("data-count"),
            10
          );
          var dur = 1100;
          var start = null;
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min(
              (ts - start) / dur,
              1
            );
            el.textContent = Math.floor(
              p * target
            );
            if (p < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = target;
            }
          }
          requestAnimationFrame(step);
          io2.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) {
      io2.observe(el);
    });
  }
  /* =========================================================
    PROFILE BUTTON
     ========================================================= */
  var btn = document.getElementById("profileBtn");
  var section = document.getElementById("profileSection");
  if (btn && section) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      section.classList.toggle("show");
      section.scrollIntoView({
        behavior: "smooth"
      });
    });
  }
  /* =========================================================
    CONTACT FORM
     ========================================================= */
  var quoteForm = document.querySelector(
    ".page-contact .contact-quote-form__form"
  );

  if (!quoteForm) return;
  /* ---------------------------------------------------------
     FORM FIELDS
     --------------------------------------------------------- */
  var nameField = document.getElementById("quote-name");
  var companyField = document.getElementById("quote-company");
  var emailField = document.getElementById("quote-email");
  var phoneField = document.getElementById("quote-phone");
  var serviceField = document.getElementById("quote-service");
  var detailsField = document.getElementById("quote-details");
  var replyToField = quoteForm.querySelector(
    'input[name="_replyto"]'
  );
  /* ---------------------------------------------------------
    LANGUAGE
     --------------------------------------------------------- */
  var htmlLang = document.documentElement.lang || "en";
  var isArabic =
    htmlLang.toLowerCase().startsWith("ar");
  /* ---------------------------------------------------------
    VALIDATION MESSAGES
     --------------------------------------------------------- */
  var messages = isArabic
    ? {
        nameRequired: "يرجى إدخال الاسم الكامل.",
        nameInvalid: "يرجى إدخال اسم صحيح.",
        companyInvalid: "يرجى إدخال اسم شركة صحيح.",
        emailRequired: "يرجى إدخال البريد الإلكتروني.",
        emailInvalid: "يرجى إدخال بريد إلكتروني صحيح.",
        phoneRequired: "يرجى إدخال رقم الهاتف.",
        phoneInvalid: "يرجى إدخال رقم هاتف صحيح.",
        serviceRequired: "يرجى اختيار الخدمة المطلوبة.",
        detailsRequired: "يرجى إدخال تفاصيل المشروع.",
        detailsShort: "يرجى إدخال تفاصيل أكثر عن المشروع."
      }
    : {
        nameRequired: "Please enter your full name.",
        nameInvalid: "Please enter a valid name.",
        companyInvalid: "Please enter a valid company name.",
        emailRequired: "Please enter your email address.",
        emailInvalid: "Please enter a valid email address.",
        phoneRequired: "Please enter a valid phone number.",
        phoneInvalid: "Please enter a valid phone number.",
        serviceRequired: "Please select a service.",
        detailsRequired: "Please enter your project details.",
        detailsShort: "Please provide more details about your project."
      };
  /* ---------------------------------------------------------
    HELPERS
     --------------------------------------------------------- */
  function removeError(field) {
    if (!field) return;
    field.classList.remove("is-invalid");
    var error = field.parentElement.querySelector(
      ".form-error"
    );
    if (error) {
      error.remove();
    }
  }
  function showError(field, message) {
    if (!field) return;
    removeError(field);
    field.classList.add("is-invalid");
    var error = document.createElement("small");
    error.className = "form-error";
    error.textContent = message;
    field.parentElement.appendChild(error);
  }
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email);
  }
  /*
     Saudi / international phone validation.
     Allowed:
     +966 50 421 0380
     +966504210380
     0504210380
     050 421 0380
     Letters are NOT allowed.
  */
  function isValidPhone(phone) {
    var cleaned = phone.replace(/[\s()-]/g, "");
    return /^\+?[0-9]{8,15}$/.test(cleaned);
  }
  /*
     Names should contain letters.
     Supports Arabic and English names.
  */
  function isValidName(name) {
    return /^[A-Za-z\u0600-\u06FF\u0750-\u077F\s.'-]{2,80}$/.test(
      name
    );
  }
  function isValidCompany(company) {
    return /^[A-Za-z0-9\u0600-\u06FF\u0750-\u077F\s&.,'()\-]{2,100}$/.test(
      company
    );
  }
  function setFieldListeners() {
    [
      nameField,
      companyField,
      emailField,
      phoneField,
      serviceField,
      detailsField
    ].forEach(function (field) {
      if (!field) return;
      field.addEventListener("input", function () {
        removeError(field);
      });
      field.addEventListener("change", function () {
        removeError(field);
      });
    });
  }
  /* ---------------------------------------------------------
     PHONE INPUT
     --------------------------------------------------------- */
  if (phoneField) {
    phoneField.addEventListener("input", function () {
        /*
          Remove everything except:
          numbers
          +
          spaces
          parentheses
          hyphens
        */
      this.value = this.value.replace(
        /[^0-9+\s()-]/g,
        ""
      );
      /*
        + is allowed only at the beginning.
      */
      if (this.value.indexOf("+") > 0) {
        this.value =
          this.value.replace(/\+/g, "");
      }
    });
  }
  /* ---------------------------------------------------------
     FORM SUBMIT
     --------------------------------------------------------- */
  quoteForm.addEventListener(
    "submit",
    function (event) {
      var valid = true;
      /* ---------------- NAME ---------------- */
      if (nameField) {
        var name = nameField.value.trim();
        if (!name) {
          showError(
            nameField,
            messages.nameRequired
          );
          valid = false;
        } else if (!isValidName(name)) {
          showError(
            nameField,
            messages.nameInvalid
          );
          valid = false;
        }
      }
      /* ---------------- COMPANY ---------------- */
      if (companyField) {
        var company =
          companyField.value.trim();
        if (
          company &&
          !isValidCompany(company)
        ) {
          showError(
            companyField,
            messages.companyInvalid
          );
          valid = false;
        }
      }
      /* ---------------- EMAIL ---------------- */
      if (emailField) {
        var email =
          emailField.value.trim();
        if (!email) {
          showError(
            emailField,
            messages.emailRequired
          );
          valid = false;
        } else if (!isValidEmail(email)) {
          showError(
            emailField,
            messages.emailInvalid
          );
          valid = false;
        }
      }
      /* ---------------- PHONE ---------------- */
      if (phoneField) {
        var phone =
          phoneField.value.trim();
        if (!phone) {
          showError(
            phoneField,
            messages.phoneRequired
          );
          valid = false;
        } else if (!isValidPhone(phone)) {
          showError(
            phoneField,
            messages.phoneInvalid
          );
          valid = false;
        }
      }
      /* ---------------- SERVICE ---------------- */
      if (serviceField) {
        if (!serviceField.value) {
          showError(
            serviceField,
            messages.serviceRequired
          );
          valid = false;
        }
      }
      /* ---------------- PROJECT DETAILS ---------------- */
      if (detailsField) {
        var details =
          detailsField.value.trim();
        if (!details) {
          showError(
            detailsField,
            messages.detailsRequired
          );
          valid = false;
        } else if (details.length < 20) {
          showError(
            detailsField,
            messages.detailsShort
          );
          valid = false;
        }
      }
      /* -----------------------------------------------------
        STOP SUBMISSION IF INVALID
         ----------------------------------------------------- */
      if (!valid) {
        event.preventDefault();
        var firstError =
          quoteForm.querySelector(
            ".is-invalid"
          );
        if (firstError) {
          firstError.focus();
          firstError.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }
        return;
      }
      /* -----------------------------------------------------
        REPLY TO CLIENT EMAIL
         ----------------------------------------------------- */
      if (
        emailField &&
        replyToField
      ) {
        replyToField.value =
          emailField.value.trim();
      }
    }
  );
  /* ---------------------------------------------------------
    INITIALIZE FIELD LISTENERS
     --------------------------------------------------------- */
  setFieldListeners();
});