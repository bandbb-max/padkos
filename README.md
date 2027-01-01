# Padkos

Bite-sized trivia and puzzle games for a phone. Works offline once opened. No server, no accounts, no build step.

## Add or refresh a topic

Each topic is one file in `packs/`. One question per line:

    difficulty|question|right answer|wrong|wrong|wrong

- Add new questions at the end of a file, so old challenge codes keep working.
- For a new topic, give it an unused one-letter `id`, then list the file in `index.html` and `sw.js`.
- Raise `V` in `sw.js` on every release, or phones keep the old version.

## Shared results

Players are asked once. Only after a yes, finished rounds go to a private Google Form as nickname, random device code, game, score and answers. `g05+` means question 6 of pack `g` was right, `-` means wrong (the two characters after the letter are the line number from 0, in base 36). Results never go in this repo.

A link ending in `#t-w` opens trivia with only pack `w` selected. Works for any pack letter.

`facts.js` holds the "Tell me more" notes by question id. Questions without one get a web search link.
