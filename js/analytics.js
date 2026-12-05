/* Smart Meal Discovery — GA4 tracking
 * Measurement ID: G-DCXP2SM785
 * Prototype analytics only. Never send names, emails or other personal details.
 */
(function () {
  "use strict";
  const GA_ID = "G-DCXP2SM785";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  tag.onerror = function () {
    console.warn("Smart Meal Discovery: Google Analytics tag could not load.");
  };
  document.head.appendChild(tag);

  function track(name, params) {
    window.gtag("event", name, Object.assign({ send_to: GA_ID }, params || {}));
  }

  function readCart() {
    try {
      const value = JSON.parse(localStorage.getItem("smartMealCart") || "[]");
      return Array.isArray(value) ? value : [];
    } catch (_) { return []; }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const page = location.pathname.split("/").pop() || "index.html";

    if (page === "menu.html") {
      const heading = document.querySelector("#meal-details h1");
      if (heading && heading.textContent.trim() !== "Loading your meal...") {
        track("view_item", { item_name: heading.textContent.trim() });
      }
    }

    if (page === "cart.html") {
      const cart = readCart();
      track("view_cart", {
        currency: "INR",
        value: cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0),
        items_count: cart.length
      });
    }

    const discoveryForm = document.getElementById("discovery-form");
    if (discoveryForm) {
      discoveryForm.addEventListener("submit", function () {
        track("meal_filter", {
          budget_limit: Number(document.getElementById("budget")?.value || 0),
          cuisine: document.getElementById("cuisine")?.value || "all",
          dietary_preference: document.getElementById("diet")?.value || "all",
          max_delivery_time: Number(document.getElementById("delivery")?.value || 0)
        });
      });
    }

    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) {
      checkoutForm.addEventListener("submit", function () {
        const cart = readCart();
        const value = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);
        track("begin_checkout", { currency: "INR", value: value, items_count: cart.length });
      });
    }

    const addButton = document.getElementById("add-to-cart");
    if (addButton) {
      addButton.addEventListener("click", function () {
        const name = document.querySelector("#meal-details h1")?.textContent?.trim() || "Unknown meal";
        track("add_to_cart", { item_name: name });
      });
    }
  });

  window.addEventListener("pageshow", function () {
    track("site_page_loaded", { page_path: location.pathname });
  });
})();
