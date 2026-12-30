# Haldi Matrimony — Website

A static website (plain HTML, CSS and JavaScript) built from the Figma file
**"Haldi Matrimony — Website Redesign"**, page **"Redesign v2 — critical fixes"**.

No build step, no frameworks, nothing to install.

## Pages

Each page is built from three Figma frames: Desktop 1440, Tablet 834 and Mobile 390 (all "v2").

| File | Page |
| --- | --- |
| `index.html` | Home |
| `plans.html` | Plans |
| `safety.html` | Safety |
| `contact.html` | Contact |

| Layout | Screen width |
| --- | --- |
| Laptop | 1081px and up |
| Tablet | 721px to 1080px |
| Phone | up to 720px (adds the sticky Call / WhatsApp / Register bar) |

## Folder structure

```
haldi-matrimony/
├── index.html
├── plans.html
├── safety.html
├── contact.html
├── css/styles.css      ← all styles; colours and spacing are CSS variables at the top
├── js/main.js          ← menu, match search, "see all reasons", form validation
└── assets/images/      ← logo, icons, map and placeholder photos from Figma
```

## Run it in VS Code

1. Open the `haldi-matrimony` folder in VS Code (**File → Open Folder…**).
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**. The site opens in your browser
   and reloads every time you save.

(You can also just double-click `index.html` to open it in a browser.)

## Push it to GitHub

Create an empty repository on GitHub (no README), then in the VS Code terminal:

```bash
git init
git add .
git commit -m "Haldi Matrimony website from Figma redesign"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

To put it online for free: on GitHub open **Settings → Pages**, choose
**Deploy from a branch → main → / (root)**, and save.

## Things to fill in before going live

The design has placeholders in square brackets. Search the project for `[` to find them all:

- `[Registered business name]` / `[Business name]` and `GSTIN [number]` in the footers.
- Grievance Officer `[Name]`, `[grievance email]`, phone, and `[15]` days (contact page).
- `[24/48]` hours to review a report (safety page).
- `[number]` verified contacts a month, `[Refund rule in one line]`, `[Your upgrade rule]`.
- Matchmaker `[Name]` and `[years]`.
- Success stories: names, dates, quotes and videos. Publish only with signed consent.
  The comment above that section in `index.html` shows how to add a video.
- Links to About Us, For Bureaus, Privacy Policy, Terms and Refund Policy point to `#`
  (those pages are not built yet).

## WhatsApp messages

Each WhatsApp link opens a chat with a ready-written message: the part after `?text=` in
the `wa.me` links. Spaces are written as `%20` and commas as `%2C`.

## Match search

There is no search results page yet. **Find Matches** takes the visitor to the call-back
form and stores their choices in its hidden `match_preferences` field.

## The call-back form

`js/main.js` checks the name, a valid 10-digit Indian mobile number and the consent box,
then shows a thank-you message. It does **not** send data anywhere yet. To receive
requests, connect it to your backend or a form service at the `TODO` in `js/main.js`.
.
