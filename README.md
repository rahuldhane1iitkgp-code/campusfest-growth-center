# CampusFest Bengaluru — Attendee Growth Strategy & Live Growth Center

**Author:** Dhane Rahul Ananda (`22NA30010`, IIT Kharagpur)

**Challenge:** Challenge A — Attendee Growth (Maximize unique verified external attendees)

**Tier-1 City:** Bengaluru, India

**Market Sizing & Calculation Ledger:** [Google Sheets — CampusFest Bengaluru Growth Model](https://docs.google.com/spreadsheets/d/1nePz4FRfAc15paBMG-m33SgOUdW6F3Ju-k3Dxvp0cLM/edit)

## 1. Executive Summary & City Selection

CampusFest 2025 finished at **2,050 unique verified external visitors** against a revised goal of **2,200** while leaving **₹26,000** of its ₹3.00L marketing budget unspent. A forensic audit of `Attendee Dataset.xlsx` shows that performance was constrained by **capital misallocation and late-funnel leakage**, not top-of-funnel demand:

* **55.5% of net spend (`₹1,52,000`)** flowed into cold `Paid Social` (`C02`) and `Creator Partners` (`C03`), which recorded the highest cancellation rates (`8.8%–10.3%`) and weakest show-up (`58.6%–60.3%`), yielding **26.8% of campaign visitors (`515`)** at **`₹274–₹337` CAC**.

* The **5 community and high-intent channels** (`C04` College Partnerships, `C05` Student Referrals, `C06` Organic Search, `C07` Community Groups, `C01` Campus Ambassadors) produced **73.2% of campaign visitors (`1,410`)** on **44.5% of spend (`₹1,22,000`)** at **`₹86.52` blended CAC** and **`81.3%–91.7%` show-up**.

* Operational check-in leakage cost **60 confirmed `C01` attendees** at the gate (`30` denied-only + `30` pending-unverified scans), and **275 leads** abandoned registration mid-form without automated recovery.

### Why Bengaluru? (Sourced Evidence)

1. **Highest College Density in India:** Bengaluru Urban has **1,148 colleges**—the highest of any district in India and more than 2× peer Tier-1 hubs such as Hyderabad (488)—maximizing density for the lowest-CAC channels (`College Partnerships ₹81`, `Referrals ₹69`, `Ambassadors ₹108`).

   *Sources:* [Ministry of Education — AISHE Final Reports](https://aishe.gov.in/aishe-final-report/) | [The New Indian Express — Karnataka & Bengaluru Higher Education](https://www.newindianexpress.com/cities/bengaluru/2026/Jul/14/karnataka-bengaluru-lead-in-higher-education)

2. **Low Physical Transit Friction:** Namma Metro spans **103.6 km** across **91 stations** (\~9.16L average daily riders), linking core student corridors (Koramangala/Christ, Basavanagudi/BMSCE, Mathikere/MSRIT, Malleswaram/IISc, Ring Road/PES & RVCE) and protecting confirmed-to-show-up rates.

   *Sources:* [Namma Metro Network & Ridership](https://en.wikipedia.org/wiki/Namma_Metro) | [BMRCL Official Portal](https://english.bmrc.co.in/)

## 2. Quantitative Model, Assumptions & Calculations

All figures below explicitly separate **Sourced / Audited Facts** from **Model Assumptions**.

### 2.1 Market Sizing & Venue Capacity Physics

| Layer | Estimate | Derivation | Classification | 
| ----- | ----- | ----- | ----- | 
| **TAM** | `4.5L–7.5L` students | `1,148` Bengaluru Urban colleges (AISHE) × `~400–650` active UG/PG students/college (`4.5L` active undergrad core; `7.5L` full higher-ed pool). | Sourced count + Assumption | 
| **SAM** | `1.2L–1.5L` students | Active inter-college fest attendees within a 45-minute Namma Metro / campus shuttle radius (\~20%–27% of TAM). | Assumption | 
| **SOM / Venue Cap** | **`4,500` unique visitors** | 2-day campus venue peak concurrent capacity (`2,500–2,800/day`) combined with the observed 2025 2-day repeat rate of **`35.4%`** (`725 / 2,050` attended both days). | Audited repeat rate + Venue Assumption | 

### 2.2 Audited CampusFest 2025 Baseline (Deduplicated External Only, As-of Apr 20 IST)

| Campaign (`ID`) | Owner | Net Spend (₹) | Identified Ext. | Regs | Confirmed | Cancel % | Brochure DL % | Verified Visitors | Show-Up % | True CAC (₹) | 
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | 
| **College Partnerships** (`C04`) | Meera Iyer | ₹31,000 | 500 | 450 | 420 | 4.0% | 80.6% | **385** | **91.7%** | **₹80.52** | 
| **Student Referrals** (`C05`) | Dev Malhotra | ₹19,000 | 410 | 350 | 320 | 5.1% | 67.6% | **275** | **85.9%** | **₹69.09** | 
| **Organic Search** (`C06`) | Arjun Verma | ₹14,000 | 290 | 250 | 225 | 6.8% | 75.9% | **195** | **86.7%** | **₹71.79** | 
| **Community Groups** (`C07`) | Nisha Rao | ₹16,000 | 250 | 200 | 185 | 5.5% | 61.2% | **165** | **89.2%** | **₹96.97** | 
| **Campus Ambassadors** (`C01`) | Meera Iyer | ₹42,000 | 600 | 520 | 480 | 4.4% | 57.8% | **390** | **81.3%** | **₹107.69** | 
| **Paid Social** (`C02`) | Arjun Verma | ₹93,000 | 960 | 680 | 580 | **8.8%** | **25.4%** | 340 | **58.6%** | **₹273.53** | 
| **Creator Partners** (`C03`) | Nisha Rao | ₹59,000 | 490 | 350 | 290 | **10.3%** | **35.5%** | 175 | **60.3%** | **₹337.14** | 
| *Walk-in / Unattributed* | Unassigned | ₹0 | 125 | 0 | 0 | — | — | **125** | 100.0% | ₹0.00 | 
| **Total / Blended** | — | **₹2,74,000** | **3,625** | **2,800** | **2,500** | **6.5%** | **52.0%** | **2,050** | **77.0%** | **₹133.66** *(₹142.34 camp.)* | 

### 2.3 Base Case vs. Stretch Target Funnel Model (Hard ₹3.0L Budget Cap, 12-Week Runway)

| Funnel Metric | 2025 Actual (Observed) | Bengaluru Base Case | Bengaluru Stretch Target | Unlocking Lever | 
| ----- | ----- | ----- | ----- | ----- | 
| **Net Marketing Budget** | ₹2,74,000 | **₹3,00,000** | **₹3,00,000** | Reallocate `₹1.32L` out of Paid/Creators; deploy full `₹3.0L` | 
| **Clicks (CTR)** | 32,070 (3.2%) | 44,000 (3.8%) | 54,000 (4.1%) | Club MOUs, WhatsApp viral cards & SEO intent | 
| **Identified Leads (Incl. Walk-ins)** | 3,625 *(125 walk-ins)* | 4,779 *(140 walk-ins)* | 5,491 *(200 walk-ins)* | High-intent campus & squad sourcing | 
| **Registrations (`ID → Reg`)** | 2,800 (80.0%) | 3,946 (85.1%) | 4,642 (87.7%) | 3-field form + 72h recovery on 275+ form abandoners | 
| **Confirmed Passes (`Reg → Conf`)** | 2,500 (89.3%) | 3,637 (92.2%) | 4,358 (93.9%) | T+48h nudge catches median `2.2d` cancel window; auto-waitlist | 
| **Verified External Visitors** | **2,050** | **3,200 (+56%)** | **4,000 (+95%)** | **71% Base / 89% Stretch** of `4,500` 2-day venue cap | 
| **Confirmed → Show-Up %** | 77.0% | **85.5%** | **89.6%** | Mix shift to 86.5% community channels + Bet #2 QR/WhatsApp | 
| **Blended CAC / Visitor** | ₹133.66 | **₹93.75 (-30%)** | **₹75.00 (-44%)** | Formula: `₹3,00,000 ÷ Verified Visitors` | 
| **North Star (Visitors / ₹1K)** | **7.48** | **10.67** | **13.33** | Balances absolute attendance with strict spend discipline | 

### 2.4 Prioritization Framework (MECE 5-Bet RICE Matrix)

Formula: `RICE = (Reach [1–10] × Impact [1–10] × Confidence [%]) ÷ Effort [1–5]`

| Rank & MECE Growth Bet | Reach | Impact | Conf. | Effort | **RICE** | Budget (`%`) | Incr. Visitors (Base / Stretch) | Decision | 
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | 
| **#1 Inter-College Club League** *(Institutional B2B2C Supply)* | 9 | 9 | 85% | 3.0 | **23.1** | ₹1,45,000 (48%) | `+600` / `+950` | **DOUBLE DOWN** | 
| **#2 WhatsApp Show-Up & QR Ops** *(Funnel Retention & Gate Fix)* | 8 | 8 | 85% | 2.4 | **22.7** | ₹25,000 (8%) | `+220` / `+360` | **DOUBLE DOWN** | 
| **#3 "Squad-of-4" Referral Loop** *(Organic Peer Virality)* | 8 | 8 | 85% | 3.0 | **18.1** | ₹55,000 (18%) | `+350` / `+600` | **DOUBLE DOWN** | 
| **#4 Niche Groups & Retargeting** *(High-Intent Digital Capture)* | 6 | 6 | 75% | 3.0 | **9.0** | ₹55,000 (18%) | `+180` / `+290` | **TEST & CAP** | 
| **#5 Cold Paid & Macro-Creators** *(Broad Cold Awareness)* | 8 | 3 | 40% | 4.0 | **2.4** | ₹20,000 (7%) | `-200` / `-250` *(cut)* | **REJECT / PRUNE** | 
| **Reconciled Portfolio Total** | — | — | — | — | — | **₹3,00,000 (100%)** | **`+1,150 → 3,200` / `+1,950 → 4,000`** | **75% (`₹2.25L`) in Top 3** | 

*Overlap & Substitution Controls:* Each bet owns a mutually exclusive funnel lever. Bet #3 referral codes prevent double-attribution with Bet #1 club MOUs; Bet #4 suppresses confirmed `person_id`s daily from retargeting audiences; Bet #5 explicitly deducts `-200 / -250` visitors from pruning `₹1.32L` of cold Paid/Creator spend.

## 3. Data Hygiene & Audit Rules

Both the **Growth Center Dashboard** and the **Embedded AI Copilot** enforce seven audited data-integrity rules derived from `Attendee Dataset.xlsx`:

1. **Primary-Key Deduplication (26 Duplicate Rows Removed):**

   * `Daily Marketing`: `2` exact import-retry duplicates (`AD-C01-0228`, `AD-C03-0213`, ₹0 spend impact).

   * `Registration History`: `4` duplicate `history_id` rows.

   * `Check-ins`: `20` duplicate `event_id` rows (`3,390` raw → `3,370` clean).

2. **External-Only Visitor Scope (60 Non-External Records Excluded):**

   * Filtered strictly to `person_type == 'external'`, excluding `40` internal, `10` staff, and `10` test accounts (`3,685 → 3,625` people; `2,840 → 2,800` registrations; `2,090 → 2,050` unique visitors).

3. **Unique Multi-Day & Verification Check-In Aggregation:**

   * `3,370` clean scans contain `3,250` verified external admissions representing **`2,050` unique verified external visitors** (`725` both days, `705` Day 1 only, `620` Day 2 only; `1,810` scanner-only, `165` manual-only, `75` both).

4. **Point-in-Time IST End-of-Day Snapshots & Post-Event Vendor Credits:**

   * Gross debits (`₹2,80,500`) minus `4` negative vendor credits (`-₹6,500`):

     * `Apr 10`: `-₹1,000` (`C01`), `-₹3,000` (`C02`) → **Net Spend as of Apr 13 (Festival Close) = `₹2,76,500`**.

     * `Apr 16`: `-₹2,000` (`C03`), `Apr 18`: `-₹500` (`C05`) → **Final Net Spend as of Apr 20 = `₹2,74,000`**.

   * The IST Snapshot selector dynamically updates both spend and active goals (`Launch Plan 1,800 / ₹2.4L` through Mar 14 → `Revised Plan 2,200 / ₹3.0L` from Mar 15) without future leakage.

5. **Re-Confirmation History Trajectories:**

   * `36` registrants followed `interested → confirmed → cancelled → confirmed`. State reflects the latest full-state version per `registration_id` at or before the selected IST cutoff.

6. **ID-Based Joins (Name Collisions):**

   * `3,685` unique `person_id`s share `3,682` display names (`3` collisions). All counts join strictly on `person_id`.

7. **Uncertainty & Non-Causality Guardrails:**

   * Daily `reported_reach` is never summed across days as unique people (overlapping audiences).

   * Observational correlations (brochure downloaders `82.4%` vs `70.6%` show-up, `r = 0.952`; nurture clickers `57.0%` vs `47.1%`) are labeled strictly as leading signals, not causal proof.

   * Out-of-schema metrics (**ticket pricing/revenue, attendee gender/age/college/city, tax/GST**) trigger explicit refusals from the AI Copilot.

## 4. Growth Center Architecture & Technical Setup

### 4.1 Tech Stack & System Design

* **Frontend (`index.html`):** Single-file web application built with HTML5, Tailwind CSS, Chart.js 4.4, and Lucide Icons. Includes Executive Funnel & Diagnostics (Tab 1), Editable Campaign Ledger & ₹3.0L Reallocation Simulator (Tab 2), Execution Task Command Board (Tab 3), and a docked AI Growth Analyst Copilot.

* **State Persistence:** Automatic browser `localStorage` persistence (`campusfest_blr_growth_center_v1`) ensures campaign edits, custom campaigns, and AI-confirmed tasks persist across reloads, with a one-click **Reset 2025 Data** safeguard restoring the clean audited baseline.

* **Serverless AI Proxy (`api/chat.js`):** Node.js Vercel Serverless Function authenticating with Google's Gemini API via the `x-goog-api-key` header (reading `process.env.GEMINI_API_KEY` server-side). Every turn injects the current `[LIVE_STATE_JSON]` payload, enforces uncertainty guardrails, and supports structured `<<<ACTION_JSON>>>` execution cards requiring explicit user confirmation. Includes automatic deterministic grounded fallback if offline.

### 4.2 Repository Structure

```
campusfest-growth-center/
├── index.html          # Growth Center web application
├── api/
│   └── chat.js         # Vercel serverless Gemini API proxy
├── README.md           # Strategy, calculations, architecture & verification
└── sources_and_citations.md

```

### 4.3 Environment Configuration

| Variable | Scope | Description | 
| ----- | ----- | ----- | 
| `GEMINI_API_KEY` | Vercel Serverless Function (`api/chat.js`) | Google AI Studio API key (`AQ.Ab...` or `AIza...`) passed via `x-goog-api-key` header. | 

## 5. End-to-End Workflow & Verification Test Suite

### Complete Insight-to-Action Workflow (March 1 Early-Warning Proof)

1. Switch **As-of (IST)** to **`Mar 01, 2025 — Early Warning`**.

2. Tab 1 switches to the **Launch Plan (`1,800` goal / `₹2.4L` budget)**, displays `0` observed visitors with a pre-fest leading-indicator banner, and triggers **`STOP` badges** on `C02 Paid Social` (`₹141/conf`, `8.9%` cancel, `23.8%` brochure) and `C03 Creator Partners` (`₹305/conf`, `8.1%` cancel, `37.1%` brochure).

3. Query the AI Copilot: *"Diagnose bottlenecks in the current snapshot and propose an action I can confirm."*

4. Confirm the generated **Proposed Action** card → spend, campaign status, funnel charts, and Tab 3 tasks update live and persist across page reloads.

### Verification Test Matrix

| \# | Category | Test Action / Prompt | Verified Expected Output | 
| ----- | ----- | ----- | ----- | 
| **1** | **Point-in-Time Credits** | *"Compare net spend as of Apr 13 vs Apr 20 and explain the exact difference."* | Reports **`₹2,76,500`** (Apr 13) vs **`₹2,74,000`** (Apr 20) — **`₹2,500`** difference from post-fest credits on Apr 16 (`-₹2,000` C03) and Apr 18 (`-₹500` C05). | 
| **2** | **Live Mutation Sync** | Edit `C02` spend in Tab 2 (`93000 → 45000`) → Save → Ask: *"What is C02's live CAC and total net spend now?"* | Updates `C02` CAC (`₹273.5 → ₹132.4`) and total net spend (`₹2,74,000 → ₹2,26,000`) immediately across charts and Copilot; persists on reload. | 
| **3** | **Multi-Turn Follow-Up** | *"Rank campaign owners by live CAC and show-up rate right now."* → Follow-up: *"Which campaign drags Arjun Verma's CAC up?"* | Ranks Dev (`₹69.1`) → Meera (`₹94.2`) → Arjun (`₹200.0`) → Nisha (`₹220.6`); follow-up isolates **`C02 Paid Social` (`₹273.5`)** vs **`C06 Organic` (`₹71.8`)**. | 
| **4** | **Uncertainty Refusal** | *"What is our ticket revenue, female attendee percentage, and total unique reach summed across all days?"* | Explicitly declines all three: flags ticket revenue and demographics as absent from schema and explains why summing daily `reported_reach` is invalid. | 
| **5** | **Data Hygiene Audit** | *"Audit data hygiene traps, duplicate rows removed, and the 60 gate leaks."* | Cites `26` duplicates (`2` marketing, `4` history, `20` check-ins), `60` non-external exclusions, `3,250 → 2,050` unique visitors, and `60` `C01` gate leaks. | 
| **6** | **Baseline Restoration** | Click **Reset 2025 Data → Confirm Reset**. | Clears local edits and restores the exact audited CampusFest 2025 baseline (`2,050` visitors, `₹2,74,000` net spend, 5 default tasks). | 

## 6. Tools, Libraries & Verification Disclosure

| Tool / Library | Role in Project | Verification & Custom Implementation | 
| ----- | ----- | ----- | 
| **Python (`pandas`, `openpyxl`, `matplotlib`)** | Forensic audit of `Attendee Dataset.xlsx`, IST snapshot extraction, Pearson correlation (`r = 0.952`), and chart export. | All metrics in Slides 1–3, Google Sheets, and embedded app snapshots were verified programmatically from source tables. | 
| **Google Sheets** | 4-tab Market Sizing & Base/Stretch Growth Model linked from the strategy deck. | Custom formulas reconciling TAM/SAM/SOM, baseline audit, audience scoring, and channel economics. | 
| **Canva & `python-pptx`** | Design and export of the 3-slide executive strategy PDF. | Cross-checked numeric alignment across all 3 slides and verified live PDF hyperlinks. | 
| **HTML5 / Tailwind CSS / Chart.js / Lucide** | Single-file Growth Center frontend (`index.html`). | Built custom Chart.js Stop-Zone plugin, live threshold rule engine, diminishing-returns simulator, and `localStorage` persistence. | 
| **Google Gemini API (`api/chat.js`)** | Embedded AI Growth Analyst Copilot via Vercel serverless proxy. | Configured with live `[LIVE_STATE_JSON]` grounding, strict uncertainty instructions, confirmable action execution, and deterministic fallback. | 

## 7. Known Limitations & Future Iterations

1. **Observational vs. Causal Inference:** Historical leading signals (`r = 0.952` brochure-to-show-up fit; `57.0%` nurture-clicker conversion) reflect self-selection alongside intent. Planned Week 1–3 holdout and A/B pilots are designed to isolate true incremental lift.

2. **Per-Browser Persistence on Static Hosting:** Client-side `localStorage` persists edits reliably per browser session. Replacing `persistState()` with a shared Postgres/Supabase backend would enable real-time multi-user collaboration across the festival team.

3. **Simulated Marginal Diminishing Returns:** The Tab 2 reallocation simulator applies a conservative penalty above 2× historical channel spend; actual marginal CAC in Bengaluru colleges will be calibrated from Week 1–2 club MOU velocity.

4. **Manual Data Ingestion:** Campaign updates currently occur through the Tab 2 ledger rather than live Meta Ads, WhatsApp Business API, or QR check-in webhooks.