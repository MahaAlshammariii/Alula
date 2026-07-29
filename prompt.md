# Prompt File — AlUla Interactive Tourism Website

This file documents all the prompts used, in chronological order, while building and developing the website using an AI tool.

---

## Prompt 1 — Initial Website Creation (First Version)

```
[Role]:
Act as an expert Full-Stack Web Developer and UI/UX Designer with a refined aesthetic sense and high expertise in designing interactive tourism websites.

[Instructions]:
Design and code an interactive tourism website dedicated to "AlUla" using HTML, CSS, and JavaScript (or a clean, appropriate framework), containing the following sections:

1. Hero Section:
   - Seamlessly blend an authentic, breathtaking archaeological image of AlUla landmarks with the page background.
   - Add engaging descriptive texts about AlUla styled with a classic/ancient Arabic-inspired typography theme.

2. Navigation Bar (Top Menu):
   Must contain the following items:
   - Trip Planner: A system allowing tourists to select the number of days from 1 to 5, featuring a filter option for trip type (family, with friends, exploratory, etc.).
   - Interactive Map: Features 5 main landmarks in AlUla exclusively: (Elephant Rock / Jabal AlFil, Hejaz Railway, Maraya, Old Town, Hegra / Madain Saleh). Each landmark appears as a miniature icon or image on the map, and clicking it triggers a popup Card showing a detailed and engaging description of that landmark.
   - Activities & Events: A section displaying AlUla tourism activities in the form of Cards. Each card must contain exclusively the activity image and a brief description.

[Constraints]:
- Color Palette: Warm sandy golden tones combined with clean white to highlight elegance and simplicity.
- Typography & UX: Font sizes must be well-organized, clear, and comfortable for reading, with full support for Arabic text layout (RTL direction).
- Code Quality: The code must be clean, structured, well-commented, and fully responsive across all devices (smartphones, tablets, and desktops).

[Expected Output]:
- Provide the complete frontend and structural code (HTML, CSS, JavaScript) organized in clear sections with descriptive comments, along with a brief explanation on how to run and customize the website.
```

---

## Prompt 2 — Website Update and Local Image/Asset Wiring

```
[Role]:
Act as an expert Full-Stack Web Developer and UI/UX Designer with a refined aesthetic sense and high expertise in designing interactive tourism websites.

[Instructions]:
Design and code an interactive tourism website dedicated to "AlUla" using HTML, CSS, and JavaScript, containing the following sections:

1. Hero Section:
   - Seamlessly blend an authentic, breathtaking archaeological image of AlUla landmarks with the page background.
   - Add engaging descriptive texts about AlUla styled with a classic/ancient Arabic-inspired typography theme.

2. Navigation Bar (Top Menu):
   Must contain the following items:
   - Trip Planner: A system allowing tourists to select the number of days from 1 to 5, featuring a filter option for trip type (family, with friends, exploratory, etc.).
   - Interactive Map: Features 5 main landmarks in AlUla exclusively: (Elephant Rock, Hejaz Railway, Maraya, Old Town, Hegra / Madain Saleh). The map and its landmarks must use realistic images/icons sourced from the local project path (`assets/images/`), with accurate visual representations for the Hejaz Railway and Old Town. Clicking any landmark triggers a popup Card showing a detailed and engaging description of that landmark.
   - Activities & Events: A section displaying AlUla tourism activities in the form of Cards. Each card must contain exclusively an activity image (from the `assets/images/` path) and a brief description. Specifically include and update these two activities:
     1. Horseback Riding: Experience a serene and majestic journey on horseback across sandy trails and mountain foothills.
     2. Quad Biking / Dune Buggies: Enjoy an exciting and adventurous ride through the rugged desert terrain.

[Constraints]:
- Color Palette: Warm sandy golden tones combined with clean white to highlight elegance and simplicity.
- Typography & UX: Font sizes must be well-organized, clear, and comfortable for reading, with full support for Arabic text layout (RTL direction).
- Assets & Code Quality: Code must properly reference the prepared local image paths (`assets/images/`). The code must be clean, structured, well-commented, and fully responsive across all devices (smartphones, tablets, and desktops).

[Expected Output]:
- Provide the complete frontend and structural code (HTML, CSS, JavaScript) organized in clear sections with descriptive comments, along with a brief explanation on how to run and customize the website.
```

---

## Prompt 3 — Fonts, Logo, Trip Planner Filters, and Map Marker Position Fix

```
[Master Update Instructions for AlUla Website]:

1. Typography & Fonts:
   - Keep the main headings font style unchanged as previously defined.
   - Update all subheadings to use the classical and elegant 'Amiri' Google Font (imported via Google Fonts).
   - Update general Arabic texts to use a clean, modern Google Font (like 'Cairo' or 'Tajawal') for high legibility, while maintaining proper RTL alignment.

2. Logo Update:
   - Update the website logo in the header/navigation section to use the actual local logo image file located in the project's assets path (`assets/images/`), ensuring it is cleanly displayed, maintains its correct aspect ratio, and fits professionally in the header.

3. Trip Planner Filters:
   - Remove all emojis and icons completely from the trip planner filter buttons.
   - Remove the "Romantic" and "Exploratory" filter options entirely.
   - Keep only the text-only filter options (such as "Family", "With Friends", and "Adventure") cleanly displayed without any emojis or icons.

4. Interactive Map Layout Fix:
   - Fix the alignment and positioning of the interactive map markers.
   - Adjust the CSS coordinates/percentages for all 5 landmarks (Elephant Rock, Hejaz Railway, Maraya, Old Town, and Hegra / Madain Saleh) so they are perfectly contained, visually balanced, and neatly distributed **strictly within** the boundaries of the map background image, ensuring that markers like "Maraya" are fully inside the map graphic.
```

