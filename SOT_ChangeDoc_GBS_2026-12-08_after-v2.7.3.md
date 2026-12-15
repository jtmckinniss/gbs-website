# SOT Change Doc: Gigi's Behavior after v2.7.3

**Covers:** website decisions made Dec 2 (after v2.7.3 was saved, 12:35 p.m.) through Dec 3, 2026, plus the Dec 15 Cost page change (C13), checked against the site on staging.
**Prepared by:** Claude for JM, 2026-12-08.
**Base document:** `WIP_GBS_BrandMessaging_2026-12-02_Claude_v2.7.3.md`. Section numbers (§) and decision IDs (D) refer to it.
**Proposed result:** v2.7.4.
**Not affected:** Brand & Messaging v2.16, Walkin' the Dog v2.2. Design System 2.16 is affected by item C11 only.

**Status key:**

| Tag | Meaning |
|---|---|
| **LOCKED** | Justin decided it. |
| **LIVE** | On the site and approved, but the exact wording was drafted in the build. Adopt it as written, or edit it here. |
| **TO DO** | Decided in the SOT, but not yet on the site. |
| **PENDING** | Still open. |

**Release status:** everything in Section C is on staging and in the Dec 3 zip (`gigisbehavior-site-2026-12-03.zip`). It's live once that zip is uploaded to GoDaddy. `main` on GitHub hasn't been updated since launch; it waits for "ship it."

---

## A. Decided in v2.7.3, not yet on the site

| # | Item | Site today | Action | Status |
|---|---|---|---|---|
| A1 | **D20: Quiz panel shadow.** No shadow at rest (Design System 2.16 A6, B2.1). | A 6px kale offset shadow. It was reduced from 10px on Dec 2, about an hour before v2.7.3 closed D20. | Remove the shadow. | TO DO |
| A2 | **D19(b): Quiz Modification pathway card.** "Like your dog's therapist." | "Like your dog's life coach or therapist." | Change the card text. The care navigation quiz is the triage chat's work; confirm it hasn't already been changed there before editing. | TO DO |

---

## B. Decisions-table changes (§11)

### Closed by the site

| ID | Resolution | Where |
|---|---|---|
| D2 | "Veterinary," not "medical," in all four places. The homepage reads "Veterinary behavior specialists barely exist," Medicine "a full veterinary and behavioral assessment," and For Clients "seek in-person veterinary care first" and "Not for emergencies." | Nov 30 cleanup |
| D3 | (a) For Clients card retitled "Refills and supplies." (b) The Vello example screen keeps "MY PETS" as a faithful copy of a third-party screen. | Nov 30 cleanup |
| D7 | Serial commas removed from live copy, including the class detail popups. | Nov 30 cleanup |
| D9 | The worldwide trainer and consultant counts are removed from the homepage (C10.3). Only the sourced U.S. count remains. | Dec 3 |
| D14 | Homepage For Vets wording matches the For Vets page: "Vet-to-Vet Medication Consult" and "Gigi's-Managed or Vet-Partnered Behavioral Medicine." The band was then slimmed (C10.2). | Nov 30, then Dec 3 |
| D15 | For Clients: "Every purchase helps Gigi's save more dogs™." | Nov 30 cleanup |

### Partly closed

| ID | Status |
|---|---|
| D5 | "Credentialed Trainer(s)" is capitalized on every site page (Training hero, formats, care team, Puppy and 1-on-1 popups). **Still open:** the quiz result messages T3 and T4 ("board-certified veterinary behaviorist," "certified behavior consultant"). That's the triage chat's piece. |

### Still open

D1, D4, D6, D8, D10, D11, D12, D13, D16, D17, D18. Nothing in this round changes them.

---

## C. New decisions (Dec 3)

### C1. Behavioral Medicine for families who can't travel (§04 Medicine Starting Point, §14.5)

