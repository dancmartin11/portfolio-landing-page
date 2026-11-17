// Portfolio interactions — no dependencies.
// The contact form opens a mailto draft. It does not submit to a server
// and must never report that a message was sent.

(function () {
  const CONTACT_EMAIL = "danc.martin11@gmail.com";
  const MAILTO_LIMIT = 1800;

  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".mobile-menu");

  function setMenu(open, returnFocus) {
    if (!toggle || !menu) return;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.textContent = open ? "Close" : "Menu";
    if (!open && returnFocus) toggle.focus();
  }

  if (toggle && menu) {
    menu.hidden = true;
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setMenu(open, !open);
      if (open) {
        const first = menu.querySelector("a");
        if (first) first.focus();
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
        event.stopImmediatePropagation();
      }
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 769px)").matches) {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.textContent = "Menu";
      }
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window) || !reveals.length) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const original = btn.getAttribute("data-label") || btn.textContent;
      btn.setAttribute("data-label", original);
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch (err) {
        btn.textContent = "Copy failed";
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      }
    });
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    const banner = document.querySelector("#form-errors");
    const status = document.querySelector("#contact-status");
    const submit = form.querySelector("[type='submit']");
    const defaultLabel = submit ? submit.textContent : "Open email draft";

    function fieldError(name) {
      return form.querySelector('[data-error-for="' + name + '"]');
    }

    function clearErrors() {
      if (banner) {
        banner.hidden = true;
        banner.innerHTML = "";
      }
      ["name", "email", "inquiry", "message"].forEach((name) => {
        const input = form.elements[name];
        const slot = fieldError(name);
        if (input) {
          input.removeAttribute("aria-invalid");
          input.removeAttribute("aria-describedby");
        }
        if (slot) slot.textContent = "";
      });
    }

    function validate() {
      const errors = {};
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const inquiry = form.elements.inquiry.value;
      const message = form.elements.message.value.trim();

      if (!name) errors.name = "Enter your name.";
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = "Enter a valid email address.";
      }
      if (!inquiry) errors.inquiry = "Select an inquiry type.";
      if (message.length < 10) {
        errors.message = "Add a short message so I know why you are writing.";
      }
      return errors;
    }

    function showErrors(errors) {
      const names = Object.keys(errors);
      names.forEach((name) => {
        const input = form.elements[name];
        const slot = fieldError(name);
        if (slot) {
          slot.id = name + "-error";
          slot.textContent = errors[name];
        }
        if (input) {
          input.setAttribute("aria-invalid", "true");
          if (slot) input.setAttribute("aria-describedby", slot.id);
        }
      });

      if (banner) {
        const list = names
          .map((name) => '<li><a href="#' + name + '">' + errors[name] + "</a></li>")
          .join("");
        banner.innerHTML = "<p><strong>Check the form before continuing.</strong></p><ul>" + list + "</ul>";
        banner.hidden = false;
        banner.focus();
      }
    }

    form.addEventListener("input", (event) => {
      const target = event.target;
      if (!target || !target.name) return;
      target.removeAttribute("aria-invalid");
      const slot = fieldError(target.name);
      if (slot) slot.textContent = "";
      if (banner) {
        banner.hidden = true;
        banner.innerHTML = "";
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();
      if (status) status.hidden = true;

      const errors = validate();
      if (Object.keys(errors).length) {
        showErrors(errors);
        return;
      }

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const company = form.elements.company.value.trim();
      const inquiry = form.elements.inquiry.value;
      let message = form.elements.message.value.trim();

      const subject = "Portfolio inquiry: " + inquiry + ", " + name;
      let body = [
        "Name: " + name,
        "Email: " + email,
        company ? "Company: " + company : null,
        "Inquiry type: " + inquiry,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n");

      let truncated = false;
      const draftUrl =
        "mailto:" +
        CONTACT_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (draftUrl.length > MAILTO_LIMIT) {
        truncated = true;
        const overhead = draftUrl.length - encodeURIComponent(message).length;
        const allowance = Math.max(240, MAILTO_LIMIT - overhead - 80);
        message = message.slice(0, allowance).trim() + "\n\n[Message shortened to fit an email draft.]";
        body = [
          "Name: " + name,
          "Email: " + email,
          company ? "Company: " + company : null,
          "Inquiry type: " + inquiry,
          "",
          message,
        ]
          .filter(Boolean)
          .join("\n");
      }

      const mailto =
        "mailto:" +
        CONTACT_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (submit) {
        submit.disabled = true;
        submit.textContent = "Opening email…";
      }

      window.location.href = mailto;

      if (status) {
        status.hidden = false;
        status.innerHTML = truncated
          ? "<strong>Your email app should open with a shortened draft.</strong> This website did not send the message. Send the draft to reach me, and paste anything that was cut. If no app opens, email " +
            CONTACT_EMAIL +
            " directly."
          : "<strong>Your email app should open with a draft.</strong> This website did not send the message. Send the draft to reach me. If no app opens, email " +
            CONTACT_EMAIL +
            " directly.";
        status.focus();
      }

      window.setTimeout(() => {
        if (submit) {
          submit.disabled = false;
          submit.textContent = defaultLabel;
        }
      }, 900);
    });
  }

  initCasefile();

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  function initCasefile() {
    const root = document.querySelector("[data-casefile]");
    if (!root) return;
    const cases = Array.from(root.querySelectorAll(".case"));
    const rows = Array.from(root.querySelectorAll("[data-case-link]"));
    const list = document.getElementById("case-list");
    const tools = root.querySelector(".case-tools");
    const stepBar = root.querySelector(".case-steps");
    const stepButtons = stepBar ? Array.from(stepBar.querySelectorAll("[data-step]")) : [];
    const filters = Array.from(root.querySelectorAll("[data-filter]"));
    const walkBtn = document.getElementById("case-walk");
    const backBtn = document.getElementById("case-back");
    const engBtn = document.getElementById("case-engineering-toggle");
    const live = root.querySelector(".case-live");
    const mobileQuery = window.matchMedia("(max-width: 768px)");
    const walk = ["arrendamex", "complaints", "lora"];
    const engineeringOpen = new Set();
    let filter = "all";
    let step = "problem";
    let reading = false;

    if (!cases.length || !list) return;
    root.classList.add("is-casefile");
    if (tools) tools.hidden = false;
    if (stepBar) stepBar.hidden = false;
    if (engBtn) engBtn.hidden = false;

    function visibleCases() {
      return cases.filter((item) => {
        if (filter === "all") return true;
        return (item.dataset.cats || "").split(/\s+/).indexOf(filter) !== -1;
      });
    }

    function hashId() {
      return (location.hash || "").replace(/^#/, "");
    }

    function activeId() {
      const visible = visibleCases();
      const hash = hashId();
      if (visible.some((item) => item.id === hash)) return hash;
      return visible.length ? visible[0].id : "";
    }

    function setFilterButtons() {
      filters.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
      });
    }

    function render() {
      const id = activeId();
      const visible = {};
      visibleCases().forEach((item) => {
        visible[item.id] = true;
      });

      rows.forEach((row) => {
        const show = !!visible[row.dataset.caseLink];
        row.hidden = !show;
        const selected = show && row.dataset.caseLink === id;
        row.setAttribute("aria-selected", selected ? "true" : "false");
        row.tabIndex = selected ? 0 : -1;
      });

      cases.forEach((item) => {
        const on = item.id === id;
        item.classList.toggle("is-active", on);
        item.querySelectorAll(".case-block").forEach((block) => {
          const name = block.dataset.step;
          const showBlock = name === "engineering" ? engineeringOpen.has(item.id) : name === step;
          block.classList.toggle("is-on", on && showBlock);
        });
      });

      stepButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.step === step ? "true" : "false");
      });

      if (engBtn) {
        const open = engineeringOpen.has(id);
        const notes = id ? document.getElementById(id + "-engineering") : null;
        if (notes && notes.previousElementSibling !== engBtn) notes.before(engBtn);
        engBtn.setAttribute("aria-expanded", open ? "true" : "false");
        engBtn.setAttribute("aria-controls", id ? id + "-engineering" : "");
        engBtn.textContent = open ? "Hide the engineering" : "Read the engineering";
        engBtn.hidden = !id;
      }

      root.classList.toggle("is-reading", mobileQuery.matches && reading);

      if (live && id) {
        const current = document.getElementById(id);
        const title = current ? current.querySelector("h2") : null;
        const walkIndex = walk.indexOf(id);
        const place = walkIndex === -1 ? "" : " Short walk " + (walkIndex + 1) + " of " + walk.length + ".";
        const stepLabel = step === "built" ? "What I built" : step === "true" ? "What is true" : "Problem";
        live.textContent = (title ? title.textContent : id) + ". " + stepLabel + "." + place;
      }
    }

    function go(id, historyMode) {
      if (!id) return;
      const next = "#" + id;
      if (location.hash !== next) {
        if (historyMode === "replace") history.replaceState({ caseId: id }, "", next);
        else history.pushState({ caseId: id }, "", next);
      }
      // A click or the walk opens the record. Arrow keys and filters stay on the list.
      if (mobileQuery.matches && historyMode === "push") reading = true;
      render();
    }

    rows.forEach((row) => {
      row.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go(row.dataset.caseLink, "push");
        if (mobileQuery.matches) {
          const heading = document.getElementById(row.dataset.caseLink).querySelector("h2");
          if (heading) {
            heading.tabIndex = -1;
            heading.focus();
          }
        }
      });
    });

    list.addEventListener("keydown", (event) => {
      const items = rows.filter((row) => !row.hidden);
      if (!items.length) return;
      let index = items.indexOf(document.activeElement);
      if (index < 0) {
        index = items.findIndex((row) => row.getAttribute("aria-selected") === "true");
      }
      if (event.key === "Enter") {
        event.preventDefault();
        const id = activeId();
        if (!id) return;
        engineeringOpen.add(id);
        if (mobileQuery.matches) reading = true;
        render();
        const notes = document.getElementById(id + "-engineering");
        if (notes) {
          notes.tabIndex = -1;
          notes.focus();
        }
        return;
      }
      let next = index;
      if (event.key === "ArrowDown") next = Math.min(items.length - 1, Math.max(0, index) + 1);
      else if (event.key === "ArrowUp") next = Math.max(0, (index < 0 ? 0 : index) - 1);
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = items.length - 1;
      else return;
      event.preventDefault();
      go(items[next].dataset.caseLink, "move");
      items[next].focus();
    });

    filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        filter = btn.dataset.filter || "all";
        setFilterButtons();
        const visible = visibleCases();
        const hash = hashId();
        if (!visible.some((item) => item.id === hash) && visible[0]) go(visible[0].id, "replace");
        else render();
      });
    });

    stepButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        step = btn.dataset.step;
        render();
      });
    });

    if (walkBtn) {
      walkBtn.addEventListener("click", () => {
        filter = "all";
        setFilterButtons();
        step = "problem";
        const index = walk.indexOf(activeId());
        go(walk[(index + 1) % walk.length], "push");
      });
    }

    if (engBtn) {
      engBtn.addEventListener("click", () => {
        const id = activeId();
        if (!id) return;
        if (engineeringOpen.has(id)) engineeringOpen.delete(id);
        else engineeringOpen.add(id);
        render();
      });
    }

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        reading = false;
        render();
        const selected = rows.find((row) => row.getAttribute("aria-selected") === "true");
        if (selected) selected.focus();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !root.classList.contains("is-casefile")) return;
      const menuButton = document.querySelector(".menu-toggle");
      if (menuButton && menuButton.getAttribute("aria-expanded") === "true") return;
      if (mobileQuery.matches && reading) {
        reading = false;
        render();
        const selected = rows.find((row) => row.getAttribute("aria-selected") === "true");
        if (selected) selected.focus();
        return;
      }
      const id = activeId();
      if (id && engineeringOpen.has(id)) {
        engineeringOpen.delete(id);
        render();
      }
    });

    window.addEventListener("popstate", render);
    if (mobileQuery.matches && cases.some((item) => item.id === hashId())) reading = true;
    render();
  }
})();
