# RE: WIND BREAKER

A personality quiz that matches you with one of five **Wind Breaker** first-years from Furin High School: **Nirei, Suo, Sugishita, Kiryu, or Tsugeura**.

By answering 33 everyday scenario questions, none of which mention the characters, finds out whose personality is closest to yours.

> **Unofficial fan-made project.** Created for learning and entertainment purposes only. Wind Breaker and its characters belong to their respective creators and publishers.

---

## Screenshots

<!-- Replace the paths below with your own images, e.g. put them in docs/screenshots/ -->

| Home | Question | Result |
| :---: | :---: | :---: |
| ![Home screen](docs/screenshots/home.png) | ![Question screen](docs/screenshots/question.png) | ![Result screen](docs/screenshots/result.png) |

**Desktop view**

![Desktop result screen](docs/screenshots/desktop-result.png)

---

## Features

- **33 scenario-based questions** written to avoid hinting at any character, so people answer as themselves instead of picking their favorite
- **Shuffled answer order** on every question, so option position never gives anything away
- **Simple, transparent scoring:** each answer is worth a point for one character, and the highest total wins
- **Result screen** with a character title, personality description, trait tags, a strength, and a "watch out for" note
- **Mobile-first and responsive:** designed for phones first, with a two-column layout on larger screens
- **Back and forward navigation** between questions, with a progress bar

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or newer
- npm

### Installation

```bash
git clone https://github.com/<your-username>/re-wind-breaker.git
cd re-wind-breaker
npm install
```

### Run locally

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).


## How It Works

The app moves through three stages: **intro → assessment → result**.

1. Each question has **five options, one per character**, always written in the same order: Nirei, Suo, Sugishita, Kiryu, Tsugeura.
2. Each option adds **1 point** to its character.
3. Options are **shuffled when the quiz starts**, so the order on screen doesn't reveal who an option belongs to.
4. When the last question is answered, the character with the **highest total** is shown on the result screen.

## Customizing

### Editing or adding questions

Questions live in `app/data/questions.ts`. Use the `q()` helper and keep the five answers in the fixed character order:

```ts
q("A close friend is having a hard time. You...", [
  "Notice early and check in",                 // Nirei
  "Offer quiet, practical support",            // Suo
  "Stay close, even if I don't say much",      // Sugishita
  "Quietly investigate what's wrong",          // Kiryu
  "Cheer them on and lift their spirits",      // Tsugeura
]),
```

> The position of each answer decides which character gets the point, so double-check the order when you edit.

### Editing result text

Titles, descriptions, trait tags, strengths, and "watch out" notes are in `app/data/descriptions.ts`.

### Assets

The app expects these files in `public/`:

| Path | Purpose |
| --- | --- |
| `bg/furin.jpg` | Background image |
| `chars/<id>.png` | Transparent character cutouts |
| `collage/<id>.png` | Collage image for the result panel |

`<id>` is one of `nirei`, `suo`, `sugishita`, `kiryu`, `tsugeura`.

## Credits

- **Wind Breaker** by Satoru Nii
- Built as a personal learning project to practice Next.js, TypeScript, and Tailwind CSS

## Disclaimer

This project is not affiliated with or endorsed by the creators or publishers of Wind Breaker. All characters, names, and artwork belong to their respective owners.
