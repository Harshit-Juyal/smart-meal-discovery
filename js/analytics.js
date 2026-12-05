/* Smart Meal Discovery — GA4 tracking
 * Measurement ID: G-DCXP2SM785
 * Educational prototype: checkout and orders are simulated.
 * Never send names, email addresses, phone numbers or other personal details.
 */
(function () {
  "use strict";

  const GA_ID = "G-DCXP2SM785";
  const CART_KEY = "smartMealCart";
  const ORDER_KEY = "smartMealLastOrder";
  const SENT_ORDER_KEY = "smartMealAnalyticsLastOrderSent";

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  tag.onerror = function () {
    console.warn("Smart Meal Discovery: Google Analytics tag could not load.");
  };
  document.head.appendChild(tag);

  function track(eventName, params) {
    const payload = params || {};
    // Bounded, non-identifying browser-local event trail for the partner demo.
    try {
      const key = "smartMealLocalDemoEvents";
      const prior = JSON.parse(localStorage.getItem(key) || "[]");
      const safe = { event: eventName, at: new Date().toISOString() };
      ["item_id", "item_name", "cuisine", "value", "items_count"].forEach(k => { if (payload[k] !== undefined) safe[k] = payload[k]; });
      if (Array.isArray(payload.items)) safe.items = payload.items.map(x => ({ id: x.id, name: x.name, quantity: x.quantity }));
      const events = Array.isArray(prior) ? prior : [];
      events.push(safe);
      localStorage.setItem(key, JSON.stringify(events.slice(-500)));
    } catch (_) { /* Local event storage is optional. */ }
    window.gtag("event", eventName, Object.assign({ send_to: GA_ID }, payload));
  }

  function readStored(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      return value == null ? fallback : value;
    } catch (_) {
      return fallback;
    }
  }

  function readCart() {
    const cart = readStored(CART_KEY, []);
    return Array.isArray(cart) ? cart : [];
  }

  function cartValue(cart) {
    return cart.reduce(function (sum, item) {
      return sum + (Number(item.price) || 0) * (Number(item.quantity) || 0);
    }, 0);
  }

  function currentPage() {
    return location.pathname.split("/").pop() || "index.html";
  }

  function itemNameFromPage() {
    const heading = document.querySelector("#meal-details h1");
    return heading ? heading.textContent.trim() : "Unknown meal";
  }

  document.addEventListener("DOMContentLoaded", function () {
    const page = currentPage();

    // Discovery: record applied filters and the number of matching demo meals.
    const discoveryForm = document.getElementById("discovery-form");
    if (discoveryForm) {
      discoveryForm.addEventListener("submit", function () {
        const resultCount = document.querySelectorAll("#restaurant-results .restaurant-card").length;
        track("meal_filter", {
          budget_limit: Number(document.getElementById("budget")?.value || 0),
          cuisine: document.getElementById("cuisine")?.value || "all",
          dietary_preference: document.getElementById("diet")?.value || "all",
          max_delivery_time: Number(document.getElementById("delivery")?.value || 0),
          result_count: resultCount
        });
      });

      const results = document.getElementById("restaurant-results");
      if (results) {
        results.addEventListener("click", function (event) {
          const link = event.target.closest('a[href*="menu.html?id="]');
          if (!link) return;
          const card = link.closest(".restaurant-card");
          track("select_item", {
            item_list_name: "Meal discovery results",
            item_name: card?.querySelector("h3")?.textContent?.trim() || "Unknown meal"
          });
        });
      }
    }

    // Meal details: a view is recorded after the demo meal content is rendered.
    if (page === "menu.html") {
      const heading = document.querySelector("#meal-details h1");
      if (heading && heading.textContent.trim() !== "Meal not found") {
        track("view_item", {
          item_name: itemNameFromPage(),
          item_id: new URLSearchParams(location.search).get("id") || ""
        });
      }
    }

    // Cart: record the cart contents when the cart page is opened.
    if (page === "cart.html") {
      const cart = readCart();
      track("view_cart", {
        currency: "INR",
        value: cartValue(cart),
        items_count: cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
      });
    }

    // Capture cart actions through delegation because cart controls are rendered dynamically.
    document.addEventListener("click", function (event) {
      const addButton = event.target.closest("#add-to-cart");
      if (addButton) {
        track("add_to_cart", {
          currency: "INR",
          item_name: itemNameFromPage(),
          item_id: new URLSearchParams(location.search).get("id") || ""
        });
      }

      const removeButton = event.target.closest("[data-remove]");
      if (removeButton) {
        const itemId = Number(removeButton.getAttribute("data-remove"));
        const item = readCart().find(function (entry) {
          return Number(entry.id) === itemId;
        });
        track("remove_from_cart", {
          currency: "INR",
          item_name: item?.name || "Unknown meal"
        });
      }
    });

    document.addEventListener("change", function (event) {
      const quantityInput = event.target.closest('input[id^="quantity-"]');
      if (quantityInput) {
        track("update_cart_quantity", {
          quantity: Number(quantityInput.value) || 0
        });
      }
    });

    // Record checkout entry on page load so an immediate demo redirect cannot drop the event.
    if (page === "checkout.html") {
      const cart = readCart();
      if (cart.length > 0) {
        track("begin_checkout", {
          currency: "INR",
          value: cartValue(cart),
          items_count: cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
        });
      }
    }

    // Record demo completion separately from a real purchase.
    if (page === "confirmation.html") {
      const order = readStored(ORDER_KEY, null);
      if (order && order.demoOrderId && Array.isArray(order.items)) {
        const previouslySent = localStorage.getItem(SENT_ORDER_KEY);
        if (previouslySent !== order.demoOrderId) {
          track("demo_order_complete", {
            currency: "INR",
            value: Number(order.subtotal) || 0,
            items_count: order.items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0),
            items: order.items.map(item => ({ id: item.id, name: item.name, quantity: item.quantity })),
            demo_order: true
          });
          localStorage.setItem(SENT_ORDER_KEY, order.demoOrderId);
        }
      }
    }
  });

  window.addEventListener("pageshow", function () {
    track("site_page_loaded", { page_path: location.pathname });
  });
})();
