# Portfolio research and build plan

Rahul Kumar · 13 December 2026 · Research and planning

## Direction

Build a recruiter-facing portfolio for a frontend engineer who works on data-intensive applications. Lead with an editorial homepage, one signature 3D reveal, and clear links to case studies. Put the role, View Work, and Contact on the opening screen. The visual proposal below is a starting point for the build.

## What to study in Lusion

| Observation | Application to Rahul's portfolio |
| --- | --- |
| The homepage opens with a direct statement of the studio's work and uses a large interactive composition within a defined visual area. | Use a concise role statement over the skyline. Let the portrait, type, and skyline share one composition. |
| The project index names each piece and labels the studio's contribution. | Show project title, product purpose, and verified contribution on each card. Let each case study have its own URL. |
| The v3 experience uses different motion beats as visitors move through the homepage. | Use one camera sequence for the hero reveal. Keep the work list visually calm so screenshots, decisions, and results are easy to scan. |

Lusion v3 is a studio-scale benchmark. An independent technical teardown describes one shared WebGL2 canvas aligned to the DOM, custom simulation, and roughly 11.8 MB in total assets for the version it studied. That figure is the author's historical measurement. This research did not remeasure the current live site or benchmark the alternatives.

[Lusion homepage](https://lusion.co/) · [Project index](https://lusion.co/projects/) · [Awwwards v3 entry](https://www.awwwards.com/sites/lusion-v3) · [Technical teardown](https://rickcreates.com/design/r/2023-10-02-lusion-v3) · [Studio interview](https://tympanus.net/codrops/2026/04/13/lusion-where-digital-craft-meets-ambitious-experimentation/)

## Reference sites

| Reference | What to study | Application |
| --- | --- | --- |
| [Alvaro Canton](https://www.alvarocanton.de/en) · [Build notes](https://www.alvarocanton.de/en/work/portfolio-website) | The creator documents a Next.js portfolio with a CAD model in the hero, and the homepage gives direct access to projects and contact. | Closest scope reference. Put one custom Blender asset in one scene and let the site stand on its own outside the scene. |
| [Dennis Snellenberg](https://www.dennissnellenberg.com/) · [Work index](https://www.dennissnellenberg.com/work) | A strong personal identity, typography, and a dedicated work index. | Use as the editorial reference for spacing, project hierarchy, and how visitors reach your work. |
| [Marco Ayuste](https://marcoayuste.com/) · [Technical case study](https://marcoayuste.com/projects/personal-site) | A single recurring environment, scroll choreography, and a designed static fallback described by the author. | Study how one change in light or camera can sustain the visual idea. Keep your own scene confined to the hero. |
| [Piers Olenski](https://www.piersolenski.com/) · [Stack and project summary](https://www.sanity.io/projects/piers-olenski) | A WebGL hero model paired with a curated creative-development portfolio. | Study how selected project imagery carries the rest of the site after the hero. |

These are references for manageable interaction scope and presentation. Live load sizes and frame rates were not measured.

## Homepage concept for review — Kolkata in perspective

The framed portrait preview was rejected. This proposal takes the scale of a portrait-led portfolio and gives the transition a connection to Rahul’s work with data.

**At rest.** A wide dusk skyline fills the viewport. A cutout from the original rooftop portrait sits just right of centre. Set “Rahul Kumar” in oversized off-white type across the horizon, with a small part of the lettering passing behind one shoulder. Keep the face clear. Place “Frontend engineer · Kolkata” and a visible View work link in the open sky. Use a deep ink background, warm horizon light and a single amber highlight.

**On movement.** A small camera shift reveals the space between the person, a row of silhouetted buildings and the distant sky. Keep text and navigation stable. On touch screens, ordinary vertical scrolling drives the reveal.

**On the first scroll.** The camera rises above the roofline. A row of narrow buildings turns edge-on and the lit tops line up as a price chart. An amber line connects those points, then settles into the first Earning Beats project preview. Use clearly illustrative data for the concept. A direct Work link reaches the same project without any animation.

**Next review.** Compare three stills at the opening, midpoint and handoff to the project. Confirm that the name stays readable, the depth is visible and the chart transition makes sense. The signed-off direction still needs an original rooftop image and an approved project visual.

## Blender and frontend

- In Blender, model one small group of buildings with varied heights and simple bevels. Export a GLB and a matching still. Use an original portrait cutout and a sky layer at separate depths. Keep the camera movement within the source photo’s coverage. [Blender glTF guide](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html)
- Use Three.js through React Three Fiber for the scene. Drive the camera, building rotation and chart alignment from a single GSAP timeline. Keep a still hero for reduced motion. Use the installed [3D Website Architect skill](https://github.com/deveshpunjabi/3d-website-skill/blob/98f4cd4bfdf4cbb87c0f40d59d681158c490e9a5/skills/3d-website-architect/SKILL.md) for scene planning and performance guidance.

- Use Next.js, TypeScript, and SCSS Modules for the site and case-study routes. Keep all content and navigation in HTML. Load the Three.js hero as a client enhancement after the static composition is visible. [Next.js lazy loading](https://nextjs.org/docs/app/guides/lazy-loading)
- Use Lenis for scroll smoothing and GSAP ScrollTrigger for the camera timeline. Motion for React can handle small interface transitions. Add GLSL only if a short edge reveal improves the effect after the basic scene works. Locomotive Scroll v5 already includes Lenis. [Lenis integration](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger) · [Locomotive docs](https://scroll.locomotive.ca/docs/)
- Start with a proposed budget of 250 KB for the mobile poster and 1 MB for the hero model and textures combined, measured as transfer size. Track deferred JavaScript separately. Stop rendering when the scene is idle or out of view. Test cold loads, keyboard and touch navigation, and reduced motion. Use Lighthouse for lab feedback and field data when there is enough traffic. [Core Web Vitals](https://web.dev/articles/vitals) · [Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)

## Work to feature

| Priority | Project | What to gather |
| --- | --- | --- |
| Lead | Earning Beats | An approved market-analysis screen, the decision it supports for portfolio managers, your frontend contribution, and a verified outcome if available. |
| Featured | Self-storage discovery platform | A map/search screenshot, the location-based flow, and your contribution to the React and Mapbox interface. |
| Featured | Game Dashboard | A safe screenshot or a labeled mockup, what changed in the PHP-to-React migration, and the user-management workflows you handled. |
| Additional | Zamplia and Sarkari Filing | A useable screenshot each, a concise product summary, and the details you can confirm about your role. |

Use the existing profile JSON and selected-work page as starting points. Gather role, team, constraints, one engineering decision, and what shipped for each featured project. Verify results before adding numbers and use synthetic or approved data in screenshots. [Current selected work](https://irahulks.com/work) · [LinkedIn](https://in.linkedin.com/in/irahulk) · [GitHub](https://github.com/irahulk01)

## Four-week build plan

| Week | Deliverable | Ready when |
| --- | --- | --- |
| 1 · Content and art direction | Homepage layouts for desktop and mobile, rough hero storyboard, original photos, and evidence for three case studies. | Someone can understand the opening screen and find the first project in the static layout. |
| 2 · Scene and prototype | Photo layers, one Blender skyline model and GLB, still fallback, and the scroll sequence. | The effect reads on a laptop and the fallback looks intentional on a phone. |
| 3 · Portfolio implementation | Homepage, three case-study routes, About and Contact, responsive navigation, and hero integration. | Every project can be reached by a direct URL and by keyboard. |
| 4 · Polish and release | Cross-device testing, performance pass, asset compression, social preview, and production deployment. | The portfolio is usable on a phone, with reduced motion enabled, and if WebGL is unavailable. |

If time gets tight, keep the three case studies and the skyline reveal. Treat the custom shader and extra gallery transitions as optional polish.

## Additional reference: Dennis Snellenberg

Dennis's site is a useful reference for the personal, recruiter-facing layer of this portfolio. It leads with a large portrait, oversized moving name typography, a concise statement of specialty, and clear routes to Work, About, and Contact. The work index presents projects as a prominent visual list, while the About page plainly states services and focus areas such as micro-animations, transitions, and interaction.

For Rahul's version, borrow the portrait-led confidence, oversized type, and project list that communicates quickly. Use Rahul's rooftop image as a controlled layer across the viewport, with a restrained camera move and direct role statement. Follow the opening with concise case-study cards. Keep the visitor able to reach Work and Contact without waiting through a preloader or animation.

The site is an interaction and typography reference, while Lusion remains the 3D visual reference. The combination suits a personal software engineer portfolio: Dennis contributes a clear profile and work structure, and Lusion contributes the atmospheric spatial effect. The initial hero can keep the skyline-to-chart reveal while taking its navigation and work hierarchy from Dennis.

[Official homepage](https://www.dennissnellenberg.com/) · [Work index](https://www.dennissnellenberg.com/work) · [About page](https://dennissnellenberg.com/about) · [Interface capture and notes](https://swipefile.design/ref/personal-dennis-snellenberg/) · [FLOW project tool listing](https://okaydev.co/u/dennis/portfolio/flow)

### Design notes to carry forward

- Use a real portrait as the dominant visual and keep the role statement easy to scan.
- Let large name typography move gently, with a still version available for reduced motion.
- Keep Work, About, and Contact obvious in the first viewport.
- Present the projects in a visual index with concise titles and clear case-study entry points.
- Give each project page a short summary of the product, Rahul's contribution, decisions, and verified outcomes.
- Use small interaction details to make the site feel carefully built. Keep all primary information accessible without hover or pointer-specific effects.
- Prototype a single text reveal or hover preview before adding page transitions. The exact technology stack of Dennis's current personal site is not confirmed by the accessible official pages, so use the site as an interaction reference rather than assuming its current implementation details.

### Reference roles

| Reference | Use in our portfolio |
| --- | --- |
| [Dennis Snellenberg](https://www.dennissnellenberg.com/) | Personal identity, portrait, oversized typography, work hierarchy, and visible navigation |
| [Lusion](https://lusion.co/) | Spatial 3D mood and one signature visual reveal |
| [Alvaro Canton](https://www.alvarocanton.de/en) | Scope example for one 3D hero asset alongside direct project and contact links |
