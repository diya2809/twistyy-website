# Twistyy.craft development roadmap

Starting point for this plan was `b6cc1fc` with four commits on main. The goal is at least 100 meaningful commits across the project lifetime. Count with `git rev-list --count HEAD`. Task numbers are stable identifiers, independent of Git counts.

Each checked box represents one verified change. Include the checkbox update in its implementation commit. Leave blocked work open and document dependencies. Later phases are proposals. Confirm pricing, domain, asset and user experience decisions before changing public behaviour. Skip redundant changes and document why. Never split a working change solely to increase the count.

For each phase, run the relevant tests, lint and production build, inspect changes for sensitive data, push the verified batch to main and compare local and remote revisions. Record the cumulative count in the progress report. A local build does not confirm a Vercel release.

## Phase 1 · Planning

- [x] T001 `docs` Record the development roadmap and commit policy. **Check** — Check unique IDs, task count and verification criteria.

## Phase 2 · Catalogue and contact reliability

- [ ] T002 `test` Add a Node test command and WhatsApp link coverage. **Check** — Round-trip punctuation, multilingual text and line breaks against the business number.
- [ ] T003 `fix` Handle broken UTF-16 in customer notes. **Check** — Test a split emoji and verify valid emoji remain intact.
- [ ] T004 `test` Guard catalogue identity and pricing rules. **Check** — Check unique paths, category membership, starting prices and quote labels.

## Phase 3 · Accessible shopping controls

- [ ] T005 `fix` Identify each quick order link by product. **Check** — Check every card has a distinct accessible name.
- [ ] T006 `fix` Name each order field group. **Check** — Inspect product and cart fieldsets for a product name and row number.
- [ ] T007 `fix` Identify the item targeted by each removal button. **Check** — Check duplicate product variants have distinct removal names.

## Phase 4 · Checkout accuracy

- [ ] T008 `refactor` Extract line pricing and order totals into pure functions. **Check** — Compare mixed, priced and quote-only orders with current messages.
- [ ] T009 `refactor` Share order formatting between cards and checkout. **Check** — Compare decoded single-item links across both entry points.
- [ ] T010 `fix` Reject quantities outside the positive integer range consistently. **Check** — Exercise empty, negative, decimal, exponent and boundary values.
- [ ] T011 `fix` Block whitespace-only colour entries with a field error. **Check** — Clear a colour and confirm checkout stays unavailable.
- [ ] T012 `test` Protect colour and quantity independence. **Check** — Test edits on two independently customised rows.
- [ ] T013 `test` Protect mixed-cart quote handling. **Check** — Assert unpriced products never appear as free or part of a final total.
- [ ] T014 `test` Cover repeated products with separate notes. **Check** — Decode two variants and verify order and notes.
- [ ] T015 `feat` Offer a copyable order summary for long messages. **Check** — Compare copied text with the full decoded order.
- [ ] T016 `feat` Warn before leaving for WhatsApp with an unusually long draft. **Check** — Exercise the chosen threshold on both sides.
- [ ] T017 `fix` Keep checkout actions reachable by keyboard when invalid. **Check** — Tab to validation guidance and correct an invalid row.

## Phase 5 · Cart usability

- [ ] T018 `refactor` Move the shared cart out of the product route. **Check** — Open the cart from home and a direct product URL.
- [ ] T019 `refactor` Isolate cart mutations in a reducer. **Check** — Test add, edit and remove with stable row identities.
- [ ] T020 `feat` Announce cart changes to assistive technology. **Check** — Check add and removal announcements with a screen reader.
- [ ] T021 `feat` Expose unit count in the cart button label. **Check** — Check quantities two and three announce five units.
- [ ] T022 `fix` Restore focus after removing an order row. **Check** — Remove first, middle and last rows by keyboard.
- [ ] T023 `fix` Reset cart scroll when opening newly added items. **Check** — Add to a long cart and find the new selection in view.
- [ ] T024 `feat` Provide undo for accidental item removal. **Check** — Restore a customised line at its original index.
- [ ] T025 `feat` Add a confirmed clear-cart action. **Check** — Cancel once and confirm once in a multi-item cart.
- [ ] T026 `feat` Retain cart selections on reload within the tab. **Check** — Reload and verify items without persisting sensitive notes.
- [ ] T027 `fix` Validate recovered cart data against current products. **Check** — Load malformed rows and retired product IDs safely.
- [ ] T028 `test` Exercise cart navigation in a browser. **Check** — Add across two pages and verify edits and totals after navigation.

## Phase 6 · Enquiries

