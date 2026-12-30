# Sumanth Pidishetti — Personal Portfolio

A static, recruiter-focused personal portfolio built for **Working Student (*Werkstudent*)** opportunities in **Data Analytics, Big Data, Data Engineering, and Artificial Intelligence** in Germany.

## Project Structure

- `index.html` — Semantic HTML5 structure, Tailwind CSS Play CDN configuration, and portfolio sections.
- `cv.html` — Printable, ATS-friendly A4 web CV template synced with the portfolio.
- `Sumanth_Pidishetti_CV.pdf` — Direct downloadable 1-page A4 PDF CV generated from `cv.html`.
- `styles.css` — Custom CSS variables, grid background, filter tab styles, pill components, and modal/toast states.
- `script.js` — Dark/light theme toggle (`localStorage` + system preference fallback), mobile menu drawer, one-click email copy with toast, project category filters, and accessible architecture modals.
- `README.md` — Local preview and static deployment instructions.

## Before Deploying: Update Profile Links

Search for `YOUR_USERNAME` in `index.html` (marked with `TODO` comments) and replace with your actual GitHub and LinkedIn profile URLs:

1. **Hero section** (`index.html`): GitHub and LinkedIn buttons.
2. **Footer** (`index.html`): GitHub and LinkedIn links.

## Local Preview

Since this site uses pure static files with zero build dependencies, you can preview it with any static HTTP server:

```bash
# Using Node.js (e.g., npx serve)
npx serve .

# Or using Python
python -m http.server 8080
```

Then open `http://localhost:8080` (or the port printed in your terminal).

## Static Deployment

### Option 1: GitHub Pages

1. Create a new GitHub repository (e.g., `portfolio` or `<your-username>.github.io`).
2. Push `index.html`, `styles.css`, `script.js`, and `README.md` to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/` (or `https://<your-username>.github.io/` if named `<your-username>.github.io`).

### Option 2: Netlify

1. Log in to [Netlify](https://app.netlify.com/).
2. Either:
   - **Drag & drop** the `sumanth-portfolio` folder directly into **Sites → Add new site → Deploy manually**, or
   - Connect your GitHub repository via **Add new site → Import an existing project** with an empty build command and publish directory set to `.` (or `/`).
3. Netlify will publish the site immediately with HTTPS enabled.
