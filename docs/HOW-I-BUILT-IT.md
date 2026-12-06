# How I built a 3D browser game with Claude: reel notes

## The tech stack, in plain words

| Layer | What Penny Place uses | Why it's beginner-friendly |
|---|---|---|
| Code | **One `index.html` file** with plain HTML, CSS and JavaScript. No React, no game engine, no build step | Open the file in a browser and it runs |
| 2D graphics | **HTML Canvas 2D**, the browser's built-in drawing API | Nothing to install |
| 3D graphics | **three.js** (r128), the most popular 3D library for the web | Huge community; Claude knows it well |
| 3D models | **Kenney** asset packs (CC0 = free, even commercially): furniture, trees, food, holiday items | No 3D modelling skills needed |
| 3D polish | three.js post-processing: **bloom** (glow), **SSAO** (soft shadows), **FXAA** (smooth edges) | Makes it look "pro" with a few lines of code |
| Sound | **Web Audio API** (built into browsers) + free sounds from **Kenney** and **Pixabay** | Royalty-free, credited in `snd/CREDITS.txt` |
| Multiplayer | **Firebase Realtime Database** + anonymous login (free Spark plan) | No server to run; you see other players live |
| Saves | The browser's `localStorage`, plus cloud saves through Firebase | Your progress survives a refresh |
| Code storage | **GitHub** (private repo) | Every change is saved and can be undone |
| Hosting | **Netlify**, which redeploys automatically whenever GitHub changes | Free public link: penny-place.netlify.app |
| AI | **Claude** (Claude Code in the terminal + Claude in Chrome for testing) | Writes, tests and ships the code |

Numbers for the reel:
- 75 versions
- About 1.4 MB of code in a single file
- 750+ 3D model files
- 70 sound files
- 14+ places to explore
- 5 story missions
- Several minigames

## The stages (your reel structure)

### Stage 0: Give Claude the context
- Describe the *feeling* you want, not just features: "a cosy penguin island MMO, like the games I played as a kid, but fully original."
- Give it a world: places, characters, a villain, what players do every day.
- Set rules up front: "one HTML file", "runs in the browser", "everything original, no copied art or names".
- Tip for viewers: the better the brief, the better the first version. Treat Claude like a game studio you're briefing.

### Stage 1: Build it in 2D first
- 2D is fast to build and easy to change. Penguins, rooms and furniture are all drawn with Canvas.
- Get the *game* working first: walking, chatting, shops, coins, the cabin, minigames, missions.
- Why 2D first: you find out what's fun before spending effort on 3D. Every system (coins, friends, dates, furniture) is then ready to reuse.

### Stage 2: Move to 3D one piece at a time
- Don't rebuild everything at once. Start with ONE place: the cabin was first, in three.js.
- Then the whole island. Each 2D room got a 3D version, reusing the same game logic underneath (same coins, same people, same furniture data).
- Swap simple shapes for real 3D models (Kenney packs), then add lighting, glow and soft shadows.
- Keep a 2D/3D toggle while you work, so you can always compare against the version that already works.
- Once every place and feature worked in 3D, the 2D renderer was deleted (about 150 KB of code). Penny Place is now 3D only.

### Stage 3: Make it feel alive
- Sounds and music, animations for every action (opening the fridge, sitting, dancing).
- Townsfolk with stories, friendships and dates.
- Solid furniture and walls, so penguins walk *around* things.

### Stage 4: Multiplayer and going live
- Firebase lets real players see each other move and chat in real time.
- Push to GitHub → Netlify publishes automatically → share one link.

### How the Claude workflow actually looked
1. I describe a change or a bug in normal words, often with a screenshot.
2. Claude writes the change as a small "chunk" of code added to the game file.
3. Claude opens the game in its own Chrome tab, plays it, takes screenshots and checks for errors.
4. If it works, Claude pushes to GitHub and the live site updates in about 20 seconds.
5. I play it and report what's still off. Repeat.

## Reel script draft (about 60–75 s)

**Hook (0–3 s)**, pick one:
- "I can't code a game. So I made Claude build me a 3D one."
- "This 3D penguin game runs in your browser, and an AI wrote every line."
- Show the 3D island, then cut hard to the 2D version: "It started like this."

**Beat 1: Context (3–12 s)**
"First I gave Claude a brief like a game studio: a cosy penguin island, original characters, a villain crow, a cabin you decorate. One rule: everything runs in a single web page."

**Beat 2: 2D (12–25 s)** (screen: 2D gameplay)
"We built it in 2D first: walking, coins, minigames, missions. 2D is fast, so you figure out what's fun before going 3D."

**Beat 3: 3D (25–45 s)** (screen: cabin 2D → 3D toggle, then the island)
"Then we moved it to 3D one room at a time with three.js, starting with my cabin. Free Kenney models for the furniture, then glow and soft shadows."

**Beat 4: Alive (45–58 s)** (screen: dates, club, snowballs, other players)
"Then sounds, animations, a love story system, and real multiplayer with Firebase."

**Beat 5: How you can do it (58–70 s)** (text on screen: the stack)
"The stack: one HTML file, Canvas for 2D, three.js for 3D, Firebase for multiplayer, Netlify to host. Start with 2D, then go 3D one room at a time."

**CTA:** "Comment GAME and I'll send you the link to play."

## Tips for viewers who want to build their own
1. Start with one HTML file and ask for a tiny game: one room, one character that walks.
2. Add one feature per message, and test it each time.
3. Screenshots of bugs work better than long descriptions.
4. Use free asset packs (Kenney.nl, Pixabay sounds), and credit them.
5. Put it on GitHub early, so you can always roll back.
6. Go 3D only after the 2D game is fun.
