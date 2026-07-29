# Context File — AlUla Interactive Tourism Website

## Project Overview
An interactive single-page tourism website dedicated to **AlUla**, Saudi Arabia, designed and built entirely through interaction with an AI tool (Claude / Claude Code) using a sequence of text prompts documented in `prompt.md`. The goal of the project is to apply prompt engineering principles to build a complete digital product, as part of the requirements of the "Prompt Engineering and Responsible Use of AI" course at SDAIA Academy.

## Website Link
> _(Link to be added here once shared)_

## Technologies Used
- **HTML5** for page structure.
- **CSS3** (full RTL/LTR support, color variables, responsive design).
- **JavaScript (Vanilla JS)** for interactivity (trip planner, interactive map, map zoom in/out, landmark popup modal, live AR/EN language toggle).
- **Google Fonts**: Aref Ruqaa / Amiri (classic-style headings), Tajawal / Cairo (body text).
- AI tool used for development: **Claude (Claude Code)**.

## Website Sections
1. **Header & Navigation Bar**: Contains the AlUla logo, navigation links (Home, Trip Planner, Interactive Map, Activities & Events), and a responsive mobile menu.
2. **Hero Section**: An authentic archaeological background image of AlUla (Elephant Rock), with a main title, descriptive text in a classic typographic style, and two call-to-action buttons (Plan Your Journey / Explore Landmarks).
3. **About Strip**: Three brief info cards (Ancient Civilization, Striking Nature, Living Heritage).
4. **Trip Planner**: An interactive system to select the number of trip days (1–5), and a filter for trip type (Family, With Friends, Adventure) with no icons or emojis, plus a button to generate a suggested itinerary.
5. **Interactive Map**: A map displaying exactly 5 key landmarks (Elephant Rock / Jabal AlFil, Hejaz Railway, Maraya, Old Town, Hegra / Madain Saleh), with pins precisely positioned inside the map image boundaries, zoom in/out controls, and a detailed popup modal that appears when a landmark is clicked.
6. **Activities & Events**: Cards displaying an activity image, a distinct title, and a brief description, specifically including: Horseback Riding, and Quad Biking / Dune Buggies, in addition to other activities (desert camping, hot air balloon rides, stargazing, canyon hiking...).
7. **Footer**: Dark brown background with light-colored text, containing: the site name and a brief description, two LinkedIn icons (Maha Alshammari and Lina Alsarhan), the SDAIA Academy logo with the caption "Prompt Engineering and Responsible Use of AI" centered in the footer, and a copyright line.

## Design System
- **Color Palette**: Warm sandy/golden gold tones combined with clean white, and dark brown for the footer.
- **Direction**: Full bilingual support (Arabic RTL / English LTR) with a live language toggle (AR/EN) that switches text and direction dynamically via JavaScript.
- **Responsiveness**: A fully responsive layout that works on mobile, tablet, and desktop screens.

## Project Structure
```
ula/
├── index.html
├── css/style.css
├── js/script.js
└── assets/images/
    ├── logo.png
    ├── sdaia-academy-logo.png
    ├── alula-map.jpg
    ├── elephant-rock.jpg
    ├── hejaz-railway.jpg
    ├── maraya.jpg
    ├── old-town.jpg
    ├── hegra-tomb.jpg
    ├── horseback-riding.jpg
    ├── dune-buggy.jpg
    ├── desert-dinner.jpg
    ├── balloon.jpg
    ├── canyon-hiking.jpg
    └── stargazing.jpg
```

## Development Methodology (How the Website Was Built)
The website was built through 10 sequential prompts (fully documented in `prompt.md`), starting with the initial full build of the site, followed by wiring up local images and assets, updating fonts and the logo, fixing the trip planner and interactive map, and finally making adjustments to the footer and adding the SDAIA Academy logo and LinkedIn links. Each prompt built on the result of the previous one as part of an iterative prompting process to progressively refine the output.
