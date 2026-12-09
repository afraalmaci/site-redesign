# To confirm with Dekimo

Decisions taken as defaults during the redesign. Each needs Dekimo's confirmation before launch.

## Job applications: retention period (6 months)

- **Current setting:** applications and CVs are deleted 6 months after they arrive.
- **Why:** GDPR requires a fixed storage period for applicant data. 6 months is a common default for unsuccessful candidates.
- **Ask Dekimo:**
  - Which period do they use today? Legal or HR may already have one.
  - Do they want a longer period with the candidate's consent (e.g. a talent pool)?
- **Where to change it:**
  - `RETENTION_MONTHS` in `src/payload/collections/Applications.ts`.
  - The privacy text on the form reads this number automatically.
- **At deploy:** run `npm run purge:applications` daily, for example as a cron job. Without it, expired applications are not deleted.
- **Also check:** the privacy statement on the site should state the same period.

## Job applications: other open points

- **Notification:**
  - No email is sent yet when an application arrives; applications are only visible in the admin.
  - Needs an email service (chosen with hosting) and a recipient per office.
- **Application method:**
  - On-site form, same as dekimo.com today.
  - Confirm they don't want an external recruiting system instead.
- **Where CVs are stored (decide with hosting):**
  - CVs are saved to the server's disk (`private/cv-files`). The demo on Vercel has a read-only disk, so an application **with a CV fails there**: the form wrongly says the file type is not accepted. Applications without a CV work.
  - On a server with its own disk (e.g. a VPS) this works as it is.
  - On Vercel: create a separate **private** Blob store and connect the `cv-files` collection to it. The current store is public, and Payload's Blob plugin only supports public files, so this needs a small custom adapter. CVs are personal data, so they must not sit in the public store.

## Who can edit what (admin roles)

Three roles, set per person by an admin under Settings → Users:

| Role | Can do | Cannot |
|---|---|---|
| **Admin** | Everything: users, offices, menu, footer, logo, section names, privacy statement | |
| **Editor** (marketing / communication) | All website content: pages, news, cases, services, references, film, vacancies of every office | See job applications or CVs; change users or site structure |
| **Recruiter** (HR per office) | Vacancies, applications and CVs of the offices assigned to them; add contact persons | Anything else; the rest of the admin is hidden |

- Editors have no office: they work on the whole site. Offices are only chosen for recruiters.
- Applications and CVs are only visible to admins and the recruiters of that office, as the privacy statement says.
- **Ask Dekimo:** who will be admin? Who edits the website (one marketing person, several)? Which people handle recruitment, for which offices? Should office managers also post news about their office (that would need a fourth, office-scoped editor role)?

## Translations

- The FR, DE and NL texts were written by Claude and have not been reviewed by native speakers.
- **Files:**
  - `src/content/translations.ts`: homepage.
  - `src/content/careers-translations.ts`: careers pages.
- Corrections can be made directly in the admin.
- Vacancies are not translated; each one stays in the language it was posted in, as on dekimo.com.

## Contact persons on vacancies

- 19 contact persons were taken from the current dekimo.com vacancies: name, photo and email.
- **Which person is shown:** the one the vacancy text asks applicants to email. If the text names no one, the person in the page's author box.
- **Ask Dekimo to confirm the list is current.** Cases to check:
  - **Embedded Software Engineer – Zwolle:** the page shows Sjors Van Tongeren but asks applicants to email Fréderic Exelmans. We use Fréderic.
  - **Project Engineer – Goes:** the text names Wim Quist, but the email link points to André Keijts. We use Wim.
  - **Leuven and Turnhout:** these use shared mailboxes (hr.leuven@, turnhout@) with Quentin Devroe and Bart Van Dun shown as the contact.
  - **No photo on dekimo.com:** Ania Chabane Aber, Anja Van Den Broecke and Sophie Janssens. Their initials are shown instead.
