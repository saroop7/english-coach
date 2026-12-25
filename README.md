# Daily English coach

A small web app for practising business English in 5, 10 or 15 minutes a day.

- **Grammar:** 31 topics and 186 questions on three levels (Basic, Medium, Hard). Questions come back on later days until you know them.
- **Accent:** listen to a sentence, say it, and see which words were understood.
- **Speaking:** questions for interviews, sales, pitches, marketing and confidence, with sample answers.
- **Typing:** touch typing lessons with a finger guide, from the home row to long professional text.
- **Writing:** paste a message and get a corrected version.
- **Awards:** points, ranks and 17 awards.

## Run it

It is plain HTML, CSS and JavaScript, with no build step.

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open http://localhost:4173 in Chrome. Speech recognition needs Chrome, Edge or Safari.

## What works where

| | As a Claude artifact | On your own computer |
|---|---|---|
| Grammar, typing, awards | Yes | Yes |
| Listening and speaking | Yes | Yes, with the browser's own voices |
| Corrections by Claude | Yes | No |
| Progress saved | In your account | In this browser only |

## Files

- `lessons.js`: Basic lessons
- `lessons-advanced.js`: Medium and Hard lessons
- `app.js`: all the logic
- `style.css`: the look

To add a question, copy a line in a lessons file and change it. The format is explained at the top of `lessons.js`.
