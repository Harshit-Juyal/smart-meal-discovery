# Smart Meal Discovery — AI Reflection and Prompt Evidence Log

**Status:** Working draft as of 6 December 2026. This document distinguishes verbatim available user prompts from later summaries. Do not submit this as a complete record of every prompt until the full chat export has been reviewed.

## 1. Actual/original prompts visible in the working conversation (verbatim)

> "Just keep on doing things from now. Dont wait for approval. Just ask me when you have doubts"

> "cool. Complete the next work"

> "okay do it. Dont ask for approvals. just ask where you are confused"

> "I think instead of connecting to real restaurants, we can create some synthetic ones with direct menus in it"

> "My simulated restaurant ecosystem decisions: Restaurant labelling: transparent Order experience: restaurant Menu variety: mixed Please incorporate these into the revised V1.0 blueprint. Do not start coding yet."

> "Project implementation details: Submission deadline: 2026-12-08 Instagram account: unsure Instagram handle: smartmeal.discover GA4 status: unsure Refine the implementation priorities accordingly. Do not start coding yet."

> "For insta, the account is public but it does not display dashboard or analytics. the google analytics and github screenshots I have shared"

> "yes it was the ad blocker. Now things are working"

These are actual user messages available to the assistant; punctuation and capitalization have been retained. Other prompts may exist in the full conversation history but are not reproduced here without verification.

## 2. AI-generated outputs and their verification status

| Output | Contribution | Evidence/status |
|---|---|---|
| GA4 tracking implementation | Events for filtering, item views, cart and demo checkout | Source: `js/analytics.js`; screenshots verified several events |
| Hosted analytics dashboard | Actual GA4 CSV import, manually supplied actual Instagram Insights, synthetic sales visualisation | Source: `dashboard.html`; committed; live browser regression testing pending |
| Synthetic order data | 60 fictional orders with deterministic generation | `datasets/sales_orders_synthetic.csv`; not actual sales |
| Dataset register | Sources, data classifications, KPI definitions and caveats | `docs/DATASET_AND_KPI_METHOD.md` |
| Academic reporting scaffold | Report structure and evidence checklist | `docs/PROJECT_REPORT_WORKING_DRAFT.md` |

## 3. Limitations observed

1. GA4 tracking was blocked by Brave Shields during initial tests; this is a real limitation of browser-side measurement.
2. GA4 Realtime event counts are not conversion rates or historical performance trends.
3. Instagram Insights requires actual account-level access; the assistant must not fabricate social metrics.
4. GitHub commits and passing checks do not establish that every interaction works in every browser; regression tests are still required.
5. Fictional restaurant listings and orders cannot validate actual customer demand or profitability.
6. AI-assisted code and business assumptions require student review, testing and transparent disclosure.

## 4. Student's own analytical contributions — evidence-based draft

- Chose a Ghaziabad-oriented pilot concept and an educational prototype approach.
- Decided to use transparent fictional restaurants and direct illustrative menus rather than claim live restaurant partnerships.
- Created and managed the public Instagram account `@smartmeal.discover`.
- Set up a separate GA4 property and data stream for the hosted website.
- Tested browsing and simulated checkout, and supplied GA4 Realtime screenshots confirming events.
- Identified browser ad/tracker blocking as a cause of missing GA4 observations.
- Required separation of actual website/social metrics from synthetic sales data.
- Provided professor's deliverable requirements and deadline.

## 5. Student reflection prompts to complete personally before submission

- What did you personally change after reviewing the AI's first implementation?
- Which KPI definition did you challenge or improve, and why?
- What specific browser/GA4 tests did you perform?
- Which insights can you defend using actual data rather than examples?
- What would you implement differently with more time, users and access?

**Academic integrity note:** The AI can prepare a structured draft, but the student's personal reflections should be written or confirmed by the student, not fabricated as first-person experience.
