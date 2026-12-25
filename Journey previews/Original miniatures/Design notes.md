# My journey

Open [My journey](http://127.0.0.1:4173/#experience) with the local preview running. Use the dated stops to revisit a chapter or scroll through the four scenes. The pause control switches to stills. The standalone résumé retains the full timeline, including Fynd.

## Visual direction

The navy background (#0d1521) and orange accents (#ff8752) continue the palette of the Kolkata bridge. Manrope carries the story and IBM Plex Mono marks dates, places and chapter numbers. A consistent camera angle and repeating objects connect both home scenes. Orange lights travel from the keyboard to city windows, map markers and bridge lights.

## Editing

The site reads each job’s chapter from code/public-profile.json. Keep the separate Desktop profile JSON in sync when changing the text. The animated models live in code/components/journey. The code, mobile game, map and route are illustrations. The map uses sample locations and the clock uses Indian Standard Time. The stills in code/public/journey are rendered from those models and should be replaced after changes to the scenes.

Run npm run format:check and npm run build in the code folder. Run npm start there if the local preview is stopped.
