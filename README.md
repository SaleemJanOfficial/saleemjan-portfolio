# Saleem Jan — Portfolio & CV

Personal portfolio website (static HTML, CSS, JS — no build step) and CV.

Live site (GitHub Pages): https://saleemjanofficial.github.io/saleemjan-portfolio/

## Folders

| Path | What it is |
| --- | --- |
| `index.html` | The page (sections, SEO tags) |
| `assets/js/data.js` | **All website content**: what I do, platform map, projects, skills, experience, education, principles, contact |
| `assets/js/main.js` | Renders the content, project filters and popup, light/dark theme, mobile menu |
| `assets/css/style.css` | Design (colors are at the top) |
| `assets/img/` | Profile photos |
| `assets/Saleem-Jan-CV.pdf` | CV (PDF) linked from the website |

## Website update karna (How to update the website)

1. `assets/js/data.js` kholein aur text badlein.
   - Naya project: `projects` list mein ek block copy karke badlein.
     Screenshot ho to `image: "assets/img/projects/naam.png"` likhein.
   - Kaam ki qisam / khaas skills: `pillars`, `specialties`.
   - Restaurant system ka diagram: `platform` (har box ka `project` kisi project ke `title` se milna chahiye, tab click par woh project khulta hai).
   - Skill / job / education: `skills`, `experience`, `education`.
2. Browser mein `index.html` khol kar dekh lein.
3. Commit aur push karein; GitHub Pages khud update ho jata hai.

## CV update karna

CV ka source (Word file aur build script) is repo mein nahi, ek private folder mein rakha hai.
Wahan build chalane par nayi PDF khud `assets/Saleem-Jan-CV.pdf` mein copy ho jati hai.
Phir yahan commit aur push karein.
