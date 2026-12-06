# Prompt playbook: build a cozy 3D penguin MMO with Claude

These are the prompts, in order, that rebuild a game like Penny Place. They're cleaned-up versions of what actually worked. Paste one at a time, play the result, then send the next. Swap in your own world, names and ideas: **make it yours, not a copy of an existing game.**

**Setup:** use Claude Code (Claude in your terminal), with the Claude in Chrome extension so Claude can play-test in a browser.

---

## Stage 0: The brief (do this once, and spend time on it)

```
I want to build an original, cozy browser game inspired by the penguin MMOs I played as a kid.
Do NOT copy any existing game's names, characters, art or music. Everything must be original.

World: a snowy island town of penguins called <NAME>.
Places: a boardwalk, a cocoa café, a lake, a hill with a lighthouse, a town square, and my own cabin.
Characters: friendly townsfolk with names and personalities, and a mischievous crow villain.
Things to do: walk around, chat, earn coins in minigames, buy hats and furniture, decorate a cabin, do story missions.
Feel: cute, warm, cozy, like a children's picture book.

Technical rules:
- One single index.html file (HTML + CSS + JavaScript), no build step, no frameworks.
- Draw everything with HTML Canvas 2D for now.
- Save progress in localStorage.
- It must run by just opening it in a browser or a simple local web server.
After building, open it in Chrome yourself, play it, and fix anything broken before showing me.
```

## Stage 1: Make it feel like a game (first hour)

```
Make the characters penguins. Offer 5 real species (Adélie, Gentoo, Chinstrap, Emperor, Rockhopper) and a scarf colour picker on the welcome screen.
```
```
Add tap-to-walk, a chat box with speech bubbles above penguins, and townsfolk who wander, say things and answer when I click them.
```
```
Add a "Getting started" checklist for new players: walk, chat, order a drink at the café, play a game, adopt a pet, put something in your cabin, answer your phone. Give a hat as the reward.
```
```
Add 3 minigames that pay coins: stone skipping at the lake (timing), crate stacking on the boardwalk (stacking), and a memory game with bells on the hill.
```
```
Add a phone in the corner with apps: messages, a map, and a mission log.
```

## Stage 2: Style and UI

```
Here's a screenshot of a UI style I like. Restyle the game's buttons, toolbar and pop-ups in this style, but with original art. [attach screenshot]
```
```
Add a wardrobe: change species colour, scarf and hat, with a live preview of my penguin on the side as I change things.
```
```
Add a pet shop at the ski lodge. Pets follow me around and I can pick their colour.
```
```
Make a town square called <NAME> Center where everyone hangs out: a skating rink, a wishing fountain, benches, and 4 shops with signs.
```

## Stage 3: The cabin

```
Give me my own cabin. Add a furniture catalog (sofa, bed, fridge, stove, sink, shower, toilet, desk, bookshelf, plants, lamps, rugs, wall art). I can buy, drag, rotate and remove furniture, and it saves.
```
```
Make every piece of furniture usable with a little animation: open the fridge, cook on the stove, sit on the sofa, sleep in the bed, read at the bookshelf, work at the desk, shower.
```
```
Let me place small items (coffee machine, bean grinder) on top of counters and tables, not only on the floor.
```
```
Let me build interior walls to separate the kitchen and bathroom, and make the cabin bigger.
```

## Stage 4: Sound

```
Add real sound effects for everything (footsteps, doors, coffee machine, grinding, sipping, coins, UI clicks), using royalty-free sounds from open libraries like Kenney (CC0) and Pixabay.
Download them, trim them, balance the volume, and list every source in snd/CREDITS.txt.
```
```
Add soft background music per area (café jazz, cozy cabin, town) and a music volume slider. Mute it while minigames play their own sounds.
```

## Stage 5: Story, friends and dates