- **LinkedIn:**
  - dekimo.com shows no personal LinkedIn profiles; its "LinkedIn" and "e-mail" buttons only share the vacancy.
  - Each contact now has an optional LinkedIn field. Fill it in the admin under Careers → Contact persons, if the people agree.

## Service pages

- **Content source:** dekimo.com/solutions and its sub-pages, captured 2026-12-05.
  - Titles, headlines, intros and one-line descriptions use dekimo.com's own FR and DE wording where it exists.
  - The detail points under each capability (FR/DE), all NL texts, and the "Talk to us" / "Related cases" labels were translated by Claude. File: `src/payload/seed-data/services-content.ts`, `src/lib/services-page.ts`.
  - dekimo.com's FR product design page is in English; our FR version is a translation.
- **Inconsistent figures on dekimo.com.** Ask Dekimo which is correct:
  - PCB series size: "25 – 500.000 pieces/year" (Business profile), "100 up to 100.000 units" (Solutions overview, used on our service card) and "up to 200.000" elsewhere. The service page uses 25 – 500.000.
  - SMD capacity: 140.000 vs 150.000 components per hour. We use 140.000.
- **Contact pages on dekimo.com:**
  - Typo in an email address: `guillaule.jalo@dekimo.com` (probably `guillaume.jalo@`). Shown as on dekimo.com until confirmed.
  - The development contact list includes "Paris | Thierry D'Haeyer", who is listed for Lille everywhere else. We left that row out.
  - 40 contact persons in total (service contacts + vacancy contacts). Phone numbers shown are the direct numbers from dekimo.com.
- **Vacancy email override:** vacancies that ask applicants to write to a shared mailbox (hr.leuven@, turnhout@) now show that address next to the named person. Field: "Email for this vacancy".
- **"Read more" under each capability** (added 2026-12-07): the full text of dekimo.com's 24 solution sub-pages, so nothing from those pages is lost. File: `src/payload/seed-data/service-details.ts`.
  - **Languages:** EN follows dekimo.com. DE follows dekimo.com's German pages, except Cloud & Ops, Data & AI, IT project management and Business profile, which have no German version there. FR follows dekimo.com only for Cloud & Ops, Data & AI and IT project management. All other FR texts, all NL texts and the four German ones were translated by Claude.
  - **Gaps we filled:** dekimo.com's FR Data & AI page lacks the "Data strategy & governance" bullet, and the DE mechanical engineering page lacks the "Technologies" list. Both were translated from the English page.
  - **Fixed on dekimo.com's German pages** (machine-translation slips): "Mentor Grafiken" → Mentor Graphics, "Altium-Entwickler" → Altium Designer, "Cadence Entwurfsysteme" → Cadence Design Systems, "Linus" → Linux, "Instal-lationssoftware" → Installationssoftware, an English "Our story" heading → "Unsere Geschichte".
  - **Left out:** template leftovers repeated on several pages (a stray "Design Tools" bullet, an empty "Software" heading, a "Preventive maintenance" heading and an "As independent electronic service…" line on the wrong pages), and lead paragraphs that only repeated the first bullet.
  - **Dated statements, ask whether still true:** "It started 6 years ago" (mechanical department), "over 25 years" (vessel tracking black boxes), "over 30 years" vs "30 years" (PCB design), the software page's technology list (Windows CE, Java Webstart, ActiveX, PDA programming) and the design-tool lists.
  - **Protoweb:** the text comes from dekimo.com/protoweb/ (5 steps, why Protoweb, communication module). dekimo.com also has a newer draft (/page-protoweb141001/) with "quote within 48 working hours" and series production; which one is current?
- **Product design:** the intro and the five steps now carry dekimo.com's full text (focus groups, the four analysis questions, etc.). The page photo is the Jabbla Vibe from dekimo.com's product design page; before, it showed the eNovates charger, which is a Development case.
- **Consultancy photo:** the homepage card photo (Lambda-X instruments) is a wide product shot on white, which does not crop well. The service page uses dekimo.com's circuit-board scan instead. Dekimo may want to supply a consultancy photo (people at work).

## Case pages

