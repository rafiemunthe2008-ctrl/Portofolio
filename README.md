# Ethichal Preneur Media Production — Portfolio

This repository contains a small static portfolio site for "Ethichal Preneur Media Production" (Independent Photographer · Event · Filmmaker).

What I added
- index.html — site structure, hero, about, gallery, services, contact form (demo)
- assets/styles.css — responsive styles
- assets/script.js — gallery modal, year update, contact form demo handling
- assets/images/* — three SVG placeholder images you can replace with real JPG/PNG files

Preview locally
1. Clone the repository:
   git clone https://github.com/rafiemunthe2008-ctrl/Portofolio.git
2. Serve the folder and open in your browser:
   - Python 3: `python3 -m http.server 8000`
   - Then open http://localhost:8000

Replace images
- Put your high-resolution images in `assets/images/` and update the `src` and `data-full` attributes in `index.html` (or keep the same filenames and overwrite the placeholders).

Make the contact form work
- The contact form is currently a demo and does not send messages. Options to enable submissions:
  - Formspree (simple): https://formspree.io — change the form `action` to the Formspree endpoint.
  - Netlify Forms: add a `data-netlify="true"` attribute (and host on Netlify) and remove the demo JS alert.
  - Custom backend: POST to your server endpoint and handle submissions there.

Publish with GitHub Pages
1. In your repo -> Settings -> Pages, select branch `main` and folder `/ (root)` and Save.
2. Wait a few minutes and your site will be available at:
   `https://rafiemunthe2008-ctrl.github.io/Portofolio`

Next steps I can take (tell me which):
- Replace SVG placeholders with JPG/PNG images you upload.
- Wire the contact form to Formspree or Netlify Forms.
- Add a video reel section with embedded Vimeo/YouTube.
- Improve SEO, add meta tags and social preview (og:image).
- Create a small deploy workflow or add a CNAME for a custom domain.

If you want me to continue and perform any of the next steps, reply with the items you want (or "Wire contact form to Formspree" / "Add images" / "Publish to GitHub Pages").
