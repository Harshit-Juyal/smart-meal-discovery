/* Smart Meal Discovery — GA4 analytics
 * Measurement ID: G-DCXP2SM785
 * Tracks anonymous prototype interactions only. Do not send names or email addresses.
 */
(function () {
  const GA_ID = "G-DCXP2SM785";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(script);

  function event(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    const page = location.pathname.split("/").pop() || "index.html";
    if (page === "menu.html") {
      const heading = document.querySelector("#meal-details h1");
      if (heading && heading.textContent !== "Loading your meal...") {
        event("view_item", { item_name: heading.textContent.trim() });
      }
    }
    if (page === "cart.html") {
      let cart = [];
      try { cart = JSON.parse(localStorage.getItem("smartMealCart") || "[]"); } catch (_) {}
      event("view_cart", {
        currency: "INR",
        value: Array.isArray(cart) ? cart.reduce((s, x) => s + (Number(x.price) || 0) * (Number(x.quantity) || 0), 0) : 0,
        item_count: Array.isArray(cart) ? cart.length : 0
      });
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target && e.target.id === "discovery-form") {
      event("meal_filter", {
        budget_limit: Number(document.getElementById("budget")?.value || 0),
        cuisine: document.getElementById("cuisine")?.value || "all",
        dietary_preference: document.getElementById("diet")?.value || "all",
        max_delivery_time: Number(document.getElementById("delivery")?.value || 0)
      });
    }
    if (e.target && e.target.id === "checkout-form") {
      let cart = [];
      try { cart = JSON.parse(localStorage.getItem("smartMealCart") || "[]"); } catch (_) {}
      const items = Array.isArray(cart) ? cart : [];
      const total = items.reduce((s, x) => s + (Number(x.price) || 0) * (Number(x.quantity) || 0), 0);
      event("begin_checkout", { currency: "INR", value: total, item_count: items.length });
      event("demo_checkout_complete", { currency: "INR", value: total, item_count: items.length });
    }
  });

  document.addEventListener("click", function (e) {
    const button = e.target && e.target.closest ? e.target.closest("#add-to-cart") : null;
    if (button) {
      const name = document.querySelector("#meal-details h1")?.textContent?.trim() || "Unknown meal";
      event("add_to_cart", { item_name: name });
    }
  });
})();
