# Wistful Hollow · Echoes of Pan

[Play the game](https://jphil46664.github.io/WistfulHollow/) · Keyboard and headphones recommended.

New journey opens in the hospital. Replay intro on the title screen leaves your save alone. To skip the opening, press 2 during the hospital scene. Sound starts after a button press.

Walk with the arrows or WASD, hold Shift to run and press E to interact. Use numbered buttons or the mouse for choices. M opens a map. Mint shows your location, gold marks the goal and stars show discoveries. J opens the journal and album. Close a panel with its button or E. Reading pauses the clock.

Start by following the lane northwest from the car. Look for Nell near the cinema. Your first job takes you to the mall in the northwest corner. A missed search gives a hint. Try the stairs to the right if the shoppers beat you. Exit at the bottom, then find Oscar in the studio south of the mall.

Each day lasts six minutes of active play. From 14:00 the melody slows and a low echo grows louder. Visit the bronze bear in the square west of the middle bridge to start exploring the 22 discoveries. Shelter before 18:00. If caught, retry or lose the night. Finish the seven jobs and listen closely to the hosts for a chance at both roads out. Side errands are optional. The browser saves your progress locally under hollow.pan.1. Continuing an older save keeps the day and story progress and moves outdoor players to the car.

## Your first edit in GitHub

Open [village.json](https://github.com/jphil46664/WistfulHollow/blob/main/web/public/village.json), choose the pencil, and search for Rain postcard. Change its text inside the quotes. Commit to main to publish. To try it privately first, edit a local copy. With Node 22.12 or newer installed, run the following from the repository root.

```sh
cd web
npm ci
npm run dev
```

Open the local address Vite prints. Refresh after changes. Run npm run build to check compilation. Changes under web on main automatically deploy through [Actions](https://github.com/jphil46664/WistfulHollow/actions). The Python project is separate.

## Add a collectible without coding

In public/village.json, insert this object immediately after the opening square bracket of discoveries. Keep the comma after the closing brace because another object follows.

```json
{"id":"ticket","x":310,"y":685,"kind":"card","name":"Bus ticket","text":"Two seats, one way. Clarice circled the window seat."},
```

Walk right from the car. Press E near the card and check J → Album. Every discovery needs a unique, stable id. A previously collected card stays hidden in that browser save. Test a new id if you need to collect another copy. Use double quotes in JSON and no comma after the last entry.

- Pick card or flower for pickups. Use sign for an inscription.
- Use friend for a person. Add reply and more for a short conversation. To create a delivery quest, copy Nell, change the id, list required pickup IDs in needs and change thanks and reward. Talk to the person again after collecting the items.
- Copy well for a puzzle. choices supplies the buttons and answer starts at 0 for the first choice.
- Edit intro for the hospital dialogue. Each row gives the speaker, line and action. The bedside animation uses the existing six beats, so edit in place. prologue.ts controls the scene.

## Change the village

The map is 960 × 720 pixels. The upper left is (0, 0). X increases to the right and Y increases down. The car is at (267, 666). Leave at least 60 pixels between a pickup and a door. Avoid water and walls. Door coordinates define the entrance, with individual building widths defined in district.ts. The bakery, preserves shop and clockmaker have separate coordinates in village.ts under extras. Keep their interaction points in village.json aligned.

Move an existing building by editing its pair in doors. Keep the order below. Each inner list in lanes is a path through a sequence of coordinate pairs. bridges lists the vertical positions of crossings. Adjust paths to match moved entrances. village.ts draws the village and handles collision. Adding a new enterable interior needs code in main.ts. The old village.tmj and story.json belong to the earlier demo.

| Door indexes | Buildings in order |
|---|---|
| 0–3 | Mall, Quick Bite, Fairground, Station |
| 4–7 | Studio, Diner, Toys, Tailor |
| 8–11 | Cinema, Library, Town Hall, Arcade |
| 12–15 | Booth, Books, Archives, Car |

## Write, draw and compose

- public/chapters.json contains the seven hosts in story order. Keep the order and keys. Change clue, puzzle, options and answer together. The correct answer index starts at zero. opening, ask, memory, follow and secret form the full conversation. avoid ends it early. The symbol is Pan’s final clue. Adding an eighth day requires code.
- Open public/art/cast.png in a pixel editor using a 32 × 40 grid. Columns are idle and two walking frames. Each character has four rows facing down, left, right and up. Characters are Barnaby followed by the seven hosts in chapter order. Feet align at (16,35). Keep transparency. Replace oak.png and maple.png for trees. The scenery and Clarice are drawn in code.
- public/score.json holds the chiptune. step is seconds per beat. melody uses MIDI note numbers with 0 for a rest, 60 for middle C, 62 for D and 64 for E. roots sets one bass root per eight beats. Keep both lists nonempty. Try changing the first four melody values to 72, 0, 76, 79. music.ts controls the pulse and triangle voices.
