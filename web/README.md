# Wistful Hollow · The Forgotten Well

This standalone browser starter leaves the Python game intact. Install Node 22.12 or newer, then run these commands from the repository root.

```sh
cd web
npm ci
npm run dev
```

Open the local address Vite prints. Use arrows or WASD, hold Shift to run, press E near something and Escape to close. Visit the keeper by the cottage, investigate the well to the east and cross the northern gate. Restart clears the puzzle. Only the gate state persists, in this browser.

## Make your own version

1. Edit public/story.json and refresh. Each key matches an object name. The well accepts any listed answer ignoring case and outer spaces. Its hint appears after a wrong guess. The single puzzle opens the gate and changes the keeper's dialogue. The ending triggers north of the gate. Answers ship to players.
2. Open public/village.tmj in Tiled. Paint the Ground layer with the embedded tileset. Tile IDs 1–3 are grass, 4 path, 5 solid water and 6 bridge. Keep every cell painted. Use a finite orthogonal 16 px grid, CSV tile data, no tile flips. Save as JSON map (.tmj).
3. Move rectangles on Objects with grid snapping. Names select art and dialogue. Each rectangle is solid and anchors the image at its bottom center. Keep one hero (spawn), gate, well and keeper. Duplicate oak, maple and home as desired. Keep a solid barrier either side of the gate.
4. Replace PNGs in public/art. tiles.png is one row of six 16×16 tiles. hero.png and keeper.png have 16×24 frames, three columns (idle, left step, right step) and four rows (down, left, right, up). The keeper uses the first frame. Other props use single transparent images. Keep the filenames. Reload after saving.
5. For a new prop, add its filename stem to the image list in main.ts, create a matching rectangle and optionally add a story entry with title and text. New puzzle mechanics require code.

## GitHub Pages

Run npm run build from web. The contents of dist are ready for a static host. Relative URLs support /WistfulHollow/. To publish automatically after merging, select GitHub Actions under Settings → Pages and copy web/pages.yml.example to .github/workflows/pages.yml at the repository root. Commit that workflow on main. Check Actions for the published URL. Review your existing Pages configuration before replacing any live site.