| # | Change | Status |
|---|---|---|
| C1.1 | **Family-facing copy for the Vet-Partnered path.** Shown in the Medicine "Good to know" box and the Cost page Medicine section: "**Can't travel to Gigi's?** Ask about having your primary veterinarian manage prescriptions instead. The price is the same, and the in-person exam isn't included." | LOCKED |
| C1.2 | **Nothing replaces the in-person exam on the Vet-Partnered path.** It is simply not included. This settles what the family receives on that path for public copy. Add it to §14.5 and the For Vets model notes. | LOCKED |

### C2. Referrals and the Care Navigation Call (§04 The Care Navigation Call)

| # | Change | Status |
|---|---|---|
| C2.1 | **One referral answer, used everywhere:** "You can book the free call without a referral. Behavioral Medicine requires one, and with your permission we'll request it from your vet." It replaces "No referral needed to start with us." It appears under the homepage Quick links and, adapted, in the Medicine "What to expect" step 2 ("You can book the free call without a referral. Behavioral Medicine requires one from your primary veterinarian.") and the call popup ("You can book the call without a referral."). | LOCKED |
| C2.2 | **New rule: every Care Navigation Call section carries the footnote** "A Care Navigation Call does not guarantee immediate scheduling." It's a small italic line. Live in: the call popup (so every "Book a free call" button passes through it), the homepage Quick links, the closing care navigation sections on Home, Modification and Medicine, the "Not sure where to start?" boxes on Modification and Medicine, the Training "Talk to someone first" card and the Cost page close. Buttons and the Services menu carry no footnote of their own. | LOCKED |

### C3. The free call popup (§04, "The free call popup")

| # | Change | Status |
|---|---|---|
| C3.1 | **Button: "Continue to scheduling"** (was "Continue"). | LOCKED |
| C3.2 | **Step 1:** "Create your account. Your name and contact information. It takes about two minutes." The new sentence sets the expectation that the account comes before choosing a time. Vello can't show times before sign-up. | LOCKED |
| C3.3 | **Step 2:** "Tell us about your animal. A few details about your animal." (was "your dog"). The popup serves dogs and cats. Add the call popup to the §02 "animal" scope. | LOCKED |
| C3.4 | **Fine print:** "You'll finish on our client booking site. You can book the call without a referral. A Care Navigation Call does not guarantee immediate scheduling." | LOCKED |

### C4. Class readiness quiz (§14.3)

| # | Change | Status |
|---|---|---|
| C4.1 | **1-on-1 Training skips the readiness quiz.** Its "Book now" (on the card and in its Class details popup) goes straight to booking. The questions are about readiness for a group, so they don't apply. Amend §14.3 "Every class button … opens the quiz first" to "every group class button." | LOCKED |
| C4.2 | **The quiz closes when its "Book a free call" result opens the call popup.** It no longer stays open behind it. | LOCKED |

### C5. Location (§14.2, §14.9; front matter Business details)

| # | Change | Status |
|---|---|---|
| C5.1 | **Class cards and the Training hero name the city:** class card meta lines end "· Canal Winchester, Ohio," and the hero reads "Group classes and 1-on-1 sessions, all in person at Gigi's in Canal Winchester, Ohio." | LOCKED |
| C5.2 | **Footer address on every page:** "Gigi's Behavior · 6175 Wright Rd, Canal Winchester, OH 43110 · Get directions" (the link opens Google Maps in a new tab). Add it to the §14.9 Footer entry, above the copyright line. | LOCKED |
| C5.3 | **No service area is stated for virtual care** until licensure limits are settled (§11 G2). | LOCKED (no action) |

### C6. Training and Modification copy (§02, §14.2, §14.4)

| # | Change | Status |
|---|---|---|
| C6.1 | **Modification step 3 is now "Practice at home":** "We'll build a plan you can practice at home. At each follow-up, we'll talk through what worked, what was hard and what needs to change." It replaces "Consistent practice: Modification happens between sessions. Your consultant gives you the tools. You do the daily work…" **Voice rule to add to §05:** say the family's part as a plan we practice together and review together, not as a warning about doing the work. | LOCKED |
| C6.2 | **1-on-1 Training vs Modification note,** under the 1-on-1 section on the Training and Cost pages: "**1-on-1 Training or Modification?** 1-on-1 Training teaches skills like loose-leash walking and everyday manners. Modification builds a plan for barking, lunging or fear. Not sure? Book a free call." Add it to §02 as the standard way to tell the two apart. | LOCKED |