- [ ] T029 `refactor` Define typed enquiry templates. **Check** — Type-check all topics and compare existing form labels.
- [ ] T030 `refactor` Separate enquiry formatting from rendering. **Check** — Unit-test field order and omitted optional details.
- [ ] T031 `fix` Prevent past wedding dates in local time. **Check** — Try yesterday and today near midnight.
- [ ] T032 `fix` Validate the bouquet budget as a positive amount. **Check** — Test zero, whitespace and a valid amount.
- [ ] T033 `fix` Clarify wholesale quantity errors. **Check** — Submit empty estimates and check the field association.
- [ ] T034 `feat` Preserve unfinished enquiry drafts while switching topics. **Check** — Reopen a dialog and check topic isolation.
- [ ] T035 `feat` Provide an explicit reset for enquiry drafts. **Check** — Reset one topic and retain another.
- [ ] T036 `fix` Return focus to the enquiry launcher on dismissal. **Check** — Close each form with Escape and inspect focus.
- [ ] T037 `test` Automate custom bouquet submissions. **Check** — Intercept the outbound URL and check flowers, palette and budget.
- [ ] T038 `test` Automate international wholesale submissions. **Check** — Check non-Latin destinations and special characters.
- [ ] T039 `test` Automate wedding enquiries. **Check** — Verify venue, event date and requested quantities in the URL.

## Phase 7 · Navigation and discovery

- [ ] T040 `fix` Support Escape in mobile navigation. **Check** — Open and dismiss with focus returned to the trigger.
- [ ] T041 `fix` Link the menu toggle to its controlled region. **Check** — Verify the ID and expanded state at mobile widths.
- [ ] T042 `fix` Close navigation on outside interaction. **Check** — Tap the hero with the menu open.
- [ ] T043 `fix` Clear stale menu state across desktop breakpoints. **Check** — Resize mobile to desktop and back.
- [ ] T044 `feat` Provide a keyboard skip link to main content. **Check** — Tab once and activate on home and product pages.
- [ ] T045 `fix` Focus the catalogue after category shortcuts. **Check** — Activate a shortcut and continue by keyboard.
- [ ] T046 `feat` Represent category filters in shareable URLs. **Check** — Reload a filtered link and check the visible products.
- [ ] T047 `fix` Restore catalogue filters on browser history traversal. **Check** — Navigate back from a product and compare results.
- [ ] T048 `feat` Announce the number of filtered products. **Check** — Check the live region after every filter.
- [ ] T049 `feat` Support catalogue search by product name. **Check** — Match case-insensitive partial words.
- [ ] T050 `feat` Provide recovery for empty search results. **Check** — Clear a failed search and restore the selected category.
- [ ] T051 `test` Exercise combined search and saved filters. **Check** — Compare visible results with saved matching products.

## Phase 8 · Saved flowers

- [ ] T052 `refactor` Extract favourite storage into a dedicated hook. **Check** — Verify saved hearts after hydration and reload.
- [ ] T053 `fix` Use stable product IDs for favourites. **Check** — Migrate a saved name and verify the matching slug.
- [ ] T054 `fix` Discard duplicate and retired favourite entries. **Check** — Load a stale list and compare badge and cards.
- [ ] T055 `fix` Synchronise favourites with a scoped change event. **Check** — Verify same-tab and second-tab updates.
- [ ] T056 `fix` Recover after storage writes are denied. **Check** — Simulate blocked storage and toggle two products.
- [ ] T057 `feat` Allow saving from product detail pages. **Check** — Save on detail and check the home badge.
- [ ] T058 `feat` Offer a return to all products in empty favourites. **Check** — Remove the last favourite and follow the recovery action.
- [ ] T059 `test` Guard against corrupt favourite storage. **Check** — Load invalid JSON and confirm the page remains usable.

## Phase 9 · Product information and routing

- [ ] T060 `refactor` Replace numeric category indexes with named keys. **Check** — Check each product appears in its original category.
- [ ] T061 `refactor` Separate illustration IDs from catalogue categories. **Check** — Compare all five illustrations against their prior variants.
- [ ] T062 `feat` Generate unique product page titles. **Check** — Inspect each built page title.
- [ ] T063 `feat` Generate product-specific search descriptions. **Check** — Check each description contains the correct item and pricing basis.
- [ ] T064 `feat` Provide product-specific illustration alternatives. **Check** — Inspect accessible image names on cards and details.
- [ ] T065 `feat` Add concise handmade material descriptions. **Check** — Check descriptions against confirmed brand materials.
- [ ] T066 `feat` Add a product sharing action. **Check** — Test native sharing and a clipboard fallback.
- [ ] T067 `fix` Provide a helpful missing-product page. **Check** — Request an unknown slug and verify a 404 with a shop link.
- [ ] T068 `feat` Offer same-category product suggestions. **Check** — Verify recommendations exclude the current item.
- [ ] T069 `test` Check generated product routes against catalogue entries. **Check** — Request every slug and compare its heading.

