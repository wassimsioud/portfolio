# CV placeholder

Place the real CV here as:

```
public/cv/wassim-sioud-cv.pdf
```

No code change is needed. The site checks for this file at build time:

- **File present:** every "Download CV" button (navbar, mobile menu, hero) links to `/cv/wassim-sioud-cv.pdf`.
- **File missing:** the buttons are shown as disabled with the tooltip "CV available soon", so visitors never hit a 404.

After adding or replacing the PDF, redeploy (or restart `npm run dev`) so the check runs again.

The path is set by `cvPath` in `src/data/site.ts`.
