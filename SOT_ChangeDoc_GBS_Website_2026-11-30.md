# SOT Change Doc: Gigi's Behavior website rebuild and launch

**Covers:** the website build chat from Nov 23 to Nov 24, 2026, through the gigisbehavior.org launch, audited against the live site on Nov 30, 2026.
**Prepared by:** Claude for JM.
**Supersedes:** `claude/SOT_ChangeDoc_Launch_2026-11-24.md`. Every item in it is carried into this document, expanded and checked against the live site.
**Companion:** `claude/SOT_ChangeDoc_Triage_2026-11-24.md` (the triage tool, built in a separate chat). This document only records the triage decisions made in this chat (Section 11).

**Targets:**
- **GBS** = `WIP_GBS_BrandMessaging_2026-11-03_Claude_v2.6.md`, to become v2.7. Section numbers (§) refer to v2.6.
- **DS** = `SOT_gigis-design-system-2_12.md`.
- **Gigi's** = `SOT_GIGIS_BrandMessaging_2026-11-03_v2_13.md`.

**Status key:**

| Tag | Meaning |
|---|---|
| **LOCKED** | Justin decided it in this chat. |
| **TEAM** | From the Nov 24 team feedback file or the team's class descriptions, approved by Justin. |
| **LIVE** | Shipped on gigisbehavior.org and approved through "ship it," but the exact wording was drafted in the build, not dictated. Adopt it as written, or edit it in v2.7. |
| **DECIDE** | Found in the Nov 30 audit: the live site and an SOT rule disagree. Each one has a recommendation. |
| **PENDING** | Still open. |

**Nothing here is clinical or legal sign-off.** Items that touch clinical claims (Sections 6 and 7) still need the clinical review the v2.6 approval gates call for.

---

## 0. Launch record

| Item | Detail |
|---|---|
| Live date | Tuesday, November 24, 2026 (late evening ET) |
| Address | https://gigisbehavior.org (https through AutoSSL, certificate issued 11:17 p.m. ET) |
| Hosting | GoDaddy cPanel Web Hosting Deluxe, 36-month term. Static HTML/CSS/JS in `public_html`. |
| Domain | Connected through the hosting plan ("Yes, use domain"), which disconnected the old Websites + Marketing site. |
| Source code | GitHub `jtmckinniss/gbs-website`. `main` matches the live site at commit 7782cb9. Ongoing work happens on `redesign`, which is reviewed on the Netlify staging site. |
| Release process | Edit on `redesign`, review on staging, and Justin says "ship it." The release is then merged to `main`, zipped and uploaded to `public_html`. Every zip comes with the GoDaddy upload steps. |
| Pages (7) | Home, Behavioral Training, Behavioral Modification, Behavioral Medicine, Cost Transparency, For Referring Vets, For Existing Clients |
| Not live (Phase 2) | Meet the Team. The old URL redirects to the homepage. |

---

## 1. Brand identity and business details (GBS front matter, §01; new "Business details" entry)

| # | Change | Status |
|---|---|---|
| 1.1 | **Public business address: 6175 Wright Rd, Canal Winchester, OH 43110.** Use it in exactly this form everywhere: the site, its search data for Google, Google listings and directories. | LOCKED |
| 1.2 | **gigisbehavior.org has no email.** No mail service runs on the domain, so domain and DNS changes never affect email. *Correction:* earlier build notes said email for the domain ran through GoDaddy Email & Office. That was wrong. | LOCKED (fact) |
| 1.3 | **Web address:** gigisbehavior.org is live as the public address. It moves under gigis.org long-term (no change from §front matter). | Reconfirmed |
| 1.4 | **Public phone number:** none chosen. Add it to the site's search data once decided. | PENDING |
| 1.5 | **Google Business Profile:** Gigi's Behavior has always run through the main Gigi's listing. The recommendation is a separate "Gigi's Behavior" listing after launch: behavior or veterinary category, its own phone and hours, the same address, owned by the same Google account. Google allows department listings that "operate as distinct entities" with a different name and category. | PENDING (Justin to decide) |
| 1.6 | **Search identity:** the site describes Gigi's Behavior to search engines as a veterinary behavior service ("VeterinaryCare"), with the tagline as its slogan, the address above, "Central Ohio" as the service area and Gigi's (gigis.org) as the parent organization. | LIVE |

## 2. Tagline and anchor phrases (GBS §08; Gigi's §06)

| # | Change | Status |
|---|---|---|
| 2.1 | **"Judgement Free Behavior Care. At Every Stage." is the Gigi's Behavior tagline.** | LOCKED |
| 2.2 | **It is used broadly, overriding the §08 rule that anchor phrases are "used sparingly enough that none becomes a slogan."** The reason: it ties Gigi's Behavior to the parent brand's Judgement Free Adoption™. The "sparingly" rule still governs every other anchor phrase. | LOCKED |
| 2.3 | **Where it appears:** the homepage sticky bottom bar (it left the hero eyebrow; see 11.2); the footer of every page; under the Modification hero buttons; under the headline of the free call popup; the homepage browser title ("Gigi's Behavior \| Judgement Free Behavior Care. At Every Stage."); the end of every page's search description. Replace the §08 line "used in the hero tagline and the footer" with this list. | LOCKED |
| 2.4 | **"Judgement Free" is title case every time, including in short UI lines** ("Judgement Free. Change anything, anytime." in the triage tool; "It only takes a few minutes. Judgement Free." on the Training page). This restates Gigi's §05; the triage panel briefly said "Judgement free" and was corrected. | LOCKED |
| 2.5 | **Footer copyright line:** "© 2026 Gigi's. All rights reserved. Judgement Free Adoption™". This places the parent trademark next to the Gigi's Behavior tagline on every page. | LIVE |
| 2.6 | **Core anchors in use on the site** (add a "where it lives" note to §08): "Behavior is mental health." (homepage); the Judgement Free line, "If your dog struggles, you're not alone…" (Modification); its animal version, "If your animal struggles, you're not alone. Most animals need behavioral support…" (Medicine); "Real impact is measured in months, not days." (homepage, twice); "You don't have to figure this out alone." (homepage and Modification closing sections); "Not sure where to start?" (care navigation blocks). | LIVE |
| 2.7 | **New supporting lines on the site:** "What progress looks like (hint: it's not perfection)"; "The harder the problem, the fewer who can help."; "One team, working together for your dog."; "Your trusted partner for behavior." (For Vets); "Transparent pricing. No surprises." (Cost and service pages); "Welcome back. Your care, all in one place." (For Clients). Decide whether any of these become anchors. | LIVE |

## 3. Analogies (GBS §02, §03, §06)

| # | Change | Status |
|---|---|---|
| 3.1 | **Each stage has one fixed analogy:** Training is "your dog's life coach," Modification is "your dog's therapist" and Medicine is "your **animal's** psychiatrist." The Medicine analogy changes from "dog's" to "animal's" because Medicine also sees cats. | LOCKED |
| 3.2 | **The lead-in depends on where the analogy appears. All four forms are approved:** | LOCKED |

| Location | Form | Live example |
|---|---|---|
| Service page hero (Gluten handwriting line under the H1) | "We're like…" | "We're like your dog's life coach." |
| Care team section intro on a service page (about the clinicians) | "They're like…" | "They're like your animal's psychiatrist." |
| Homepage stage cards and the Services menu | "Think of it as…" | "Think of it as your dog's therapist." (the role word is bold in the menu) |
| Triage result pathway cards | "Like your…" | "Like your dog's life coach or therapist" |

