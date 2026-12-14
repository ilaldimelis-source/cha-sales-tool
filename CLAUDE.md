# CHA Sales Command Center — Claude Code Reference

## Color palette — STRICT RULES

Never use warm hex values anywhere in the codebase. All colors MUST flow through css/tokens.css.

Blocked values (pre-commit hook rejects): FAF5F5, FDF9F7, FCF7F7, F7F2F2, FEF2F2, FDF2F8, F5F0E8, FAFBFC, FAFAFA

Use tokens instead:

- Page background: var(--cha-bg-page)
- Card background: var(--cha-bg-card)
- Muted surface: var(--cha-bg-muted)
- Subtle border: var(--cha-border-subtle)
- Primary text: var(--cha-text-primary)
- Accent blue: var(--cha-accent)

For status colors use semantic tokens:

- Warning: var(--cha-warning-bg) / var(--cha-warning-text)
- Danger: var(--cha-danger-bg) / var(--cha-danger-text)
- Success: var(--cha-success-bg) / var(--cha-success-text)

Enforced by scripts/verify.js. Do not bypass.

## Project

Static SPA — vanilla HTML/CSS/JS, no framework, no build step.
Deployed on Vercel, auto-deploys on merge to `main`.
Live URL: https://cha-sales-tool.vercel.app/

## Sales Tracker architecture (current)

- Redesign (Oct 2026): four main tabs, `This Week`, `Pay Sheet Check` (tab id `reconcile`), `Chargebacks & Cancels` (`chargebacks`) and `All Deals` (`allsales`). `paychecks` and `history` are still valid tab ids, opened from the switch at the top of Pay Sheet Check (`_stBuildPayGroupLinksHtml`), and keep Pay Sheet Check highlighted.
- This Week shows a gradient hero (`_stBuildWeekHeroHtml`: weekly premium, clickable day cards that open and scroll to that day, core deals, add-ons, commission, prev/next week arrows) and a weekly bonus tracker (`_stBuildWeekBonusHtml`, from `ST_BONUS_TIERS`) above the day-grouped list. Every day opens by default. Range pills are `This week` and `Custom` only. The old KPI strip, paycheck hero and floating paycheck bar are no longer rendered on This Week (functions kept).
- This Week numbers are counted the Sales Board way (`_stBoardWeekStats`): premium skips fee lines (`_stIsFeeLine`: any product name with "fee", e.g. AWA Association Fee, Technology Access Fee), deals = distinct member IDs (a dental/vision-only sale is its own deal), add-ons = ancillary lines. Commission figures are unchanged.
- All Deals: summary strip (deals written, still active, average/longest months kept), "kept N mo" on each row, and a "How long clients keep each plan" table (`_stBuildDealsSummaryHtml`, `_stBuildPlanKeepHtml`). Months kept run from the sale date to `reversal.eventTs` (or now if active). Range chips: This week, Custom, and Show all (default).
- Chargebacks & Cancels: stat strip (chargebacks, same-week cancels, kept rate) and the list grouped by week of the event. Range chips: This week, Custom, Show all.
- Pay Sheet Check: once a pay sheet is pasted, `_stBuildPayCheckHtml` shows a banner (money that may be missing), Net pay / Should be / Difference / Clients paid, a deal-by-deal table (pay sheet grouped by member ID vs the tracker estimate, $20 Enrollment Fee Bonus per $125-fee deal), Salary & extras ($300 SPIFF minimum; extra SPIFF and tier bonus recorded, not checked) and a "What was checked" list. The old line-by-line reconcile follows under "Line-by-line details". `_stParsePaySheet` reads CHA Tools summary cards whose amount sits on the line after the label (NET PAY / $4,990.68). Pay sheet lines without a member ID (RXSavers bonus) are credited to the client by name.
- Add Sale uses a fixed FAB + slide-over panel mounted as a body-level overlay root.
- Any-device sync: `api/sales-sync.js` keeps one private JSON copy per Clerk user (Supabase Storage bucket `cha-sales-sync`). `_stSet` marks synced keys dirty and pushes a debounced snapshot; `_stRender` pulls at most once a minute and merges sales/post-dates by id when both sides changed; deleted ids are kept 30 days in `cha_sync_deleted` so merges never bring them back. The server writes a restore point to `backups/<userId>/<date>.json` on the first save each day and before any save that drops 20%+ of deals. localStorage stays the working copy.
- Dark mode has been permanently removed from this app and should not be reintroduced.
- Service worker cache: read `CACHE_NAME` from `sw2.js` and bump by exactly +1. Never assume the version.

