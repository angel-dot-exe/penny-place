# Kelpwick Cove

A cosy, original penguin island MMO that runs in the browser: explore the island in 2D or 3D, decorate your cabin, play minigames, make friends with townsfolk and real players, and go on dates.

## Play / deploy
It is a static site. Open `index.html` through any web server, or drag this folder onto Netlify (app.netlify.com/drop, or your site's **Deploys** tab).

## Multiplayer
Multiplayer uses Firebase (free Spark plan): Anonymous Authentication + Realtime Database.
- `firebase-config.js` holds the web config (these values are public by design; security comes from the rules).
- `database.rules.json` must be pasted into Realtime Database → Rules.
- `fb-shim.js` adapts Firebase to the game's room/db/user interface.
- Add your site's domain under Authentication → Settings → Authorized domains.

See `SETUP-MULTIPLAYER.txt` for step-by-step setup. Leave `apiKey` empty in `firebase-config.js` to run single-player.

## Credits
3D models: Kenney (CC0), see `models/LICENSE-kenney-CC0.txt`. Sounds: see `snd/CREDITS.txt`.
