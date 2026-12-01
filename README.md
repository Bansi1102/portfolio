# Bansi Bhadja | AI/ML Engineer Portfolio

A fast, static 3D portfolio built with plain HTML, CSS and JavaScript plus Three.js (loaded from a CDN). No build step needed.

## Files
- `index.html` page structure and SEO metadata
- `style.css` colours, layout and responsive rules (change the colours in the `:root` block at the top)
- `script.js` all your content (SKILLS, PROJECTS, TIMELINE, HL) plus the 3D hero and interactions
- `assets/Bansi_Bhadja_Resume.pdf` the file the Resume buttons download. Replace it with your latest resume, keeping the same name.

## Run locally
Open `index.html` in a browser, or run `python -m http.server` in this folder and visit http://localhost:8000.

## Publish free on GitHub Pages
1. Push these files to a GitHub repository (the files must be at the repository root).
2. In the repository, go to Settings, then Pages.
3. Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. After a minute, your site is live at `https://<your-username>.github.io/<repository-name>/`.

## Update content
Open `script.js` and edit the lists at the top. To add real project links, add `url` fields and show them in the project card template.

## Contact form
The form opens the visitor's email app with the message filled in. To receive messages without an email app, connect a form service such as Formspree or Web3Forms and point the form to it.
