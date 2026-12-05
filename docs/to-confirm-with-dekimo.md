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