- **Content source:** dekimo.com/cases, 7 cases (eNovates, Lambda-X, Dalemans, Mealhero, Lopos, Ampacimon, BubbleFlush), captured 2026-12-05.
- **Jabbla (8th case, added 2026-12-07):** dekimo.com shows it as "Case in point" on its product design page, not under /cases. EN and DE follow that page; FR and NL were translated by Claude. The card title, sector and highlights are ours. Linked to Product design and Development. There is no Jabbla logo; the case shows the exploded-view drawing from dekimo.com. Ask: may Jabbla be listed as a full case, and is there a photo of the finished product (and permission from Jabbla and Pars Pro Toto)?
  - dekimo.com has the cases in English only. The EN story follows dekimo.com's text, lightly edited for readability and split into sections ("The client", "The challenge", "What we did", "The result"). The section headings are ours.
  - All FR, DE and NL case texts were translated by Claude. File: `src/payload/seed-data/cases-content.ts`.
  - Card titles, sectors and highlights for Mealhero, Ampacimon and BubbleFlush were written by us from the case text; dekimo.com has no such summaries.
- **eNovates:** dekimo.com says the chargers are produced "in our assembly plant in Kortrijk", but the Dekimo plant is in Erpe-Mere. We wrote "in our own assembly plant". Ask which is correct.
- **Photos:** only eNovates, Lambda-X, Dalemans and Mealhero have a photo on dekimo.com. Lopos, Ampacimon and BubbleFlush show the client logo instead. Better product photos would help, especially for the overview grid.
- **Lopos quote:** the quote from "our colleague Martine" is on dekimo.com. Confirm it may be shown large, with her first name.
- **Customer consent:** check that the customers are still happy to be shown (some cases date from 2021).

## About page

- **Sources on dekimo.com:**
  - /mission: statement, the five services and the seven sectors.
  - /solutions/consultancy/vision: the vision text (shortened) and the domains.
  - Homepage counters: 480+, 550+, 25 locations, 35+ years.
  - Footer: "development teams in 19 cities".
- **Group structure** (Dekimo, Dekimo Experts, Blue Guide EMC Lab, partner Pars Pro Toto): the short descriptions were written by us from the service pages. Ask Dekimo to confirm the wording and whether Pars Pro Toto should be listed as part of "the group".
- **References:**
  - dekimo.com/references shows 522 client logos with no names, only file names. Several of those are misspelled or unclear (e.g. "onbekend", which is Dutch for "unknown").
  - The moving band shows a selection of about 60 clearly identifiable names, in their official spelling. Dekimo should confirm the list, and ideally provide a current, approved list of names they may show.
- **Translations:** FR, DE and NL were written by Claude. File: `src/lib/about-page.ts`.

## Contact page

- **No /contact page on dekimo.com.** The live site's "Contact" menu leads to six per-service contact pages and 25 location pages. Our /contact combines them: general address (info@dekimo.com), the contact persons per service (same data as the service pages), and all 25 units with address and phone. Confirm this is welcome, and that info@dekimo.com is the right general address.
- **No contact form**, on purpose (dekimo.com has none either). Can be added later; it would need storage and a GDPR text.
- **Darmstadt and Stuttgart** (Dekimo Experts) have no address or phone on dekimo.com yet; shown as "New office, address coming soon."
- **Dekimo Paris** (development, Montigny-le-Bretonneux) has no phone on dekimo.com.
- **Phone numbers** are copied from the location pages; a few were normalised in format only (e.g. "+31(0)61 550 40 81" → "+31 (0)6 15 50 40 81"). Eindhoven and Enschede share the same number on dekimo.com — confirm.
- **Fax numbers** (Erpe-Mere, Leuven, Experts Leuven, Experts Louvain-la-Neuve) and the second GSM of Experts Gent are left out.
- **Counts on dekimo.com disagree with each other**: location pages say "more than 22 locations" / "22 locations" and "more than 480 professionals", while the Contact menu lists 25 units in 19 cities. Experts Eindhoven's page lists "one in Germany (Cologne)", other Experts pages don't. Our page says "25 locations in 19 cities and 5 countries", which matches the menu.
- **Dekimo Experts Lille** lists Paris vacancies under "Current job opportunities" on dekimo.com.
- **Founding year**: the Gent location page says Dekimo was founded in 1987 as a spin-off of Ghent University. Not used yet; could go on the About page if confirmed.
- **Direct contacts on location pages** (Dieter Dalle – Aachen, Mark Patmore – Cambridge, Thomas Tillmann – Essen, Sander Bisschop – Delft) are shown on those unit cards.
- **Translations:** FR, DE and NL were written by Claude. File: `src/lib/contact-page.ts`.

