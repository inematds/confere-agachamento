# 🪞 Confere Agachamento — a personal trainer’s eye on your phone video

[![Confere Agachamento](guia/assets/banner-en.jpg)](https://inematds.github.io/confere-agachamento/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

A free kit for people who work out at home and want to check their squat form. Record yourself with your
phone, pause at the lowest point, and mark three points: your hip, knee, and ankle. The squat checker shows
your knee angle from the side or whether your knee moved inward from the front. It uses the same calculation
as an AI fitness mirror, without expensive equipment or uploading your video anywhere. All you need is a
phone and a browser.

## 📖 User guide

Full guide (landing page and step-by-step instructions): **https://inematds.github.io/confere-agachamento/guia/en/**

🎬 Video: https://youtube.com/shorts/PeuMRwf9BhI

🧰 Online squat checker (opens in your browser, no installation needed): **https://inematds.github.io/confere-agachamento/kit/medidor.html?lang=en**

## To get started, paste this prompt into your AI assistant (Claude Code or Codex)

```
Read the repository at https://github.com/inematds/confere-agachamento (the README, kit/medidor.html, kit/angulos.js, and kit/checklist-espelho-ou-app.en.md). Explain in plain language what the squat checker measures and what it doesn't measure. Don't install or change anything until I say yes. Once I say yes, download the kit to a folder of mine, run the tests and show me that they passed, and open the squat checker in my browser. Then guide me through recording my squat from the side and from the front, and help me interpret the result. If I'm thinking about buying a fitness mirror or a camera-based workout app, go through the checklist with me item by item and add up the costs over 12 and 24 months. Remind me that this doesn't replace a fitness or healthcare professional.
```

## How to use it without installing and where to download it

- **Just want to use it without installing anything?** Open the [online squat checker](https://inematds.github.io/confere-agachamento/kit/medidor.html?lang=en).
  Your video stays on your device. The calculation runs in your browser. Verified on December 15, 2026.
- **Where can I download it?** The kit is a web page you can open directly in your browser. The repository is
  https://github.com/inematds/confere-agachamento

## What the kit doesn’t do

- **Provide a diagnosis.** It’s a measuring tool. If you have pain, an injury, or questions, consult a fitness or healthcare professional.
- **Find the points automatically.** The tool uses manual input. You mark your hip, knee, and ankle yourself.
- **Count reps or alert you during a workout.** You review your form afterward using the recording.

## How much it costs

Nothing: the guide, the checker, and the checklist are free, and there's no charge for using them. All you need is a phone that records video and a web browser. AI help is optional: if you want it, it uses your Claude or Codex subscription. Check the price on the official website.

- **🧠 AI:** Optional: with the ready-made prompt, the AI explains the kit, guides you through recording, reads the result, and goes through the checklist with you. This uses up your plan's limit.
- **⚙️ Software, no AI:** The checker calculates the angle and how far your knee moved inward in your browser, with no AI. Your video isn't uploaded. The math test also runs on your computer.

## What’s in the kit

This kit helps you check your squat at home using a video or photo and know what to ask before paying for a workout mirror or app with a camera. Here’s what you get:

**The main parts**

- **[Side-view checker](kit/medidor.html)**: uses the three points you mark to show your knee angle and tell you whether you reached your target or needed to squat lower.
- **[Front-view checker](kit/medidor.html)**: shows how far your knee is from the line between your hip and ankle and alerts you if it moved inward by more than 5% of your leg length.
- **[Checklist before you buy](kit/checklist-espelho-ou-app.en.md)**: lists what to look for in a workout mirror or app, including form feedback, camera use at home, cost, and space requirements, in Portuguese, English, and Spanish.

**What else is included**

- **[The math behind the checker](kit/angulos.js)**: calculates your knee angle and how far your knee is from the line between your hip and ankle in a separate file you can read and reuse on another page.
- **[Tests for the calculations](kit/teste.cjs)**: checks the math against 15 cases with known answers. Only this part requires Node.js, which is free.
- **[Playbook (in Portuguese)](PLAYBOOK.md)**: walks you through building the kit from scratch and includes a ready-to-use prompt for your AI tool to create the squat checker page.

---

## Technical setup

### Prerequisites
- A modern browser (Chrome, Edge, Firefox, or Safari) for the squat checker.
- Node.js 18 or newer, only for running the calculation tests.

### Files
| File | What it does |
|---|---|
| `kit/medidor.html` | The squat checker page loads a video or photo, freezes the frame, takes three taps as input, and shows the result. Everything runs in the browser. |
| `kit/angulos.js` | The calculations use `anguloJoelho(quadril, joelho, tornozelo)`, `avaliaProfundidade(angulo, alvo=90, folga=10)`, and `desvioJoelho(quadril, joelho, tornozelo, perna, limite=5)`. Works in the browser and in Node.js. |
| `kit/teste.cjs` | 15 tests for the calculations. |
| `kit/checklist-espelho-ou-app.en.md` | A checklist to use before paying for a fitness mirror or a camera-based workout app. |
| `guia/` | The guide page (PT, `en/`, `es/`). |
| `PLAYBOOK.md` | From an empty folder to a working kit (in Portuguese). |

### How it works
- **Side view.** The knee angle is measured between the knee-to-hip and knee-to-ankle vectors (using `acos` with the dot product).
  180° means the leg is straight. 90° means the thigh is parallel to the floor. The tool reports that you reached the target when the angle is ≤ target + 10°.
- **Front view.** The tool finds where the hip-to-ankle line crosses knee height. It measures the knee’s horizontal offset from that line
  as a percentage of the hip-to-ankle distance. The offset is positive when the knee moves toward the center of the body. Select the leg
  by its side in the image (left or right). The tool flags inward movement above 5%. Moving the knee outward never triggers an alert.

### Tests
```bash
node kit/teste.cjs
```
The tests cover a straight leg (180°), a thigh parallel to the floor (90°), a half squat (135°), point order, a repeated point,
a missing point, reaching and missing the target depth, a custom depth target, a knee on the line, inward knee movement on either
leg, outward knee movement, a wide stance (slanted line), and an invalid leg selection. All 15 tests passed on December 15, 2026.

### Run the squat checker locally
```bash
git clone https://github.com/inematds/confere-agachamento
cd confere-agachamento
xdg-open kit/medidor.html   # on Mac: open kit/medidor.html · on Windows: start kit\medidor.html
```

## The process from start to finish

| # | Step | Command | Who does it |
|---|---|---|---|
| 1 | Record 5 squats from the side (and from the front) with your phone held still | — | 🧠 You |
| 2 | Open the squat checker and choose the video | Open `kit/medidor.html` or use the online squat checker | 🧠 You |
| 3 | Pause at the lowest point and mark your hip, knee, and ankle | — | 🧠 You |
| 4 | Calculate the angle or offset and display the result | `kit/angulos.js` (in the browser) | ⚙️ Script |
| 5 | Verify the calculations before changing the code | `node kit/teste.cjs` | ⚙️ Script |
| 6 | Go through the checklist before buying a fitness mirror or app | `kit/checklist-espelho-ou-app.en.md` | 🧠 You (or 🤖 your AI assistant using the prompt above) |
| 7 | Publish changes | `git push` (GitHub Pages publishes the guide and squat checker) | ⚙️ GitHub Actions |

---

A free, open-source kit from [INEMA.CLUB](https://inema.club).