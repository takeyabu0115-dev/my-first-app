# Technical Systems
Architecture, data, AI, physics, rendering and the tooling that lets a team scale.

## Game Architecture `t-arch` (convention)
The high-level structure of the game's code: game loop, scenes, services, systems and how they communicate.
**Why:** Architecture determines how easily the team can add content, change systems and fix bugs.
**Parts:** Game loop (fixed update, variable render); Scene/region management; Services (save, audio, input); Systems and components; Event bus; Data layer
**How:** Separate simulation from presentation; data-drive content; communicate across systems with events. Keep dependencies one-directional.
**Do:** Layered dependencies; Data-driven content; Event-based communication
**Avoid:** God objects; Tight coupling; Hard-coded content
**Examples:** Game Programming Patterns documents patterns such as game loop, component, event queue and service locator.
**Feeds:** `w-sim` `s-audio` `t-data` `t-state` `t-ai` `t-physics` `t-anim` `t-render` `t-perf` `t-test` `t-debug` `t-modular`

## Data Structures & Data-Driven Design `t-data` (convention)
Representing content as data (items, enemies, quests) so designers iterate without code changes.
**Why:** It speeds iteration, enables balancing tools, supports modding and keeps code generic.
**Parts:** Definitions vs instances; Stable IDs; Schemas and validation; Tooling (spreadsheets, editors); Hot reload
**How:** Define schemas; validate on import; reference by ID; generate balance tables from data.
**Decide:** File format (JSON, engine resources, spreadsheets); Editing tools; Validation strictness
**Implement:** Definitions keyed by stable string IDs; a registry loads and validates them at boot; CI fails on dangling references; spreadsheets export to JSON for balance data.
**Do:** Stable IDs; Validation; Hot reload
**Avoid:** Magic numbers in code; Duplicate definitions drifting apart; IDs derived from display names
**Examples:** Factorio exposes prototypes as Lua data, enabling deep modding.
**Needs:** `t-arch`
**Feeds:** `g-interact` `n-dialogue` `s-inventory` `s-save` `t-pipeline` `t-scale` `t-random` `h-local`

## Game State Management `t-state` (convention)
Tracking and transitioning game states: menus, gameplay modes, quests, world flags and saves.
**Why:** State bugs (softlocks, broken quests) are among the most common and damaging.
**Parts:** Application state machine; Gameplay modes; World flags; Quest states; Serialization
**How:** Use explicit state machines; centralise world flags; make state serializable.
**Decide:** Global flags vs scoped state; Event-sourced vs snapshot saves
**Implement:** A WorldState service with typed flags (BeaconLit[3]=true), queried by quests, dialogue and spawners; changes broadcast as events. Application flow (boot, menu, play, pause, cutscene) as an explicit state machine.
**Do:** Explicit states; Central flags; Serializable state
**Avoid:** State duplicated across objects that disagree; Flags with ambiguous names; Unserializable state that cannot be saved
**Examples:** Nystrom's State pattern for character and AI states.; Quest systems commonly modelled as finite state machines.
**Needs:** `t-arch`
**Feeds:** `w-sim` `n-dialogue` `n-choice` `s-quests` `s-save` `h-softlock`

## AI Behavior `t-ai` (convention)
Decision-making for NPCs and enemies: FSMs, behavior trees, utility AI and planners.
**Why:** AI defines enemy challenge, readability and NPC believability.
**Parts:** Perception; Decision architecture (FSM, BT, utility, GOAP); Steering and pathfinding; Animation integration; Debugging
**How:** Choose the simplest architecture that works: FSM for simple enemies, behavior trees for complex, utility for needs-based. Prioritise readability over cleverness.
**Decide:** FSM vs behavior tree vs utility; Perception fidelity; Coordination (tokens, squads)
**Implement:** Enemy AI as data-driven FSMs with states and transition conditions; perception queries use the light grid and line-of-sight; an attack-token manager caps simultaneous attackers; debug overlays show state and perception.
**Do:** Readable behaviour; Debug visualisation; Tunable parameters
**Avoid:** Unreadable "smart" AI; No debugging tools
**Examples:** Halo 2 popularised behavior trees.; F.E.A.R. used GOAP planning.
**Needs:** `t-arch` `t-physics`
**Feeds:** `g-combat` `g-enemy-design` `g-stealth` `g-emergent`