| # | Change | Status |
|---|---|---|
| 3.3 | **Retire the v2.6 §03 forms** "Think of them as your dog's life coach / therapist / psychiatrist — diagnosing the why behind the behavior." "They're like…" replaces "Think of them as…". | LOCKED |
| 3.4 | **The §06 rule stands:** analogies are educational comparisons, never literal titles. | Reconfirmed |
| 3.5 | **"Personal trainer for your dog's mind"** stays retired. | Reconfirmed |

## 4. Language rules (GBS §06; Gigi's §05)

| # | Change | Status |
|---|---|---|
| 4.1 | **No team member names anywhere on the site.** Roles only: Veterinary Behaviorist, Behavioral Medicine Tech, Certified Dog Behavior Consultant, Credentialed Trainers, Client Success Manager, on-site veterinarian. This replaces the §03 rule naming Dr. Gilbert-Gregory and Dr. Meghan Herron, and the §02/§09 lines that put Dr. Gilbert-Gregory in client copy. The homepage named quote attribution was also removed. | LOCKED |
| 4.2 | **"Credentialed Trainers"** replaces "Behavior Trainers" as the Training role label (§03, §11 Cross-Document Alignment). | TEAM |
| 4.3 | **"Safer" is not used** in medication or care copy. **DECIDE:** v2.6 §06 still lists "Safer outcomes" under Use, §08 keeps "The safest outcomes are the right outcomes" and §10 says "safer routines." Recommend removing "safer/safest" from the Use list and the anchor, and rewording §10 to "fewer reactions, shorter recovery times, steadier routines." | LOCKED (ban); DECIDE (scope) |
| 4.4 | **"Low-stress" is never used.** It's someone else's trademark. Class copy was rewritten without it ("in a calm, controlled setting"). Add it to the §06 Avoid list. | LOCKED |
| 4.5 | **"Obedience":** Training copy reframes it rather than using it: "training is more than getting your dog to listen. It's the foundation of a healthy relationship." The word itself isn't on the live site. Add to §06: avoid "obedience" in brand copy. | TEAM |
| 4.6 | **"Veterinary," never "medical"** (Gigi's §05). **DECIDE, four live breaches:** (a) homepage "Medical behavior specialists barely exist" → "Veterinary behavior specialists barely exist"; (b) Medicine "a full medical and behavioral assessment" → "a full veterinary and behavioral assessment"; (c) For Clients "seek in-person medical care first" (it's about the animal) → "seek in-person veterinary care first"; (d) For Clients "Not for medical emergencies." → "Not for emergencies." The acknowledgement line "medical or veterinary attention" covers people and animals and can stay. | DECIDE |
| 4.7 | **"Pet":** never in brand copy (§02). **DECIDE, two live uses:** (a) For Clients "Refills and pet supplies" and "shop animal care supplies" → "Refills and supplies"; (b) the Vello example screen shows "MY PETS" because it copies Vello's own interface. Recommend keeping (b) as a faithful screenshot of a third-party product and fixing (a). | DECIDE |
| 4.8 | **"Private":** Gigi's §05 and GBS §06 say never "private." The live site says "6 private sessions · Credentialed Trainer" and "Six private sessions following the Skills & Manners curriculum," and the triage T5 message says "available in a private setting." Justin approved "private" in the 1-on-1 card description. **DECIDE:** log a scoped exception ("private" may describe 1-on-1 Training sessions; "1-on-1" stays the session name), or change both to "6 sessions." | DECIDE |
| 4.9 | **Role labels are capitalized as titles.** **DECIDE, lowercase uses on the site:** "our credentialed trainers build confidence" (Training hero), "led by a credentialed trainer" (care team), "guided by credentialed trainers" (Puppy popup), "a credentialed trainer" (1-on-1 popup). Recommend capitalizing to match "Credentialed Trainers." | DECIDE |
| 4.10 | **"Behavior Consultant" short form:** the Modification steps and the Cost page meta lines say "your Behavior Consultant" and "Behavior Consultant." The title is "Certified Dog Behavior Consultant" (§03). **DECIDE:** allow "Behavior Consultant" as a second-reference short form in meta lines and steps, or spell it out. Recommend allowing it after the full title appears on the page. | DECIDE |
| 4.11 | **"Animal" in client copy** is now used throughout the Medicine page, both conflict boxes, the For Clients page and the triage tool. This reverses the v2.5 rule ("animals only in booking, legal and policy contexts"). Proposed rule: "dog" by default; "animal" for Medicine, conflict between animals, the triage tool and existing-client pages, which serve dogs and cats. Triage change doc 3.1 records Justin's "Animal." | LOCKED (expanded scope: LIVE) |
| 4.12 | **Cats:** besides the line under the Medicine hero ("We see cats, too. Behavioral Medicine is available for dogs and cats.", with a serif lead-in and a hand-drawn asterisk), cats appear in the triage tool. Amend §02 "nowhere else" (also triage change doc 2.3). | LOCKED |
| 4.13 | **AP style, no serial comma** (Gigi's §05). **DECIDE:** the audit found 17 serial commas in live copy (Appendix B). Recommend a cleanup pass. | DECIDE |
| 4.14 | **"1-on-1"** is the only form for individual sessions, including "Skills & Manners: 1-on-1" and "1-on-1 Training." | Reconfirmed |
| 4.15 | **"Families," never "owners."** No "owner" on the live site. | Reconfirmed |
| 4.16 | **No emoji.** | Reconfirmed |
| 4.17 | **Service names in body copy are plain text,** not ALL CAPS italic. The site follows this; v2.6 §02 and §06 still carry the old rule (also triage change doc §5). | LOCKED (earlier); fold in |
| 4.18 | **"Medicine Led" vs "Medicine-led":** appointment titles keep the catalog form without a hyphen ("Medicine Led Modification Starter Session (Virtual)"); the pathway name and Cost page card titles use "Medicine-led Modification." Write this into §02 Naming Conventions. | LIVE |

## 5. Stages of care and page structure (GBS §02, §04; DS B2.1)

| # | Change | Status |
|---|---|---|
| 5.1 | **Service-line headlines:** Modification "Modification is where progress happens." and Medicine "Medicine treats the brain behind the behavior." stay. **Training's hero headline changes** from "Training is the foundation of a healthy mind." to **"Building the skills for a lifetime of well-being."** (only "well-being" underlined). Update §02 and §08. | LOCKED |
| 5.2 | **Hero ledes (live):** **Training:** "Behavioral Training is so much more than good manners. Through skill building, enrichment and positive guidance, our credentialed trainers build confidence, develop life skills and strengthen the relationship you share. It's the most accessible first step toward your dog's well-being." **Modification:** "Our Certified Dog Behavior Consultant helps you understand what's behind your dog's behavior and guides you both through it. 1-on-1 sessions build a custom plan, the tools to follow it and the confidence to keep going between sessions." **Medicine:** "Our Veterinary Behaviorist takes a whole-health approach, connecting your animal's physical health, brain health and behavior. Care includes diagnosis, medication support and an integrated treatment plan, with multiple 1-on-1 sessions with a specialist." **DECIDE:** "so much more than good manners" edges toward the §06 rule against "more than training" framing. It's about manners, not a stage, so it's acceptable; confirm. | LIVE |
| 5.3 | **Stage eyebrows:** "Foundations: Training," "Support: Modification," "Specialty: Medicine" label each hero, the homepage cards, the care team cards and the menu. This replaces the stage tracker described in §02 and DS B2.1 (not used on the live site). | LIVE |
| 5.4 | **Service page order (all three):** hero → how it works (cream) → care team (Kale green) → pricing (cream) → closing care navigation section. Medicine adds the medication band after the hero, and "What to expect" and "What comes next" after pricing. | LOCKED |
| 5.5 | **Medicine page order supersedes the §04 publication rule** that "What to expect sits above How it works." "What to expect" now sits below the Starting Point and pricing (team feedback). | TEAM |
| 5.6 | **Homepage service cards:** one line describing the stage plus the analogy, the starting price and "Learn more." This replaces the §02 Problem / Role / Hook three-line structure. The card photos match each service page's hero photo. | LIVE |
| 5.7 | **Homepage structure (live):** hero ("How can we help you and your dog?") → Quick links (four route cards: "My dog is struggling with something," "I want to book a class," "I'd like to talk to someone first," "I'm a vet referring a patient") → triage tool → "Behavior is mental health." with three stage cards → "Three ways to start" → "What progress looks like" → "Why specialists matter" stats → "One team, working together for your dog." → For Referring Veterinarians band → closing care navigation section. | LIVE |
| 5.8 | **The 40–87% statistic** moved from the homepage finder into a callout box in the Modification "you're not alone" section, with the source line "Range across Voith 1985; Campbell 1986; O'Farrell 1992; Martínez 2011 (per Boyd et al. 2018)." | LOCKED |
| 5.9 | **Specialist statistics on the homepage:** 25,000+ positive-reinforcement trainers worldwide; ~3,000 certified behavior consultants worldwide; fewer than 100 practicing specialty Veterinary Behaviorists in the U.S. (Medicine page: "Source: ACVB, 2026"). There's an "About these numbers" note. **DECIDE:** §10 forbids unsourced outcome statistics. These are market statistics, not outcomes, but confirm the sources behind the first two before they're repeated elsewhere. | LIVE |
| 5.10 | **The Medicine hero's specialist rarity note was removed.** The "< 100 … seriously rare" callout remains in the medication band. | LOCKED |
| 5.11 | **No "Before you schedule" section** on Medicine (triage change doc 1.4). | LOCKED |

## 6. Behavioral Medicine (GBS §02, §04, §09, §11 G1 to G4, §14.5)

| # | Change | Status |
|---|---|---|
| 6.1 | **The Medicine Starting Point is $690 for one animal, with six touchpoints.** Section headline "The Medicine Starting Point." with the handwritten subhead "one plan. six touchpoints." On the Cost page: "One price. Six touchpoints." linking to the Medicine timeline. | LOCKED |
| 6.2 | **The six touchpoints, with timing (Justin, Nov 23).** This resolves G3 for public copy: six visits; the legacy Week 4 Medicine check-in is dropped; the Month 2 check-in becomes Weeks 6–8. | LOCKED |

| Step | Timing label | Appointment (catalog title) | Led by |
|---|---|---|---|
| 1 | Day 1 | Initial Behavioral Medicine Assessment (Virtual) | Veterinary Behaviorist |
| 2 | Day 7 | Medicine Check-In (Phone) | Behavioral Medicine Tech |
| 3 | Week 2 | Medicine Check-In (Virtual) | Veterinary Behaviorist |
| 4 | Within 28 days of your assessment | In-person veterinary exam (tagged "At Gigi's") | On-site veterinarian |
| 5 | Week 4 | Medicine Led Modification Starter Session (Virtual) | Behavioral Medicine Tech |
| 6 | Weeks 6–8 | Medicine Check-In (Virtual) | Veterinary Behaviorist |

| # | Change | Status |
|---|---|---|
| 6.3 | **Timing labels are clean** ("Day 7," not "around Day 7"), with one note: "Timing is approximate. Your care team schedules each step around your animal's needs." Step 3 is led by the Veterinary Behaviorist (G3 Week 2 lead resolved for public copy). | LOCKED |
| 6.4 | **The public timeline shows no durations.** This keeps §04. The G4 duration holds (Day 1 45/60, Day 7 10/15, Starter 30/40) stay internal and open. | Reconfirmed; G4 PENDING |
| 6.5 | **The in-person exam's family-facing name is "In-person veterinary exam,"** described as "For eligible animals, an exam on our campus. Our veterinarian decides whether Gigi's can prescribe and manage your animal's behavioral medications." This makes no claim that the exam guarantees prescribing (§04 rule kept). It resolves the G4 "family-facing name" item; slot length stays internal. | LOCKED (name); clinical review per G1 |
| 6.6 | **"Medication itself is not included in the price."** Shown on the Medicine timeline ("Good to know" box) and on the Cost page. Medication management is included. | LOCKED |
| 6.7 | **Medication headline: "For some animals, medication is a game changer."** (replaces "Medication is a tool, not a setback" as the section headline after clinician feedback). "Game changer" only in conditional form ("for some," "can"), never as a promise of behavior change. | LOCKED |
| 6.8 | **Medication body (live):** "Medication can be an important part of a behavioral medicine plan. It can make learning easier, helping animals handle stress, manage their emotions and engage with the world around them. It can help your animal be ready to learn, so every Modification session counts for more. There's no one-size-fits-all approach, and medication isn't part of every plan. Your Veterinary Behaviorist will help decide whether it could benefit your animal and, if so, tailor it to their needs." The readiness line carries no money reference; "safer" was removed. Handwritten note: "needing support is normal." | LOCKED (direction); LIVE (wording); clinical sign-off per G1 |
| 6.9 | **"Medication is a tool, not a setback"** stays a §08 core anchor, but is no longer a headline. | LOCKED |
| 6.10 | **Care team (Medicine), by role:** Veterinary Behaviorist (DACVB, Fear Free Shelter Certified); Behavioral Medicine Tech (RVT, "Registered Veterinary Technician, licensed by the state," Fear Free Shelter Certified); on-site veterinarian (DVM, licensed by the state, Fear Free Shelter Certified). Intro: "Every Medicine plan is led by a board-certified Veterinary Behaviorist who looks at the whole animal behind the behavior, supported by a Behavioral Medicine Tech and an on-site veterinarian. They're like your animal's psychiatrist." The named-specialists section was removed. **DECIDE:** the site states the Behavioral Medicine Tech is an RVT. Confirm every person in that role holds the license, or label it "where applicable." | LOCKED (structure); DECIDE (RVT claim) |
| 6.11 | **On-site veterinarian role:** Gigi's can prescribe behavioral medication through this veterinarian. The hedge was removed from the care team copy. This tightens the §03 "on-site prescribing veterinarian" language for client copy; the For Vets page keeps the full clinical wording (VCPR, "after an appropriate in-person exam"). | LOCKED; clinical review per G1 |
| 6.12 | **"After the Starting Point" section:** "The Starting Point is just that. The start. Behavior care is a long-haul commitment, and most animals need ongoing Medicine check-ins and Modification sessions working together in one plan. Just like the rest of your animal's treatment, your care team will prescribe what comes next and how much." Two cards: **Continue with Behavioral Medicine** ("Check-ins with your Veterinary Behaviorist · 15–30 minute virtual check-ins · Available individually or in bundles for cost savings") and **Continue with Medicine-led Modification** ("Modification sessions with your Behavioral Medicine Tech · 20–40 minute virtual or in-person check-ins · Available individually or in bundles"). | LOCKED |
| 6.13 | **Medicine "What to expect" (four steps):** Book a call → Vet referral ("A referral from your primary veterinarian is required. Either your vet starts the process, or, with your permission, we reach out to them directly.") → The Medicine Starting Point → Progress in months, not days ("We're with you for the long haul."). | LIVE |
| 6.14 | **Urgent Behavioral Appointment: removed** from the Medicine page and the Cost page. This closes the §11 open item on its pricing, length and provider. | LOCKED |
| 6.15 | **Animals in conflict at home (Medicine):** each additional animal in conflict adds $300 to the Medicine Starting Point. Cost page: "As they progress, your care team may have more than one animal attend a single session. That decision is theirs, based on what is safe and helpful." | LOCKED |
| 6.16 | **Medicine hero:** a photo of a Gigi's veterinarian on a video visit with a family (a composite made from the staff headshot), a kale price bar ("Medicine Starting Point · $690 · One animal · Six touchpoints · See Cost Transparency"), and "Book a free call" plus "How it works." | LOCKED |
| 6.17 | **Medicine-led Modification check-ins: "20–40 minute virtual or in-person"** (triage change doc 1.3). The Cost page lists sessions at 40 min and Mini sessions at 20 min. | LOCKED |
| 6.18 | **Medicine access:** "Requires a Care Navigation Call and a referral from your primary veterinarian. Led by our board-certified Veterinary Behaviorist (DACVB)." (Cost page). | LIVE |

## 7. Behavioral Modification (GBS §02, §09, §14.4)

| # | Change | Status |
|---|---|---|
| 7.1 | **The consultant-led pathway is presented as "Consultant-led Modification"** on the Modification and Cost pages ("Led by a Certified Dog Behavior Consultant. Starts with your free Care Navigation Call."). The how-it-works heading is "How consultant-led Modification works." | LOCKED |
| 7.2 | **How it works (four steps):** Book a call → The Modification Starting Point (90-minute virtual session) → Consistent practice ("Modification happens between sessions…") → Ongoing support ("Virtual, in-person at Gigi's, or in-home for behaviorally required cases at Gigi's discretion."). | LIVE |
| 7.3 | **Modification Starting Point: $250 for one dog, 90 min, virtual.** | Reconfirmed |
| 7.4 | **Conflict between dogs replaces "$400 for two dogs":** "Each additional dog in conflict +$150, added to the Modification Starting Point." That still totals $400 for two dogs, so the number holds, but the framing changes. Cost page copy: "Your consultant will create a unique plan that works for each dog involved in the conflict. All dogs involved in the conflict are assessed at the Starting Point, though not always in the same room. As your dogs progress, your consultant may have more than one dog attend a single session." Note: "Based on the type of conflict, your consultant may request individual follow-up sessions with each dog." Update §04, §07, §09, §11 and §14.1. This also replaces the Change 04 "Interanimal Aggression Assessment" upgrades in public copy. | LOCKED |
| 7.5 | **Shared sessions are only for animals in conflict,** and the consultant (or care team) decides. | LOCKED |
| 7.6 | **Consultant-led follow-ups (live):** Virtual $125 (60 min); @ Gigi's $150 (60 min); In-home $225 (60 min, "Available in special cases when deemed necessary by the care team"). | LIVE |
| 7.7 | **In-home pricing and distance** (Consultant-led and Medicine-led): $225 within 25 miles of campus; add $50 for 25–35 miles; not available beyond 35 miles. **This supersedes v2.6** in three places: the in-home price ($175), the rule that in-home "is not listed as a bookable option on the site" (it's now listed on the Cost page, framed as care-team discretion) and the Change 04 travel tiers (10 / 20 / extended miles). | LOCKED |
| 7.8 | **Care team (Modification):** Certified Dog Behavior Consultant, with credential tiles CDBC (IAABC), CBCC-KA (CCPDT) and Fear Free Shelter Certified, plus the note "Every consultant at Gigi's holds two or more of these certifications." Card label "Support: Modification." | LOCKED |
| 7.9 | **Modification hero:** a consultant walking a black Lab in a teal bandana (tight crop, also used on the Cost hero and the homepage Modification card), a price bar ("Modification Starting Point · From $250 · One dog · 90 min virtual") and the tagline under the buttons. | LOCKED |
| 7.10 | **Consultant-led prices and the new 30-minute sessions** (v2.6 Change 01 has a "Consultant Led Mini Modification Session (Virtual), 30 min"). | PENDING |

## 8. Behavioral Training and classes (GBS §02, §09, §14.2, §14.3)

| # | Change | Status |
|---|---|---|
| 8.1 | **All classes and all 1-on-1 sessions take place in person at Gigi's.** | LOCKED |
| 8.2 | **Classes are 50 minutes.** | TEAM |
| 8.3 | **Class sizes:** Puppy Preschool up to 8 puppies; Skills & Manners up to 6 dogs ("Small groups, by design."; handwritten note "small on purpose"). | TEAM |
| 8.4 | **The catalog (supersedes the §14.2 table):** | TEAM / LOCKED |

| Format | Structure | Price | Ages and prerequisites | Notes |
|---|---|---|---|---|
| **Puppy Preschool** | 4-class series on a rotating schedule; join any week, drop in or buy the package | $42 drop-in; 4-class package $150 | 8 to 20 weeks on the day of class; at least one set of vaccines (distemper, parvovirus, Bordetella) at least 7 days before the first class; takes treats around people and dogs; an adult family member attends | Four rotating themes: Confident Care, Brave Explorers, People Are Great, Strange Is Safe. Themes restart monthly. Brief, structured play guided by Credentialed Trainers. The only place "socialization" appears. |
| **Skills & Manners: Foundations** | 6-week series | $225 | 15 weeks and older; fully vaccinated (rabies, distemper, parvovirus, Bordetella); comfortable around people and dogs; an adult family member attends | Booked as a full series. Core manners, reward-based foundations, sit / leave it / drop it / attention, intro leash skills and structured greetings. |
| **Skills & Manners: Advanced** | 6-week series | $225 | Completed Foundations or equivalent; fully vaccinated; comfortable around people and dogs | More complex cues, impulse control, real-world practice. |
| **Tricks Classes** | 8-class rotating series, a new trick each class; join any week | $42 drop-in; 4-class package $150 | 20 weeks and older; fully vaccinated; comfortable in a group. Skills & Manners Foundations (or equivalent) recommended | "Ask about evaluation for trick title recognition when your dog is ready." Advanced Tricks removed for launch. |
| **Skills & Manners: 1-on-1** | 6 sessions, in person at Gigi's | $699 | An adult family member attends | Follows the Skills & Manners curriculum (Foundations or Advanced). For families who need schedule flexibility or dogs who do better in a quieter setting. Not tailored; no 1-on-1 Tricks. |

| # | Change | Status |
|---|---|---|
| 8.5 | **No class on major U.S. holidays.** | TEAM |
| 8.6 | **Free webinars:** "How to Train / Dog Body Language" (tagged REQUIRED: every family completes it before their first class; it's added when they book) and "Potty Train Your Puppy." Both are "Free · Recorded · Watch anytime" and register at gigisbehavior.as.me/pps. They appear on both the Training and Cost pages as a dark standout box, "Start learning before your first class." | LOCKED |
| 8.7 | **Class cards** on the Training and Cost pages share one layout (group classes 2×2, then 1-on-1, then webinars, with divider lines). Each card has two buttons: **"Book now"** and **"Class details."** | LOCKED |
| 8.8 | **"Class details" popup:** "Details & prerequisites," with a checklist ("Before your first class," which merges "Who can attend" with the webinar requirement) followed by bulleted sections. It's two columns on desktop and scrolls on phones. Content comes from the team's class descriptions (Appendix A). | TEAM / LOCKED |
| 8.9 | **One booking page for all classes:** https://gigisbehavior.as.me/schedule/f381a863, from every class button, puppy and adult. This replaces the §04 and §11 placeholder and closes the "Offering Tree" open item: Acuity booking replaces it. The webinars still use /pps. | LOCKED |
| 8.10 | **Class readiness quiz: the same three questions** as §14.3. Every class button (general "Book a class" and each card's "Book now") runs it. Pass = Yes, No, No → "You're ready for class" / "Great news. We can't wait to meet you and your pup." / "Choose your class." Any other answer → "Let's find the right fit" / "Your dog may get more out of a different starting point." / **"Book a free call"** (replaces "Book a free Care Navigation Call"). An age question was briefly added as a fourth question, then removed. | LOCKED |
| 8.11 | **Training hero:** credential badges with links to each awarding body, under "Every trainer at Gigi's holds two or more of these credentials": CPDT-KSA (Certification Council for Professional Dog Trainers), Fear Free (Fear Free Shelter Certified), IAABC, KPA-CPT (Karen Pryor Academy Certified Training Partner) and CTDI (Do More With Your Dog! Certified Trick Dog Instructor). Checklist: "Group classes and 1-on-1 sessions, all in person at Gigi's / You and your dog train together. All ages and skill levels welcome / Self-schedule directly. No referral or call required." Button: "See classes & book." This closes the §11 "Class Instructor Credentials" placeholder. | TEAM / LOCKED |
| 8.12 | **Formats section:** "Two formats. Choose what fits your dog." It leads with family needs: "Some dogs thrive on the energy of a group. Others focus better 1-on-1, or your schedule needs more flexibility." | TEAM |
| 8.13 | **"Where to begin" (Training) has three cards:** Ready to book ("Book a class"); Not sure yet ("Book a free call"); **Explore first** ("Tell us what's going on." → the triage tool). | LOCKED |
| 8.14 | **The old Training cost section was removed;** pricing lives on the class cards. | LOCKED |
| 8.15 | **Overlapping ages:** Puppy Preschool (8–20 weeks) and Foundations (15 weeks and older) overlap at 15–20 weeks. **DECIDE:** confirm that a 15–20-week puppy may choose either. | DECIDE |

## 9. Care team presentation and credentials (GBS §03, §11; DS)

| # | Change | Status |
|---|---|---|
| 9.1 | **Care team sections are the same on all three service pages:** eyebrow "Your care team"; headline "The [trainers / consultants / specialists] who lead this know their work."; an intro ending in a "They're like…" analogy; role cards with a monogram ring (CT, CDBC, VB, BMT, DVM), the role title, the stage eyebrow and labeled credential tiles linked to each awarding body. The cards carry no other copy. | LOCKED |
| 9.2 | **Everyone at Gigi's is Fear Free Shelter Certified,** so every role card shows the Fear Free tile (linking to fearfreeshelters.com). | LOCKED |
| 9.3 | **The minimum-credential lines** ("two or more of these") appear on Training (hero and care team) and Modification (care team). | LOCKED |
| 9.4 | **The care team sits on Kale green** on all three pages. | LOCKED |

## 10. Cost Transparency page (GBS §07 Cost Anxiety, §14.1)

| # | Change | Status |
|---|---|---|
| 10.1 | **Hero:** "Transparent pricing. No surprises." with the handwritten note "no fine print. promise." and the photo of the consultant walking a Lab. Stage strip: "Training from $42 · Modification from $250 · Medicine from $690." | LIVE |
| 10.2 | **Sections in order:** Behavioral Training (class cards and webinars; "All Training classes book directly from the website.") → Behavioral Modification ("Requires a Care Navigation Call to schedule.") → Behavioral Medicine → Add-ons & ongoing care → free call close ("Free · No cost, no commitment · really. free."). | LIVE |
| 10.3 | **Medicine-led Modification (available after the Medicine Starting Point):** | TEAM |

| Session | Length | Individual | 4-session bundle | 8-session bundle |
|---|---|---|---|---|
| Medicine-led Modification Session (Virtual) | 40 min | $140 | $480 | $900 |
| Medicine-led Modification Session (@ Gigi's) | 40 min | $175 | $600 | $1,150 |
| Medicine-led Modification Mini Session (Virtual) | 20 min | none (bundles only) | $135 | $270 |
| Medicine-led Modification Mini Session (@ Gigi's) | 20 min | none (bundles only) | $175 | $335 |
| Medicine-led Modification Session (In-Home) | 40 min | $225 (individual only; distance rule 7.7) | none | none |

| # | Change | Status |
|---|---|---|
| 10.4 | **Mini sessions are sold in bundles only.** | LOCKED |
| 10.5 | **Medicine add-ons:** Medicine Check-In (Virtual) $210, 15 min; Extended Medicine Check-In (Virtual) $300, 30 min. Both with the Veterinary Behaviorist. **DECIDE:** the Medicine page says check-ins are "available individually or in bundles," but the Cost page lists only single check-ins (v2.6 Change 04 had sets of 1, 3 or 6). Add the bundle prices, or drop "or in bundles" from the Medicine card. | LOCKED (prices); DECIDE |
| 10.6 | **Conflict boxes:** each stage has its own box in its own section (Modification +$150 per dog; Medicine +$300 per animal), with the price as a row and "Added to the … Starting Point" as its descriptor. | LOCKED |
| 10.7 | **The page's sub-headings were restructured** for accessibility (heading levels only; no visual change). | LIVE |
| 10.8 | **Homepage card "From $690":** Medicine has a single Starting Point price, but the homepage card and Cost strip say "From $690" (to match the other stages). **DECIDE:** keep "From" for parallel structure (follow-ups exist), or use "$690" as on the Medicine page. | DECIDE |

## 11. Triage tool decisions made in this chat (supplements the triage change doc)

| # | Change | Status |
|---|---|---|
| 11.1 | **The triage tool is linked from the service pages.** Training: the "Explore first" card (8.13). Modification and Medicine: "Or tell us what's going on" under the closing buttons. **This resolves triage change doc 2.1,** which recommended removing these links unless Justin approved them; he asked for them. | LOCKED |
| 11.2 | **The homepage tagline moved from the hero eyebrow into a sticky bottom bar** (black, bright teal uppercase), made by the triage chat and accepted at launch. It is marked up as its own page region for screen readers. | LOCKED (triage change doc 4.1) |
| 11.3 | **The empty answers panel reads "Nothing picked yet."** Below it: "**Judgement Free.** Change anything, anytime.", with "Judgement Free." in bold butter. | LOCKED |
| 11.4 | **The nav's "What's going on?" link goes straight to the tool.** | LOCKED |

## 12. Navigation, buttons and site-wide components (DS B2.1)

| # | Change | Status |
|---|---|---|
| 12.1 | **Top menu (desktop):** logo · "What's going on?" · Services (dropdown) · Cost · then the right-hand buttons "Referring Vets," "Current Clients" and "Book a free call." This replaces the 6-link menu (Training / Modification / Medicine / Cost Transparency / Team / For Vets) and the Team link. | LOCKED |
| 12.2 | **Services dropdown:** "Stages of care," with three cards (eyebrow, stage name, one line plus a "Think of it as…" analogy, role word in bold) and a "Not sure where to start?" panel with "Book a free call." No prices in the dropdown. The Modification card's top rule uses deep teal, not bright teal. | LOCKED |
| 12.3 | **Phone menu:** the same links. "Referring Vets" and "Current Clients" are outline buttons. The plain-text "Submit a referral" link was removed. | LOCKED |
| 12.4 | **The active page underline** sits just under the menu label. | LOCKED |
| 12.5 | **Call CTA wording:** every call button reads exactly **"Book a free call."** "Care Navigation Call" stays the service name in body copy and the popup eyebrow. | LOCKED (earlier); reconfirmed |
| 12.6 | **Free call popup** (shown before Vello): eyebrow "Free Care Navigation Call"; headline "Here's what to expect."; the tagline; "Booking your call also sets up your Gigi's Behavior client account, so your care team has what they need from the start."; three steps (your name and contact information; a few details about your dog; choose a time for your free 15-minute call with our Client Success Manager); buttons "Continue" (opens Vello in a new tab and closes the popup) and "Not now"; handwritten note; "You'll finish on our client booking site." | LOCKED |
| 12.7 | **Urgent concern popup:** it first asks "Are you a current Gigi's Behavior client?" ("This form is for families already in care with our team."). "Yes, continue to the form" opens the urgent Jotform in a new tab. "No, not yet" shows "This form is for current clients only," tells anyone with a person or animal in danger to contact their primary care veterinarian or a local emergency veterinary hospital now, and offers "Book a free call" once everyone is safe. | LOCKED |
| 12.8 | **Referral portal popup:** "Two ways in." Returning vet → log in to rVetLink; new practice → guest referral. | LIVE |
| 12.9 | **All external booking and form links open in a new tab.** | LOCKED |
| 12.10 | **Footer:** tagline, gigisbehavior.org, "Stages of care" (three full names), "Get started" (Book a free call, Book a class, For referring vets), and a "Gigi's" column (About → gigis.org; Adoption → gigis.org/adopt-a-dog; Veterinary Services → gigis.org/rescue-vet-services-1; Give → Givecloud form), all opening in a new tab. Then the copyright line (2.5) and GIGIS.ORG. | LOCKED |
| 12.11 | **Homepage "Quick links" label** above the four route cards. | LOCKED |
| 12.12 | **Meet the Team removed for launch** (Phase 2). The nav link is gone and /meet-the-team.html redirects home. | LOCKED |

## 13. For Referring Vets (GBS §06 Vet Audience, §09, §14.6)

| # | Change | Status |
|---|---|---|
| 13.1 | **Three models, as cards** (each: title, "Submit a referral," then Cost / Paid by / Who participates / VCPR rows, then the description in its own inset box): **Gigi's-Managed Behavioral Medicine** (FEATURED), **Vet-Partnered Behavioral Medicine** (ALTERNATIVE), **Vet-to-Vet Medication Consult** (CLINICIAN-ONLY). Section headline "Choose how we collaborate." All three require a full veterinary referral. | LOCKED |
| 13.2 | **The vet-to-vet service is renamed "Vet-to-Vet Medication Consult"** (was "Vet-to-Vet Consultation" in §09/§14.6), and its scope is medication only: "A focused, clinician-to-clinician consultation with Gigi's board-certified Veterinary Behaviorist (DACVB) to discuss behavioral medication options for your patient." Behavior modification and management strategies are not included. An "Important" note sends complex cases, safety risks and full modification plans to the two full-care models. The catalog title "Vet to Vet Consulting Call" stays internal. | LOCKED |
| 13.3 | **Vet-to-Vet fee: $250 for a 20-minute consult, paid by the client** (live). This confirms the G9 fee for public copy. **DECIDE:** "Paid by: Client" on a clinician-only consult where Gigi's never contacts the client. Confirm who is billed (client or referring practice). | LIVE; DECIDE (payer) |
| 13.4 | **Model details (live):** Gigi's-Managed: Gigi's vet holds the VCPR; "No routine behavioral prescribing or follow-up for your practice while the patient is an active Gigi's client"; notes, discharges and medication updates in the referral portal "if you choose." Vet-Partnered: the referring vet holds the prescribing VCPR; Gigi's "does not hold the prescribing VCPR or issue prescriptions at any point"; "For families unable to travel to Gigi's, or practices that want to keep prescribing authority." The bullet about the alternative path reads "at any point." | LOCKED |
| 13.5 | **The "Defined appointment names" section was removed.** | LOCKED |
| 13.6 | **A sticky "Submit a referral" button** (horizontal, bottom right, stethoscope icon, always on top) replaces the in-page calls to action. The hero keeps "Submit a referral" and "How it works." | LOCKED |
| 13.7 | **No response-time promise** on the page. The bottom referral section shows two notes side by side: "Returning vets and new practices" (portal login or guest referral) and "Referral in hand vs. referral outstanding" (first available vs. a 2-week buffer). | LOCKED |
| 13.8 | **The referral process (four steps):** you submit a referral → we schedule the client (referral in hand: first available; outstanding: 2-week buffer) → Initial Behavioral Medicine Assessment (virtual) → we keep you in the loop (summary after the initial assessment). | LIVE |
| 13.9 | **The homepage For Vets band is out of step with the For Vets page.** **DECIDE:** (a) the band lists "Vet-to-Vet consultations: consult with our Veterinary Behaviorist and build a treatment plan together before you prescribe." That conflicts with the medication-only scope (13.2), and it calls the service by its old name. Recommend "Vet-to-Vet Medication Consult: discuss behavioral medication options for your patient with our DACVB." (b) "Medicine-integrated behavior care" (from §14.6) doesn't match the For Vets model names. Recommend "Gigi's-Managed or Vet-Partnered Behavioral Medicine." | DECIDE |
| 13.10 | **Referral portal:** rVetLink. New referrals go to https://gigis.rvetlink.com/referral/new; returning vets log in. This closes the §11 "Direct online referral portal" question for the For Vets page. | LOCKED |

## 14. For Existing Clients page (new; no SOT section yet)

| # | Change | Status |
|---|---|---|
| 14.1 | **Page name and navigation:** "For Existing Clients" (browser title); "Current Clients" in the menu. Hero: "Welcome back. Your care, all in one place." | LOCKED |
| 14.2 | **Order:** hero (with an example Vello portal screen) → jump bar ("Urgent behavior concern" in coral, "Non-urgent question," "Scheduling") → Quick links → Scheduling → Urgent concerns → "New to Gigi's Behavior? Start here instead." | LOCKED |
| 14.3 | **Hero list:** complete your pre-appointment form; request appointments; view upcoming appointments; manage medications. Buttons: "Log in to the client portal," "Book additional classes." | LOCKED |
| 14.4 | **Vello example screen:** "Hello, Muddah"; pet "Joe Spivey, Beagle"; practice "Gigi's Behavior, 6175 Wright Rd, Canal Winchester, OH 43110"; caption "Example portal. Your details will appear here." | LOCKED |
| 14.5 | **Quick links:** non-urgent question or update (Jotform; note "Additional appointments outside your care package may incur additional fees."); photos or videos (Jotform); refills and supplies (online pharmacy, disabled, "opening soon"). The pharmacy update card was removed. | LOCKED |
| 14.6 | **Scheduling:** "Book your next appointment." Medicine and Modification clients → "Log in to Vello"; Training clients → "Book a class" ("Your trainer's notes are in your portal after each session."). | LOCKED |
| 14.7 | **Urgent concerns:** for current clients. Lists when to use the form; review hours Monday–Friday, 8:30 a.m.–4:00 p.m., prioritized by clinical urgency; "Submitting this form does not guarantee immediate contact or intervention." An emergency box (cream with an 8px coral top border) lists emergency signs. A pre-submit checklist and acknowledgement follow. | LOCKED (layout); LIVE (wording); legal review recommended |
| 14.8 | **"Every purchase supports Gigi's mission to Save More Dogs."** **DECIDE:** Gigi's §06 requires "Save more dogs™" (sentence case, marked). Recommend "Every purchase helps Gigi's save more dogs™." | DECIDE |

## 15. Design system (DS)

| # | Change | Status |
|---|---|---|
| 15.1 | **Accessibility standard: WCAG 2.1 AA.** The launch build passed an automated audit (axe-core) with zero violations on all seven pages, desktop and phone. Every new page or component must pass before shipping. Also required: a visible "Skip to content" link on keyboard focus; image descriptions; keyboard-reachable controls with visible focus; popups that keep focus inside and close on Escape; motion that respects "reduce motion." Automated checks don't replace a screen-reader test of the main paths (booking a class, the triage tool, the free call). | LOCKED |
| 15.2 | **Butter text color is #7A5D0F** (was #8A6A12, which fell just short of AA on cream). Butter fill stays #E8C46B. | LOCKED |
| 15.3 | **Bright teal (#2AD2C9) is never used on cream or white.** Light surfaces use deep teal (#0E8079) and teal text (#0A6660). Cream and white popups and cards use deep teal top bars. | LOCKED |
| 15.4 | **Kale greens:** #16291F (section), #0F1F17 (panel), #2A4A47 (rule). | Reconfirmed |
| 15.5 | **Square buttons only; no Gluten on buttons; EB Garamond headings; Montserrat body; Gluten handwriting at weight 250.** | Reconfirmed |
| 15.6 | **Lists use the hand-drawn slanted dash bullet;** checklists use the tick. No browser-default bullets (the class popups were fixed). | LOCKED |
| 15.7 | **Section backgrounds on service pages:** how it works on cream; care team on Kale; pricing on cream. | LOCKED |
| 15.8 | **Credential tiles** (labeled tiles with a hand-drawn butter underline, linked to the awarding body) are a reusable component. | LIVE |
| 15.9 | **The homepage sticky tagline bar** is a homepage-only component (triage change doc 4.1). | LOCKED |
| 15.10 | **Photography rules:** (a) Gigi's staff, families and campus over stock wherever possible. (b) Brand colors in wardrobe and gear (teal leashes and bandanas, kale and heather teal clothing); color edits are allowed. (c) A person is retouched only at their own request. (d) No handwritten words or doodles over photos. (e) Each service page hero photo is also its homepage card photo. (f) Composites (for example, placing a staff member into a scene) are allowed for illustration; keep them believable at display size. | LOCKED |
| 15.11 | **Hero photos (live):** Home: a man training a beagle at home, with his shirt recolored kale over a heather teal tee. Training: a Gigi's trainer and a family member treating a black-and-white dog in the training room. Modification and Cost: a consultant walking a black Lab, tight crop. Medicine: a Gigi's veterinarian on a video visit (composite). Homepage collaboration image: a team member with a dog in the yard, leash and harness recolored teal. | LOCKED |
| 15.12 | **The Training photo's background whiteboard** shows old class names and "gigistraining.com." Justin chose to leave it. | LOCKED (no action) |
| 15.13 | **Browser icon:** the teal Gigi's dog mark (transparent); on a black square for phone home screens. | LIVE |

## 16. Search and sharing (new; DS or a web-standards appendix)

| # | Change | Status |
|---|---|---|
| 16.1 | **Every page has:** a title ("[Page] \| Gigi's Behavior"; the homepage uses the tagline); a search description ending in the tagline; a canonical address; link-preview tags (title, description and that page's hero photo); and the browser icon. | LIVE |
| 16.2 | **The site includes** `sitemap.xml` (7 pages) and `robots.txt` (everything allowed, sitemap listed). | LIVE |
| 16.3 | **Search descriptions (live):** **Home:** "Training, Modification and Medicine from one connected care team. Start with a free Care Navigation Call." **Training:** "Group classes and 1-on-1 training with Credentialed Trainers at Gigi's. Classes from $42." **Modification:** "1-on-1 behavior modification with a Certified Dog Behavior Consultant for fear, reactivity, aggression and conflict at home. Starting Point $250." **Medicine:** "Behavioral medicine led by a board-certified Veterinary Behaviorist (DACVB). One $690 Starting Point. Six touchpoints." **Cost:** "Clear prices for every Gigi's Behavior service, from classes to Modification and Medicine." **For Vets:** "Refer a patient to Gigi's Behavior for Training, Modification or specialty behavioral medicine with a board-certified Veterinary Behaviorist." **For Clients:** "Book your next appointment, send a question, share photos and complete your pre-appointment form." Each ends with the tagline. | LIVE |
| 16.4 | **After-launch steps (owner: Justin):** verify gigisbehavior.org in Google Search Console and submit the sitemap; update the Gigi's Google listing; decide on a separate Gigi's Behavior listing (1.5); add Bing Webmaster Tools; ask gigis.org, partner vets and directories to link to the site; ask families for Google reviews; update old links (gigis.org, social profiles, email signatures, rVetLink). | PENDING |

## 17. Hosting, redirects and security (operational)

| # | Change | Status |
|---|---|---|
| 17.1 | **Redirects from the old Websites + Marketing pages** (permanent, in `.htaccess`, mirrored in `netlify.toml` for staging): /000061752018 → For Clients; /for-vets → Referring Vets; /for-behavior-pros → home; /our-experts → home; /specialties-&-services → home (stages); /service-prices-&-packages → Cost. /meet-the-team.html → home (temporary). | LOCKED |
| 17.2 | **No credentials in site code** (API keys, the future Acuity API, rVetLink, FTP passwords). If automatic publishing from GitHub to GoDaddy is set up, the FTP details go only into GitHub Secrets (FTP_SERVER, FTP_USERNAME, FTP_PASSWORD), entered by Justin, never in chat or files. | LOCKED |
| 17.3 | **Domain changes touch only the website records** (A record `@`, `www`). The domain has no email (1.2). | LOCKED |
| 17.4 | **Cancel the old Websites + Marketing plan** once the new site loads reliably everywhere. | PENDING |

---

## 18. What this retires or replaces in GBS v2.6

| v2.6 location | Retire or replace with |
|---|---|
| Front matter, §02, §03, §09 | Every client-facing mention of Dr. Gilbert-Gregory and Dr. Meghan Herron (4.1). |
| §02 Training headline | "Building the skills for a lifetime of well-being." (5.1) |
| §02, §03 analogies | Location-based forms; Medicine is "animal's psychiatrist" (Section 3). |
| §02 Naming Conventions | The ALL CAPS italic service-name rule (4.17); add the "Medicine Led"/"Medicine-led" rule (4.18). |
| §02 stage tracker | Stage eyebrows (5.3). |
| §02 Problem / Role / Hook | One line plus analogy, price and "Learn more" (5.6). |
| §02 Dog Language, §06 Avoid | Expanded "animal" scope (4.11); cats also in the triage tool (4.12). |
| §03 role labels | "Credentialed Trainers" (4.2); "They're like…" (3.3); credential placeholders replaced (8.11). |
| §04 Medicine Starting Point | The six-touchpoint timeline (6.2); exam name (6.5); "What to expect" placement (5.5). |
| §04 Entry Price Points, §07, §11, §14.1 | "$400 for two dogs" becomes "+$150 per additional dog in conflict" (7.4). |
| §04, §11, §14.3 booking placeholders | Acuity class page (8.9); Vello for the call (12.6). |
| §06 Use list, §08, §10 | "Safer," "safest" (4.3, DECIDE). |
| §06 Medication Language, §08 | "For some animals, medication is a game changer." as the headline (6.7). |
| §08 Primary Tagline | Broad use; the new placement list (Section 2). |
| §11 open items | Closed: booking URLs, Urgent Behavioral Appointment, class instructor credentials, Offering Tree, Direct referral portal (For Vets page). |
| §13 Change 04 | Interanimal Aggression Assessment upgrades → conflict pricing (7.4); in-home travel tiers → 25/35-mile rule (7.7). |
| §14.2 | The catalog table (8.4). |
| §14.3 fail button | "Book a free call" (8.10). |
| §14.4 in-home | $225 and listed on the Cost page (7.7). |
| §14.5 urgent appointment | Removed (6.14). |
| §14.6 Vet-to-Vet | "Vet-to-Vet Medication Consult," medication-only, $250 / 20 min (13.2, 13.3). |

## 19. Approval gates (§11 G1 to G10): status after launch

| Gate | Status |
|---|---|
| G1 Clinical authority | **Open.** The live copy states Gigi's can prescribe through the on-site veterinarian after an exam (6.5, 6.11). Clinical and counsel review of that wording is still due. |
| G2 Licensure | **Open.** No 14-day or cross-state claims on the site. |
| G3 Bundle | **Resolved for public copy:** six touchpoints, with the Week 2 lead as Veterinary Behaviorist (6.2, 6.3). Internal bundle composition is still to be confirmed. |
| G4 Durations | **Partly resolved:** exam name set (6.5). Durations stay internal and open. |
| G5 Referral exception | **Open.** |
| G6 Pharmacy | **Open.** The refill link is shown as "opening soon." |
| G7 Payments | **$690 is live and firm** (triage change doc 1.1). Treatment of earlier $590 purchasers is an operations question. |
| G8 Portal | **Open.** The For Vets page says notes and medication updates arrive in the referral portal "if you choose." |
| G9 Vet-to-Vet terms | **$250 / 20 minutes is live.** Payer still to confirm (13.3). |
| G10 Site and rollout | **Done.** Launched Nov 24 (Section 0). |

---

## Open items carried forward

1. Consultant-led prices and 30-minute sessions (7.10).
2. Public phone number (1.4) and the Google Business Profile decision (1.5).
3. Vet-to-Vet payer (13.3).
4. All DECIDE items: 4.3, 4.6, 4.7, 4.8, 4.9, 4.10, 4.13, 5.2, 5.9, 6.10, 8.15, 10.5, 10.8, 13.9, 14.8.
5. Clinical sign-off on the medication and prescribing copy (G1).
6. Phase 2: Meet the Team page; a homepage class schedule promotion (possibly pulling from the Acuity API, server-side only); Tricks Foundations and Tricks Advanced; the triage backlog (`claude/Triage_Phase2_Backlog.md`).
7. Cancel the old Websites + Marketing site (17.4); after-launch search steps (16.4).
8. Governance: v2.6 is still a WIP draft. Merge this doc and the triage change doc into v2.7, then decide whether GBS adopts the masterbrand regime and moves to the SOT_ prefix (§11 Governance).

---

## Appendix A: class detail popup content (live, from the team's class descriptions)

**Shared lines:**
- **Webinar:** "Complete our complimentary How to Train / Dog Body Language webinar before your first class (added when you book)."
- **Vaccines (adult classes):** "Fully vaccinated by a veterinarian against rabies, distemper, parvovirus and Bordetella."
- **Family:** "An adult family member attends every class."

**Puppy Preschool.** 4-class series · 50 min · Capped at 8 puppies.
- **Overview:** "Designed for young puppies and their families during a critical developmental window. Reward-based, evidence-informed training and structured social experiences build early confidence and the foundational skills that support long-term behavioral health."
- **Who can attend:** puppies 8 to 20 weeks old on the day of class; at least one set of vaccines (distemper, parvovirus, Bordetella) from a veterinarian, given at least 7 days before the first class; puppies who can take treats comfortably around other people and dogs; an adult family member attends.
- **Four rotating themes:**
  - Confident Care: handling, nail trims and mock exams that make vet visits and grooming feel safe.
  - Brave Explorers: new surfaces, sounds and puppy-safe obstacles that build curiosity over caution.
  - People Are Great: meeting people in hats, costumes and mobility aids.
  - Strange Is Safe: gentle exposure to the unexpected, like umbrellas, skateboards and thunder.
- **Good to know:** themes restart monthly, so there is no wrong week to begin; drop in, buy the 4-class package, or both; play sessions are brief, structured and guided by credentialed trainers; no class on major U.S. holidays.

**Skills & Manners: Foundations.** 6-week series · 50 min · Capped at 6 dogs.
- **Overview:** "For dogs and families building foundational skills that translate into real life: clear communication, everyday manners and practical, reward-based training in a structured group setting."
- **Who can attend:** dogs 15 weeks and older; vaccines; comfortable working around people and other dogs; family.
- **What you'll learn:** core manners for daily life; foundations of reward-based training; essential cues like sit, leave it, drop it and attention skills; introductory leash skills and structured greetings.
- **Good to know:** booked as a full 6-week series; no class on major U.S. holidays.

**Skills & Manners: Advanced.** 6-week series · 50 min · Capped at 6 dogs.
- **Overview:** "Builds on Foundations with more complex cues, impulse control and real-world skills, so good manners hold up in busier, less predictable places."
- **Who can attend:** completed Foundations or equivalent skills; vaccines; comfortable around people and other dogs; family.
- **What you'll learn:** more complex cues; impulse control; practicing skills in real-world settings.
- **Good to know:** as Foundations.

**Tricks Classes.** 8-class series · 50 min.
- **Overview:** "For dogs and families who want to expand skills, build confidence and strengthen engagement. Each class introduces new behaviors and enrichment-based learning in a guided setting."
- **Who can attend:** dogs 20 weeks and older; vaccines; comfortable working in a group; family.
- **Recommended:** Skills & Manners Foundations, or equivalent foundational skills.
- **Good to know:** eight rotating classes, each with a new trick, then the series repeats; join any week; drop in, buy a 4-class package, or both; ask about evaluation for trick title recognition when your dog is ready.

**Skills & Manners: 1-on-1.** 6 sessions · In person at Gigi's.
- **Overview:** "The Skills & Manners curriculum, delivered 1-on-1 with a credentialed trainer. The same skills as group classes, without the group."
- **Who it's for:** families who need schedule flexibility; dogs who do better in a quieter setting.
- **What you'll learn:** the full Skills & Manners Foundations or Advanced curriculum.
- **Before your first session:** family; webinar.

## Appendix B: serial commas in live copy (for 4.13)

1. Home: "genetics, environment, stress, and fear and it responds…" (drop the serial comma; add a comma before "and it responds," which starts a second clause)
2. Training and Cost: "Drop in, buy the 4-class package, or both"
3. Training and Cost: "Advanced manners, impulse control, and real-world skills"
4. Training and Cost: "with just you, your dog, and your trainer"
5. Training: "when it meets, how many spots are left, and what it costs"
6. Modification: "feel safe, respond calmly, and build resilience"
7. Modification: "share history, set goals, and leave with"
8. Modification: "Virtual, in-person at Gigi's, or in-home"
9. Modification: "review your dog's behavior concerns, answer your questions, and guide you"
10. Medicine: "behavior history, confirm your vet referral, and guide you"
11. Cost: "history, goals, and a clear behavior plan"
12. Cost: "Behavior planning, medication management, and specialist follow-up"
13. Cost: "answer your questions, and help you find"
14. For Vets: "history, presenting complaint, and any current medications"
15. For Clients: "complete intake forms, and stay connected"
16. For Clients: "tail chasing with trauma, or breaking out of crates"

## Appendix C: link registry (live destinations)

| Purpose | Destination |
|---|---|
| All class booking | https://gigisbehavior.as.me/schedule/f381a863 |
| Free webinars (registration) | https://gigisbehavior.as.me/pps |
| Free Care Navigation Call (after the popup) | https://app.vello.idexx.com/book/hcNFo5meTuC2VaM_ydL3mw |
| Client scheduling (Medicine, Modification) | https://app.vello.idexx.com/login |
| Urgent concern form | https://form.jotform.com/260484526770058 |
| Non-urgent question form | Jotform 261096363602152 |
| Photos or videos upload | Jotform 260364700508149 |
| New referral | https://gigis.rvetlink.com/referral/new |
| Referral portal login | https://gigis.rvetlink.com/Account/Login?ReturnUrl=%2FChart |
| Footer: About | https://gigis.org |
| Footer: Adoption | https://gigis.org/adopt-a-dog |
| Footer: Veterinary Services | https://gigis.org/rescue-vet-services-1 |
| Footer: Give | https://gigis.givecloud.co/fundraising/forms/8NDR96EK |
| Online pharmacy (refills) | Not live ("opening soon") |

---

*Gigi's Behavior · SOT Change Doc · website rebuild and launch · 2026-11-30 · prepared for JM*