```
Add 3 story missions with the crow villain. Each one has dialogue, clues in different places, a small puzzle, and a reward hat. Track progress in a journal on the phone.
```
```
Add friendship hearts with townsfolk: chatting and gifting cocoa raises them. At milestones, unlock short personal story chapters.
```
```
Let me ask a townsfolk penguin I'm close with on a date: cocoa at the café, a movie, a picnic by the lake, dancing, or dinner at my cabin. On a date we travel together and sit together. Later we can become partners, and my partner appears in my cabin. Breaking up removes them.
```
```
Add daily tasks with a streak, and a nightclub where a DJ booth plays royalty-free club music and penguins dance.
```

## Stage 6: Go 3D (one step at a time)

```
Add a 3D view of my cabin using three.js (load it from a CDN with a local fallback copy). I should be able to rotate the camera 360°, walk around, and use the same furniture from the same save data. Keep the 2D version working and add a 2D/3D toggle button.
```
```
Now make every place on the island 3D as well, built from the same game data (same people, objects, doors, coins). Clicking things in 3D should do exactly what it does in 2D.
```
```
The 3D looks flat and empty compared to the 2D. Add lighting, soft shadows, falling snow, scenery around each place so the edges aren't blank, and a nicer camera.
```
```
Use real free 3D models instead of boxes: Kenney's CC0 packs (furniture, holiday/winter, nature, food). Load them with three.js's GLTFLoader and keep the license file.
```
```
Add post-processing for 3D: a gentle glow on lights, soft contact shadows (SSAO) and smooth edges (FXAA). Add a graphics setting to turn it down on slow devices.
```
```
Everything that works in 2D must also work in 3D: minigames, dates, sitting, emotes, snowballs, decorating. Go through every feature and check it in 3D.
```
```
Make 3D the default view.
```
```
Remove the 2D version completely and render 3D everywhere. Delete the 2D drawing code nothing uses any more, and list any feature that still has no 3D version.
```

## Stage 7: Polish and "pro" feel

```
Animate every action like a professional game: anticipation, action, follow-through, with the furniture reacting (doors swing, steam rises, lights switch on). Keep 60 fps.
```
```
Make furniture and walls solid in 3D. Penguins should walk around obstacles (pathfinding), never through them, and sit on real seats during dates.
```
```
Speech bubbles are too big and cover the scene. Make them smaller and cleaner.
```

## Stage 8: Real multiplayer and going live

```
Make it real multiplayer with Firebase (free plan): anonymous sign-in, Realtime Database for live positions, chat and saves. Write strict database rules so each player can only change their own data. Keep single-player working without Firebase.
```
```
Let me click real players to wave, whisper, high-five, hug, dance, send a postcard or visit their cabin.
```
```
Put the project on GitHub (private for now) and connect it to Netlify so every push goes live automatically. Give me the link.
```
```
Add accounts with a penguin name and password, so people can log in on any device and nobody can take over their penguin.
```

---

## Prompts that keep it working (use all the time)

| When | Prompt |
|---|---|
| Something's broken | `[screenshot] This is wrong: <what you see>. It should <what you expect>. Fix it and test it yourself in Chrome.` |
| It "works" but feels bad | `This feels <flat / slow / confusing>. Make it feel like a polished commercial game.` |
| Before a big change | `Make a backup first, then do this in small steps and test after each one.` |
| Lots to do | `Split this into parallel tasks and use sub-agents, then combine and test everything together.` |
| Checking quality | `Play through the whole game as a new player in 2D and 3D. List every bug you find, then fix them.` |
| Keeping it live | `After every change, test it, commit, push to GitHub and confirm the live site updated.` |
| Learning | `Explain how this part works in simple words.` |

## Tips
1. **One feature per message.** Big lists get half-done.
2. **Screenshots beat descriptions.** Show what's wrong.
3. **Be honest:** "this looks bad" is a useful prompt.
4. **2D first, then 3D.** You find the fun faster.
5. **Free and credited assets only:** Kenney.nl (CC0 models and sounds), Pixabay (royalty-free music and sounds).
6. **Keep it original:** your own names, characters and art.
