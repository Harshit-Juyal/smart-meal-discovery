# Smart Meal Discovery — AI Reflection and Prompt Evidence Log

**Status:** Expanded evidence-based working draft, 6 December 2026. Verbatim excerpts below are drawn from the available conversation. They are a selected prompt log, not a complete chat export. The student must review the first-person contribution and reflection statements before academic submission.

## 1. Actual/original prompts visible in the working conversation (verbatim)

> "Just keep on doing things from now. Dont wait for approval. Just ask me when you have doubts"

> "cool. Complete the next work"

> "okay do it. Dont ask for approvals. just ask where you are confused"

> "I think instead of connecting to real restaurants, we can create some synthetic ones with direct menus in it"

> "My simulated restaurant ecosystem decisions: Restaurant labelling: transparent Order experience: restaurant Menu variety: mixed Please incorporate these into the revised V1.0 blueprint. Do not start coding yet."

> "Project implementation details: Submission deadline: 2026-12-08 Instagram account: unsure Instagram handle: smartmeal.discover GA4 status: unsure Refine the implementation priorities accordingly. Do not start coding yet."

> "For insta, the account is public but it does not display dashboard or analytics. the google analytics and github screenshots I have shared"

> "yes it was the ad blocker. Now things are working"

### Additional verified prompts and feedback from the available conversation

The following excerpts document product decisions, implementation direction, troubleshooting and evidence standards. They are selected verbatim excerpts rather than an exhaustive transcript.

> "Proceed with Smart Meal Discovery V2 using these decisions: Visual style: premium; catalogue: 60 meals; recommendation approach: hybrid; food images: external. Preserve the existing hosted site, GA4 tracking, and transparently fictional restaurant/checkout model. Begin implementation after reviewing the current files."

> "1. Sometimes, there are no options or food recommendations. Inculcate food items for every permutation combination of choices"

> "3. Show day-wise specials instead of just sunday specials. Like today is Sunday but if I open the website on tuesay, it should show tuesday specials."

> "4. Inculcate some topic like \"evening hours\" or \"happy hours\" or \"match-day manias\" in which people would get some discount"

> "5. Add a basic chatbot which can solve basic queries of people related to food. And if people type unnecessary or irrelavent things in it, it should answer \"I can only provide responses to food recommendations and order related queries\"and to access that, make a logo at the bottom right of the screen which would redirect me to the bot (also suggest a name for it) just by clicking it"

> "Your responsibilities:"

The last excerpt is from the longer product handover prompt; the complete handover in the conversation specifies staged implementation, inspecting repository files, retaining GitHub Pages compatibility, protecting working features, testing, and avoiding invented real-world integrations.

> "sorry man, I dont see any changes in the website. Did you even do it?"

> "I can only see 5. Also, its writtten \"**CURATED FOR YOUR CRAVINGS** \" not \"**Cravings, curated. Choices, elevated.** \""

> "Yeah, when i open the github link in incognito, its working"

> "yes. First merge then verify for depployment"

> "bro I will tell u the requirements of report formatting and ppt dont worry."

> "You'll not make the report without asking me. I need to tell you the formatting part before doing anything. Clear?"

> "bro where to put all of this? I thought you would directly create a reel"

> "ok cool. I did not post it, it was the worst reel I saw ever. No need to create another one."

These excerpts are valuable because they record not just successful AI outputs but user-led quality control, correction of implementation/deployment problems, and rejection of an unsuitable AI-produced marketing asset.

These are actual user messages available to the assistant; punctuation and capitalization have been retained. Other prompts may exist in the full conversation history but are not reproduced here without verification.

## 2. AI-generated outputs and their verification status

| Output | Contribution | Evidence/status |
|---|---|---|
| GA4 tracking implementation | Events for filtering, item views, cart and demo checkout | Source: `js/analytics.js`; screenshots verified several events |
| Hosted analytics dashboard | Actual GA4 CSV import, manually supplied actual Instagram Insights, synthetic sales visualisation | Source: `dashboard.html`; committed; live browser regression testing pending |
| Synthetic order data | 60 fictional orders with deterministic generation | `datasets/sales_orders_synthetic.csv`; not actual sales |
| Dataset register | Sources, data classifications, KPI definitions and caveats | `docs/DATASET_AND_KPI_METHOD.md` |
| Academic reporting scaffold | Report structure and evidence checklist | `docs/PROJECT_REPORT_WORKING_DRAFT.md`; not a final report |
| Product V2 and staged enhancements | Premium catalogue, matching improvements, daily specials, planner, group dining, demo commerce and accessibility/privacy features | Hosted repository implementation; browser/device QA not comprehensively proven by repository checks alone |
| Analytics evidence interpretation | Descriptive GA4 and Instagram analysis, explicitly separate from synthetic sales | `docs/REPORT_READY_ANALYTICS_ANALYSIS.md` and evidence files; counts must be cross-checked against originals |
| Promotional reel attempt | AI food imagery, editing and an exported reel | Student rejected the reel and did not publish it; not evidence of successful promotion |