---

## Prompt 4 — Logo Background Color Update and Footer Cleanup

```
[Website UI Updates Instruction]:

1. Logo Background Color Update:
   - Change the background color of the logo container/box so that it matches the exact background color of the navigation menu bar.
   - Remove the current contrasting box background behind the logo and make it blend seamlessly with the menu bar color.

2. Footer Cleanup:
   - Remove the duplicate navigation links section from the footer/bottom of the page (specifically the links: Trip Planner, Interactive Map, and Activities & Events) so that the footer is completely clean and does not duplicate the top navigation menu.
```

---

## Prompt 5 — Home Button Fix

```
[Home Button Fix Instruction]:
Please fix the "Home" navigation button. Clicking it must smoothly scroll the page back to the very top (the Hero section / beginning of the page). Ensure its href attribute or JavaScript click event handler correctly targets the top of the page (e.g., target `#hero` or `window.scrollTo({ top: 0, behavior: 'smooth' })`).
```

---

## Prompt 6 — Interactive Map Optimization, Zoom Controls & Strict Marker Containment

```
[Interactive Map Optimization & Zoom Instruction]:
Please update the interactive map section with the following improvements:

1. Map Size & Pin Clustering: Slightly reduce the overall size of the map container, and reposition/cluster all 5 landmark pins (Hegra, Hejaz Railway, Old Town, Elephant Rock, and Maraya) so they are placed much closer together and neatly organized within the center of the map boundaries.

2. Zoom Controls: Add functional Zoom In (+) and Zoom Out (-) buttons to the interactive map UI, allowing users to smoothly scale the map view up and down while keeping the map centered.

[Strict Map Boundary & Markers Containment Instruction]:
Please fix the positioning of all map markers immediately. Currently, some markers (especially "Hejaz Railway" and "Hegra") are still overflowing outside the golden map graphic boundaries.

You must strictly adjust the CSS percentage coordinates (top/left) for ALL 5 landmarks (Hegra / Madain Saleh, Hejaz Railway, Old Town, Elephant Rock, and Maraya) so that every single marker, icon, and text label is 100% contained and safely positioned strictly WITHIN the visual boundaries of the golden map image. No marker or label should bleed out onto the outer container or white background.
```

---

## Prompt 7 — Activity Card Titles and Color Styling

```
[Activities Cards Title & Color Styling Instruction]:
Please update all activity cards in the activities section. Add a clear, distinct title above each description (matching the events section style), and style these titles with a prominent, different color so they clearly stand out from the description text below them.
```

---

## Prompt 8 — Footer Organization & Final Styling

```
[Comprehensive Footer Organization Instruction]:
Please update the footer section to neatly and professionally integrate all of the following elements together within the footer layout:

1. LinkedIn Icons (Left Side):
   - Exactly 2 circular icon containers featuring the official LinkedIn logo with smooth hover effects.
   - First icon linked to Maha Alshammari's profile: https://www.linkedin.com/in/maha-alshammari-935447348
   - Second icon linked to Lina Alsarhan's profile: https://www.linkedin.com/in/lina-alsarhan-2a18a8369

2. SDAIA Academy Branding & Text (Properly positioned within the footer):
   - Add the SDAIA Academy logo.
   - Directly underneath the academy logo, display this exact text:
     "Prompt Engineering and Responsible Use of AI"

Ensure the entire footer layout is responsive, visually balanced, and matches the dark brown design theme.

[Footer Final Adjustments Instruction]:
Please update the footer section with the following exact changes:

1. Background Color: Revert the footer background color back to its original dark brown tone.
2. Text Color: Lighten the text color (make it a bright off-white or light sand color) across the footer so that all texts and details are completely clear and legible against the dark background.
3. Centering SDAIA Section: Position the SDAIA Academy logo and the text underneath it ("Prompt Engineering and Responsible Use of AI") precisely in the true center of the footer layout, perfectly aligned and balanced with the copyright text.
```

---

## Prompt 9 — Logo & Header Language Adjustments

```
[Logo Removal & Default Arabic Language Instruction]:
Please apply the following two updates to the project:

1. Logo Removal:
   - Locate and completely remove the "AlUla Heritage Tourism" logo element from the header/top section in the HTML structure.
   - Clean up any associated CSS styles or empty placeholder spaces left behind.

2. Default Language & Direction (Arabic):
   - Update the root HTML tag to include `lang="ar"` and `dir="rtl"`.
   - Ensure all initial page contents, texts, and interface elements load and display in Arabic by default when the website is opened.

[Restore Logo and Remove Only Subtitle Instruction]:
Please restore the main logo element in the header/top section so it appears back in its place, but only remove the secondary text/tagline ("Heritage Tourism") located underneath or beside it. Keep the primary logo graphic/brand name intact and properly aligned.

[Remove Subtitle Text and Keep Only Logo Instruction]:
Please remove the descriptive text/subtitle associated with the AlUla logo (keeping only the main logo element itself intact), and clean up any extra spacing or alignment in that section.
```

---

*Total number of prompts used to build and develop the website: 9 sequential prompts.*