### C7. Cats (§02 Dog and Animal Language)

| # | Change | Status |
|---|---|---|
| C7.1 | **Homepage cat line** under the three stage cards: "*psst.* Here about your cat? Behavioral Medicine sees cats too," with the second sentence linking to Medicine. Add it to the places cats may appear, alongside the line under the Medicine hero and the quiz. | LOCKED |
| C7.2 | **"Pet" stays banned.** A review suggested "your pet" for shared booking copy; "your animal" is used instead (C3.3). | LOCKED |

### C8. Homepage links (§02 Homepage Service Cards)

| # | Change | Status |
|---|---|---|
| C8.1 | **Stage card links read "Explore Training," "Explore Modification" and "Explore Medicine,"** not "Learn more." Replace "Learn more" in the §02 card description. | LOCKED |

### C9. Hero (§14.9)

| # | Change | Status |
|---|---|---|
| C9.1 | **Hero handwritten note:** "the call is free, and only 15 minutes." It was "it's free…" and now says outright that the call is the free thing; a class is never free. It's attached to the "Book a free call" button, so it points at that button whether the two buttons sit side by side or stack on a phone. | LOCKED (wording: LIVE) |

### C10. Homepage structure (§14.9 Homepage structure; §10)

| # | Change | Status |
|---|---|---|
| C10.1 | **"Three ways to start" is removed.** Quick links already covers talking first, booking a class and vet referrals. The referral answer (C2.1) and the footnote (C2.2) move under Quick links. | LOCKED |
| C10.2 | **The For Vets band is slimmed:** "For Referring Veterinarians" / "Your trusted partner for behavior." / "Refer to any stage of care, from group classes to specialty behavioral medicine, or consult with our Veterinary Behaviorist about medication." / buttons "Submit a referral" and "See referral options." The five-item numbered list is removed; the For Vets page carries the detail. | LOCKED |
| C10.3 | **"Why specialists matter" becomes "Why Gigi's" (the middle ground).** It keeps the headline "The harder the problem, the fewer who can help." Supporting line: "Gigi's brings all three kinds of specialists onto one team, so you can move between them as your needs change, without starting over." The three columns are Credentialed Trainers ("Every trainer holds two or more professional credentials"), Certified Dog Behavior Consultants ("Every consultant holds two or more behavior certifications") and the circled "<100" ("Practicing board-certified Veterinary Behaviorists in the U.S. One is on your team." Source: ACVB, 2026). **Removed:** the 25,000+ and ~3,000 worldwide counts, the "About these numbers" notes, and the claim that Veterinary Behaviorists are "the only professionals who can diagnose and medically treat behavioral conditions," which conflicts with the Vet-Partnered model. | LOCKED |
| C10.4 | **New homepage order:** Hero → Quick links (with the referral answer and footnote) → care navigation quiz → "Behavior is mental health." with three stage cards and the cat line → "What progress looks like" → "Why Gigi's" → "One team, working together for your dog." → For Vets band (slim) → closing care navigation section. Replace the §14.9 "Homepage structure" entry with this. | LOCKED |

### C11. "What progress looks like" (§10, §14.9; Design System B2.1)

