# Smart Meal Discovery — Report-Ready Analytics Evidence and Interpretation

**Evidence cut-off:** 6 December 2026  
**Website analytics window:** 8 November–6 December 2026  
**Instagram evidence:** One promotional post, approximately 20 hours old at the time of the supplied screenshots  
**Property:** Smart Meal Discovery · GA4 Measurement ID `G-DCXP2SM785`  
**Instagram account:** `@smartmeal.discover`

> **Data classification:** GA4 figures and Instagram Insights below are actual platform observations supplied by the student. The sales/order dataset elsewhere in this project remains synthetic. The website's checkout is a demonstration flow, not a real transaction.

## 1. Executive interpretation

The available evidence confirms that the Smart Meal Discovery website was receiving and recording user interactions during the selected testing period, while the Instagram promotional post achieved initial distribution beyond the account's follower base. The GA4 export records 27 page views, 3 meal-filter events, 3 add-to-cart events and 2 checkout-start events. The Instagram post recorded 121 views from 77 viewers, with 75 interactions calculated from the displayed likes, comments, shares, reposts and saves. A high proportion of views (96.7%) came from non-followers.

These results are useful as early-stage prototype and promotional evidence. They are not sufficient to establish product-market fit, representative customer preferences, reliable conversion rates, sustained social growth or commercial viability. The GA4 export is small (the `page_view` row reports 2 users), the Instagram evidence covers one post and a short observation window, and the website has no real orders or payments.

## 2. Website analytics — GA4

### 2.1 Reporting scope and event results

The supplied GA4 Events CSV covers **8 November 2026 to 6 December 2026**. It contains 13 event names and 105 event occurrences in total (sum of the event-count column).

| Event name | Event count | Total users shown for event |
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
| **Total event occurrences** | **105** | — |

The `Total users` column is reported separately for each event. It must not be added across rows because the same person can trigger several event types. The `page_view` row shows 2 users. The export does not provide a separate, deduplicated overall user total in a summary row.

### 2.2 KPI interpretation

- **Page views (27):** The website generated 27 recorded page-view events during the reporting window. Page views are event occurrences, not unique visitors; repeat views are counted.
- **Site page loaded (25):** The custom page-load event was recorded 25 times. Its proximity to the page-view count is a useful implementation check, but the two events should not be assumed to be perfectly equivalent.
- **User engagement (19) and scroll (12):** These show that engagement and scrolling activity was captured. They do not independently establish satisfaction, task completion or meaningful content consumption.
- **Meal filters (3):** The core discovery interaction was used and recorded. Three events are too few to infer the most popular cuisine, budget or dietary preference.
- **Meal detail views (3):** Three `view_item` events were recorded, indicating that meal-detail interactions were captured.
- **Cart additions (3) and cart views (3):** The add-to-cart and cart-view functionality was exercised during testing.
- **Checkout starts (2):** Two `begin_checkout` events were recorded. These represent entry into the prototype's demo checkout, not paid orders.
- **No purchase evidence:** The export contains no `purchase` event and no `demo_order_complete` event. Total revenue is 0 in the supplied export. This is consistent with the project's no-payment demonstration model; it must not be interpreted as failed commercial sales.

### 2.3 Directional event-volume comparison (not conversion rates)

For a simple descriptive view, the event counts can be compared with page-view volume:

| Comparison | Calculation | Result |
|---|---:|---:|
| Meal-filter events / page views | 3 ÷ 27 | 11.1% |
| Meal-detail views / page views | 3 ÷ 27 | 11.1% |
| Add-to-cart events / page views | 3 ÷ 27 | 11.1% |
| Checkout-start events / page views | 2 ÷ 27 | 7.4% |

These are **event-count ratios only**. They are not user conversion rates, session conversion rates or a deduplicated funnel. A single person may generate multiple page views or events, and the export does not show whether each later-stage event followed a distinct earlier-stage event within the same session. The ratios should therefore be used only to describe relative event volume.

## 3. Instagram — actual post Insights

The five supplied screenshots show one promotional post on `@smartmeal.discover`. The post was approximately **20 hours old** when the evidence was captured on 6 December 2026.

### 3.1 Observed post metrics

| Metric | Observed value |
|---|---:|
| Views | 121 |
| Viewers (as labelled in Instagram Insights) | 77 |
| Likes | 17 |
| Comments | 21 |
| Reposts | 0 |
| Shares | 37 |
| Saves | 0 |
| Profile visits | 8 |
| Follows | 0 |
| Views from followers | 3.3% |
| Views from non-followers | 96.7% |
| Views attributed to Stories | 75.2% |
| Views attributed to Feed | 9.9% |
| Views attributed to Profile | 4.1% |

The displayed view-source percentages add to 89.2%; the remaining 10.8% is not identified in the supplied screenshot and is therefore left unclassified.

### 3.2 Interaction analysis

The interaction components visible in the screenshot are 17 likes, 21 comments, 37 shares, 0 reposts and 0 saves. Their sum is:

**17 + 21 + 37 + 0 + 0 = 75 observed interactions (calculated).**

Shares are the largest displayed interaction component (37), followed by comments (21) and likes (17). This is a useful descriptive signal: the post was shared and discussed, not merely liked. However, the screenshot does not show whether the shares led to website visits, sign-ups or orders.

The post had 121 views and 77 viewers. The ratio is approximately **1.57 views per viewer** (121 ÷ 77). This is a simple ratio of the two displayed metrics, not a measure of unique-person frequency beyond Instagram's own definitions.

