# Portfolio roadmap
- [x] Build semantic light design system and shared navigation.
- [x] Build home, about, expertise, experience, projects, and contact pages from verified resume content.
- [x] Add portrait, PDF download, project filtering/case studies, and email-draft contact flow.
- [x] Add metadata and tests; verify desktop/mobile interactions and build signals.

## Premium polish
- [x] Refine introduction, navigation, and two-column project gallery.
- [x] Build five illustrative previews and structured case-study details.
- [x] Add viewport reveals, verified counters, and interactive architecture flow.
- [x] Verify tests, keyboard interactions, reduced motion, and device layouts.

## Dark mode and expertise
- [x] Add a shared theme toggle with remembered appearance and dark semantic colors.
- [x] Add descriptive, smoothly animated skill tooltips with keyboard and touch access.
- [x] Verify theme switching, tooltips, reduced motion, and screen sizes.

## Mobile skill blocks and appearance animation
- [x] Arrange mobile skills into compact blocks while preserving desktop lists and tooltips.
- [x] Animate light/dark switching smoothly in both directions with reduced-motion support.
- [x] Verify mobile layouts and theme transitions.

## Individual project pages and testimonials
- [x] Replace project dialogs with shareable case-study pages and back/next navigation.
- [x] Add clearly labeled testimonial placeholders above the footer on all pages.
- [x] Replace the placeholders with the seven real testimonials Rudresh supplied.
- [x] Verify direct links, navigation, metadata, themes, and mobile layouts.

## Expertise skill icons
- [x] Add a theme-matched icon for every skill while preserving labels and tooltips.
- [x] Verify icon coverage, light/dark appearance, desktop/mobile layouts, and tooltip interactions.

## Home metrics: code volume
- [x] Add a "Lines of code written" card showing 1B+ with the same count-up motion.
- [x] Verify the five-card band on desktop, tablet, and mobile with no overflow.

## Realistic client globe
- [x] Add a realistic, interactive Earth near the bottom of Home with the seven confirmed client countries.
- [x] Preserve quick navigation, both themes, reduced motion, offscreen pausing, and a static fallback.
- [x] Test country data and verify the rendered globe and interactions on desktop and mobile.

## Certifications page
- [x] Add a `/certifications` page with issuer badge cards, issuer filter, status, and verification links.
- [x] Add Certifications to the header and mobile menu, sitemap, and structured data.
- [x] Verify tests, build, header fit at 1024px, light/dark themes, and mobile layout.
- [x] Add Rudresh's five verified certifications exactly as issued (Anthropic, Databricks Academy, Microsoft).

## Training page
- [x] Add a `/training` page with stats, Full Stack and GenAI course cards, expandable syllabi, delivery formats, and enquiry links.
- [x] Add Training to navigation (desktop leaves Home to the logo), sitemap, and Course structured data.
- [x] Slim the Experience training section to a teaser linking to `/training`.
- [x] Verify tests, build, header fit, themes, and mobile layout.
- [x] Add a Forward Deployed Engineering course with a Trending badge; three-column course grid.
- [x] Give each course its own page (`/training/<course>`) with the full syllabus and next-course navigation.
- [x] Add Backend Design, Database Design, Cloud Infrastructure Setup, and Databricks courses with compact cards and a category filter.
- [ ] Rudresh reviews the drafted course outlines, audiences, and format descriptions (closest look: Infrastructure and Databricks).

## Client projects and live links
- [x] Link Genie AI (Google Play) to Plant Health Advisor.
- [x] Remove the Pollstar name and link from the AI Agent Platform (Rudresh, 28 Dec 2026).
- [x] Add MealBoy, Tareek, and the Maitrii Infotech, Fundflick, AI2Go Solutions, and Qualitech Group websites with illustrative diagrams and live links.
- [x] Merge the Fund Flick Android app into the Fund Flick case study and add the Fund Flick HRMS with a full AWS + LangGraph system map.
- [x] Rudresh confirms Tareek's stack (React Native, React, Node.js, MongoDB).
- [ ] Rudresh confirms a working link for Tareek.

## Dock navigation and command palette
- [x] Replace the top nav with a floating, magnifying bottom dock (compact dock + bottom sheet on phones).
- [x] Add a ⌘K / Ctrl+K palette across pages, projects, courses, certifications, and quick actions.
- [x] Verify keyboard access, active states, reduced motion, themes, and mobile layout.

## Commercial SEO
- [x] Install the reviewed aevans-eng/seo-skill (MIT) as a project skill.
- [x] Training is the selling page; the Services page was removed at Rudresh's request, and hero and CTA links point to Training.
- [x] Keyword-targeted titles (≤60) and descriptions (≤160) on every page, plus Service, Offer, credential, and course-mode structured data.
- [x] Sitemap lastmod, descriptive portrait alt text, and a generated llms.txt for AI answer engines.
- [ ] After deploy: submit the sitemap in Search Console, share-test OG cards, and check `site:rudresh98.github.io`.

## Rajasthan, India and AI search
- [x] Landing pages for "full stack developer in Rajasthan", "in India", and "hire a freelance full-stack developer", with answer-first summaries, FAQs, contact details, and speakable markup.
- [x] Jaipur and freelance wording in the Home-adjacent titles and descriptions (contact, training, full-stack role), Rajasthan and Jaipur in `areaServed`.
- [x] `llms-full.txt`, per-page sitemap dates, and explicit AI-crawler entries in `robots.txt`.
- [x] Monthly AI-visibility prompt log in `docs/ai-visibility-log.md`.
- [x] Mobile app developer pages (global and Jaipur), and three guides (FDE, hiring a freelance full-stack developer, React Native) with Markdown copies for AI crawlers.
- [ ] More guides from real work, a "how I work" page once Rudresh supplies his actual process, and pricing only if he supplies numbers.
- [ ] Custom domain: add `public/CNAME`, change `site.url` in `src/lib/seo.ts`, re-verify Search Console, and add Bing Webmaster Tools and IndexNow.
- [x] "Freelance" and "India" in the India, GenAI, FDE and full-stack titles and descriptions, and an IndexNow key plus `yarn indexnow` to push the sitemap to Bing after each deploy (ChatGPT search reads Bing's index).
- [ ] Rudresh: verify the site in Bing Webmaster Tools (import from Google Search Console), then run `yarn indexnow` after each deploy.
- [ ] Company entity: company page and `Organization`/`ProfessionalService` JSON-LD once the legal name, address, and phone/WhatsApp are confirmed (reverses the "no services page" rule and the `makesOffer` test).
- [ ] Google Business Profile, directory listings (Clutch, GoodFirms, Upwork, LinkedIn company page), and real client reviews.
- [ ] Phone/WhatsApp on the contact and landing pages, with `telephone` in JSON-LD and click events in GA4.
- [ ] Course fees, batch dates, and certificate details on the full-stack course page, once confirmed.

## Experience route
- [x] Replace the vertical timeline with a scroll-linked road and car (after the Maitrii fleet-logistics "Route"), cards alternating sides.
- [x] Mobile lane with the car driving down, reduced-motion parking, and light/dark verification.
