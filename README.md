# Trivia Kesihatan Mental

Trivia Kesihatan Mental is a Malay-language browser quiz about mental health. Its 10 multiple-choice questions cover common symptoms, ways to look after your mental health, and how to support someone experiencing stress.

## Run locally

```bash
git clone https://github.com/bibrboi/mental-health-trivia.git
cd mental-health-trivia
```

Open `index.html` in your browser. The quiz uses plain HTML, CSS, and JavaScript and requires no installation or build step.

## How to play

1. Select **Mula Main** to start.
2. Choose an answer to see the correct response and a short explanation.
3. Select **Soalan Seterusnya** to continue, then **Lihat Skor** after the final question.
4. Select **Main Lagi** to start a new round.

## Project files

| File | Purpose |
| --- | --- |
| [`index.html`](index.html) | Intro, question, and results screens |
| [`game1.css`](game1.css) | Pixel-art styling, mascot animations, and responsive layout |
| [`questions.js`](questions.js) | Malay question bank, answer choices, and explanations |
| [`quiz.js`](quiz.js) | Question navigation, answer feedback, scoring, and replay |

To add a question, follow the existing entries in `questions.js`. The `correctIndex` field is zero-based, so `0` refers to the first answer choice. The quiz updates its question count automatically.

## Credit

Created by Zukran Aniq.
