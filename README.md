# Flanela Criativa website

Static site for GitHub Pages, in English (`/`) and Portuguese (`/pt/`).

## Before launch
Open `src/main.js` and fill in the two settings at the top:
- `email`: shown on the contact page and in the footer
- `formEndpoint`: the Formspree address that receives the contact form

Then run `node build.mjs`.

## Editing
| What | Where |
|---|---|
| All text and projects, both languages | `src/content.mjs` |
| Colours, type, layout | `src/style.css` |
| Email and form | `src/main.js` |
| Page structure | `build.mjs` |
| Images | `assets/img/` (JPG) |

Do not edit the `.html` files or `assets/style.css` and `assets/main.js` by hand. `node build.mjs` writes them again. It needs Node, and no packages.

To replace an image with a better version, keep the same file name and run the build.

## Publishing
1. Put these files at the top of a public GitHub repository called `flanelacriativa-boop.github.io`.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. Test at https://flanelacriativa-boop.github.io
4. Settings > Pages > Custom domain > `flanelacriativa.com`. GitHub then adds a `CNAME` file: keep it.
5. Point the domain at GitHub in GoDaddy, then turn on Enforce HTTPS.
6. Cancel Adobe Portfolio last.