## Physics & Collision `t-physics` (convention)
Collision detection, movement resolution, triggers and forces; in action games, mostly about predictable character control.
**Why:** Collision bugs (snagging, tunnelling, getting stuck) break movement, the most-used mechanic.
**Parts:** Collision shapes (capsules and boxes, not meshes); Layers and masks (player, enemy, projectile, world, trigger); Triggers for interactions and zones; Kinematic character controller; Fixed timestep with interpolation
**How:** Use a kinematic controller for the player and most enemies (full control, no surprises); reserve dynamic bodies for props. Define a layer matrix early. Step physics at a fixed rate (e.g., 60 Hz) and interpolate rendering.
**Decide:** Kinematic vs physics-driven characters; Continuous collision for fast projectiles; Pixel-perfect vs float positions
**Do:** Simple shapes slightly smaller than art; A documented layer matrix; Fixed timestep for determinism
**Avoid:** Mesh colliders on characters; Variable timestep causing inconsistent jumps or dashes; Unclear layer rules causing friendly-fire bugs
**Examples:** Most 2D action games use kinematic controllers with hand-written collision response for tight control.
**Needs:** `t-arch`
**Feeds:** `g-movement` `g-interact` `t-ai`

## Animation Systems `t-anim` (convention)
Sprite or skeletal animation driven by state machines and events, tightly integrated with gameplay timing.
**Why:** Animation communicates intent (telegraphs) and timing (when damage happens).
**Parts:** State machine and transitions; Frame events (hitbox on/off, sounds); Startup, active and recovery frames; Cancel windows; Directional variants (4 or 8); Priority layers (hurt overrides attack)
**How:** Author attack timing as data (startup/active/recovery) and let animations follow; fire gameplay events from frames; give the player cancel windows into dodge. Exaggerate anticipation on enemy attacks for readability.
**Decide:** 4 vs 8 directions (cost doubles); Frame-by-frame vs skeletal (Spine, cutout); Root motion vs code-driven movement
**Do:** Gameplay timing owned by data, not clip length; Anticipation, smear frames and follow-through; Hit frames synced to SFX
**Avoid:** Long uncancellable player recoveries; Enemy attacks with no anticipation frames
**Examples:** Fighting games formalise startup, active and recovery frames; action RPGs borrow the same vocabulary.
**Needs:** `t-arch`
**Feeds:** `g-combat-feedback`

## Rendering `t-render` (convention)
Drawing the game efficiently and readably: sprites, tilemaps, sorting, lighting, shaders, post-processing.
**Why:** Rendering defines visual identity and performance; lighting can also be a gameplay system (visibility, stealth).
**Parts:** Sprites and atlases; Tilemap layers; Y-sorting; 2D lighting and shadows; Shaders (dissolve, outline, palette swap); Post-processing (bloom, vignette); Pixel-perfect camera
**How:** Batch with atlases; sort by Y; separate visual lights from gameplay light queries so art changes do not break balance; keep a consistent pixel scale.
**Decide:** Native resolution and scaling; Real-time 2D lights vs baked; Post effects vs readability
**Do:** One pixel scale everywhere; Gameplay light computed separately from visual light; Readability tests in greyscale
**Avoid:** Mixed pixel densities; Post-processing that hides telegraphs
**Examples:** Many modern pixel-art games combine low-resolution sprites with dynamic lighting for atmosphere.
**Needs:** `t-arch`
**Feeds:** `w-daynight` `s-camera`

## Asset Pipelines `t-pipeline` (convention)
The automated path from source art, audio and data to game-ready assets.
**Why:** Manual steps cause errors and slow iteration; a good pipeline lets artists see work in-game in seconds.
**Parts:** Naming conventions; Source control for binaries (LFS); Export automation; Import presets; Validation (sizes, pivots, frame counts); Packing and compression
**How:** Script exports (e.g., Aseprite CLI to sprite sheets plus JSON frame data). Validate on import and fail loudly. Keep source files versioned.
**Do:** One-click export-to-engine; Validation with clear errors; Consistent naming
**Avoid:** Manual re-slicing of sprite sheets; Untracked binary changes
**Examples:** Teams commonly automate sprite export from Aseprite or similar tools into engine-ready atlases.
**Needs:** `t-data`
**Feeds:** `t-scale`

