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
- **Consultancy photo:** the homepage card photo (Lambda-X instruments) is a wide product shot on white, which does not crop well. The service page uses dekimo.com's circuit-board scan instead. Dekimo may want to supply a consultancy photo (people at work).
