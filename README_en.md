<div align="center">

<img src="icon.svg" width="96" alt="English Fun Zone">

# English Fun Zone

**Learn and practise English for grades 4–12 with games, flashcards and real exam papers, right in the browser.**

[![Live site](https://img.shields.io/badge/demo-open_the_site-7c3aed?style=for-the-badge)](https://nguyenisnotwibu.github.io/english-fun-zone/)

[![GitHub Pages](https://img.shields.io/github/deployments/nguyenisnotwibu/english-fun-zone/github-pages?label=GitHub%20Pages&logo=github)](https://nguyenisnotwibu.github.io/english-fun-zone/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-installable-5a0fc8?logo=pwa)](manifest.webmanifest)
![No build step](https://img.shields.io/badge/build-none-blue)
[![Last commit](https://img.shields.io/github/last-commit/nguyenisnotwibu/english-fun-zone)](https://github.com/nguyenisnotwibu/english-fun-zone/commits/main)

[Tiếng Việt](README.md) · English

</div>

---

## About

English Fun Zone is an English-learning site for Vietnamese students from grade 4 to grade 12. Each grade has theory, reading, listening, writing and multiple-choice practice. The site also covers 33 grammar topics, an IELTS vocabulary hub, HSA (Vietnam National University aptitude test) papers and practice papers for the national high-school graduation exam (THPT).

Correct answers earn XP and unlock badges; scores are saved so students can track their progress and compare on the leaderboard. The interface is in Vietnamese.

<table>
<tr>
<td width="50%"><img src="assets/readme/grammar.png" alt="Grammar Master"><br><sub><b>Grammar Master</b>: 33 topics, each learned in 4 steps</sub></td>
<td width="50%"><img src="assets/readme/on-thi.png" alt="Grade 11 mid-year review"><br><sub><b>Grade 11 term review</b>: flashcards, games, outline, practice tests</sub></td>
</tr>
<tr>
<td colspan="2"><img src="assets/readme/word-strike.png" alt="Word Strike 3D"><br><sub><b>Word Strike 3D</b>: a 3D word shooter where right answers defeat enemies</sub></td>
</tr>
</table>

## Features

| Area | What's inside |
|---|---|
| 📚 **Grades 4–12** | Theory, quizzes, reading, listening, writing, vocabulary; random test generator |
| 🧠 **Grammar Master** | 33 topics: theory, examples, 4-level practice, tests that award medals |
| 📝 **IELTS Vocab Hub** | Topic vocabulary and paraphrasing |
| 🎯 **HSA** | 7 English papers for the aptitude test |
| 🏫 **THPT national exam** | 46 practice papers with a focused mock-exam mode |
| 📖 **Grade 11 term review** | 60 key words from Units 3–5, games, outline, 3 practice tests; select text to translate |
| 🎮 **Games** | Tower defense, boss survival, gold race, speed race, word scramble, memory cards, balloon rescue, English chess |
| 🚀 **Word Strike 3D** | 3D game (three.js): 6 missions, 3 heroes, read aloud to fire Voice Blast |
| 🏆 **Motivation** | XP, badges, leaderboard, progress tracking |
| 🔊 **Pronunciation** | Words read aloud with the browser's voice (Web Speech API) |
| 📱 **PWA** | Install to the home screen; keeps working on a weak connection |

## Try it

Open **<https://nguyenisnotwibu.github.io/english-fun-zone/>** and sign in with Google or create a local account.

## Run locally

Plain HTML, CSS and JavaScript: nothing to install or build. Serve the folder over HTTP, because the service worker does not run from `file://`:

```bash
git clone https://github.com/nguyenisnotwibu/english-fun-zone.git
cd english-fun-zone
npx serve .          # or: python -m http.server 8000
```

Then open `http://localhost:3000` (or whichever port the command prints).

Validate the lesson data before publishing (needs Node.js):

```bash
node tools/check-data.js     # prints errors / warnings, exits 1 on any error
```

## Project layout

```
├── index.html               Home: grades 4–12, IELTS, HSA, THPT, games
├── grammar.html             Grammar Master (33 topics)
├── on-thi-hk1-lop11.html    Grade 11 term review
├── word-strike-3d.html      Word Strike 3D game
├── admin.html               Teacher dashboard
├── css/                     Styles
├── js/                      Page scripts
│   ├── chunks/              Lazy-loaded data and modules (grades, grammar, IELTS, games)
│   ├── ws-*.js              Word Strike 3D parts
│   └── vendor/three/        three.js (MIT)
├── data/                    HSA, THPT, term-review papers and the Word Strike question bank
├── tools/                   Data validation script
├── scripts/                 Deploy scripts (DEPLOY.bat, DEPLOY-AUTO.bat)
├── assets/readme/           Screenshots for the README
├── sw.js                    Service worker (cache for weak connections)
└── manifest.webmanifest     PWA manifest
```

## Built with

- Plain HTML, CSS and JavaScript, no framework, data loaded on demand
- [three.js](https://threejs.org/) for Word Strike 3D
- Firebase Authentication (Google sign-in) and Firestore (leaderboard, saved progress)
- Web Speech API for read-aloud
- GitHub Pages for hosting

## Contributing

Found a wrong answer, a typo or a layout bug? [Open an issue](https://github.com/nguyenisnotwibu/english-fun-zone/issues/new/choose) or send a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md) for the lesson data format.

## License

The source code is released under the [MIT License](LICENSE). Third-party libraries and their licenses are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Lesson content (questions, readings, exam papers) is compiled for study use; some parts are based on textbooks and revision materials, whose copyright stays with the original authors.
