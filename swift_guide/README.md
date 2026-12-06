# Swift Product User Guide — starter website

This is a responsive, static documentation website built with HTML, CSS and JavaScript. It does not require a build step or npm packages.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. For local development, you can also run a simple static server from this folder:
   - `python -m http.server 8000`
   - Open `http://localhost:8000`

## Included
- Responsive documentation layout with sidebar navigation
- Search across guide sections (`Ctrl/Cmd + K`)
- Getting started and login instructions
- Device approval guide
- Capturer, Writer, Admin and Super Admin role guides
- Super Admin guide: AI switches, spreadsheet URLs, category/subcategory sheet workflows, shop and user management, and all-product status overview
- Control Center overview
- Product workflow, AI features and Google Sheets synchronisation
- Settings, troubleshooting and FAQ
- CSS-built illustrative screen mockups

## Important content note
The screen mockups are illustrative placeholders, not screenshots of the production app. Replace them with the actual Swift Product screenshots when supplied. Review each procedure against the current production build before publishing, especially role permissions, exact button labels, account registration, approval states and the precise product hand-off sequence.

## Replace a mock screen with an actual screenshot
Find the relevant mockup element in `index.html` and replace it with an image element, for example:

```html
<img class="real-app-screenshot" src="assets/capturer-dashboard.png" alt="Swift Product Capturer dashboard">
```

Then add your image file under an `assets` folder. Add this CSS if needed:

```css
.real-app-screenshot {
  width: 100%;
  height: auto;
  display: block;
  border: 1px solid #e9ebf3;
  border-radius: 12px;
  box-shadow: 0 12px 30px rgba(35, 40, 70, .08);
}
```

## Deployment
Upload the extracted folder to any static hosting provider such as Vercel, Netlify or GitHub Pages. No backend is required for this documentation draft.


Super Admin screens are illustrative placeholders. Confirm exact labels, permissions, sheet columns, validation rules and production status names before publishing. The AI switches and URL examples are not connected to the live app.


## Client enquiries and custom app solutions
A dedicated "Work with us" section explains how prospective clients can:
- Request app access or a product walkthrough
- Discuss whether Swift Product fits their workflow
- Explore customisation based on their organisation's needs
- Discuss additional app and software solutions

Contact links:
- Kirran: kirranvijay@gmail.com
- Ramesh: ramesh.ramaswamy@gmail.com

The mail links open the visitor's default email application. Availability of app access, demonstrations, customisation and delivery scope must be confirmed directly.


## Access and account workflow
- Download Swift Product from the Google Play Store.
- Device access is provided after an authorised Admin reviews the request through Control Center.
- User registration is handled by Control Center or Super Admin.
- Users can change their password in the app's Profile section; authorised Control Center or Super Admin users can also update passwords.
- The Super Admin and Control Center role guides are included in the overview quick links and navigation.

- A dedicated App & Website Development section explains mobile app development, website development, custom digital solutions, the project discussion process, and convenient pricing expectations. It links visitors to the existing enquiry email contacts.

- The Capturer guide now uses ten supplied app screenshots, lightly enhanced for clarity and presented in a responsive gallery. Select a screenshot to open the larger image.


Capturer gallery uses the existing filenames in `assets/capturer/`: `cap_login.webp`, `cap_dash1.webp`, `cap_screen.webp`, `cap_gen_views.webp`, `cap_details.webp`, `cap_details2.webp`, `cap_aigeneratedview.webp`, `cap_images.webp`, `cap_profile.webp`, `cap_logout.webp`.


**Capturer screenshot format:** JPEG (`.jpg`). The guide references the exact `.jpg` filenames in `assets/capturer/`.


Capturer screenshots are displayed in a horizontal slider with previous/next controls, smooth scrolling and a live slide counter. The Android status-bar strip has been cropped from the top of the supplied screenshots.


The Capturer carousel uses smaller, fixed-height screenshot previews, responsive card widths, active-slide emphasis, a progress indicator and reduced-motion support.


## Role screenshot guides
- Admin: sign-in, dashboard, product management and sign-out.
- Control Center: dashboard, device access, shop management and user management.
- Super Admin: dashboard, product overview, app/data settings, shop management and user management.
- Writer: sign-in, dashboard, product workspace, team products and profile.
- All supplied mobile screenshots are displayed in responsive horizontal sliders. The Android status-bar strip has been cropped from the top. The screenshots are preserved as supplied apart from this crop and light clarity adjustments.
- Super Admin settings are described in visitor-friendly language; internal setting identifiers are not shown.


## Swift Product Guide — presentation update
- Website identity is now labelled **Swift Product Guide**.
- Screenshot cards open in an in-page lightbox with smooth transitions, previous/next controls, image count and keyboard navigation. Visitors remain on the guide page.
- Screenshot carousel indexing now explicitly handles the final scroll position so the last screenshot count and navigation state update correctly.
- Header includes **Work with us** and **Contact us** shortcuts.
- App access requests open an email addressed to Ramesh, with Jothi Meenaa and Kirran in CC and the requested default subject.
- Business requirement enquiries open an email addressed to Ramesh, with Jothi Meenaa and Kirran in CC and the requested default subject.
- Contact details include Kirran, Ramesh and Jothi Meenaa.
- The permissions guide clarifies that Swift Product does not require broad device-folder access; it describes the camera and selected-image flow.


## Swift Product Guide — Professional v1.2
- Updated global typography, text contrast, line-height, navigation, buttons, contact cards and footer for easier reading across desktop and mobile.
- The primary enquiry buttons now open a pre-addressed Gmail compose window in a new tab. Gmail compose is prefilled with:
  - To: ramesh.ramaswamy@gmail.com
  - CC: jothimeenaa2003@gmail.com, kirranvijay@gmail.com
  - Request access subject: Requesting access for the Swift Product
  - Business enquiry subject: Discussing requirements for the business
- Visitors can write their own message and send it from their email account. This website does not send email directly; it opens the visitor's email composer.
- Direct email links for the three team contacts remain available in the Contact section as an alternative.


## Responsive layout update — v1.3
The guide now has dedicated responsive layout rules for:
- Wide desktop screens (including large monitors)
- Standard laptop and desktop screens
- Tablet portrait and landscape sizes
- Mobile phones, including narrow screens
- Phone landscape orientation

The sidebar collapses into the mobile navigation on smaller screens. Content grids, screenshot sliders, contact cards, header actions and footer adapt to available width. Horizontal page overflow is clipped, screenshots remain contained, and interactive controls retain touch-friendly sizes.


## Official logo update — v1.4
- Added the supplied Swift Product Guide official logo as an optimised WebP asset.
- Replaced the placeholder lettermark in the mobile top bar, desktop sidebar and footer with the same official logo.
- Added responsive sizing so the logo remains clear and proportionate on desktop, tablet and mobile screens.


## Logo asset fix — v1.5
- The brand logo is now loaded from `assets/logo/app_icon.png`.
- The same PNG is used in the mobile header, desktop sidebar, footer and browser tab favicon.
- Keep the PNG file at this exact relative path when deploying to Vercel. File names and letter case must match.


## Brand and favicon refinement — v1.6
- The brand is now a compact square logo mark with the visible text “Swift Product Guide” and “OFFICIAL USER GUIDE” alongside it in the mobile header, desktop sidebar and footer.
- Added multi-size `favicon.ico`, PNG favicon and Apple touch icon declarations with a version query to help browsers refresh cached icons.
- Logo files are stored in `assets/logo/`: `app_icon_mark.png`, `favicon.ico`, and the original `app_icon.png`.