## On Call tab (js/call-workspace.js, Oct 22 2026)

- `CW_FAMS` covers every Quick Reference family (31), grouped MEC / STM / Limited / Fixed indemnity, platforms NEO / FirstEnroll / Premier (teal).
- The first nine families keep their own benefit tables and the approved `CW_SCRIPTS` before-enrollment text. The rest have no benefit table (Plan tab links to the plan card and script); facts come from `CHA_QUICK_REF` through `qr`, and Before enrollment reads the live Post Close recap from `PLAN_SCRIPTS`.
- Live Call look (Oct 22 2026, approved on the design canvas): liquid glass, scoped to `.cwg` (CSS block "Live Call liquid glass" at the end of the inline style). Home (`cwStartHtml`) is search-only plus Recent (`cha_oncall_recent`, last 4 via chaGet/chaSet) and Browse by type. Call screen: glass header with facts, tabs Plan / Disclosures (`d`) / App questions (`q`) / Client asks (`ask`). App questions show `APPQ_SHORT` titles on On Call only, with a Short view toggle (`appqState.short`).
- Client asks (`cwAskCards`): Mey's safe-answer cheat sheet from her CHA Live Call Scripts draft, filled with the plan's network / insurer / association / billing; `[brackets]` are blanks the agent fills (highlighted). SmartChoice adds her 8 Working Owner questions (`CW_ASK_PLAN`), the version that matches the app questions.
- App questions (`APPQ_PLANS` in js/app-questions.js) were copied from the portals Oct 22 2026 with a test client, never submitted. `soft: true` = the portal does not say which answer stops the application. `aqNone` = checked, no questions; `aqTodo` = not checked (SimpleShield, HealthBoost, AdvantCare 50).

## Protected Sales Tracker functions

- Do not modify parser/storage/commission core paths without explicit approval:
  - `_stParseReceipt`, `_stInjectCombinedPolicyPremiums`, `_stSplitReceipts`, `_stMatchPlanName`
  - `_stLoadSales`, `_stSaveSales`
  - `_stComputeLineCommission`, `_stStampDealCommission`
- Do not modify scoped storage helpers without explicit approval:
  - `chaKey`, `chaGet`, `chaSet`, `chaClearSensitive`

## File Structure

- index.html — app shell
- css/tokens.css — **FIRST stylesheet** in index.html; shared CHA palette tokens (`--cha-*`)
- css/styles.css — shared app styling
- css/sales-tracker.css — Sales Tracker styles
- js/storage-utils.js — scoped localStorage helpers
- js/auth.js — Clerk session
- js/speed-insights.js — Vercel Speed Insights
- js/plan-registry.js — MASTER PLAN LIST (edit this to add new plans)
- js/utils.js — search engine, synonyms, fuzzy match
- js/recovery-data.js — recovery data
- js/objections.js — objections tab
- js/knowledge_base.js — knowledge base
- js/plan-data.js — POLICY_DOCS array (plan benefit data objects)
- js/plan-data-extended.js — extended plan data
- js/plan-data-pdf-raw.js — extracted plan PDF text (not loaded by the app since Oct 31 2026; nothing reads it at runtime, kept for scripts/)
- js/plan-pdf-map.js — plan-to-PDF map
- js/pdf-knowledge-runtime.js — PDF knowledge runtime
- js/policy-docs.js — plan card render functions
- js/plans-benefits.js — Plans tab, Benefits
- js/call-playbook.js — Scripts tab, Plan Scripts
- js/live-assist.js — Live Assist tab
- js/ai-tools.js — AI Tools tab
- js/training.js — Training tab
- js/compliance.js — Compliance tab
- js/docusign-walkthrough.js — DocuSign walkthrough
- js/myspace.js — My Space tab
- js/sales-tracker.js — Sales Tracker
- js/office.js — Office tab
- js/app.js — routing, navigation, initApp
- js/chat.js — Benefits Reference chatbot

