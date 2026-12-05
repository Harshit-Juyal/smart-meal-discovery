# Smart Meal Discovery — Dataset Register and KPI Methodology

**Prepared:** 6 December 2026. **Project:** Educational MBA food-discovery and analytics prototype. **Pilot concept:** Ghaziabad. **Data policy:** distinguish real analytics, synthetic examples, and proposed targets.

## 1. Data inventory

| Dataset | Classification | Origin | Use | Limitations |
|---|---|---|---|---|
| `datasets/meal_catalog_synthetic.csv` | Synthetic / fictional | Extracted from the project's existing `data.js` | Website content, menu filtering, price/diet comparison | 60 invented meals and 6 invented restaurant brands; delivery times and prices are illustrative |
| `datasets/sales_orders_synthetic.csv` | Synthetic / fictional | Deterministic 60-row scenario generated for `dashboard.html` | Simulated order revenue, average order value, cuisine mix | No real customers, orders, payments, or sales |
| GA4 event export | Actual, when supplied | GA4 property for Smart Meal Discovery, measurement ID `G-DCXP2SM785` | Website usage and funnel activity | Not yet exported into project; browser blocking, sampling/reporting differences, and small sample sizes |
| Instagram Insights | Actual, when supplied | Public Instagram business account `@smartmeal.discover` | Reach and engagement reporting | Not yet provided; requires account access and dated screenshot/export |

No actual GA4 or Instagram CSV is committed in this repository. The dashboard's actual-analytics fields remain empty until user-supplied evidence is loaded.

## 2. Synthetic sales generator (reproducible)

For order index `i = 0..59`:
- Order ID: `SIM-` plus three-digit `i+1`.
- Date: `2026-12-` plus two-digit `1+(i mod 6)`.
- Fictional restaurant: `Fictional Kitchen ` plus `1+(i mod 8)`.
- Cuisine cycle: North Indian, South Indian, Chinese, Italian, Healthy, Street Food.
- Meal cycle: Thali, Dosa, Noodles, Pasta, Salad, Chaat.
- Quantity: `1+(i mod 3)`.
- Unit price (INR): `99 + 35*(i mod 6) + 10*(i mod 4)`.
- Simulated revenue: quantity × unit price.
- Source classification: `SYNTHETIC`.

The generator is implemented in `dashboard.html` and the committed CSV is a reproducible copy of its output. These values do **not** estimate real market demand or forecast actual revenue.

## 3. KPI definitions

| KPI | Formula / definition | Data source | Interpretation caveat |
|---|---|---|---|
| Page views | GA4 `page_view` event count | Actual GA4 | Repeated views by the same user count multiple times |
| Meal filter events | GA4 `meal_filter` event count | Actual GA4 | Not unique users or sessions |
| Meal-detail views | GA4 `view_item` event count | Actual GA4 | Not necessarily distinct meals |
| Cart additions | GA4 `add_to_cart` event count | Actual GA4 | Multiple additions can occur in one session |
| Cart views | GA4 `view_cart` event count | Actual GA4 | Not unique carts |
| Checkout starts | GA4 `begin_checkout` event count | Actual GA4 | Demo checkout, not payment |
| Demo order completions | GA4 `demo_order_complete` event count | Actual GA4 | Educational simulated completion, never actual purchase |
| Instagram reach | Accounts reached for a specified period | Actual Instagram Insights | Period must match comparison window |
| Instagram interactions | Platform-reported content interactions | Actual Instagram Insights | Do not label as reach or impressions |
| Simulated revenue | Sum of `simulated_revenue_inr` | Synthetic sales CSV | No actual monetary transactions |
| Simulated AOV | Simulated revenue / 60 simulated orders | Synthetic sales CSV | Educational illustration only |

**Conversion rate:** Do not divide event counts from Realtime by other event counts and call that a user/session conversion rate. A defensible session funnel requires session-scoped data, a consistent time window, and deduplication/step ordering. The dashboard deliberately does not calculate funnel conversion from event counts alone.

## 4. Evidence already visually verified in chat

The user supplied screenshots of GA4 Realtime showing `page_view`, `site_page_loaded`, `meal_filter`, `view_item`, `add_to_cart`, `view_cart`, and `begin_checkout` activity. These screenshots demonstrate tracking reception, **not** a representative performance dataset. Event totals were short-window snapshots, not historical exports. Browser testing found Brave's ad/tracker blocker prevented some tracking until disabled for testing.

## 5. References and primary artifacts

- Project source code and fictional menu: https://github.com/Harshit-Juyal/smart-meal-discovery
- Hosted product: https://harshit-juyal.github.io/smart-meal-discovery/
- Hosted dashboard: https://harshit-juyal.github.io/smart-meal-discovery/dashboard.html
- Google Analytics documentation: https://support.google.com/analytics/
- Google Analytics event guidance: https://developers.google.com/analytics/devguides/collection/ga4/events
- Instagram Insights product information: https://help.instagram.com/

## 6. Data ethics and boundaries

The restaurant names are fictional and must not be represented as real participating businesses. Prices, menus, delivery times, synthetic sales, and projected business economics must be clearly labelled. Do not send customer names, emails, or payment details to GA4. Website visitors may use tracking blockers. No actual payments, restaurant fulfilment, or delivery occur in the prototype.

## V2 update — 6 December 2026

The site now uses a premium charcoal-and-champagne responsive design, a 60-item fictional catalogue, illustrative externally hosted cuisine photography, search, favorites stored in the browser, recommendation packs (budget, protein, quick, Sunday), a rule-based meal calculator with transparent simulated AI-style explanations, and a fictional coupon savings calculator. Additional interaction event names include `meal_search`, `recommendation_select`, `favorite_add`, `calculator_use`, and `coupon_apply`. These events are implemented but not yet verified in GA4 Realtime. The dashboard's historical GA4 and Instagram fields still require actual exports; no metrics are invented.