| # | Change | Status |
|---|---|---|
| C11.1 | **The photo is removed.** The section shows the client journey only. | LOCKED |
| C11.2 | **The graphic is a winding path through five milestones:** Week 1, Month 1, Month 2, Month 4 and Month 6. On desktop it's a wave across the page, with each milestone's text below the path. On phones it winds down the left side. | LOCKED |
| C11.3 | **It's driven by scrolling, not controls.** As visitors scroll, the dotted path draws in solid teal behind a butter marker, milestone dots fill in, each line darkens and its wins check off. Scrolling back reverses it. With reduce motion on, it shows complete. An earlier version with a slider, month buttons and a play button was retired. | LOCKED |
| C11.4 | **Desktop pacing:** the heading and the journey hold together in the middle of the screen, and **each scroll moves one milestone.** The page continues after Month 6. Screens too short to fit both (about 720px tall or less) fall back to normal scrolling. Phones are unchanged. | LOCKED |
| C11.5 | **Copy:** the lede ends "Here's how small wins add up along the way." Milestone lines: Week 1 "Day one isn't about fixing anything. It's about understanding your dog and building a plan together." · Month 1 "The first wins are small, and they count." · Month 2 "Hard days still happen. Your dog bounces back faster." · Month 4 "Moments that used to be hard start to feel manageable." · Month 6 "Calmer days are the new normal." Wins: Took a treat at the vet; Settled when the doorbell rang (Month 1) · Bounced back faster after a bark (Month 2) · Walked past the neighbor's dog (Month 4) · Loose leash for a whole block; Napped while we were out (Month 6). The note "An example journey. Every dog's timeline is different." stays, so it never reads as an outcome claim (§10). Close: "Real impact is measured in months, not days." | LOCKED (wording: LIVE) |
| C11.6 | **Design System:** record the journey as a Gigi's Behavior component in B2.1 (path, butter marker, tick boxes, desktop pinning, reduced-motion state). | LOCKED |

### C12. Small wins on service pages (§10; Design System B2.1)

| # | Change | Status |
|---|---|---|
| C12.1 | **A "small wins we love" strip on each service page,** below the how-it-works content: a handwritten label, two checked wins and a link "What progress looks like" to the homepage journey. Training: Loose leash for a whole block; Took a treat at the vet. Modification: Settled when the doorbell rang; Walked past the neighbor's dog. Medicine: Bounced back faster after a bark; Napped while we were out. | LOCKED |
| C12.2 | **Wins come only from the homepage journey's set,** so they stay consistent site-wide. | LOCKED |

### C13. Cost page: Medicine-led Modification (§14.5) [Dec 15]

| # | Change | Status |
|---|---|---|
| C13.1 | **Medicine-led Modification Session (Virtual), individual session: $150** (was $140). The 4- and 8-session bundles stay $480 and $900. Update the §14.5 table. | LOCKED |
| C13.2 | **Card order on the Cost page:** full sessions on the top row (Virtual, @ Gigi's, In-Home), then the Mini Sessions (Virtual, @ Gigi's). Use the same order in the §14.5 table. | LOCKED |
| C13.3 | **Medicine Check-In (Virtual) bundles (closes D12):** individual $210; 3-check-in bundle $400; 6-check-in bundle $600. Shown on the Cost page as rows, like the Modification cards. The Extended Medicine Check-In ($300) stays individual only, shown in the same row style. Prices from team feedback ("pretty sure"); confirm against the updated pricing spreadsheet. | ON STAGING, PRICES TO CONFIRM |

---

## D. Not adopted from the outside review (Dec 3), for the record

| Suggestion | Decision |
|---|---|
| Name the clinician beside the Medicine Starting Point | **Not now.** The no-names rule for launch stands (§03). Revisit with the Phase 2 Meet the Team page. |
| Keep the chosen class through to booking | **Later.** One Acuity page for all classes stands. A link per class type is possible once the Acuity class IDs are gathered. |
| Shorten the 9-step care navigation quiz | **Measure first.** Added to the triage backlog. |
| "Your pet" in shared booking copy | **No.** "Pet" is banned; "your animal" is used instead (C3.3). |

## E. Open items carried forward

1. A1 and A2: apply D20 and D19(b) on the site.
2. D1, D4, D5 (quiz part), D6, D8, D10 to D13, D16 to D18.
3. Public phone number and the separate Google Business Profile listing (front matter, PENDING).
4. Real-device testing: iPhone with Safari and VoiceOver, at large text size, through both quizzes and both popups.
5. Booking measurement: completed calls and class registrations, from Vello and Acuity reports or site analytics.
6. "Ship it" after the Dec 3 zip is live, so `main` matches the site.

---

*Gigi's Behavior · SOT Change Doc · after v2.7.3 · 2026-12-08 · prepared for JM*
