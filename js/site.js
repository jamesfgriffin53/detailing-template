/* Blackline Detailing template — interactions (mobile menu, quote form) */
(function () {
  var toggle = document.querySelector(".menu-toggle");
  var drawer = document.getElementById("mobile-drawer");
  if (toggle && drawer) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setOpen(false);
    });
  }

  // Quote form: built-in demo confirmation, optional GoHighLevel inbound webhook.
  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector("[name=company_website]").value) return; // honeypot
      if (!form.reportValidity()) return;
      var data = {};
      new FormData(form).forEach(function (v, k) {
        if (k === "company_website") return;
        if (k === "services") { (data.services = data.services || []).push(v); }
        else data[k] = v;
      });
      data.services = (data.services || []).join(", ");
      data.source = location.href;
      var webhook = form.getAttribute("data-webhook");
      var done = function () {
        form.querySelector(".form-fields").style.display = "none";
        var ok = form.querySelector(".form-success");
        ok.classList.add("show");
        ok.setAttribute("tabindex", "-1");
        ok.focus();
      };
      if (webhook) {
        fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }).then(done).catch(done);
      } else {
        done();
      }
    });
  }
  // Mobile sticky bar: on the homepage, keep it hidden while the hero is on screen so it doesn't crowd the hero buttons.
  var bar = document.querySelector(".mobile-bar");
  var hero = document.querySelector(".hero");
  if (bar && hero && document.body.classList.contains("home")) {
    var updateBar = function () {
      var past = hero.getBoundingClientRect().bottom <= window.innerHeight * 0.6;
      bar.classList.toggle("bar-shown", past);
      bar.setAttribute("aria-hidden", String(!past));
    };
    updateBar();
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar);
  }

})();
