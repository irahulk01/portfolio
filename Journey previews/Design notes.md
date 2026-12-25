# My journey

[Open the journey locally](http://127.0.0.1:4173/#experience) with the preview server running. Scroll through the four scenes or choose a dated stop. Try a map marker in the third chapter.

The compositions are AI-generated illustrations in a photographic style. They interpret the career story. The Canadian landscape represents the project’s subject. The software screens, code, pins and routes are illustrative. The workstation and cities are not archival photographs.

## Art direction

The desk is lit by a lamp and the last sunlight through the curtains. Noida opens the view onto a long expressway through office glass. The StorTrack chapter shifts to a cool mountain lake with a single MacBook Air. The yellow taxi and amber river reflections carry the warm colors back into Kolkata. The image edges fade into the navy background. Manrope sets the headings and IBM Plex Mono sets dates and scene captions.

## Implementation

The WebP scenes in code/public/journey include an empty road plate for animated traffic and a populated still for reduced motion. In code/components/journey, Traffic.ts projects vehicles onto that plate. Atmosphere.ts draws screen activity, steam, light, ripples and the chapter transitions. World.tsx composites the scenes on a canvas. The original miniature assets are archived here for reference.

The website reads code/public-profile.json. Keep the separate profile JSON in the Portfolio folder in sync when editing chapters. Run npm run build in code to update the static export and npm start if the preview is stopped.