The post's 96.7% non-follower view share suggests that it was exposed beyond the account's existing follower base. The 8 profile visits show some movement from content viewing to profile inspection, while 0 follows indicate that this snapshot does not show follower acquisition from the post. No saves were recorded. The evidence does not identify the reason for these outcomes.

### 3.3 Discovery sources

Stories accounted for 75.2% of the displayed views, while Feed accounted for 9.9% and Profile for 4.1%. Stories were therefore the largest identified source in this post snapshot. Since 10.8% of view sources are not identified in the screenshot, the report should not describe the listed sources as a complete 100% breakdown.

Instagram's own guidance distinguishes views/impressions from accounts reached: reach is based on unique accounts that saw content, while views or impressions can include repeat exposure. Accordingly, the report retains the exact labels shown in the supplied screenshot ("Views" and "Viewers") rather than relabelling 121 views as reach.

## 4. Cross-channel interpretation

The two datasets answer different questions and should not be combined into a single conversion funnel:

1. **GA4** records activity on the hosted website during a 29-day reporting window.
2. **Instagram Insights** records the performance of one post over approximately its first 20 hours.
3. The supplied evidence does not establish that the Instagram viewers were the same people as the GA4 website users.
4. No UTM or campaign-attribution evidence was supplied to connect Instagram exposure to website sessions.
5. The GA4 export and Instagram snapshot cover different time windows; direct rate comparisons would be misleading.

Taken together, the evidence supports two limited findings: the prototype's principal discovery/cart/checkout events were being recorded, and the Instagram post achieved initial non-follower distribution with visible shares and comments. It does not prove that Instagram generated the recorded website activity.

## 5. Business implications and recommended next steps

### 5.1 Product and UX

- Continue testing the meal discovery path, especially filter submission, meal-detail selection, cart addition and demo-checkout entry.
- Add event parameters that describe selected filter categories and non-identifying meal attributes, so later analysis can examine what users explore. Do not collect names, emails, phone numbers or other personal information in analytics.
- Test the full path with several independent participants and devices. The current two-user page-view evidence is too small for design decisions about customer preferences.
- Validate that the custom `site_page_loaded` event and GA4 `page_view` are both needed and do not create confusing duplicate measurement.

### 5.2 Social media

- Continue publishing a small, consistent set of content formats and record post-level Insights at comparable intervals (for example, 24 hours and 7 days after publication).
- Since Stories were the largest identified source in this snapshot, use Stories as one format to test again, rather than assuming this will generalise to future posts.
- Track profile visits, link clicks and website sessions with a consistent UTM convention where feasible. This would help distinguish content exposure from actual website traffic.
- Review why the post produced no follows or saves only after collecting more posts and comparable observations; the current single-post evidence is insufficient to diagnose the cause.

### 5.3 Business model and commercial validation

- Keep all restaurant names, menu prices, delivery estimates and order scenarios clearly labelled as fictional/illustrative.
- Do not calculate actual revenue, average order value, customer acquisition cost or return on ad spend from the synthetic order dataset.
- A future pilot would need consented real restaurant/menu data, real user research, and a clearly defined transaction or referral model before commercial KPIs can be evaluated.

## 6. Limitations and data-quality notes

1. **Very small website sample:** The `page_view` event row reports 2 users. Results describe prototype testing, not a representative customer population.
2. **Browser tracking restrictions:** Earlier testing identified Brave Shields/ad blocking as a cause of missing GA4 events. Browser-side analytics may not capture every visit.
3. **Event counts are not users or sessions:** Counts can include repeat events. Event-count ratios must not be called conversion rates.
4. **No purchase/revenue evidence:** The export contains no `purchase` or `demo_order_complete` event; total revenue is zero. The website is a simulated checkout experience.
5. **One Instagram post:** The evidence is one post-level snapshot at approximately 20 hours, not an account-wide or long-term trend.
6. **Small Instagram audience sample:** Instagram did not display audience demographic details in the supplied screenshot because fewer than 100 accounts had interacted with the content during the selected period.
7. **No cross-channel attribution:** There is no evidence linking the Instagram viewers to GA4 sessions.
8. **Synthetic sales data:** Sales rows are created for dashboard demonstration and must remain separate from actual platform analytics.

## 7. Suggested report conclusion

The analytics evidence indicates that Smart Meal Discovery progressed beyond a static website into a measurable educational prototype. During 8 November–6 December 2026, GA4 recorded 27 page views and captured key discovery and demo-commerce events, including three meal-filter events, three add-to-cart events and two checkout starts. Instagram's first supplied post snapshot recorded 121 views from 77 viewers, with 75 interactions calculated from the visible interaction components; 96.7% of views came from non-followers. These observations provide early evidence of functional tracking and initial content discovery. However, the small website sample, single-post social snapshot, lack of cross-channel attribution and absence of real transactions prevent conclusions about customer demand, conversion performance or commercial viability. The next stage should focus on structured user testing, consistent social measurement and privacy-conscious analytics instrumentation.

## 8. Source notes

### Student-supplied primary evidence
- GA4 Events CSV: `evidence/GA4_Events_2026-11-08_to_2026-12-06.csv`.
- Instagram post Insights: five screenshots supplied on 6 December 2026; transcribed in `evidence/Instagram_Post_Insights_2026-12-06.md`.

### Metric-definition references
- Google Analytics Help. *Events report*. https://support.google.com/analytics/answer/12926615
- Google Analytics Help. *Understand user metrics*. https://support.google.com/analytics/answer/12253918
- Meta Blueprint. *Instagram Insights: Account & Content Performance*. https://business.facebook.com/business/learn/lessons/instagram-insights-course

**Academic note:** The student should review this analysis, confirm the description of their own testing activity, and adapt the section to the professor's required report format before submission.
