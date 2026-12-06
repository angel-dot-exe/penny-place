# Contributing to Penny Place

Thanks for wanting to help! Penny Place is a cosy, original penguin-island game that runs in the browser.

## Ways to help
- **Report a bug**: open an issue with what you did, what you expected and a screenshot.
- **Suggest an idea**: open an issue tagged as an idea (a new place, minigame, furniture, story…).
- **Send code**: fork the repo, make your change on a branch, and open a pull request.

## How the code is laid out
- `index.html` contains the whole game: HTML, CSS and JavaScript in one file.
- New features are added as small "chunks" near the end of the script, just before `function fit(){`.
  A chunk usually wraps an existing function and calls the original:
  ```js
  const _useFurnMine = useFurn;
  useFurn = function (f) { const r = _useFurnMine.apply(this, arguments); /* your change */ return r };
  ```
- 2D is drawn with Canvas. 3D uses three.js r128 (`W3` = the island, `V3` = the cabin).
- `fb-shim.js` + `firebase-config.js` provide multiplayer through Firebase. The game works single-player without them.
- 3D models are in `models/` (Kenney, CC0). Sounds are in `snd/`; list any new sound in `snd/CREDITS.txt`.

## Run it locally
```
python3 -m http.server 8000
```
Open http://localhost:8000. A web server is needed; opening the file directly will not load the sounds and models.

## Rules
- Keep everything **original**: no art, music, names or characters copied from other games.
- Only add assets you are allowed to use (CC0 or royalty-free), and credit them.
- Test in **both 2D and 3D** before opening a pull request. 3D is the main way to play.
- Don't break old saves: the save key is `kelpwick-cove-v1` on purpose.
- Be kind. This is a cosy game and a cosy project.
