# Daily English coach

A small web app for practising business English in 5, 10 or 15 minutes a day.

- **Grammar:** 31 topics and 186 questions on three levels (Basic, Medium, Hard). Questions come back on later days until you know them.
- **Accent:** say a sentence and get a score for clear words, strong words, pauses, melody and speed, with tips. A sound test checks pairs such as *think* and *sink*.
- **Speaking:** questions for interviews, sales, pitches, marketing and confidence, with sample answers.
- **Typing:** learn the keys two at a time in 25 short steps (F and J first, then the other rows, numbers and code symbols), with up to 3 stars for each. Then take timed tests in English, C++, Python, Java and JavaScript. Each result is compared with your last 5, and shows your speed during the test, the keys you missed, your slowest keys and what to practise next. There are 16 lessons with a finger guide and 8 speed drills based on typing research, and the app finds the key pairs that slow you down.
- **Writing:** paste a message and get a corrected version.
- **Awards:** points, ranks and 23 awards.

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

## How the accent check works

1. Speech recognition writes down what it heard. Any missed or changed word is shown.
2. `voice.js` measures the recording in the browser. It finds each word, then compares loudness, pitch and length to see which words were strong. It also finds pauses, pitch range and speed.

It does not grade single sounds from the audio. The sound test uses speech recognition for that. The recording stays in the page and is not saved or sent by the app. Speech recognition itself may use your browser's online service.

It was tested with computer voices, not yet with a wide range of real speakers.

## Files

- `lessons.js`: Basic lessons
- `lessons-advanced.js`: Medium and Hard lessons
- `lessons-typing.js`: key-by-key steps, code texts, coding lessons and speed tricks
- `voice.js`: measures stress, pauses, melody and speed
- `app.js`: all the logic
- `style.css`: the look

To add a question, copy a line in a lessons file and change it. The format is explained at the top of `lessons.js`.
