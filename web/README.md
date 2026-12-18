# Wistful Hollow · Echoes of Pan

[Play on GitHub Pages](https://jphil46664.github.io/WistfulHollow/) with a keyboard and headphones.

## Barnaby's field guide

Use arrows or WASD, hold Shift to run and press E near a door or display. Choose responses with the number keys or mouse. E also chooses the first response. J pauses for the journal and street map. Each day lasts three minutes of active play. Return to the host before 18:00. Time stops for dialogue. If caught, retry the day or sacrifice the night.

From the car, run left along the road. Turn north between the first two columns of buildings. The mall is at the northwest corner. Inside, use gaps between fixtures and press E close to a sparkle. A miss reveals a clue. If the shoppers beat you, take the stairs on the right. Return through the bottom exit. Oscar is at the studio one street south.

There are seven jobs, seven night stories and three endings. Finishing a job and hearing the whole story are separate goals. Listen carefully to what each resident misses. The arcade staff room grants extra time once a day after you have a keepsake.

Progress lives in this browser under hollow.pan.1. Continue resumes the last saved location or restarts the current conversation. New journey replaces that save. There is no account or cloud sync.

## Make changes

Use Node 22.12 or newer. From this folder run npm ci and npm run dev. Use npm run build to check TypeScript and create dist. Changes under web on main publish automatically via the repository Pages workflow.

- Edit public/chapters.json for the seven hosts in story order. Keep the order and keys intact. The correct answer index starts at zero. opening, ask, memory, follow and secret form the full conversation. avoid ends it early. The symbol is Pan's final clue.
- Redraw public/art/cast.png using a 32 × 40 grid. Columns are idle and two walking frames. Each character has four rows facing down, left, right and up. Characters are Barnaby followed by the seven hosts in chapter order. Feet align at (16,35). Keep transparency. Trees are oak.png and maple.png.
- art.ts draws the storefronts, skyline, car and apparition. main.ts controls the street grid, interiors, searches, curfew, audio and endings. The runtime uses Canvas 2D. The earlier village.tmj and story.json are preserved from the well prototype and do not control this town.
- The standalone Python project elsewhere in the repository is separate.
