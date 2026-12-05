/* =========================================================
   Repetio Webshop – Einfaches JavaScript (gemockte Prozesse)
   Kein Backend, keine externen Tracker!
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* 1. Gemocktes Cookie-Banner (Aufgabe 5 – Datenschutz) */
  const banner = document.getElementById("cookie-banner");
  const acceptBtn = document.getElementById("cookie-accept");
  const essentialBtn = document.getElementById("cookie-essential");
  const resetCookieLink = document.getElementById("cookie-settings-btn");

  if (banner) {
    const saved = localStorage.getItem("repetio_cookie_choice");
    if (!saved) {
      banner.hidden = false;
    }

    function saveChoice(choice) {
      localStorage.setItem("repetio_cookie_choice", choice);
      banner.hidden = true;
    }

    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        saveChoice("all");
      });
    }
    if (essentialBtn) {
      essentialBtn.addEventListener("click", function () {
        saveChoice("essential");
      });
    }
  }

  if (resetCookieLink && banner) {
    resetCookieLink.addEventListener("click", function () {
      banner.hidden = false;
      const firstBtn = banner.querySelector("button");
      if (firstBtn) firstBtn.focus();
    });
  }

  /* 2. Gemockter Kauf- / Download-Dialog auf der Startseite */
  const orderDialog = document.getElementById("order-dialog");
  const orderTitle = document.getElementById("order-product-name");
  const orderPrice = document.getElementById("order-product-price");
  const orderForm = document.getElementById("order-form");
  const orderResult = document.getElementById("order-result");
  const closeDialogBtn = document.getElementById("close-dialog");

  document.querySelectorAll("[data-buy-product]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!orderDialog) return;
      orderTitle.textContent = btn.getAttribute("data-buy-product");
      orderPrice.textContent = btn.getAttribute("data-buy-price");
      if (orderResult) {
        orderResult.hidden = true;
        orderResult.textContent = "";
      }
      if (orderForm) orderForm.reset();
      orderDialog.showModal();
    });
  });

  if (closeDialogBtn && orderDialog) {
    closeDialogBtn.addEventListener("click", function () {
      orderDialog.close();
    });
  }

  if (orderForm && orderResult) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const emailInput = document.getElementById("order-email");
      if (!emailInput.value.trim() || !emailInput.value.includes("@")) {
        orderResult.className = "status-message status-error";
        orderResult.textContent = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
        orderResult.hidden = false;
        emailInput.focus();
        return;
      }
      orderResult.className = "status-message status-success";
      orderResult.textContent =
        "Vielen Dank! Ihre Bestellung für „" +
        orderTitle.textContent +
        "“ wurde erfolgreich übermittelt. Der Download-Link wird an Ihre E-Mail-Adresse gesendet.";
      orderResult.hidden = false;
      orderResult.focus();
    });
  }

  /* 3. Barrierefreies, gemocktes Kontaktformular (kontakt.html) */
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("contact-name");
      const email = document.getElementById("contact-email");
      const message = document.getElementById("contact-message");

      if (!name.value.trim()) {
        contactStatus.className = "status-message status-error";
        contactStatus.textContent = "Bitte geben Sie Ihren Namen ein.";
        contactStatus.hidden = false;
        name.focus();
        return;
      }
      if (!email.value.trim() || !email.value.includes("@")) {
        contactStatus.className = "status-message status-error";
        contactStatus.textContent = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
        contactStatus.hidden = false;
        email.focus();
        return;
      }
      if (!message.value.trim()) {
        contactStatus.className = "status-message status-error";
        contactStatus.textContent = "Bitte geben Sie eine Nachricht ein.";
        contactStatus.hidden = false;
        message.focus();
        return;
      }

      contactStatus.className = "status-message status-success";
      contactStatus.textContent =
        "Vielen Dank, " +
        name.value.trim() +
        "! Ihre Nachricht wurde erfolgreich übermittelt.";
      contactStatus.hidden = false;
      contactForm.reset();
      contactStatus.focus();
    });
  }
});