## News

- **Source:** all 43 news articles from dekimo.com (WordPress, "news" category, captured 2026-12-05), with their dates, cover images and inline images. The "Overview latest news" post is a listing page, not an article, so it is left out. Old addresses are stored per article (field "source") for the redirect map.
- **Languages:**
  - dekimo.com publishes news in one language only; the FR and DE news categories are empty.
  - Our FR, DE and NL pages show those articles in their original language, with a note such as "This article is only available in English".
  - The German version of "Dekimo now also sets foot on the German market" was a separate post on dekimo.com. It is now the German version of the same article.
  - "Dekimo Kortrijk leaves the Dekimo Group" had English, Dutch and French in one post. It is split per language. The Dutch and French **titles** were translated by Claude.
  - Three older articles are not in English: "Dekimo devient membre de trois associations" (French), "Beursgadget voor WOTS 2020" (Dutch) and "Sander Bisschop wordt de nieuwe Managing Director" (Dutch).
- **Not taken over:** the embedded Google Maps (location pages will show those), and the "Dutch and French versions below" line.
- **Dead links on dekimo.com:** the challenge articles link to dekimo.com/challenge/, which returns "Page not found". The homepage links there too. The links are kept as they are; ask Dekimo whether the challenge still exists.
- **Content to check:** several articles announce events that are now in the past (fairs 2021–2026). That is fine for an archive. Ask whether old event posts should stay.
- **Translations of the page texts** (FR, DE, NL) were written by Claude. File: `src/lib/news-page.ts`.

## Location pages

- **Structure:** dekimo.com has one page per unit (25 pages). We have one page per city (19 pages, `/locations/[city]`), and each unit has its own section on it. The old unit addresses will redirect to their section, e.g. `/dekimo-experts-gent/` → `/locations/gent#…`. Reached from the Contact map ("More about …") and from the About page.
- **Stories:**
  - The unit texts come from dekimo.com's location pages. Repeated paragraphs and the hero intro were removed.
  - Blue Guide EMC Lab's test list was turned into a bullet list.
  - Lines like "Dekimo Experts is KIWA certified" are shown as subheadings.
- **Languages:**
  - dekimo.com's FR/DE versions of these pages are mostly copies of the English text. Only Essen has a real German text, and our German page uses it.
  - All other unit texts in FR, DE and NL were translated by Claude from the English (2026-12-06). Facts, names, years and figures are kept as on dekimo.com, including the office counts that differ between pages (see below).
  - File: `src/payload/seed-data/office-stories.json`. Please have native speakers review these texts.
- **Open positions** per city come from our vacancies (by office). **News per city** was linked by us: articles about opening or developing an office. Fairs and events are not linked. Please check the links.
- **Left out on purpose:** the Google Maps embed (we link "Directions" to Google Maps instead), fax numbers, and the "Programming Microcontrollers" course's "More information" button. On the Delft page that button opens a PDF with the course contents (`1240-Microcontroller-ProgrmmingContents.pdf`); we have not added it yet. Is the course still offered, and should the PDF be linked?
- **Inconsistencies on dekimo.com:**
  - Experts Lille's page lists Paris vacancies.
  - The Experts pages give different office counts ("eleven offices", "the sixth branch", …).
  - Experts Paris says "Dekimo Paris was launched in 2025", which can be confused with the development office Dekimo Paris (2026).

