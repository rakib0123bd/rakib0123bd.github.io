# rakib0123bd.github.io

Source of the academic homepage of Molla Al Rakib Hasan, served by GitHub Pages at
<https://rakib0123bd.github.io/>.

Plain HTML, CSS and a small script; no build step and no external libraries or fonts.

- `index.html` - the page
- `assets/style.css` - styles (light and dark)
- `assets/site.js` - reads public repository details from the GitHub API to show when each project
  was last updated; the page is complete without it
- `assets/photo.jpg`, `assets/photo-large.jpg` - portrait

To preview locally: `python -m http.server --directory .` and open <http://localhost:8000>.
