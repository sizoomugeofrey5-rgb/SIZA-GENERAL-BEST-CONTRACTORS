# SIZA General Best Builders and Contractors Company

Official website for **SIZA General Best Builders and Contractors Company**, Kabale, Uganda.

*Mission:* To serve our nation with QUALITY and GOOD BUILDINGS.
*Promise:* To give QUALITY WORKS to all our clients.

## Pages
Home, About, Services, Projects, Get a Quote, Contact and Sign In. All pages live in `index.html` and switch using the URL hash (for example `#services`).

## Features
- Quote form that opens WhatsApp with a ready-written message (name, phone, email, location, service, building plan needed, budget, details).
- After sending, a button lets the client send a copy to a second WhatsApp line.
- Floating WhatsApp button on every page.
- Email sign-in that remembers the visitor's name and email in their browser and pre-fills the quote form. No password is stored, and it is not a secure login.
- Responsive layout with automatic light and dark mode.

## Project structure
```
index.html
css/style.css
js/script.js
images/site-walling.jpg
images/site-multistorey.jpg
README.md
```

## Editing
- **WhatsApp numbers:** open `js/script.js` and change `WA` (main) and `WA2` (second line). Use international format without `+` or spaces, e.g. `256788832789`.
- **Contact details:** edit the Contact section and footer in `index.html`.
- **Services:** edit the `SV` list at the top of `js/script.js`.
- **Photos:** drop new images into `images/` and reference them in `index.html`. Hero image is set in `css/style.css`.
- **Colours:** change `--red` and `--blue` at the top of `css/style.css`.

## Publish with GitHub Pages
1. Create a new repository on GitHub, for example `siza-builders`.
2. Upload all the files, keeping the folder structure above (`index.html` must be in the root).
3. Go to **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. After a minute your site is live at `https://YOUR-USERNAME.github.io/siza-builders/`.

## Contact
P.O. Box 908, Kabale, Uganda | Company Reg. No: 800200034603
Tel: 0752318905 | 0772 318 905 | sizoomu.geofrey@gmail.com
