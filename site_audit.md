# DS Interview Prep — Full Site Audit
**URL:** https://ds-interview-prep.netlify.app  
**Audited:** 2026-05-27

---

## AUDIT 1 — CONTENT QUALITY (DS Expert View)

### Module 1 — Python & Pandas
- **Missing:** No topic on `pd.merge()` types (inner/left/right/outer) — join behavior is a guaranteed interview question, currently only covered lightly inside groupby topics.
- **Missing:** No `iterrows()` vs vectorized anti-pattern benchmark with timing (the new Vectorized Ops topic covers why loops are slow but doesn't call out `iterrows()` by name — interviewers specifically ask about it).
- **Missing:** No coverage of `pd.cut()` / `pd.qcut()` for binning — common in feature engineering and EDA rounds.
- **Missing:** No `memory_usage()` / dtype downcasting for large DataFrames — frequently asked in data engineering interviews.
- **Outdated:** SettingWithCopyWarning topic doesn't mention Copy-on-Write (CoW) in Pandas 2.0 which makes the warning obsolete in new projects.

### Module 2 — Statistics & ML
- **Missing:** No topic on Bias-Variance Tradeoff — arguably the most fundamental ML concept, absent entirely.
- **Missing:** No coverage of `train_test_split` with `stratify=` for imbalanced data (mentioned in passing but no dedicated explanation).
- **Missing:** No Regularization topic (L1/Lasso, L2/Ridge, ElasticNet) — constant in interviews.
- **Missing:** No coverage of ensemble methods (Bagging vs Boosting) — Random Forest vs XGBoost vs AdaBoost comparison is expected at interview level.
- **Missing:** No topic on Feature Importance / Feature Selection methods.
- **Missing:** Decision Tree topic lacks pruning (max_depth, min_samples_leaf) — shows up in every ML system design round.
- **Quiz questions are too easy:** e.g., "What does R² represent?" with answer "Proportion of variance explained" — interviewers follow up with "what does R²=0.3 mean in practice?" No question pushes beyond definitional recall.
- **Quiz:** No hard-difficulty questions that test edge cases (e.g., "When does AUC fail as a metric?" or "What happens to precision when threshold → 0?").

### Module 3 — Data Visualization
- **Missing:** No topic on dashboard design anti-patterns (dual axes, pie charts misuse, misleading truncated axes) — asked in analytics roles.
- **Missing:** No `seaborn.pairplot()` or `heatmap(annot=True)` for correlation matrix — EDA staples missing from code examples.
- **Missing:** Plotly topic has no mention of `px.choropleth()` or `px.sunburst()` with actual code — only mentioned as a list item.
- **Thin content:** The Matplotlib topic's code example doesn't demonstrate `fig, axes = plt.subplots()` multi-panel layout — every analyst uses this.

### Module 4 — SQL & Databases
- **Missing:** No topic on Window Functions (`ROW_NUMBER`, `RANK`, `LAG`, `LEAD`, `SUM OVER PARTITION BY`) — the single highest-frequency SQL interview topic.
- **Missing:** No topic on CTEs vs Subqueries comparison — when to use each is a standard SQL interview question.
- **Missing:** No coverage of `CASE WHEN` aggregation pattern (pivot-style: `SUM(CASE WHEN status='A' THEN 1 END)`).
- **Missing:** No topic on transactions (ACID properties) — asked in backend/data engineering roles.
- **Missing:** NULL handling topic doesn't cover `NULLS FIRST/LAST` in ORDER BY — frequent gotcha question.

### Module 5 — ETL & Big Data
- **Missing:** No topic on Apache Airflow DAG structure and task dependencies — the dominant orchestration tool, absent.
- **Missing:** No coverage of Kafka basics (producer/consumer model) — asked in streaming data roles.
- **Missing:** No topic on dbt (data build tool) model structure, ref(), and testing — rapidly becoming a required skill.
- **Missing:** Data Lineage topic's code example uses a custom `LineageTracker` class — should show actual dbt `ref()` lineage as primary example, not a hand-rolled class.
- **Schema-on-Read topic:** The `raw_json` triple-quote string in the code example will render incorrectly on the site because it contains `'''` which breaks the JS string escaping.

---

## AUDIT 2 — UI/UX

| # | Issue | Severity |
|---|-------|----------|
| 1 | **`#prev-next-nav` has `padding: 24px 40px 48px` and `max-width: 900px` hardcoded** — misaligns with the 860px `#content-area` causing the Prev/Next buttons to extend 40px wider than the reading column. Visually jarring. | **High** |
| 2 | **Sidebar has no desktop collapse button.** On a 1024px laptop, the 260px sidebar consumes 30% of the screen with no way to collapse it. No toggle exists for non-mobile viewports. | **High** |
| 3 | **Search bar disappears on 480px screens.** At `max-width: 480px`, `.search-wrapper` gets `flex: 1` but the topbar has no `flex-wrap`, so the search field is squeezed to near-zero width or clipped. | **High** |
| 4 | **No `aria-expanded` on sidebar module headers** — screen readers cannot tell if a module accordion is open or closed. Entire sidebar navigation is inaccessible. | **High** |
| 5 | **Code blocks cap at `max-height: 500px` with `overflow-y: auto`** — long code examples (like the GridSearchCV topic) are clipped mid-code with an in-block scrollbar nested inside the page scroll. Creates confusing dual-scroll UX. | **Medium** |
| 6 | **Topic ID numbers shown in sidebar** (1, 2, 3... 60) are non-sequential due to gaps (M5 topics are 42–52, not sequential). Seeing "42" next to a topic in Module 5 feels broken to users who expect 1-to-N numbering per module. | **Medium** |
| 7 | **`#breadcrumb` overflows on narrow topbar.** The breadcrumb has `overflow: hidden; text-overflow: ellipsis` but no `min-width: 0` on the flex child, causing it to push the search bar off-screen on 600–768px screens. | **Medium** |
| 8 | **No scroll-to-top on topic navigation.** Clicking Prev/Next updates the hash and re-renders content but does not scroll `window` back to top — user lands mid-page on the new topic. | **Medium** |
| 9 | **Dark mode: `--glass` topbar is `rgba(22,22,31,0.85)`** — on dark background the topbar is nearly invisible. The border `rgba(255,255,255,0.08)` is too faint to define the topbar boundary. Content appears to start at the very top edge. | **Medium** |
| 10 | **`body` has `data-theme="light"` hardcoded in HTML**, but `applyTheme()` reads from localStorage on DOMContentLoaded. Results in a flash of light theme on every page load for dark-mode users (FOIT equivalent). | **Medium** |
| 11 | **QA answer text uses `escapeHtml()` on the `a` field** — so HTML formatting tags like `<code>`, `<strong>` inside answers are rendered as literal `&lt;code&gt;`. Interview answers lose all inline formatting. | **Medium** |
| 12 | **Progress counter in sidebar header is hardcoded as `0 / 50`** — now there are 57 topics, so the denominator is wrong on first load before JS updates it. | **Low** |
| 13 | **No loading state when navigating between topics.** On slow connections, the content area briefly shows the previous topic's content or blank before the new topic renders. | **Low** |
| 14 | **"How to Use" section on Home page uses inline styles** (`style="font-size:14.5px;line-height:2..."`) instead of CSS classes — inconsistent with the rest of the design system. | **Low** |
| 15 | **Module name in sidebar shows "Module 1/2/3" only** — does not show the module title (e.g., "Python & Pandas"). User must memorize which number maps to which module. | **Low** |

---

## AUDIT 3 — FUNCTIONALITY

| Feature | Status | Detail |
|---------|--------|--------|
| Hash routing `#topic-3` directly in URL | ✅ **Pass** | `handleRoute()` parses hash correctly, renders topic |
| Hash routing for invalid topic ID | ✅ **Pass** | Falls back to `renderWelcome()` |
| Dark mode toggle | ✅ **Pass** | Saves to `localStorage('ds_theme')`, reads on init |
| Dark mode persists on refresh | ⚠️ **Partial** | Persists in localStorage but `data-theme="light"` in HTML causes flash before JS runs |
| Progress tracking (localStorage) | ✅ **Pass** | `ds_visited` Set persisted correctly across sessions |
| Sidebar active state on topic load | ✅ **Pass** | Correct class added, parent module auto-expanded |
| Sidebar scroll to active item | ✅ **Pass** | `scrollIntoView` called correctly |
| Search filtering | ✅ **Pass** | Filters by title, summary, moduleName with highlight |
| Search: closes on outside click | ✅ **Pass** | Document click listener works |
| Search: keyboard navigation (arrow keys) | ❌ **Missing** | No arrow key support in search results — must click |
| Quiz: module selector | ✅ **Pass** | Checkboxes populate from TOPICS data correctly |
| Quiz: "All Modules" toggle | ✅ **Pass** | Toggles all checkboxes correctly |
| Quiz: difficulty filter | ✅ **Pass** | Filters QUESTIONS pool by difficulty field |
| Quiz: no module selected → alert | ✅ **Pass** | Blocks start with alert |
| Quiz: no questions for filter combo | ✅ **Pass** | Shows alert with helpful message |
| Quiz: answer selection + feedback | ✅ **Pass** | Correct/wrong highlighting and explanation shown |
| Quiz: progress bar during test | ✅ **Pass** | Updates per question |
| Quiz: results score ring | ✅ **Pass** | conic-gradient with `--score-pct` CSS var works |
| Quiz: difficulty breakdown table | ✅ **Pass** | Aggregates correctly per difficulty |
| Quiz: "Review Wrong Answers" | ✅ **Pass** | Shows wrong answers with correct answer highlighted |
| Quiz: "Back to Results" from review | ✅ **Pass** | Restores results view |
| Quiz: "Retake" | ✅ **Pass** | Reshuffles same question set |
| Quiz: Escape key closes modal | ✅ **Pass** | Keydown listener works |
| Quiz: click outside modal closes | ✅ **Pass** | `e.target === this` check works |
| Copy button on code blocks | ✅ **Pass** | `navigator.clipboard` with textarea fallback |
| Copy button: feedback state | ✅ **Pass** | Shows "✅ Copied!" for 2s |
| Prev/Next navigation | ✅ **Pass** | Sorts all topics by ID, navigates correctly |
| Mobile sidebar hamburger open/close | ✅ **Pass** | Overlay + sidebar transform work |
| Mobile overlay click closes sidebar | ✅ **Pass** | Event listener on overlay works |
| `applyTheme()` on `<html>` vs `<body>` | ❌ **Bug** | Theme attr set on `document.body` but CSS targets `[data-theme]` on `<html>` AND `<body>` — line 70 in app.js: `document.body.setAttribute('data-theme', ...)` but HTML has `<html lang="en" data-theme="light">` — dark mode works only because CSS has `[data-theme="dark"]` which matches body too, but `<html>` is never updated |
| Welcome page stats count (57 topics shown) | ✅ **Pass** | `TOPICS.length` is live, shows 57 |
| Welcome page "125+" quiz count | ⚠️ **Partial** | Hardcoded fallback `'125'` — actual count is 128, shows `128+` which is correct only if QUESTIONS loads |

---

## AUDIT 4 — VISUAL DESIGN

| Dimension | Rating | Gaps |
|-----------|--------|------|
| **Color consistency & contrast** | 6/10 | `--text-muted: #64748b` on `--bg: #f5f7ff` is only 4.2:1 contrast ratio (WCAG AA minimum is 4.5:1 for body text). Fails accessibility for smaller font sizes. Light mode card borders (`#e2e8f0`) are invisible on white cards. |
| **Typography hierarchy** | 7/10 | Topic H1 (28px) → Section H2 (18px) → Section H3 (15px) → body (14.5px) — the gap between H2 and H3 is only 3px, making them feel the same level. Sidebar topic list at 12.5px is too small for comfortable scanning of 57 items. |
| **Spacing & whitespace** | 6/10 | Section `margin-bottom: 40px` is generous but the Visual Aid section and Code section are back-to-back with no visual breathing room between them. `#prev-next-nav` padding is inconsistent with `#content-area` padding (40px vs 40px — accidentally aligned but only on desktop). |
| **Card/section visual separation** | 6/10 | All sections use the same unstyled layout — no visual distinction between "Why It Matters", "Deep Explanation", "Visual Aid", "Code", "Analogy", etc. They blur together on long scrolls. LeetCode and GFG use distinct background tints or left-border accents per section type. |
| **Overall polish vs GFG/LeetCode** | 6/10 | Dark sidebar + light content is on-par with GFG. However: (1) no favicon set (shows browser default), (2) no Open Graph image for social sharing, (3) welcome hero gradient is the same as the Take a Test button — no visual hierarchy between actions, (4) module cards all have identical gradient top-bar — no module-specific color identity. |

---

## PRIORITIZED FIX LIST

### 🔴 Critical (breaks experience)

1. **QA answers strip HTML formatting** — `escapeHtml(qa.a)` converts `<code>` to literal text. Switch to safe innerHTML rendering for answer fields.
2. **Prev/Next nav is 40px wider than content column** — `max-width: 900px` vs 860px content-area + different padding causes visible misalignment on every topic.
3. **Dark mode flash on load** — Set `data-theme` attribute on `<html>` via an inline script in `<head>` before CSS renders (read localStorage before DOMContentLoaded).
4. **No Window Functions topic in Module 4** — the single most-asked SQL interview topic is completely missing.
5. **No Bias-Variance Tradeoff topic in Module 2** — foundational ML concept absent.
6. **Search unusable on mobile (<480px)** — topbar has no flex-wrap and search gets squeezed to zero width.

### 🟡 Important (degrades quality)

7. **No desktop sidebar collapse button** — 260px sidebar permanently consumes width on 1024px screens.
8. **No scroll-to-top on topic navigation** — user lands mid-page after Prev/Next click.
9. **Topic IDs in sidebar are non-sequential** — showing raw IDs (42, 43...) instead of per-module indices (1, 2...) confuses users.
10. **No `aria-expanded` on accordion headers** — sidebar inaccessible to screen readers.
11. **Code blocks have nested scroll** — `max-height: 500px` on code inside a scrollable page creates confusing dual-scroll behavior; remove the cap or use an expandable toggle.
12. **Missing: `pd.merge()` join types topic** — guaranteed interview question in Module 1.
13. **Missing: Regularization (L1/L2) topic** — Module 2 core gap.
14. **Missing: Airflow DAG structure topic** — Module 5 core gap for DE interviews.
15. **`--text-muted` fails WCAG AA contrast** — change `#64748b` to `#5a6a8a` on light backgrounds.
16. **`applyTheme()` sets attr on `<body>` but `<html>` still has `data-theme="light"` permanently** — technically a bug, though CSS works by accident.

### 🟢 Nice to Have (polish)

17. **No favicon** — add a simple ⚡ or DS emoji favicon.
18. **Progress denominator shows `0 / 50` before JS loads** — initialize HTML to `0 / 57` or blank.
19. **Module cards have identical red gradient top bar** — give each module a unique accent color matching `MODULE_META` colors.
20. **Section blocks visually identical** — add a distinct left-border color or light background tint to differentiate "Why It Matters" (blue), "Code" (dark), "Analogy" (pink) sections.
21. **No Open Graph meta tags** — add `og:title`, `og:description`, `og:image` for proper link previews when sharing on LinkedIn/WhatsApp.
22. **Search: add keyboard arrow-key navigation** through results dropdown.
23. **"How to Use" section uses inline styles** — move to CSS classes for consistency.
24. **Module sidebar items show "Module 1" only** — show full name "Module 1 — Python & Pandas".
