# Yash Mishra — Portfolio 2026

Extract the ZIP, then double-click index.html in a recent browser with hardware acceleration. No npm install or build is required. Keep the files together. For a local development server, open a terminal in this folder and run `python -m http.server 8000 --bind 127.0.0.1`, then visit http://127.0.0.1:8000/.

## Explore

- Select Work, then a project to read the case study. Escape or × closes the reading panel.
- Choose Enter the River first. Steer with A/D or left/right. W/S or up/down adjusts speed. Drag horizontally or vertically on the landscape with a mouse or finger. Release to resume cruising.
- Weather and Time of Day are independent. Sound starts muted. Enter the River hides the credits. Use Portfolio or Escape to return.
- Reduced motion skips the camera flight and pauses automatic travel until you enter the river. Without WebGL 2 a still image replaces the scene and environment controls are hidden.

## Edit

- Run `node generate-plain.cjs` after editing profile.js to refresh the script-free /plain/ page. The generated page is committed so hosting needs no build step.
- Panels use #work, #work/trinetra, #record, #about, #expertise and #contact. Project paths follow lower-case project names with spaces replaced by hyphens.

- profile.js contains the content and links. Use trusted text only as some fields render HTML. Add verified project links to repositories using the exact project name. Change the page title in index.html too if renaming.
- Replace Yash_Resume.pdf with the same filename. For file-only use, refresh the embedded copy in offline.js with this PowerShell command from the site folder.

```powershell
$data = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path Yash_Resume.pdf)))
(Get-Content offline.js -Raw) -replace 'base64,[A-Za-z0-9+/=]+', ('base64,' + $data) | Set-Content offline.js
```

- style.css controls layout and typography. ui.js manages navigation, input and synthesized Web Audio ambience.
- river.js builds the scene and handles animation, camera and rendering. shaders.js contains GLSL. The river loops through a repeating valley. Water uses a mirrored scene pass with procedural surface and riverbed distortion. The traveler uses joint-driven movement and procedural folds. Lighting and atmospheric effects are artistic approximations.
- fallback.jpg is a still from the WebGL scene. Three.js r160 and Cormorant Garamond are included with their licenses.

## Publish

Upload the extracted files to the root of a static host such as GitHub Pages, Cloudflare Pages or Netlify. Use no build command. Keep index.html and Yash_Resume.pdf at the root and preserve filename case. Verify the PDF URL and social links after publishing. The phone number, email and résumé including its embedded duplicate will be public. Remove both copies if you choose to omit the résumé.

Frame rate depends on the GPU, viewport and browser. Rendering resolution adjusts during use. Desktop and mobile emulation are useful checks, but benchmark your intended physical devices before launch.
