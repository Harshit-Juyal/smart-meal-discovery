# Smart Meal Discovery — MBA Project Report (Working Draft)

**Status:** Source-grounded draft, not yet final 8–30 page submission. **Deadline supplied:** 8 December 2026. **Product:** Smart Meal Discovery. **Location concept:** Ghaziabad, Delhi NCR. **Type:** Hosted educational food-discovery and analytics solution.

## Executive summary

Smart Meal Discovery is a browser-based food-discovery prototype that helps users explore illustrative meals using budget, cuisine, dietary preference and delivery-time filters. It provides a demo cart and simulated checkout, with no real payment or fulfilment. The project combines product design with actual GA4 website activity, actual Instagram Insights when available, and a separate fictional sales scenario. The intended analytical value is to connect customer interaction behaviour with a transparent business-model demonstration while avoiding misleading claims of real sales or restaurant partnerships.

## 1. Business problem and objectives

Food discovery can involve many competing choices. The prototype explores whether a structured filter-first experience can make meal shortlisting more convenient. The academic objective is to design and host a working product, define measurable interactions, demonstrate a basic customer journey, and analyse evidence from website/social channels. Actual user preference, retention and demand claims require further data.

## 2. Product design and functionality

- **Home:** Project introduction and navigation.
- **Discover Meals:** Filter illustrative meals by budget, cuisine, dietary preference and delivery estimate.
- **Meal Details:** View item description, illustrative price and restaurant.
- **Cart:** Add, adjust or remove fictional meals.
- **Demo Checkout:** Complete an educational checkout without real payment.
- **Order Confirmation:** Display locally generated demo order details and an explicit no-payment/no-delivery notice.
- **Analytics Dashboard:** Separate hosted page with GA4 CSV import, manual actual Instagram Insights and synthetic order analytics.

The current source file `data.js` lists 60 fictional meals from four fictional restaurant names. These are not real partner restaurants.

## 3. Business model and pricing strategy

The proposed long-term model is a discovery platform with optional restaurant subscriptions, clearly labelled sponsored placements and analytics services. Proposed plan prices discussed during planning were Starter ₹0, Growth ₹499/month, Professional ₹999/month and Premium ₹1,999/month. These are **hypothetical pricing scenarios**, not validated market rates or actual revenue. The V1 prototype itself has no monetisation or real restaurant onboarding. Future paid features require actual restaurant consent, operating costs and customer research.

## 4. Marketing and social media

Public Instagram handle: `@smartmeal.discover`. Proposed content includes budget-based meal discovery, cuisine comparisons, prototype demonstrations and transparent fictional-menu examples. One supplied post-level Insights snapshot (captured 6 Dec 2026, approximately 20 hours after posting) records 121 views, 77 viewers, 17 likes, 21 comments, 37 shares, 8 profile visits and 0 follows. 96.7% of views were from non-followers. The sum of visible interactions is 75 (calculated). This is one early post snapshot, not account-wide reach or proof of campaign effectiveness.

## 5. Analytics design

GA4 measurement ID: `G-DCXP2SM785`. Tracked or proposed events include `page_view`, `meal_filter`, `select_item`, `view_item`, `add_to_cart`, `view_cart`, `remove_from_cart`, `begin_checkout` and `demo_order_complete`. The user supplied GA4 Realtime screenshots verifying reception of `meal_filter`, `view_item`, `add_to_cart`, `view_cart` and `begin_checkout`. Screenshots represent a short observation window; no historical GA4 export has yet been supplied. Brave's tracking blocker initially interfered with analytics reception.

### KPI interpretation

Use actual GA4 exports to report event counts, users, sessions and trends for an explicit date window. Event counts alone are not session conversion rates. Demo checkout completion is not an actual purchase. For definitions and data classifications, see `docs/DATASET_AND_KPI_METHOD.md`.

## 6. Dataset and dashboard

- **Meal catalogue:** 60 synthetic meal rows in `datasets/meal_catalog_synthetic.csv`, extracted from `data.js`.
- **Simulated orders:** 60 deterministic fictional orders in `datasets/sales_orders_synthetic.csv`.
- **Website analytics:** Actual GA4 export, pending.
- **Instagram analytics:** Actual account Insights, pending.

The dashboard is hosted at `dashboard.html`. It now preloads the supplied, dated GA4 and Instagram evidence snapshot while retaining controls for future CSV/manual refreshes. Synthetic revenue and AOV are illustrative computations, not evidence of product-market fit.

## 7. Proposed analysis and business implications

Once actual data is available, compare page usage, discovery-filter interactions and demo-checkout events for a common reporting period. Examine which filter types appear most often if GA4 event parameters are available in an appropriate export. Compare Instagram reach and interactions over matching dates where possible, but do not imply causality without controlled testing or campaign attribution. Simulated sales mix can demonstrate spreadsheet/dashboard skills but cannot validate customer willingness to pay.

## 8. Limitations, ethics and future scope

Limitations include small and self-tested analytics samples, browser-side tracking blockers, absence of real orders or partnerships, and unvalidated pricing. Future development could add authenticated restaurant accounts, verified menus, structured product analytics, privacy controls, accessibility testing, and controlled user testing. Real transactions would require appropriate operational and regulatory arrangements.

## 9. AI use and original student contribution

See `docs/AI_REFLECTION_AND_PROMPT_LOG.md` for actual visible prompts, AI outputs, observed limitations and evidence-based student contributions. Personal reflection should be reviewed and completed by the student.

## 10. Submission checklist

- [x] Hosted product source and public GitHub Pages URL
- [x] Hosted dashboard source and navigation
- [x] Explicitly synthetic meal and sales CSV datasets
- [x] GA4 event collection observed in Realtime screenshots
- [ ] Historical GA4 export, reporting period and analytical charts
- [ ] Dated actual Instagram Insights and public promotion evidence
- [ ] Final 8–30 page formatted report with screenshots and references
- [ ] Complete original-prompt record and student-confirmed AI reflection
- [ ] 3–7 minute viva/demo presentation
- [ ] Optional teaser

## References

1. Smart Meal Discovery. (2026). *Project repository*. https://github.com/Harshit-Juyal/smart-meal-discovery
2. Google. (n.d.). *Google Analytics Help*. https://support.google.com/analytics/
3. Google. (n.d.). *Measure events with Google Analytics*. https://developers.google.com/analytics/devguides/collection/ga4/events
4. Meta. (n.d.). *Instagram Help Center*. https://help.instagram.com/

**Important:** The detailed report-ready analysis is maintained separately in `docs/REPORT_READY_ANALYTICS_ANALYSIS.md`. Final formatting, screenshots, and presentation layout remain subject to the professor's requirements.

## V2 update — 6 December 2026

The site now uses a premium charcoal-and-champagne responsive design, a 60-item fictional catalogue, illustrative externally hosted cuisine photography, search, favorites stored in the browser, recommendation packs (budget, protein, quick, Sunday), a rule-based meal calculator with transparent simulated AI-style explanations, and a fictional coupon savings calculator. Additional interaction event names include `meal_search`, `recommendation_select`, `favorite_add`, `calculator_use`, and `coupon_apply`. These additional events are implemented but were not present in the supplied historical GA4 export; further live testing is required to verify them. The dashboard now contains the supplied historical GA4 and Instagram snapshot.
