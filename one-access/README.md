# ONE ACCESS Car Rental Service — Vercel-ready static website

## Project structure

```text
one-access-vercel-fixed/
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── one-access-logo.png
    ├── storefront.jpg
    ├── hero-bg.png
    └── hero-bg-copy.png
```

## Deploy to Vercel

This is a plain static HTML/CSS/JavaScript website. No framework, package install, or build step is required.

1. Upload the **contents** of this folder to the root of your GitHub repository (not the containing folder).
2. In Vercel, import that GitHub repository.
3. Set **Framework Preset** to `Other`.
4. Set **Root Directory** to `./` (repository root).
5. Leave **Build Command** empty / override disabled.
6. Set **Output Directory** to `.` if Vercel asks for one.
7. Deploy.

`vercel.json` is not required for this project. The website is a single-page static site with section-anchor navigation; its entry point is `index.html` at the repository root.

## Notes

- The supplied local logo and storefront assets are now referenced through `./assets/`.
- CSS and JavaScript have been separated into `styles.css` and `script.js`; the design and existing content have otherwise been retained.
- The supplied Google Maps embed is now valid iframe markup. The embedded business pin resolves to ONE ACCESS Car Rental Service at 01 Main Bahar Shah Road, near Jawad Cheema Chowk, Al-Faisal Town, Lahore.
- Vehicle photos in the original project were remote third-party URLs. They have been retained rather than replaced with invented/placeholder images. Their availability depends on those external hosts; for guaranteed image loading, provide licensed image files for each vehicle so they can be stored locally in `assets/`.
- No Google Business Profile URL was included in the upload/request (the text was still a placeholder), so the map could not be cross-checked against a user-provided profile link.