## Performance `t-perf` (convention)
Meeting frame-time, memory and loading budgets on target hardware through budgets, profiling and targeted optimisation.
**Why:** Frame drops harm feel, readability and accessibility.
**Parts:** Frame budget (16.6 ms at 60 fps) split by system; Profiling cadence; Object pooling; LOD and culling; AI and simulation throttling; Load-time budgets
**How:** Set budgets in pre-production, profile on minimum-spec hardware every milestone, pool frequently spawned objects, throttle off-screen AI.
**Do:** Budgets per system; Profile on min-spec early; Automated performance captures
**Avoid:** Optimising at the end; Profiling only on dev machines
**Examples:** Factorio's Friday Facts document sustained optimisation work as a core part of development.
**Needs:** `t-arch`
**Feeds:** `h-latency` `h-loading`

## Automated Testing `t-test` (convention)
Unit, data, integration and bot tests that catch regressions before humans waste time on them.
**Why:** Games have huge state spaces and many interacting systems; regressions are frequent and expensive to find manually.
**Parts:** Unit tests (damage, economy formulas); Data validation (missing IDs, broken references); Save/load round-trips; Quest graph reachability; Bots for smoke tests (boot, load each region, run a path); Performance captures
**How:** Start with data validation and formula tests; add smoke bots per milestone; run on every build in CI.
**Do:** Fail builds on broken data; Deterministic seeds for reproducible tests; Smoke test every region load
**Avoid:** Relying entirely on manual QA; Tests that are flaky and ignored
**Examples:** Wube has written about extensive automated testing for Factorio.
**Needs:** `t-arch`

## Debugging & Tools `t-debug` (convention)
Debug overlays, consoles, cheats, editors and telemetry viewers that multiply team productivity.
**Why:** Iteration speed determines quality.
**Parts:** Visual overlays (hitboxes, AI state, perception cones, light grid); Cheat console; Quest and flag editor; Time controls (slow-mo, frame step); Bug reporting with state capture; Map-based bug tracking
**How:** Build overlays alongside each system. Add one-key bug reports that capture screenshot, position and save state.
**Do:** Tools built with the system, not after; Bug reports with attached state; Frame stepping for combat tuning
**Avoid:** No way to reproduce reported bugs; Designers waiting on engineers for content tweaks
**Examples:** Nintendo described map-based tools for tracking issues across Breath of the Wild's world at CEDEC 2017.
**Needs:** `t-arch`

## Modularity & Components `t-modular` (convention)
Composing entities from reusable components and connecting systems via events to minimise coupling.
**Why:** Modularity makes it cheap to create variants (an enemy is a set of components), test systems in isolation and change one system without breaking others.
**Parts:** Components (Health, LightEmitter, AIBrain); Systems that process components; Event bus (EnemyKilled, BeaconLit); Services (Save, Audio, RNG); Prefabs/scenes as templates
**How:** Prefer composition over inheritance. Keep components data-only where possible. Publish events for cross-system effects (quests listen to EnemyKilled; achievements listen too).
**Do:** Small focused components; Events for cross-cutting concerns; Avoid global mutable singletons
**Avoid:** Deep inheritance hierarchies; Systems calling each other directly in cycles
**Examples:** Blizzard presented Overwatch's ECS architecture at GDC 2017.
**Needs:** `t-arch`

## Scalability & Content Throughput `t-scale` (convention)
Architecture, templates and tools that let a team produce content at the rate the scope demands.
**Why:** Content scope is bounded by throughput; doubling the team rarely doubles throughput.
**Parts:** Cost per content unit (enemy, room, quest); Templates and kits; Procedural helpers (decoration, variation); Reuse strategies (variants, remixes); Batch tools
**How:** Measure the cost of the vertical slice's content, then invest in tools that reduce the biggest costs before full production.
**Do:** Measure unit costs early; Kit-based level construction; Variants via data
**Avoid:** Starting production with slice-level handcrafting costs
**Examples:** Large open worlds rely on procedural placement tools to populate terrain, with handcrafted hero locations.
**Needs:** `t-data` `t-pipeline`

## Randomness & RNG `t-random` (convention)
Generating randomness that feels fair: seeding, weighted tables, shuffle bags and bad-luck protection.
**Why:** Players misjudge probability (gambler's fallacy, streak sensitivity).
**Parts:** Seeded generators (reproducible bugs); Weighted tables; Shuffle bags (no repeats until exhausted); Pity timers; Separate streams per system
**How:** Use separate RNG streams per system so changing one does not reshuffle others. Protect important outcomes with pity. Log seeds with bug reports.
**Do:** Pity on rare drops; Seeds in bug reports; Shuffle bags for variety
**Avoid:** Pure RNG on progression-critical items; One global RNG for everything
**Examples:** Many games use pseudo-random distributions so a 25% critical chance does not produce long droughts.
**Needs:** `t-data`
