# My Personal Homepage

A beginner-friendly personal portfolio website built with HTML, CSS, and JavaScript.

---

## What This Project Does

This is a single-page website that showcases:

- **Projects** — an auto-advancing image slideshow with dot navigation
- **About** — a profile photo, short bio, and resume link
- **Skills** — HTML, CSS, and JavaScript progress bars
- **Footer** — social media icon links

---

## File Structure

```
project/
│
├── index.html       ← The page structure (what you see)
├── styles.css       ← Global styles (colors, fonts, layout, spacing)
├── slideshow.css    ← Styles for the project slideshow only
├── script.js        ← JavaScript that powers the slideshow
│
└── images/          ← Your project screenshots and profile photo
    ├── profile.jpg
    ├── barkerbox_subscription_form.jpg
    ├── cakeraffle_generator.jpg
    ├── facebomp_game.jpg
    ├── gifgala_invite.jpg
    └── hoverchair_webpage.jpg
```

> **Tip:** Each file has one job. This separation makes it easier to find and fix things without breaking something else.

---

## How to Run It

No installation needed.

1. Download or clone the project folder to your computer
2. Open `index.html` in any web browser (Chrome, Firefox, Edge, Safari)
3. That's it — the site loads locally, no internet connection required

> **Tip:** If you want a live-reload experience while editing, install the **Live Server** extension in VS Code. It refreshes the browser automatically every time you save a file.

---

## Key Concepts Used

### HTML (`index.html`)
The page is divided into **semantic sections** — `<header>`, `<section>`, `<footer>` — each with an `id` so the navigation links can jump to them (e.g. `href="#about"`).

### CSS (`styles.css`)
Spacing throughout the page is controlled by **CSS custom properties** (also called variables) defined at the top of the file:

```css
:root {
    --space-sm: 0.75rem;
    --space-md: 1.5rem;
    --space-lg: 3rem;
}
```

Changing one of these values updates every element that uses it — no hunting through the file.

**Media queries** at the bottom of `styles.css` adjust the layout for tablet and mobile screens:

```css
@media (max-width: 768px) { ... }  /* Tablet */
@media (max-width: 480px) { ... }  /* Mobile */
```

### JavaScript (`script.js`)
The slideshow logic does three things:
- Hides all slides, then shows only the active one (`showSlide()`)
- Advances automatically every 5 seconds (`setInterval`)
- Lets users jump to any slide by clicking a dot (`currentSlide()`)

---

## Customizing the Site

| What to change | Where to look |
|---|---|
| Your name in the header | `index.html` → `<h1>` inside `<header>` |
| Profile photo | Replace `images/profile.jpg` |
| Bio text | `index.html` → `<section id="about">` |
| Skill bar percentages | `index.html` → `value="20"` on each `<progress>` |
| Project images/titles | `index.html` → each `<div class="slide">` |
| Colors and fonts | `styles.css` → global styles at the top |
| Slideshow size | `slideshow.css` → `.slider-container` |

---

## Adding a New Project Slide

1. Add your screenshot to the `images/` folder
2. Copy an existing `<div class="slide fade">` block in `index.html`
3. Update the `src`, `alt`, `<h3>`, and `<p>` with your new project's details
4. Add a new `<span class="dot">` inside `<div class="dots">`
5. Update the `onclick` value to match the new slide's position (zero-based, so the 6th slide is index `5`)

---

## Browser Support

Works in all modern browsers. No frameworks or build tools required — just plain HTML, CSS, and JavaScript.
