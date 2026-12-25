# Yash Mishra · Interactive portfolio

[**Explore the river**](https://yashportfolio-blush.vercel.app/) · [Selected work](https://yashportfolio-blush.vercel.app/#work) · [The Record](https://yashportfolio-blush.vercel.app/#record) · [Plain HTML](https://yashportfolio-blush.vercel.app/plain/) · [Résumé (PDF)](https://yashportfolio-blush.vercel.app/Yash_Resume.pdf)

[![A traveler paddles a lantern-lit canoe toward a bridge in a snowy valley under the moon.](./og.jpg)](https://yashportfolio-blush.vercel.app/)

I’m Yash, an Information Technology undergraduate at Army Institute of Technology, Pune. I built this portfolio around a canoe trip through a snowy valley. Open a project and the river holds still while you read. Close it and the journey continues from the same bend.

The site runs on **vanilla JavaScript, Three.js, GLSL and Web Audio**. The renderer, fonts and artwork ship with the repository. You can open the site straight from disk or serve it as static files.

## Selected work

Select a project to read its write-up, then use **Copy link** to share it.

| Project | What it does | Stack |
| --- | --- | --- |
| [Dhara-Drishti](https://yashportfolio-blush.vercel.app/#work/dhara-drishti) | Measures how much computing power a laptop needs to map land subsidence in Delhi NCR, Ahmedabad and Kolkata. | Python · TypeScript<br>[Source code](https://github.com/YashMishra9/Dhara--Drishti) |
| [Trinetra](https://yashportfolio-blush.vercel.app/#work/trinetra) | Links four MRI sequences in an offline 3D viewer. The model scored 0.925 Dice for whole tumour across 15 BraTS 2021 cases. | PyTorch · MONAI |
| [Nakabandi](https://yashportfolio-blush.vercel.app/#work/nakabandi) | Predicts likely cash-out locations after a fraud report using simulated events and real ATM and bank branch locations. | Python · TypeScript |
| [Criminal Network](https://yashportfolio-blush.vercel.app/#work/criminal-network) | Extracts entities from synthetic case reports and lets you query their relationships in Neo4j. | Next.js · FastAPI<br>[Source code](https://github.com/YashMishra9/Criminal_Network) |
| [Sakshi](https://yashportfolio-blush.vercel.app/#work/sakshi) | Replays moments of distraction after a focus session. All session data stays on the device. | Flutter · Dart<br>[Team repository](https://github.com/hselin-iar/sakshi) |

Try the [Dhara-Drishti dashboard](https://dhara-drishti-taupe.vercel.app/) or [explore the synthetic crime graph](https://criminal-network.vercel.app/).

## Take the canoe out

Try **Dawn** with **Rain** and turn on **Sound**. Then choose **Enter the River** to hide the portfolio and take control. Listen for the paddle as it hits the water.

| Action | Keyboard | Mouse or touch |
| --- | --- | --- |
| Steer | `A` / `D` or `←` / `→` | Drag left or right |
| Change speed | `W` / `S` or `↑` / `↓` | Drag up or down |
| Return to the portfolio | `Esc` | Select **← Portfolio** |
| Close a reading panel | `Esc` | Select **×** |

Weather and time of day are independent. Sound starts muted. With reduced motion enabled, the camera skips the opening flight and the scene stays still until you enter the river.

If WebGL 2 is unavailable, a [still of the river](./fallback.jpg) replaces the canvas and the reading panels remain available. The [plain edition](https://yashportfolio-blush.vercel.app/plain/) includes the projects, achievements and contact details without JavaScript.

## How the river works

**One stroke drives three effects.** In [`row(t)`](./river.js), the paddle’s grip and blade guide the rower’s arms. The blade tip is transformed into world coordinates so the [water shader](./shaders.js) can place ripples at the point of contact. The same stroke changes the volume of a filtered noise channel in [`ui.js`](./ui.js).

**The valley loops.** The canoe stays near the camera while the terrain moves past it. A second copy of the valley comes into view before the travel distance wraps, so a short stretch of geometry can carry a long journey.

**The reflection has its own camera.** A mirrored camera draws the valley into a texture at 42% of the canvas width and height. The water shader distorts that texture with waves, rain and the canoe’s wake. During steady travel the reflection updates every other frame. Opening a panel pauses rendering, and reduced motion skips the reflection pass entirely.

## Run locally

For a quick preview, [download the ZIP](https://github.com/YashMishra9/Yash_Portfolio/archive/refs/heads/main.zip), extract it and open `index.html` in a recent browser. For a local HTTP server, use Git and Python 3.

```sh
git clone https://github.com/YashMishra9/Yash_Portfolio.git
cd Yash_Portfolio
python -m http.server 8000 --bind 127.0.0.1
```

Open [the interactive site](http://127.0.0.1:8000/) or [the plain edition](http://127.0.0.1:8000/plain/). No package installation or build step is required.

## Maintain the portfolio

| To change | Start here |
| --- | --- |
| Project order, descriptions, links, education and achievements | [`profile.js`](./profile.js) |
| Navigation, project URLs, headline figures in The Record, input and audio | [`ui.js`](./ui.js) |
| Typography, mobile layout and motion preferences | [`style.css`](./style.css) |
| Camera, geometry, lighting and adaptive resolution | [`river.js`](./river.js) |
| Sky, water and weather effects | [`shaders.js`](./shaders.js) |
| Page metadata, header links and JavaScript-disabled content | [`index.html`](./index.html) |

<details>
<summary><strong>Add a project or update the plain edition</strong></summary>

Each entry in `profile.projects` follows this order.

```js
[name, summary, metric, stack, ...paragraphs]
```

The array order sets the numbering. Use the exact project name as the key in `demos` and `repositories` when those links exist. Project URLs use lowercase names with spaces replaced by hyphens, so renaming a project changes its share link. Some fields render as HTML. Use trusted content only.

After editing `profile.js`, run the [generator](./generate-plain.cjs) with Node.js and commit the updated [`plain/index.html`](./plain/index.html) alongside the source.

```sh
node generate-plain.cjs
git diff -- plain/index.html
```

</details>

<details>
<summary><strong>Replace the résumé for hosted and offline use</strong></summary>

Replace [`Yash_Resume.pdf`](./Yash_Resume.pdf) at the repository root. When opened from disk, the interactive site uses an embedded copy in [`offline.js`](./offline.js). Refresh that copy from the project root in PowerShell.

```powershell
$data = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Resolve-Path Yash_Resume.pdf)))
(Get-Content offline.js -Raw) -replace 'base64,[A-Za-z0-9+/=]+', ('base64,' + $data) |
  Set-Content offline.js -Encoding ASCII -NoNewline
```

Both copies are public. Check the PDF and contact details before publishing.

</details>

<details>
<summary><strong>Deploy and verify</strong></summary>

The live site deploys from `main` on Vercel. For another static host, serve the repository root with no build command. Update the canonical URL and social preview URLs in `index.html` if the domain changes.

- Open `/#work/trinetra` in a fresh tab. Close the panel and check that the landing view returns.
- At 390 × 844, check the footer and scroll through `/#record` with the close button in reach.
- Try steering before and after **Enter the River**. Only the second attempt should move the canoe in response to input.
- Check `/plain/` with JavaScript disabled and the main page with WebGL 2 disabled.
- Open `/Yash_Resume.pdf` and `/og.jpg` directly on the published domain.

</details>

---

Built by [Yash Mishra](https://github.com/YashMishra9) · [LinkedIn](https://linkedin.com/in/yashmishra2005) · [Contact](https://yashportfolio-blush.vercel.app/#contact)

Bundled assets include [Three.js r160](./three-license.txt) under the MIT License and [Cormorant Garamond](./font-license.txt) under the SIL Open Font License 1.1.
