# 🤖 Project Architecture & AI Agents Reference (AGENTS.md)

This document outlines the codebase conventions, directory structures, and design decisions for future AI agents or developers taking over this project.

## 📂 Project Directory Structure

```
/opt/build/repo/
├── assets/
│   ├── css/
│   │   └── custom.css       # Premium Google fonts, custom cursor, scroll reveals, scrollbars
│   ├── js/
│   │   └── app.js           # Dynamic project configuration, counters, mobile menu, and Lightbox engine
│   └── projects/            # Extracted statically served project image assets
│       ├── bahce-dekorasyon/
│       ├── celik-yapim-ve-alcipan/
│       ├── dis-cephe/
│       ├── duvar-kagidi/
│       ├── ic-mekan/
│       └── poli-uretan/
├── index.html               # Single Page Application main template & layout
├── README.md                # Quick start, technology overview and local setups
└── AGENTS.md                # [This File] Codebase architecture guidelines
```

## 🏗 Coding Conventions & Standards

- **Theme & Colors:** The design revolves around luxury darkness. Avoid adding any bright backgrounds. Use `#0c0c0e` (Base Obsidian Background), `#141416` (Card Backgrounds), and `#c5a880` (Champagne Gold/Brass Accents).
- **Tailwind CSS Utility Philosophy:** Extended classes are configured in `index.html` inline script under `tailwind.config`. Do not write inline custom CSS inside HTML files; use `assets/css/custom.css` for custom transitions, animations, and non-Tailwind overrides.
- **Vanilla Javascript Cleanliness:** 
  - Dynamic content (such as project portfolios) is completely isolated inside configurations.
  - Never hardcode dynamic card layouts inside `index.html`; let `renderProjects()` handle rendering.
  - Keep state variables (e.g. `currentProjectKey`, `currentImageIndex`) isolated.
  - Avoid any global namespace pollution where possible.

## 💎 Important Architectural Decisions

### 1. No Photo of Sercan Kahraman (Strict Mandate)
- As specified by the client, there is **strictly no photograph** of Sercan Kahraman.
- To maintain visual density and editorial balance on the about screen, we created a luxurious gold-bordered monogrammed quote card (`SK`) featuring his personal motto instead. Preserve this design and never replace it with standard stock photos of people.

### 2. High-Fidelity Lightbox
- Sercan's gallery serves as a critical portfolio tool. 
- The custom-written Lightbox in `app.js` is highly optimized. It supports:
  - Slide cycling using directional parameters.
  - Clickable thumbnails that synchronize dynamically with the active slide.
  - Full keyboard bindings (ESC to exit, Arrow keys to navigate).
  - Background scrolling lock (`overflow: hidden`) on body to keep focus on the viewport modal.

### 3. Netlify Forms Integration (AJAX Submission)
- The form in `index.html` contains:
  - `data-netlify="true"` for buildbot auto-detection.
  - `netlify-honeypot="bot-field"` along with an invisible input named `bot-field` to handle spam.
  - `input[type="hidden"][name="form-name"][value="contact"]` which is critical for AJAX queries.
- JavaScript intercepts the form submit (`submit` event listener), displays a luxury gold spinner, encodes data in `application/x-www-form-urlencoded` format, and performs a native `fetch('/')` request.

## 🛠 Extending and Customizing

- **To change cover images:** Go to `assets/js/app.js` -> `PROJECTS_CONFIG` and change the `cover` attribute under the relevant project key.
- **To add new images to a project:** Drop them in the respective subfolder inside `assets/projects/` and add their paths as strings to the `images` array of that project in `assets/js/app.js`.
