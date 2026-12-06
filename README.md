# Penny Place

A cosy, original penguin island MMO that runs in the browser: explore the island in 2D or 3D, decorate your cabin, play minigames, make friends with townsfolk and real players, and go on dates.

## Guides
- [New player roadmap](docs/PLAYER-ROADMAP.md): the best order to learn the game
- [Prompt playbook](docs/PROMPTS.md): the prompts to build a game like this with Claude
- [Reel script](docs/REEL-SCRIPT.md): the six build-stage demos, explained
- [How it was built](docs/HOW-I-BUILT-IT.md): the tech stack, the 2D → 3D stages and reel notes

Live: https://penny-place.netlify.app

## Play / deploy
It is a static site. Open `index.html` through any web server, or drag this folder onto Netlify (app.netlify.com/drop, or your site's **Deploys** tab).

## Multiplayer
Multiplayer uses Firebase (free Spark plan): Authentication (Anonymous for guests, Email/Password for penguin accounts) + Realtime Database.
Players log in with a penguin name and password; the name becomes a private sign-in id (`name@players.penny-place.app`), so no real email is collected. Passwords cannot be reset.
- `firebase-config.js` holds the web config (these values are public by design; security comes from the rules).
- `database.rules.json` must be pasted into Realtime Database → Rules.
- `fb-shim.js` adapts Firebase to the game's room/db/user interface.
- Add your site's domain under Authentication → Settings → Authorized domains.

See `SETUP-MULTIPLAYER.txt` for step-by-step setup. Leave `apiKey` empty in `firebase-config.js` to run single-player.

## Contributing
Ideas, bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits
3D models: Kenney (CC0), see `models/LICENSE-kenney-CC0.txt`. Sounds: see `snd/CREDITS.txt`.
