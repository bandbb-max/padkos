# Padkos

Bite-sized trivia and puzzle games for a phone. Works offline once opened. No server, no accounts, no build step.

## Add or refresh a topic

Each topic is one file in `packs/`. One question per line:

    difficulty|question|right answer|wrong|wrong|wrong

- Add new questions at the end of a file, so old challenge codes keep working.
- For a new topic, give it an unused one-letter `id`, then list the file in `index.html` and `sw.js`.
- Raise `V` in `sw.js` on every release, or phones keep the old version.
