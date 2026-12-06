# Reel script: "I made a 3D game with Claude in 6 hours"

Everything here is from the real build. The times are measured from the first message, sent at 01:34 your time on Dec 2. The six demos are real saved snapshots from those hours.

**How it was made, in one line:** I typed what I wanted in plain English into **Claude Code** (Claude in the terminal on my Mac). Claude wrote the code, opened the game in its **own Chrome tab** to play-test it, took screenshots, fixed what was broken, and published it. I played it, sent screenshots of what felt wrong, and asked for the next thing.

---

## HOOK (0:00–0:04)
**Screen:** today's 3D game. Your penguin waddles through snowy City Center, then fast cuts to the cabin, a dance in Glow Hall and a snowball.
**VO:** "I made this 3D game with Claude in 6 hours. And I can't code a game."
**Text:** `6 hours · 0 lines of code written by me`

---

## DEMO 1: "15 minutes in" (0:04–0:14)
**What you asked (first message, 01:34):**
> "I really liked Club Penguin as a child… I want an exact Club Penguin replica."

Claude said it couldn't copy Club Penguin's characters and art, but it could build an original game inspired by it. So you asked:
> "Build a Club Penguin-inspired game."

**What Claude built in about 15 minutes:** a harbour town of **sea otters** (not penguins!) with:
- the Boardwalk, a Cocoa Shack and a hat stall
- a sneaky crow villain
- a Shellphone, a wardrobe and coins
- all in **one HTML file**, drawn with the browser's Canvas

**Record:**
1. Open Demo 1 and show the "Penny Place" welcome card.
2. Show the otter colour choice, then tap **Paddle in**.
3. Waddle around the Boardwalk and type "hi" in chat.
4. Linger on an otter's face for the joke.

**VO:** "I told Claude: make me a game like Club Penguin. Fifteen minutes later it was running in my browser… with otters." *(beat)* "So my next message was: make them penguins."
**Text:** `Prompt 1 → a playable game in 15 min (one HTML file)`

---

## DEMO 2: "Hour 2" (0:14–0:26)
**What you asked:**
- "Add missions to it and games."
- "Add better graphics, starting missions for players… make it actually multiplayer, like logging in and logging out… let me select the colour of my pets."
- "Allow me to dance, change my wardrobe, my colour, my scarf, my headpiece… my penguin should show on the side."
- A screenshot of a UI you liked: "Create UI like this pls."

**What Claude built:**
- penguins in five real species (Adélie, Gentoo, Chinstrap, Emperor, Rockhopper) with scarf colours
- a "Getting started" checklist for new players
- a bottom toolbar of icons
- missions and minigames
- a shop and cabin decorating
- login and saving through Claude's own account system

**Record:**
1. Open Demo 2. On the welcome card, pick **Emperor** and a blue scarf, then tap **Paddle in**.
2. Show the Getting started checklist.
3. Open the wardrobe, then **Shop**, then **Decorate**.

**VO:** "Every few minutes I asked for one more thing. Missions. Minigames. A wardrobe that shows your penguin as you dress it. I even sent it a screenshot of a UI I liked and said: make it look like this."
**Text:** `Tip: screenshots > long descriptions`

---

## DEMO 3: "Hour 3" (0:26–0:40)
**What you asked:**
- "Make a mall or central city point where everybody hangs out. Let's call it City Center."
- "Let me put the bean grinder and the coffee machine on top of the bar counter."
- "Add sound effects for making coffee, for bean grinding, for drinking… cute sound effects for everything."
- "Add *real* sound effects. Use open source libraries."
- "Why am I still sipping coffee while sleeping? Animate me working at the desk and reading. Let me have a partner in the game."

**What Claude built:**
- **City Center**: a skating rink, a wishing fountain, and shops (Pebble Arcade, The Comfy Burrow, Post & Parcel)
- real sounds downloaded from free libraries (**Kenney** and **Pixabay**), trimmed and volume-matched
- cabin actions (coffee machine, desk, books)
- the first version of the partner system

**Record:**
1. Open Demo 3 and tap **Paddle in**. You start in City Center.
2. Pan across the shops and the skating rink.
3. Walk onto the ice.
4. Turn the sound on and do something with a sound effect (order cocoa, open the cabin).

**VO:** "By hour three it was a full 2D world: a city center, shops, a skating rink, and real sound effects Claude found in free sound libraries. The 2D game was fun. So I asked the big question…"
**Text:** `2D first = find the fun fast`

---

## DEMO 4: "Hour 3½ · first 3D" (0:40–0:54)
**What you asked:**
> "Allow me to have a 360 view of my cabin so I can place my shower and kitchen, instead of placing it all on a 2D plane, and I can move around my house."

**What Claude did:**
- Added **three.js**, the most popular library for 3D on the web.
- Built the cabin in 3D first, then **every place on the island**.
- Kept the same game underneath: same coins, same people, same furniture data. Only the drawing changed.
- Added a 2D/3D button (the cube) so you can compare.

**Record:**
1. Open Demo 4 and tap **Paddle in**. It opens straight in 3D.
2. Drag to rotate around City Center.
3. Tap the **cube button** to flip to 2D, then back to 3D. This is the money shot.