## Phase 10 · Accessibility and responsive layout

- [ ] T070 `style` Make keyboard focus visible on pastel surfaces. **Check** — Review tab focus on cream, sage and pink backgrounds.
- [ ] T071 `style` Increase touch area of saved-heart controls. **Check** — Measure target dimensions at 320px without changing icon size.
- [ ] T072 `fix` Keep floating actions clear of checkout controls. **Check** — Check the last action at narrow widths and landscape height.
- [ ] T073 `fix` Respect reduced motion in smooth scrolling. **Check** — Emulate reduced motion and check computed scrolling.
- [ ] T074 `fix` Disable initial animation for reduced-motion visitors. **Check** — Inspect first paint with motion disabled.
- [ ] T075 `fix` Ensure hero copy is visible without hydration. **Check** — Load with JavaScript disabled and inspect the headline.
- [ ] T076 `fix` Keep decorative flourishes out of screen reader output. **Check** — Inspect the hero accessibility tree.
- [ ] T077 `style` Prevent long product names clipping cards. **Check** — Render a long fixture at 320px and 200 percent zoom.
- [ ] T078 `style` Fit enquiry dialogs above the mobile keyboard. **Check** — Focus the final field on a short viewport.
- [ ] T079 `test` Check overflow across responsive breakpoints. **Check** — Run browser checks from 320px to 1440px.
- [ ] T080 `test` Add automated accessibility checks for the home page. **Check** — Run an accessibility scanner and triage findings.
- [ ] T081 `test` Check modal keyboard containment. **Check** — Cycle focus forward and backward in cart and enquiry dialogs.

## Phase 11 · Rendering performance

- [ ] T082 `perf` Defer offscreen canvas drawing. **Check** — Measure draw calls before and after scrolling.
- [ ] T083 `perf` Cache identical flower renderings within a page. **Check** — Count renders of repeated variants.
- [ ] T084 `perf` Release cached illustrations under a bounded policy. **Check** — Exercise eviction with multiple variants.
- [ ] T085 `perf` Avoid drawing illustrations for hidden content. **Check** — Check draw counts when filters change.
- [ ] T086 `perf` Scale illustration resolution to display size. **Check** — Compare mobile memory and desktop sharpness.
- [ ] T087 `perf` Reduce client JavaScript for static home sections. **Check** — Compare production client bundle sizes.
- [ ] T088 `perf` Load the enquiry editor on demand. **Check** — Check initial requests and first dialog interaction.
- [ ] T089 `perf` Avoid eager loading of offscreen product routes. **Check** — Inspect idle network requests on a mobile viewport.
- [ ] T090 `test` Record a repeatable production performance baseline. **Check** — Run the same route three times and report medians.
- [ ] T091 `test` Add a client bundle regression budget. **Check** — Verify a deliberately oversized fixture fails.

## Phase 12 · Production readiness

- [ ] T092 `feat` Generate a sitemap from public routes once the domain is confirmed. **Check** — Check absolute URLs and exclude private previews.
- [ ] T093 `feat` Publish crawler directives for the confirmed production origin. **Check** — Fetch robots.txt and validate the sitemap link.
- [ ] T094 `feat` Set canonical links for catalogue and product routes. **Check** — Check query variants resolve to one canonical per page.
- [ ] T095 `feat` Provide site social preview metadata. **Check** — Inspect title, description and approved preview image URLs.
- [ ] T096 `feat` Publish product-specific sharing metadata. **Check** — Compare shared product names with the rendered headings.
- [ ] T097 `feat` Add structured product data for confirmed catalogue details. **Check** — Validate JSON and exclude invented ratings and fixed prices.
- [ ] T098 `fix` Prevent preview deployments from being indexed. **Check** — Inspect preview and production robot directives separately.
- [ ] T099 `chore` Pin a supported Node runtime range for reproducible builds. **Check** — Run clean installation and build on the chosen runtime.
- [ ] T100 `chore` Add automated pull request checks. **Check** — Exercise lint, tests and build on a test branch.
- [ ] T101 `chore` Scan tracked changes for accidental credentials in CI. **Check** — Use a synthetic fixture and confirm redacted failure output.
- [ ] T102 `test` Check local links in the production build. **Check** — Crawl rendered internal URLs and report broken destinations.
- [ ] T103 `test` Check external contact destinations without sending messages. **Check** — Inspect WhatsApp and Instagram targets in built pages.
- [ ] T104 `test` Verify contact functionality without local environment files. **Check** — Build in a clean checkout and inspect outbound links.
- [ ] T105 `docs` Write a product photo replacement guide. **Check** — Follow it with a disposable test image and verify aspect ratios.
- [ ] T106 `docs` Document production verification and rollback. **Check** — Dry-run the release checklist against a known commit.
