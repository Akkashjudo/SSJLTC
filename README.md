# SSJLTC — Sri Sankara Japanese Language Training & Consultancy

Premium one-page website for **Sri Sankara Japanese Language Training & Consultancy** (SSJLTC) — India's leading India–Japan career bridge for Japanese language training, Japan job placements, higher education in Japan, software development, and business consultancy.

**Live site:** https://www.ssjltc.in
**Established:** January 2016 · MSME Registered, Govt. of India
**Founder:** Ashok Shankar P

---

## Tech

Pure static site — no build step, no dependencies, no framework. Ready for GitHub Pages, Netlify, Vercel, or any static host.

- HTML5 (semantic, accessible)
- Modern CSS (custom properties, grid, flex, container queries-friendly)
- Vanilla JavaScript (IntersectionObserver, no jQuery)
- Google Fonts: Inter, Plus Jakarta Sans, Noto Serif JP, Playfair Display
- JSON-LD schema, Open Graph, full meta

## Project Structure

```
/
├── index.html              Main page (29 sections)
├── styles.css              Full design system + responsive
├── script.js               Reveals, counters, gallery, lightbox, form
├── README.md               This file
├── .nojekyll               Tells GitHub Pages to skip Jekyll
├── .gitignore
└── assets/
    ├── logo.jpg            SSJLTC logo
    ├── founder.jpg         Founder portrait
    ├── hero.jpg            India-Japan friendship (印日友好)
    ├── work.jpg            Work in Japan section
    ├── study.jpg           Study in Japan section
    ├── school.jpg          Sri Sankara Vidyalayaa
    ├── testi-1.jpg         Mani-san  (NGK Spark Plug)
    ├── testi-2.jpg         John-san  (Kawasaki Heavy Industries)
    ├── testi-3.jpg         Venky-san (Fastem Engineering)
    ├── testi-4.jpg         Gowri-san (Shizuoka University)
    └── gallery-01.jpg .. gallery-32.jpg
```

## Sections

1. Hero with trust counters
2. About + Vision & Mission
3. Founder profile
4. Japanese-Only Environment
5. 8 Services
6. JLPT N5 / N4 / N3 / N2-N1
7. Work in Japan (resume upload)
8. Study in Japan (scholarship apply)
9. Software Development
10. Business Consultancy
11. Success Stories + YouTube testimonials
12. University of Tokyo achievement
13. Sri Sankara Vidyalayaa School
14. Why Choose SSJLTC (15 points)
15. 5-step Process
16. Masonry Gallery + Lightbox
17. FAQ
18. Enquiry Form → WhatsApp
19. Google Maps location
20. Footer

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Repo → **Settings → Pages**
3. Source: `Deploy from a branch`
4. Branch: `main` (or `master`) / folder: `/ (root)`
5. Save. Site goes live at `https://<your-username>.github.io/<repo-name>/`

### Custom domain (www.ssjltc.in)

1. Add a file named `CNAME` at the repo root containing the single line: `www.ssjltc.in`
2. At your DNS provider, add a CNAME record pointing `www` to `<your-username>.github.io`
3. In GitHub Pages settings, set the custom domain and enable **Enforce HTTPS**

## Form / WhatsApp

The enquiry form does not need a backend. On submit it builds a pre-filled WhatsApp message and opens `wa.me/919626642191` — the lead arrives directly in WhatsApp.

For the Google Forms (Work in Japan / Study in Japan), the links are already live and editable from the founder's Google account.

## Contact (used in site)

- **Training:** +91 96266 42191
- **Recruitment:** +91 63693 07738
- **Email:** admin@ssjltc.in · r1ssjltc@gmail.com · r2ssjltc@gmail.com
- **Office:** Sankara Homes, No. 6, 1st Cross Cut Road, Anna Nagar, Karur — 639002, Tamil Nadu

## Updating content

- **Text:** edit `index.html`
- **Colors / fonts / spacing:** edit `:root` in `styles.css`
- **Add gallery image:** drop a JPG named `gallery-33.jpg` (etc.) into `assets/` and bump the loop limit in `script.js`
- **Swap a testimonial photo:** replace `assets/testi-1.jpg` (or 2/3/4) — keep the same filename

## License

© Sri Sankara Japanese Language Training & Consultancy. All rights reserved.