**VO:** "Twenty minutes later, the whole game was 3D. Same game underneath, same coins, same penguins, just redrawn in 3D with a library called three.js."
**Text:** `2D → 3D in ~20 min · three.js`

---

## DEMO 5: "Hour 4" (0:54–1:06)
**What you asked (honest feedback):**
- "Why are the 3D animations so bad? They look very lacking, but the 2D is very vibrant."
- "Let me set up walls in my cabin to separate my bathroom and kitchen, add a toilet, more kitchen space, a bigger cabin."
- "Can I visit my friend's house or my partner's house?"
- "If I look around one place in 3D, the rest of the surroundings are blank."

**What Claude built:**
- falling snow, softer lighting and buildings with depth
- the empty space around each place filled in
- cabin walls, a bathroom and a bigger kitchen
- visiting other players' cabins

**Record:**
1. Open Demo 5 and tap **Paddle in**.
2. Show the snow falling over City Center and rotate the camera.
3. Go to **My Cabin** and show the 3D room.

**VO:** "Not everything was good the first time. I told Claude the 3D looked flat compared to the 2D. It added snow, lighting, depth… and filled in the empty world around each place."
**Text:** `Be honest with the AI: "this looks bad" works`

---

## DEMO 6: "Hour 6" (1:06–1:20)
**What you asked:**
> "The 3D is still not good. Search for some 3D libraries or proper 3D design libraries and use those to render the 3D of this entire game. Also the sound effects are very shady sometimes."

**What Claude did:**
- Found **Kenney's free 3D model packs** (CC0, free even for commercial use): furniture, snowy pine trees, presents, snowmen, canoes, rocks.
- Loaded them into the game with three.js's GLTF model loader.
- Added cozy jazz background music.
- Split the work across **several Claude helpers running in parallel**: one built more 3D rooms, one did story missions, one did 3D minigames. The main Claude then put it all together and tested it.

**Record:**
1. Open Demo 6 and tap **Paddle in**.
2. Slowly orbit City Center: pine trees, benches, gifts, snow.
3. Go to your cabin and show the real 3D furniture (fridge, sofa, bed, shower).

**VO:** "Hour six: I asked it to find real 3D art. It found a free library of 3D models, rebuilt the island with them, and even split the work between multiple Claudes working at the same time. That's six hours."
**Text:** `Free 3D models: Kenney.nl (CC0)`

---

## TODAY (1:20–1:35)
**What happened after hour 6:** you kept polishing for a few more days. Real multiplayer through Firebase, putting it online with Netlify, dates, a nightclub with real club music, solid furniture and walls, an animation for everything, and password accounts.

**Record (the live game, penny-place.netlify.app):**
1. Log-in screen: create a penguin account.
2. Cocoa date: you and your date sit on the orange couch.
3. Glow Hall: tap the DJ booth and dance.
4. Throw a snowball, then show another real player waving.

**VO:** "Then I just kept going. Dates, a nightclub, real multiplayer, accounts with passwords. It's live, and anyone can play."

---

## HOW YOU CAN DO IT (1:35–1:50)
**Screen:** text cards, one per beat, over gameplay.
**VO + Text:**
1. "Brief it like a game studio: the world, the characters, the vibe."
2. "Start in 2D. One HTML file. Find what's fun."
3. "Go 3D one place at a time, with three.js."
4. "Use free assets: Kenney models, Pixabay sounds."
5. "Send screenshots of what's wrong. Ask for one thing at a time."
6. "Put it on GitHub and Netlify, and share one link."

**Stack card:** `Claude Code · HTML/JS · Canvas (2D) · three.js (3D) · Kenney models · Firebase · GitHub + Netlify`

## OUTRO (1:50–1:55)
**VO:** "It's open source, so come build it with me. Comment GAME and I'll send you the link."

---

## 60-second cut (for Reels)
Same order, one line per demo:
- **0–3s:** "I made a 3D game with Claude in 6 hours."
- **3–9s (Demo 1):** "Minute 15: it gave me otters." *(beat)* "Make them penguins."
- **9–16s (Demo 2):** "Hour 2: missions, minigames, a wardrobe. I sent it screenshots of what I wanted."
- **16–24s (Demo 3):** "Hour 3: a whole 2D island with real sound effects."
- **24–33s (Demo 4):** "Then I asked for 3D. Twenty minutes later…" *(flip 2D → 3D)*
- **33–40s (Demo 5):** "I told it the 3D looked flat. It added snow and lighting."
- **40–47s (Demo 6):** "Hour 6: real 3D models from a free library."
- **47–55s (today):** "Then dates, a nightclub, multiplayer and passwords."
- **55–60s:** "Stack on screen. Comment GAME to play."

## Recording tips
- Record each demo full screen at the same window size, so the cuts line up.
- The label at the top of each demo ("Demo 3 · Hour 3") doubles as your on-screen timestamp. Keep it in frame.
- Turn sound on for Demos 3 and 6 (sound effects and music). The others are fine muted under your voiceover.
- Strongest b-roll: Claude's Chrome tab testing the game by itself, and the terminal scrolling while Claude writes code.