## 3. Limitations observed

1. GA4 tracking was blocked by Brave Shields during initial tests; this is a real limitation of browser-side measurement.
2. GA4 Realtime event counts are not conversion rates or historical performance trends.
3. Instagram Insights requires actual account-level access; the assistant must not fabricate social metrics.
4. GitHub commits and passing checks do not establish that every interaction works in every browser; regression tests are still required.
5. Fictional restaurant listings and orders cannot validate actual customer demand or profitability.
6. AI-assisted code and business assumptions require student review, testing and transparent disclosure.
7. Repeated rapid GitHub commits can supersede/cancel older Pages deployment runs; the latest successful run is the relevant deployment signal.
8. A visually attractive AI-generated marketing concept does not necessarily meet the student's creative expectations. The rejected reel must not be counted as a published campaign.
9. AI-generated text may omit newly implemented features or describe older catalogue sizes. Reconcile final documents with the current code before submission.
10. GA4's historical export is a small sample of testing activity, not evidence of sales or statistically meaningful user conversion; Instagram screenshots reflect a limited post-level observation window.

## 4. Student's own analytical contributions — evidence-based draft

- Chose a Ghaziabad-oriented pilot concept and an educational prototype approach.
- Decided to use transparent fictional restaurants and direct illustrative menus rather than claim live restaurant partnerships.
- Created and managed the public Instagram account `@smartmeal.discover`.
- Set up a separate GA4 property and data stream for the hosted website.
- Tested browsing and simulated checkout, and supplied GA4 Realtime screenshots confirming events.
- Identified browser ad/tracker blocking as a cause of missing GA4 observations.
- Required separation of actual website/social metrics from synthetic sales data.
- Provided professor's deliverable requirements and deadline.

## 5. Verified analytics evidence available for academic discussion

- GA4 Events CSV: 8 November–6 December 2026; 27 `page_view` events, 3 `meal_filter`, 3 `add_to_cart`, 2 `begin_checkout`; only two total users reported. These are event occurrences, not distinct customers or purchases.
- Instagram post Insights snapshot: 121 views, 77 viewers, 17 likes, 21 comments, 37 shares, 8 profile visits; 96.7% of views attributed to non-followers. One post snapshot does not establish sustained marketing performance.
- Synthetic sales: 60 fictional orders; explicitly illustrative and unrelated to actual checkout transactions.
- Source records: `evidence/GA4_Events_2026-11-08_to_2026-12-06.csv`, `evidence/Instagram_Post_Insights_2026-12-06.md`, `docs/DATASET_AND_KPI_METHOD.md`.

## 6. Student reflection prompts to complete personally before submission

- What did you personally change after reviewing the AI's first implementation?
- Which KPI definition did you challenge or improve, and why?
- What specific browser/GA4 tests did you perform?
- Which insights can you defend using actual data rather than examples?
- What would you implement differently with more time, users and access?

## 7. AI contribution versus student contribution

| Activity | AI-assisted role | Documented student role |
|---|---|---|
| Product concept and positioning | Ideation, roadmap and feature recommendations | Selected premium direction, 60 meals, hybrid recommendations and fictional restaurant model |
| Website implementation | Suggested and edited code through GitHub integration | Specified product requirements, reviewed live deployment and reported mismatches |
| Analytics instrumentation | Assisted GA4 event tracking and dashboard setup | Created GA4 property, tested website, supplied screenshots and exports |
| Social promotion | Suggested posts, captions and reel concept | Created the Instagram account, supplied Insights and rejected an unsuitable reel |
| Analytics interpretation | Calculated and drafted descriptive findings | Supplied actual evidence and required separation from synthetic sales |
| Academic documentation | Drafted methodology and reflection structure | Set assignment constraints and reserved approval of report/PPT formatting |

The table distinguishes documented actions; it does not claim the student manually wrote all code or independently collected unavailable datasets.

**Academic integrity note:** The AI can prepare a structured draft, but the student's personal reflections should be written or confirmed by the student, not fabricated as first-person experience.