## Stylesheet load order in index.html (NEVER CHANGE)

1. css/tokens.css (FIRST — defines `--cha-*` tokens used by the rest of the CSS)
2. css/styles.css
3. css/sales-tracker.css

## Script Load Order in index.html (NEVER CHANGE)

1. js/storage-utils.js
2. js/auth.js
3. js/speed-insights.js
4. js/plan-registry.js
5. js/utils.js
6. js/recovery-data.js
7. js/objections.js
8. js/knowledge_base.js
9. js/plan-data.js
10. js/plan-data-extended.js
11. js/plan-pdf-map.js
12. js/pdf-knowledge-runtime.js
13. js/policy-docs.js
14. js/plans-benefits.js
15. js/call-playbook.js
16. js/live-assist.js
17. js/ai-tools.js
18. js/training.js
19. js/compliance.js
20. js/docusign-walkthrough.js
21. js/myspace.js
22. js/sales-tracker.js
23. js/office.js
24. js/app.js
25. js/chat.js (after app.js)

## Color System

- Sidebar: #243b55
- Chat header: #1E2D3D
- Accent: #5175f1
- MEC: #22c55e
- STM: #3b82f6
- Limited: #a78bfa
- Text primary: #1e293b
- Text body: #374151
- Text muted: #94a3b8
- Border: #e2e8f0
- Page / muted surfaces: use `var(--cha-bg-page)` and `var(--cha-bg-muted)` from css/tokens.css (do not use legacy warm grays)

## HARD RULES — NEVER VIOLATE

- NO defer on any script tag
- NO async/await anywhere — use .then().catch() only
- app.js MUST be the last script loaded (before chat.js)
- plan-registry.js MUST be the first script loaded
- NEVER change script load order without testing
- NEVER commit without running: npm run check
- NEVER change script text in js/call-playbook.js
- NEVER change answer logic in js/chat.js
- NEVER change POLICY_DOCS data values in js/plan-data.js

## Plan index vs profile files

`data/plan-index.json` is generated from the ledger registry and may contain
STATUS_UNCERTAIN stubs with `has_profile: false` and no file in `data/plans/`.
Only `has_profile: true` rows are expected to have a profile file.
`data/plan-aliases.json` is built from `data/plans/` only, so stubs are
unreachable from plan matching. The SPA does not read `plan-index.json` at
runtime; a missing profile file falls through to NOT CONFIRMED.

As of 2026-09-24: 158 index rows = 156 profile files + 2 uncertain stubs
(harmony-care-100-plus, ngl-dental). The three MedValue stubs were removed
with the unsold plans. Goodlife WB Choice and WB Select are the two
profiles added with the member guide.

## Shared formulary files left unedited

`data/bestchoicerx-formulary.json` and `data/ventegra-formulary.json` still
name MedFirst, TrueHealth, and MedValue inside shared `plans` arrays that also
name plans still sold (GoodHealth on BestChoiceRx, SmartChoice on Ventegra).
Those entries are unreachable because the removed plans are no longer
selectable. The files were deliberately left unedited. Do not treat the
leftover names as a bug, and do not rewrite the repeated arrays to drop them.

## Known open items

Three Plan Vault brochures pointed at another plan's
document. Fixed Sept 2026. Allstate STM now has one link
per tier. Pinnacle Critical Care 1-4 and MyChoice have no
brochure in the repo and their source is deliberately
empty, so the Brochure control is disabled. Add
knowledge_base/ files and set source when the carrier
documents arrive. TDK 1-3 and 4-5 share
TDK_Promo_Combined.pdf and the three Harbor tiers share
HarborSTM_Brochure_0827.pdf; both are legitimate.

