# n45ht-clone — Front-End Study Project

## ⚠️ DISCLAIMER — READ THIS FIRST

> **THIS REPOSITORY IS A NON-COMMERCIAL FRONT-END LEARNING EXERCISE. IT IS NOT THE OFFICIAL WEBSITE OF N45HT, AND IT IS NOT AFFILIATED WITH, ENDORSED BY, OR CONNECTED TO N45HT OR ANY OF ITS PARTNERS IN ANY WAY.**

- **This is NOT a phishing site or a credential-harvesting page.** This project has **no backend, no database, no login, no payment flow, no tracking, and no data collection of any kind**. It is a static collection of HTML, CSS, JavaScript, and images.
- **This is NOT an official copy or an impersonation of n45ht.or.id.** All content, trademarks, logos, and images belong to their respective owners. They are used here only as reference material for layout and styling study.
- **There is no intent to deceive visitors**, imitate the official site for fraudulent purposes, or mislead anyone into thinking this is the real N45HT website.
- **The original website is [https://n45ht.or.id/](https://n45ht.or.id/).** For official information, registration, or services, always go to the real domain.
- Any forms on this page are **visual demos only**. They do not send or store anything. Do not enter real personal data anywhere on this demo.

If you are a rights holder and want this repository or its demo removed, please open an issue or contact the owner, and it will be taken down promptly.

---

## Purpose

This project was built **purely for learning**. It is a static clone of a single homepage, rebuilt by hand to practice:

- Semantic HTML structure
- Responsive CSS layout (desktop and mobile) using custom properties
- Dark mode with CSS variables, `localStorage`, and `prefers-color-scheme`
- Vanilla JavaScript: testimonial slider, FAQ accordion, mobile menu, dropdown, scroll reveal animation, preloader
- Static deployment workflow with GitHub and Vercel

The original site uses libraries such as Bootstrap and Slick. This clone re-implements the behavior with hand-written code so the author can understand how those parts work.

## Scope

- **Homepage only.** Every link to an inner page points to the real site at `https://n45ht.or.id/`.
- **Static only.** No server code, no API calls, no analytics.
- **Demo forms.** The newsletter form shows a message and does nothing else.

## Live Demo

A static preview is hosted on Vercel for review purposes only:
[https://n45ht-clone.vercel.app](https://n45ht-clone.vercel.app)

This demo exists to show the learning result. It is **not** an official N45HT service.

## Project Structure

```
.
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── img/            # images referenced by the homepage
```

## Run Locally

No build step is needed. Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 3000
# then open http://localhost:3000
```

## Credits

- Original design and content: [n45ht.or.id](https://n45ht.or.id/)
- This clone: created for educational purposes only

## License

This repository is shared for study and reference only. It does **not** grant any rights to the original content, logos, or trademarks, which remain the property of their respective owners.