## Quality page (/quality)

- **Source:** dekimo.com/iso9001-2015-certificate-dekimo, which shows three certificate scans. Our /quality page shows them with their details, and adds the BELAC 082-TEST accreditation of BGEMC Lab (text from the Test & Certification page).
- **Where it is linked:** the ISO and BELAC lines in the footer.
- **Erpe-Mere certificate:**
  - The scan on dekimo.com (SGS, BE12/223574931, valid until 9 January 2028) has a large **"DRAFT"** watermark. Please send the final certificate.
  - The scope on the certificate is in Dutch; the EN/FR/DE versions are our translations.
- **Resolution:** the scans are only 724 × 1024 pixels, so the small print is hard to read. Higher-resolution files or PDFs would be better.
- **Leuven address:** the Bureau Veritas appendix lists Dekimo Leuven at Rijschoolstraat 11, 3000 Leuven. The Leuven location page says Engels Plein 35 bus 0108. Which is current?
- **Renewal:** the Bureau Veritas certificate (BE013635) expires on **5 January 2027**. The new scans can be uploaded under Quality page → Certificates.

## References (/references)

- **Content source:** all logos on dekimo.com/references, captured 2026-12-07. dekimo.com shows them in 15 rotating carousels; here they are one alphabetical grid with a search box, so every client can be found. Linked from the footer and from the client band on /about. The old /references/ address redirects here.
- **Count:** 527 logos on dekimo.com. 6 appear twice (Storex, Cenexi, Aanderaa, Anteryon, Altachem, Teledyne DALSA) and 2 have no readable name (file names "DELT" and "onbekend"); those 8 were left out. **519 clients** are shown.
- **Names:** dekimo.com gives most logos only a file name (e.g. `1240REF-76-80-03--SILEX`), often misspelled ("Bosh", "Daikiin", "ACG" for AGC, "Scalkian" for Scalian). The names were read from the logos themselves. File: `src/payload/seed-data/references.json`.
- **Names we could not read from the logo,** kept with the file name's spelling: Automation, Made for your table, MT, Ave, EZ, TEC, DP. Please check.
- **Questions:**
  - The logos were uploaded in 2021. Is the list still current? Should any client be removed (e.g. companies that no longer exist, such as Alcatel-Lucent, EADS, Eandis, KLA-Tencor under that name) or added?
  - Are all clients happy to be shown? Some may have asked not to be named.
  - The heading on /about says "550+ customers"; the page shows 519 logos. Is 550+ still right?
- **Editing:** Company → References in the CMS: one row per client (logo + name). The moving band on /about is a separate, shorter list of well-known names (About page → Locations & references).

## Consultancy vision

- dekimo.com has the vision as a separate page under Consultancy (/solutions/consultancy/vision). For us it is a section on the About page. The Consultancy page shows its first paragraph with a "Read our vision" link to /about#vision.
- The old address will redirect there.
- dekimo.com's FR "vision" page (/fr/solutions/consultancy/experts-vision) is in English.

## Redirects from the old addresses (301)

- **All 338 addresses** of dekimo.com are covered. The list comes from the sitemaps and the WordPress API, captured 2026-12-06. Each address goes to its new page in one 301. All were tested: every one ends on a working page.
- **Files:**
  - `src/redirects.json` is the list.
  - `scripts/redirects/build.py` makes the list from `scripts/redirects/dekimo-urls.txt` and our content. The script stops if an address has no rule.
- **How addresses are matched:**
  - Service pages go to the service page. Their sub-pages go to the matching capability on it (e.g. `/solutions/consultancy/pcb-layout/` → `/services/consultancy#pcb-layout`), where the "Read more" text opens by itself. French sub-page slugs (`gestion-de-projets-it`, `expertise-data-ia`, `expertise-cloud-ops`) map to the same anchors.
  - News, cases and the 44 current vacancies go to the same item.
  - Location pages go to the city page, at the unit's section.
  - The six contact pages go to Contact, with the right topic open.
  - Location tags go to the city page.
  - FR/DE addresses keep their language.
