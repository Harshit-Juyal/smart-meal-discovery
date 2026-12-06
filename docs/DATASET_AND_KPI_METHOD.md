# Smart Meal Discovery — Dataset Register and KPI Methodology

**Prepared:** 6 December 2026. **Project:** Educational MBA food-discovery and analytics prototype. **Pilot concept:** Ghaziabad. **Data policy:** distinguish real analytics, synthetic examples, and proposed targets.

## 1. Data inventory

| Dataset | Classification | Origin | Use | Limitations |
|---|---|---|---|---|
| `datasets/meal_catalog_synthetic.csv` | Synthetic / fictional | Extracted from the project's existing `data.js` | Website content, menu filtering, price/diet comparison | 60 invented meals and 6 invented restaurant brands; delivery times and prices are illustrative |
| `datasets/sales_orders_synthetic.csv` | Synthetic / fictional | Deterministic 60-row scenario generated for `dashboard.html` | Simulated order revenue, average order value, cuisine mix | No real customers, orders, payments, or sales |
| GA4 event export | Actual | User-supplied GA4 Events CSV for property `G-DCXP2SM785`; reporting period 8 Nov–6 Dec 2026 | Website usage and event-volume analysis | 2 total users in the export; very small controlled-testing sample; browser blocking can affect coverage |
| Instagram post Insights | Actual | Five user-supplied Instagram post Insights screenshots for `@smartmeal.discover`, captured 6 Dec 2026 | Post views, viewers, interactions and profile actions | One post-level snapshot; not account-wide lifetime performance or campaign attribution |

Actual GA4 event evidence and post-level Instagram Insights were supplied on 6 Dec 2026. The dashboard preloads a clearly dated snapshot and retains CSV/manual-entry controls for later refreshes.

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

## 4. Actual evidence received on 6 December 2026

### 4.1 GA4 Events export

- Property: Smart Meal Discovery; Measurement ID `G-DCXP2SM785`.
- Reporting period: 8 November 2026 to 6 December 2026.
- Export columns: Event name, Event count, Total users, Event count per active user, Total revenue.
- 13 event types; 2 total users; 105 total recorded events across the listed event types.

| Event | Count | Total users |
|---|---:|---:|
| `page_view` | 27 | 2 |
| `site_page_loaded` | 25 | 1 |
| `user_engagement` | 19 | 1 |
| `scroll` | 12 | 1 |
| `add_to_cart` | 3 | 1 |
| `form_start` | 3 | 1 |
| `meal_filter` | 3 | 1 |
| `view_cart` | 3 | 1 |
| `view_item` | 3 | 1 |
| `begin_checkout` | 2 | 1 |
| `first_visit` | 2 | 2 |
| `session_start` | 2 | 2 |
| `select_item` | 1 | 1 |

The export contains no `demo_order_complete` event. Therefore, no demo completion count is reported from this historical CSV. Event totals are not unique users, completed purchases or session-level conversion rates.

### 4.2 Instagram post Insights

Snapshot captured 6 December 2026 for the supplied promotional post (post age shown in the screenshot: 20 hours):

| Metric | Observed value |
|---|---:|
| Views | 121 |
| Viewers (Instagram label) | 77 |
| Likes | 17 |
| Comments | 21 |
| Reposts | 0 |
| Shares | 37 |
| Saves | 0 |
| Profile visits | 8 |
| Follows | 0 |
| Views from followers | 3.3% |
| Views from non-followers | 96.7% |
| Views from Stories | 75.2% |
| Views from Feed | 9.9% |
| Views from Profile | 4.1% |

Total observed interactions calculated from the displayed components = 17 likes + 21 comments + 37 shares + 0 reposts + 0 saves = 75. This is a transparent calculation, not a separately displayed platform total. The screenshots are post-level evidence and do not establish account-wide reach or follower growth.

### 4.3 Interpretation

The GA4 export shows that the property received a small amount of real test activity during the selected reporting period. `page_view` was the most frequent event (27), followed by `site_page_loaded` (25) and `user_engagement` (19). Three `add_to_cart` events and two `begin_checkout` events were recorded. Because the export contains only two total users and event counts are not session-deduplicated, these observations are descriptive only.

The Instagram post received 121 views from 77 viewers, with 96.7% of views attributed to non-followers. It recorded 37 shares and 21 comments alongside 17 likes. This indicates discovery beyond the existing follower base in this snapshot, but one post and a short observation window cannot establish sustained growth, virality or campaign effectiveness.

## 5. Evidence already visually verified in chat

The user supplied screenshots of GA4 Realtime showing `page_view`, `site_page_loaded`, `meal_filter`, `view_item`, `add_to_cart`, `view_cart`, and `begin_checkout` activity. These screenshots demonstrate tracking reception, **not** a representative performance dataset. Event totals were short-window snapshots, not historical exports. Browser testing found Brave's ad/tracker blocker prevented some tracking until disabled for testing.

## 6. References and primary artifacts

- Project source code and fictional menu: https://github.com/Harshit-Juyal/smart-meal-discovery
- Hosted product: https://harshit-juyal.github.io/smart-meal-discovery/
- Hosted dashboard: https://harshit-juyal.github.io/smart-meal-discovery/dashboard.html
- Google Analytics documentation: https://support.google.com/analytics/
- Google Analytics event guidance: https://developers.google.com/analytics/devguides/collection/ga4/events
- Instagram Insights product information: https://help.instagram.com/

## 7. Data ethics and boundaries

The restaurant names are fictional and must not be represented as real participating businesses. Prices, menus, delivery times, synthetic sales, and projected business economics must be clearly labelled. Do not send customer names, emails, or payment details to GA4. Website visitors may use tracking blockers. No actual payments, restaurant fulfilment, or delivery occur in the prototype.

## V2 update — 6 December 2026

The site now uses a premium charcoal-and-champagne responsive design, a 60-item fictional catalogue, illustrative externally hosted cuisine photography, search, favorites stored in the browser, recommendation packs (budget, protein, quick, Sunday), a rule-based meal calculator with transparent simulated AI-style explanations, and a fictional coupon savings calculator. Additional interaction event names include `meal_search`, `recommendation_select`, `favorite_add`, `calculator_use`, and `coupon_apply`. These events are implemented but not yet verified in GA4 Realtime. The dashboard's historical GA4 and Instagram fields still require actual exports; no metrics are invented.