The two-ID-card paragraph ("one is a discount card for
prescriptions and other added benefits like dental and
vision") appears in 11 scripts and was removed from 6, per
the Sept 2026 script PDF. The claim is unverified against
any carrier brochure. Confirm with Neo and FirstEnroll
before relying on it, and make it consistent across all
scripts once confirmed.

Harbor STM Essential, Access and Secure still have an empty
enrollUrl and no coverage term. HarborSTM_Brochure_0827.pdf
is the brochure on file. It states no waiting period and no
12-month figure. Do not copy a 30-day wait or a 12/12 clause
from another plan.

Harbor STM scripts (Scripts tab + On Call Before enrollment) were
updated Nov 4 2026 with owner approval per line: pre-existing = 5-year
look-back (diagnosed, treated, medication or symptoms), waits = 5 days
sickness, 30 days cancer and wellness. Source: NEO Harbor Secure e-sign,
seen 2026-11-04 (confirm on an Essential/Access e-sign). The same PR
replaced the 12-and-12 / 30-day lines for Access Health and SmartHealth
(36 months), Pinnacle STM (60 months), Galena (12 months) and BWA
Americare (no pre-existing period). Paramount kept until Plans 2-6 are
verified.

`WB_Choice___Select_-_Member_Guide.pdf` is in the repo and
the Goodlife chat profiles are built from it. The guide does
not print contribution amounts, so the price lines on the
plan cards stay the enrollment-storefront figures and the
profile price fields stay empty.

Two revisions of the HarborSTM brochure exist and differ on
one line (0820: InsuranceTPA.com; 0827: Administrative
Concepts, Inc.). Resolved Oct 2026: NEO confirms Administrative
Concepts, Inc., which is what the app uses.

Do not run scripts/build-plan-pdf-knowledge.js as a full
regeneration. It rebuilds knowledge_base/extracted/plans/
from each plan card's rawText, and grouped cards no longer
carry per-tier text, so a full run wipes the benefit
figures for GoodHealth 1-5, TDK 1-5 and Smart Choice 2500
and collapses tier ids. Add or update extracts one plan at
a time.

The Goodlife script conflicts with the member guide in five
places: it sells prescription savings and a discount card
when all prescription drugs are excluded; it says the plan
pays at any hospital when office visits and preventive are
in-network only; it gives providerlocator.firsthealth.com
when the guide gives firsthealthlbp.com; it states no annual
visit limits when both plans have them; and it omits the
30-day free look and the $10,000 group term life. Kept
verbatim by decision, Sept 2026, except the prescription line, which now
says the plan has no prescription benefits (owner OK, Nov 4 2026).

## Plan lineup guard (Oct 2026)

The app shows only the plans on the NEO and FirstEnroll storefronts
(Oct 15 2026 export). scripts/verify.js STEP 3b blocks any commit that
mentions a discontinued plan (Everest Summit, Everest Fixed Indemnity,
MyChoice, Pinnacle Protect 1, AdvantCare, MedFirst, TrueHealth,
TrueFirst, MedValue) in js/. Exempt files: call-playbook.js (scripts
verbatim), sales-tracker.js (past sales), plan-data-pdf-raw.js (source
text), chat.js and plan-data.js (hard rules above). A kept script name
on a single line carries a `// lineup-guard-ignore: script name`
comment. Discontinued POLICY_DOCS records are hidden in Plan Vault
through PD_HIDDEN_IDS in js/policy-docs.js, not deleted.

## Plan profile benefit verification

The converter maps onto 113 keys. Source of truth: scripts/lib/base-schema.json (array length 113).

Benefit grids are read from page images and transcribed by hand, then corroborated by string presence against the authoritative PDF, and written at VERIFIED_SINGLE_SOURCE. Plain text extraction (G-016) and pdf.js coordinate clustering (G-188) are both disallowed for benefit grids.

- A dash in a printed grid is not a zero and not a value. Write no fact. Sole exception: a page that defines its own dash notation in-page (Recuro comparison table).
- Never remap column order inside a read. Report printed left-to-right order and validate both end columns before trusting any remap.
- Structural checks (line counts, hashes, changed-file scope, frozen-leaf comparison) do not catch wrong values. Every changed value is manually read before commit.
- The unit of verification is the leaf, not the summary of benefits. Each fact carries source, page, section, governance and confidence and lands on one schema path.

## If Site Goes Blank After a Commit

Run immediately: npm run revert

## Adding a New Plan

1. Add entry to js/plan-registry.js CHA_PLAN_REGISTRY array
2. Add data object to POLICY_DOCS in js/plan-data.js
3. Add script to js/call-playbook.js if needed
4. Upload PDF to project files
5. Run npm run check
6. Commit and push

## MERGE SAFETY RULES

- Never open a new PR while another PR touching the same file is still open
- Always run: git fetch origin && git rebase origin/main before pushing any branch
- Never push directly to main
- If a conflict appears, rebase do not merge
- One PR at a time per file — wait for merge before starting next change to same file
- sw2.js CACHE_NAME must be bumped by 1 on every commit — check current main version first before bumping

## Before EVERY Commit — Mandatory Checklist

1. npm run check — syntax check all JS files
2. Verify NO defer on script tags in index.html
3. Verify app.js is second-to-last script in index.html
4. Verify plan-registry.js is first script in index.html
5. Bump sw2.js cache version by 1
6. Verify NO async/await in any JS file

## CI and lint quality bar

CI runs three steps in order via `.github/workflows/ci.yml`:
`format:check` -> `lint` -> `verify`. All three must be green
before merge.

### Tools and scope

- **Prettier** (`format:check`) - whole repo. Scoped via
  `.prettierignore` to skip generated/scratch directories.
  See `.prettierignore` for the canonical list.
- **ESLint** (`lint:js`) - all .js files. Config in
  `eslint.config.js`. `js/chat.js` and `js/plan-data.js` are
  in `.prettierignore` and cannot be edited for lint fixes -
  use inline `eslint-disable-next-line` comments instead.
- **Stylelint** (`lint:css`) - `css/*.css`. Config in
  `stylelint.config.mjs`. `selector-not-notation` and
  `declaration-property-value-keyword-no-deprecated` are
  intentionally disabled - both have unsafe auto-fixes that
  could shift cascade behavior or break line-breaking.
  Re-enable only after manual review.
- **HTMLHint** (`lint:html`) - `**/*.html`.
- **Project-specific** (`verify`) - `scripts/verify.js`.
  Palette warm-hex check, plan-registry sanity, sw cache
  version. Runs in about 2-3 seconds.

### Rule of thumb

- 0 errors required. Warnings allowed (currently 231 ESLint
  warnings).
- Formatting is Prettier's job. Don't add ESLint/Stylelint
  rules that fight Prettier.
- Inline styles in `index.html` (Mondly overrides, slide-over
  styles, Sales Tracker UI) are NOT linted by Stylelint - that
  only runs against `css/*.css`. Treat the inline `<style>`
  block as canonical and review changes there manually.

### Pre-commit hooks

`scripts/install-hooks.js` (auto-runs on `npm install`) installs
both `pre-commit` and `pre-push`. Each runs:

    npx lint-staged && node scripts/verify.js

`lint-staged` runs Prettier/ESLint/Stylelint on STAGED files only
(fast). `verify.js` runs project-specific checks. Both must pass
or the commit is blocked.

### Emergency bypass

If a critical hotfix needs to ship and a hook is being stubborn:

    git commit --no-verify
    git push --no-verify

Use sparingly. CI will still run on the PR and catch anything
real.

### Scratch files

The following file patterns are gitignored and must not be
committed:

- `.pr-body-*.md`, `pr_body_*.md` (PR body drafts for
  `gh pr edit --body-file`)
- `lint-*.txt`, `stylelint-full.txt`, `stylelint-report.json`,
  `stylelint-clean.json` (lint output captures)
- `screenshots/` (debug screenshots)
- `AUDIT_REPORT.md`, `squash-merge-body.md`,
  `merge-squash-body.txt` (one-off agent scratch)

If you find these tracked in a future commit, add them back to
.gitignore and `git rm --cached` them out.

## Retired plans (Dec 14 2026)

TDK 1-5 and SmartChoice (1500/2500/3000/3500) are not on the NEO or FirstEnroll storefronts. They are hidden, not deleted. Do not re-add them to pickers. Reference text in compliance.js, training.js and docusign-walkthrough.js still mentions them and is queued for owner review.
Bonus tiers (`ST_BONUS_TIERS`): 15/15 = $250, 20/20 = $500, 25/25 = $750, 30/30 = $1,000.
