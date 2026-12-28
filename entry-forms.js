(function () {
  const EMAIL_ENDPOINT = "https://api.web3forms.com/submit";
  const ACCESS_KEY = "08d1ef29-cdf7-4c88-85df-bec26b78b429";
  // Paste the deployed Google Apps Script web app URL here to also save entries to Google Sheets.
  const SHEET_ENDPOINT = "https://script.google.com/macros/s/AKfycbyn3W7MvKkTw1nIYkfUYZg2nWvAtuHUimMLQABW_w8P0TkigcXJ5C1RYK6KFBreAF8baw/exec";

  function makeId() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  }

  async function post(url, options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(url, Object.assign({ method: "POST", signal: controller.signal }, options));
      if (!response.ok) throw new Error("Submission failed");
      const result = await response.json();
      if (!result || !(result.success === true || result.success === "true")) throw new Error("Submission failed");
      return result;
    } finally {
      clearTimeout(timer);
    }
  }

  function fields() {
    return '<div class="entry-honeypot" aria-hidden="true"><label>Leave this field empty<input type="text" name="_honey" tabindex="-1" autocomplete="off" data-entry-honey></label></div>';
  }

  // Attach the same submission behaviour to the draw and the book enquiry forms.
  function attach(options) {
    const form = options.form;
    const status = options.status;
    const nameInput = form.elements.namedItem("name");
    const emailInput = form.elements.namedItem("email");
    const newsInput = form.elements.namedItem("updates")
      || (options.optIn === true ? { checked: true, disabled: false } : null);
    const honey = form.querySelector("[data-entry-honey]");
    const button = form.querySelector('button[type="submit"]');
    const originalLabel = button.textContent;
    let sending = false;
    let attempt = null;

    function lock(locked) {
      Array.from(form.elements).forEach((el) => { el.disabled = locked; });
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (sending) return;
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      status.textContent = "";
      if (!name) {
        status.textContent = "Please add your first name.";
        nameInput.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = "Please add a valid email address.";
        emailInput.focus();
        return;
      }
      if (honey && honey.value) {
        status.textContent = "We couldn't send your details. Please refresh the page and try again.";
        return;
      }

      const meta = options.meta();
      if (!attempt) {
        attempt = {
          data: {
            name: name,
            email: email,
            "New Book Updates Opt-In": newsInput.checked ? "Yes" : "No",
            "Puzzle Won": meta.puzzle || "",
            "Source": meta.source,
            "Request": meta.request,
            "Entry ID": makeId()
          },
          emailSent: !EMAIL_ENDPOINT,
          sheetSent: !SHEET_ENDPOINT
        };
      } else if (!attempt.emailSent && (!SHEET_ENDPOINT || !attempt.sheetSent)) {
        // Nothing has been delivered yet, so use any corrections the visitor made.
        attempt.data.name = name;
        attempt.data.email = email;
        attempt.data["New Book Updates Opt-In"] = newsInput.checked ? "Yes" : "No";
      }

      sending = true;
      lock(true);
      form.setAttribute("aria-busy", "true");
      button.textContent = "Sending…";
      status.textContent = "Sending your details…";

      const data = attempt.data;
      const jobs = [];
      if (!attempt.emailSent) {
        const payload = Object.assign({}, data, {
          access_key: ACCESS_KEY,
          subject: meta.subject,
          from_name: "Perfect for Pockets website",
          botcheck: ""
        });
        jobs.push(post(EMAIL_ENDPOINT, {
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        }).then(() => { attempt.emailSent = true; }));
      }
      if (!attempt.sheetSent) {
        jobs.push(post(SHEET_ENDPOINT, {
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(Object.assign({}, data, { _honey: "" })),
          redirect: "follow"
        }).then(() => { attempt.sheetSent = true; }));
      }

      await Promise.allSettled(jobs);
      sending = false;
      form.removeAttribute("aria-busy");
      button.textContent = originalLabel;
      lock(false);

      if (attempt.emailSent && attempt.sheetSent) {
        status.textContent = "";
        const delivered = data;
        attempt = null;
        options.success(delivered);
      } else {
        if ((EMAIL_ENDPOINT && attempt.emailSent) || (EMAIL_ENDPOINT && SHEET_ENDPOINT && attempt.sheetSent)) {
          // Keep the remaining destination consistent with the copy already received.
          [nameInput, emailInput, newsInput].forEach((el) => { el.disabled = true; });
          status.textContent = "Part of your entry was received, but we couldn't finish sending it. Please try again.";
        } else {
          status.textContent = "Sorry, we couldn't send your details. Please check your connection and try again.";
        }
        button.textContent = "Try again";
      }
    });
    return function () { attempt = null; };
  }

  function setupEnquiries() {
    const triggers = Array.from(document.querySelectorAll("[data-enquiry]"));
    if (!triggers.length) return;
    const modal = document.createElement("div");
    modal.className = "draw-modal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="draw-card" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">' +
      '<button class="draw-close" type="button" aria-label="Close">×</button>' +
      '<p class="eyebrow">Perfect for Pockets</p>' +
      '<h2 id="enquiry-title"></h2>' +
      '<p data-enquiry-intro></p>' +
      '<form class="entry-form">' +
      '<label>First name<input name="name" type="text" maxlength="60" autocomplete="given-name" required></label>' +
      '<label>Email<input name="email" type="email" maxlength="120" autocomplete="email" required></label>' +
      '<label class="entry-check"><input name="updates" type="checkbox"><span>Send me updates when new Perfect for Pockets books come out</span></label>' +
      fields() +
      '<button class="btn" type="submit">Send request</button>' +
      '<p class="entry-note">We’ll use your details to respond to your request. We’ll only send new book updates if you tick the box.</p>' +
      '</form>' +
      '<div class="entry-success" hidden tabindex="-1"><h3>Request received</h3><p>Thank you. We’ll be in touch when there’s news.</p><button class="btn" type="button" data-enquiry-close>Continue browsing</button></div>' +
      '<p class="helper entry-status" role="status" aria-live="polite"></p>' +
      '</div>';
    document.body.appendChild(modal);

    const form = modal.querySelector("form");
    const done = modal.querySelector(".entry-success");
    const intro = modal.querySelector("[data-enquiry-intro]");
    const status = modal.querySelector(".entry-status");
    let current = null;
    let opener = null;

    function close() {
      modal.hidden = true;
      if (opener) opener.focus();
    }
    modal.querySelector(".draw-close").addEventListener("click", close);
    modal.querySelector("[data-enquiry-close]").addEventListener("click", close);
    modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") close();
      trapFocus(event, modal);
    });

    const resetEnquiry = attach({
      form: form,
      status: status,
      meta: function () {
        return {
          puzzle: "",
          source: "perfectforpockets.com" + location.pathname,
          request: current.dataset.enquiry,
          subject: current.dataset.enquiry
        };
      },
      success: function () {
        form.hidden = true;
        intro.hidden = true;
        done.hidden = false;
        done.focus();
      }
    });

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const busy = form.getAttribute("aria-busy") === "true";
        const partial = !form.hidden && form.elements.namedItem("name").disabled;
        if (!busy && !partial && (current !== trigger || !done.hidden)) {
          form.reset();
          resetEnquiry();
          form.hidden = false;
          done.hidden = true;
          intro.hidden = false;
          status.textContent = "";
          form.querySelector('button[type="submit"]').textContent = "Send request";
          current = trigger;
          const gift = trigger.dataset.enquiryType === "gift";
          modal.querySelector("#enquiry-title").textContent = gift ? "Register your interest" : "Reserve a backorder copy";
          intro.textContent = gift
            ? "Leave your details and we’ll let you know when gift bundles are ready."
            : "Leave your details to request " + trigger.dataset.enquiryBook + ". We’ll write back when the print run lands.";
        }
        opener = trigger;
        modal.hidden = false;
        if (!form.hidden && !form.elements.namedItem("name").disabled) form.elements.namedItem("name").focus();
        else modal.querySelector(".draw-close").focus();
      });
    });
  }

  function trapFocus(event, modal) {
    if (event.key !== "Tab") return;
    const items = Array.from(modal.querySelectorAll('button, input, a[href], [tabindex="0"]')).filter((el) =>
      !el.disabled && el.tabIndex >= 0 && el.getClientRects().length > 0 && !el.closest(".entry-honeypot"));
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !items.includes(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !items.includes(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  }

  function setupReleaseUpdates() {
    document.querySelectorAll("[data-release-form]").forEach((form) => {
      const section = form.closest(".release-signup");
      const done = section.querySelector("[data-release-success]");
      const status = section.querySelector("[data-release-status]");
      attach({
        form: form,
        status: status,
        optIn: true,
        meta: function () {
          return {
            puzzle: "",
            source: "footer: " + location.pathname,
            request: "New Release Updates Sign-up",
            subject: "New Release Updates Sign-up"
          };
        },
        success: function () {
          form.reset();
          form.hidden = true;
          done.hidden = false;
          done.focus({ preventScroll: true });
        }
      });
    });
  }

  window.PFPEntries = { attach: attach, trapFocus: trapFocus };
  setupEnquiries();
  setupReleaseUpdates();
})();