- **Choices to confirm:**
  - **Expired vacancies** (45 addresses) and the job, testimonial and "why work for Dekimo" pages go to /careers.
  - **Challenge pages** (challenges, anagrams, student solutions, record holders) go to the news article "Dekimo launches the Dekimo Embedded Challenge". On dekimo.com, /challenge/ is already a 404.
  - **/resistor-decade/** (a give-away at fairs) goes to Development.
  - **The Protoweb pages** go to PCB Assembly, at the Protoweb capability (`#protoweb`). `/business-profile/` goes to `#business-profile`.
  - **/home/** (dekimo.com's Dutch homepage, which today sends visitors to the French one) goes to our Dutch homepage.
  - **/dekimo-experts-aachen/** goes to the Aachen page. dekimo.com itself already sends this address to its homepage.
  - **Leftover pages** (password reset, FAQ, Elementor drafts) go to the homepage.
- **New pages on dekimo.com:** pages added after 2026-12-06 are not in the list. Run the script again just before going live.

## Company film

- **Source:** the video section on the dekimo.com homepage. The file is `1389-Dekimo-2024-6-1-web.mp4`: November 2024, 3 min 20 s, 1280 × 720, about 24 MB. The text next to it was taken over; FR/DE/NL are our translations.
- **Where it is shown:**
  - On the homepage, between "What we do" and "Recent work".
  - On the About page, before the vision.
  - Behind a "Film" button in the header, which opens it full screen.
  - All three come from one place in the CMS (Company → Company film).
- **Loading:** the video only loads when someone presses play. Before that, only the cover photo is downloaded. dekimo.com also had a pop-up that started the film by itself; we left that out on purpose.
- **Questions:**
  - The film is in English only. Are there FR/DE/NL versions, or subtitles?
  - Is there a higher-resolution or newer version?
  - For the live site the file should be served from a CDN (or YouTube/Vimeo). Dekimo has a YouTube channel; is the film on it?
- **In git:** the video is not kept in git (too large). The seed downloads it from dekimo.com the first time.

## Privacy statement (/privacy)

- **dekimo.com has no privacy statement.** Its only "Privacy policy" text (on /1379-faq/, a Protoweb template page) is placeholder Latin. Our /privacy page was written by us and must be checked by Dekimo's legal or HR contact before launch.
- **What it says:** only what this website actually does:
  - no advertising or tracking tools, and no cookies for visitors (only a login cookie for editors);
  - visits are counted with Vercel Web Analytics (added 2026-12-09): no cookies, no stored IP addresses; it records page, referring site, country, browser and device type, shown only as totals;
  - fonts, images and the company film come from our own server;
  - job applications: which data is stored, who can see it (recruiters of the office + site admins), deletion after `RETENTION_MONTHS` months, consent via the checkbox;
  - the GDPR rights, with info@dekimo.com as the contact.
- **Missing, to be supplied by Dekimo:**
  - The legal entity that is the data controller (company name, registered address, company/VAT number). dekimo.com does not show these anywhere.
  - Whether Dekimo has a data protection officer (DPO) or a privacy contact other than info@dekimo.com.
  - What happens to an applicant's data when they are hired, or when they agree to stay in a talent pool.
  - The processors once hosting is chosen (hosting provider, email service, visitor statistics) and how long server logs are kept.
- **If cookie-based analytics or embedded videos/maps are added later**, the "no cookies" text must change, and a cookie banner will be needed.
- **If the site leaves Vercel**, Vercel Web Analytics stops by itself (it only runs on Vercel). The paragraph about it must then be changed to the new tool, or removed.
- **Where it is linked:** in the footer next to the copyright line, and under the consent checkbox on every application form, where it opens as a pop-up so the applicant stays on the form.
- **Translations:** FR, DE and NL were written by Claude. File: `src/lib/privacy-page.ts`. Only admins can edit the page in the CMS (Pages → Privacy statement).

## Section names and addresses per language (Site → Sections)

- **What:** every section has a name and an address per language. Editors change both in the CMS (Site → Sections); the menu, footer, page titles and links follow, and old addresses redirect.
- **Proposed addresses** (FR/DE/NL written by Claude, to be checked by native speakers):
  - FR: /services, /realisations, /actualites, /carrieres, /a-propos, /references, /contact, /confidentialite, /qualite, /sites
  - DE: /leistungen, /projekte, /news, /karriere, /ueber-uns, /referenzen, /kontakt, /datenschutz, /qualitaet, /standorte
  - NL: /diensten, /cases, /nieuws, /werken-bij, /over-ons, /referenties, /contact, /privacy, /kwaliteit, /locaties
- **Pages inside a section** also have an address per language, made from their translated title (e.g. /de/leistungen/entwicklung, /fr/sites/aix-la-chapelle, /nl/locaties/aken). Cases keep dekimo.com's English address (the customer's name) and get a short address from their translated title in FR/DE/NL (e.g. /de/projekte/kompaktes-bidirektionales-v2g-ladegeraet). Vacancies, written in one language, keep one address. Editors change an address in the page's sidebar (URL), per language; the old one redirects.
- **To confirm:** are translated addresses wanted at all? dekimo.com used the same English words in every language (/fr/solutions/…).

## News translations

- **What:** dekimo.com publishes each article in one language (40 English, 2 Dutch, 1 French). On the new site every article is shown in all four languages. The translations were written by Claude, in `src/payload/seed-data/news/translations/<lang>.json`, and need review by native speakers.
- **Originals:** the Dutch and French articles stay in their own language at their original address (e.g. /nl/nieuws/beursgadget-voor-wots-2020); the other languages show the translation at an address made from the translated title.
- **Points to check (EN translations of the Dutch/French articles):** the associations' self-descriptions (Systematic, NextMove, Medicen) are translated in full; "detachering" became "secondment"; the source mixes "WOTS" and "WoTS" and both are kept as written.
- **Points to check (FR):** the recurring "About Dekimo" paragraph ("flexible staffing" → "mise à disposition flexible d'ingénieurs"); Rijkswaterstaat described as "direction générale des Travaux publics et de la Gestion de l'eau des Pays-Bas" and the safety-training list (dekimo-partners-with-rws); production terms in new-nxt-line (CMS, traversant, vernissage, enrobage); "Den Bosch" → "Bois-le-Duc (Den Bosch)"; talk, book and award titles kept in English.
- **Points to check (NL):** Liège is "Luik" in running text but office names keep the site's spelling ("Dekimo Liège", "Dekimo Experts Keulen"); "flexible staffing" → "flexibele inzet van personeel", "ICT/technical staffing" → "detachering"; the RWS project name "Servicepunt Maritieme Informatievoorziening" (check the official name); some Flemish words (kmo's, verhuis, rekrutering) may need a more neutral choice; "(in het Nederlands)" after Dutch talk titles is redundant on a Dutch page. Source facts kept as stated: dekimo-experts-lille says "17 European offices" but lists 13 cities.
- **Points to check (DE):** "LVD" kept in the recurring "About Dekimo" list (German usually says NSR); "flexible staffing" → "flexibler Personaleinsatz", "detachering" → "Personalüberlassung"; new-nxt-line uses "BE/h" for cph and "THT-Prozess"; the association quotes translated from French.
- **All languages:** the German-market article links to its German version with "Lesen Sie diesen Artikel auf Deutsch"; on the translated pages this link may be unnecessary.
- **To confirm:** does Dekimo want articles shown in translation at all, or only in the language they were written in (with a note, as before)?

## Vacancies in every language (translated by Claude: native review needed)

dekimo.com publishes each vacancy in one language (20 Dutch, 13 English, 6 German, 5 French). The new site shows every vacancy in all four languages; the translations are in `src/payload/seed-data/jobs-translations/<lang>.json`, and image descriptions in `src/payload/seed-data/media-alt/<lang>.json`. Language requirements are unchanged (a Dutch vacancy still asks for fluent Dutch).

- **Ask Dekimo:** do they want vacancies translated at all? A translated ad can suggest the job does not need the original language. If not, empty the translation in the CMS: the page then shows the original with "This vacancy is written in …".
- **Belgian vs. Dutch/German benefit terms:** "extralegale voordelen", "maaltijdcheques", "hospitalisatieverzekering", "chèques-repas" fit Belgium; for vacancies in the Netherlands/Germany use local terms ("secundaire arbeidsvoorwaarden", "leaseauto").
- **Education levels:** HBO/MBO/WO, "industrieel/burgerlijk ingenieur", "Staatlich geprüfter Techniker" are kept with a gloss: check in FR/DE/EN.
- **standortleiter-mit-grundermentalitat-darmstadt / -stuttgart:** the title has no city (as on dekimo.com); "Herstellung" is translated as Manufacturing/Production/Productie, which is not one of Dekimo's service names; "Arbeitnehmerüberlassung"/"Werkvertrag" stay in German in brackets.
- **German:** "(m/w/d)" was added in titles and in running text, which may feel heavy; all German ads use "Sie" (the existing German ads mix "Du" and "Sie").
- **Job titles** invented in translation: "Opérateur d'insertion" (bestukker), "PCB Assembler", "Vestigingsmanager met ondernemersmentaliteit", "Test- en inbedrijfstellingstechnicus".
- **Mistakes in the originals, kept in the translations:** `senior-digital-hardware-designer` (intro says "Embedded Software Engineer"), `mangaging-director-cambridge` ("What we offer" repeats the profile; typo in the address), `software-engineer-enschede` (a requirement breaks off mid-sentence), `embedded-software-engineer-4` ("Matlab of Labview").
- **Image descriptions:** Liège is "Luik" (NL) / "Lüttich" (DE); some news images had the news sentence as description, translated as is.

## Visitor statistics

- **Now (demo):** Vercel Web Analytics counts visits: pages, countries, referring sites, browsers and devices. No cookies and no stored IP addresses, so no cookie banner is needed. The figures are in the Vercel dashboard under Analytics. The privacy statement says so in all four languages.
- **Planned:** a statistics screen inside the admin, so Dekimo's editors see the figures without a Vercel account. Built once hosting is chosen.
- **Ask Dekimo:** who should see the statistics? Do they already use a tool (e.g. Google Analytics) they want to keep? Google Analytics uses cookies and would need a cookie banner.

## Search engines and AI assistants (at launch)

The demo is hidden from search engines on purpose: a public copy of dekimo.com's content would compete with dekimo.com. Everything for search is built in and switches on at launch:

- **Set two settings on the live server:** `NEXT_PUBLIC_SERVER_URL` to the real address (e.g. `https://www.dekimo.com`) and `SITE_INDEXABLE=true`. Then rebuild. Without the first, page links in Google and in shared previews point to the demo address.
- **What turns on:** robots.txt opens to all crawlers (AI assistants included; only /admin and /api stay closed), /sitemap.xml lists every page in all four languages, pages lose their "noindex" tag.
- **Always on, also on the demo:** each page's title, description and language versions (hreflang); share previews for LinkedIn, Slack, WhatsApp, X (the page's own photo, or the hero picture `public/og-default.jpg`); structured data for Google (company and offices, articles, services, cases, vacancies, breadcrumbs); /llms.txt, a plain-text guide to the site for AI assistants.
- **To ask Dekimo:** access to their Google Search Console (and Bing Webmaster Tools) to submit the sitemap on launch day and follow up on the 301 redirects from the old addresses.
- **To ask Dekimo:** keep the old addresses redirecting (the 301 map) for at least a year, so dekimo.com's existing Google ranking moves to the new pages.
- **To ask Dekimo:** the company's LinkedIn and other profiles must be in Footer → Social; they are given to Google as the company's official profiles.
