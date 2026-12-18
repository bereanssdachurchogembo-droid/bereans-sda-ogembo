# Bereans SDA Church Ogembo

A responsive, multi-page church website built with HTML, CSS and vanilla JavaScript. It is designed to deploy as a static site on GitHub Pages; no build step or package installation is required.

## Pages

- `index.html` — welcome, mission and vision, service overview and visit links
- `about.html` — church overview, beliefs and editable history placeholder
- `pastor.html` — profile and welcome for Pr Rex Ondari
- `services.html` — Sabbath School, worship, prayer, Bible study and programmes
- `sermons.html` — YouTube livestream integration and sermon archive
- `events.html` — church announcements and events
- `gallery.html` — photo gallery
- `ministries.html` — youth, women, men, children, Sabbath School, music and community services
- `giving.html` — safe giving information with official details intentionally left blank
- `contact.html` — directions, contact form and private prayer request form

Shared site styling lives in `css/styles.css`, shared navigation and form behavior in `js/site.js`, and editable church settings in `js/config.js`. The original church emblem is in `assets/church-emblem.svg`.

## Run locally

Open `index.html` in a browser. For a local web server, run one of these commands from the project directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Church-specific setup before launch

Edit `js/config.js` and replace values only after they have been confirmed by church leadership:

1. `contact.email` is set to the official address, `bereanssdachurchogembo@gmail.com`. Add `contact.phone` and `contact.whatsapp` only after the church provides its official number (international digits only for WhatsApp, without `+`).
2. The confirmed services are stored in `services.sabbathSchool`, `services.worship` and `services.midweek`; update these shared values when the schedule changes.
3. `youtube.channelUrl` is set to `https://youtube.com/@bereanssdachurchogembo`. The channel ID could not be verified from this environment, so `youtube.channelId` intentionally remains empty and no livestream embed is loaded. Once confirmed from the official YouTube channel page, set the actual channel ID (not the handle); the live player uses YouTube's privacy-enhanced embed domain and does not imply a stream is active.
4. Add approved sermon records to `sermons`, each with `title`, `date` and YouTube `videoId`.
5. Add confirmed event records to `events` with `title`, `date`, `description` and optional approved photo fields (`image`, `imageAlt`, `dateTime`). The public page remains in its empty state until verified events are entered.
6. Replace the gallery and pastor photo placeholders with church-approved images. No stock images are used to represent the congregation. Obtain permission before publishing identifiable people, especially children.
7. Add verified M-PESA and bank details to `giving.html`. Never request or store an M-PESA PIN or OTP.
8. Replace the history placeholder in `about.html` with facts verified by church leadership.

The website uses original CSS artwork and explicit image placeholders until approved church photography is supplied. No stock photos are presented as images of the congregation.

## Secure forms and privacy

GitHub Pages serves static files and cannot receive or securely process form submissions by itself. The contact and prayer forms are designed to submit directly to **Formspree** over HTTPS. To enable them:

1. Create a Formspree project using an email address controlled by the church. Confirm its privacy, data retention and access settings before collecting submissions.
2. Create separate forms for general contact and prayer requests so requests can be routed to an appropriately restricted inbox.
3. Copy each form's HTTPS endpoint into `forms.contactEndpoint` and `forms.prayerEndpoint` in `js/config.js`. The accepted format is `https://formspree.io/f/FORM_ID`.
4. Verify each form's email delivery, spam protection and data access with a test submission before launch.

Until endpoints are configured, form submission displays a clear setup message and does not send or store information. Prayer requests are never rendered publicly. Collect only information the church needs, limit inbox access to authorized people, and avoid requesting sensitive personal or medical details. The forms include browser validation and a honeypot field; the form provider remains responsible for server-side validation, abuse protection and secure storage.

For a self-hosted alternative, replace the Formspree submission handler with a server-side endpoint and configure HTTPS, input validation, spam controls, access controls, retention and deletion policies. That backend requires separate hosting (and a database only if submissions must be stored); GitHub Pages alone cannot run it.

## Deploy to GitHub Pages

1. Push this project to the `bereans-sda-ogembo` repository.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish. The site is published at `https://bereanssdachurchogembo-droid.github.io/bereans-sda-ogembo/`.
5. Test every page, link, form, map and mobile menu on the published URL. If using a custom domain, configure it in Pages and add the DNS records GitHub provides.

The included `.nojekyll` file keeps GitHub Pages from applying Jekyll processing. Google Maps and YouTube integrations require an internet connection; the site's typography uses local system fallbacks.

## Editing and administration

This static site has no admin dashboard. Authorized administrators with repository write access can edit content directly in GitHub or locally, then commit changes to `main`; GitHub Pages publishes the update automatically. Update service times and integrations in `js/config.js`, page text in its HTML file, and gallery items in `gallery.html`. Keep a second authorized person responsible for reviewing event dates, giving details, privacy and form access.
