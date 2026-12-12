# World & Environment
Spaces, structure, inhabitants and simulation: the stage that gives verbs meaning.

## World Structure `w-structure` (convention)
The macro topology of the game: linear, hub-and-spoke, metroidvania, open world, procedural or episodic.
**Why:** Structure determines how much the designer controls pacing versus how much the player chooses, how much backtracking occurs, and which kinds of exploration are possible.
**Parts:** Topology (linear, hub, web, open); Gating model (abilities, keys, story, knowledge); Hubs and safe zones; Shortcuts and loops; Fast travel network; Scale and travel time
**How:** Choose structure from pillars: authored pacing favours linear or hub; discovery favours open or metroidvania. Sketch a node graph of regions with gates, level ranges and travel times before any level art. Check the graph for dead ends and for a satisfying "return with new power" moment in each region.
**Decide:** Linear vs open; Seamless vs zoned (streaming cost vs loading screens); Handmade vs procedural; Order freedom: how many valid sequences exist?
**Implement:** Represent the world as a graph in data (regions, edges, gate requirements). Validation scripts can prove every region is reachable and flag softlock-prone orderings.
**Do:** Hubs that visibly evolve as the player progresses; Loops back to known places (shortcuts are rewards); Long sightlines to future regions to seed anticipation
**Avoid:** Open worlds without reasons to explore; Linear structures disguised as open (fake choices); Travel time that grows faster than content density
**Examples:** Dark Souls folds its world back on Firelink Shrine with unlockable shortcuts.; Hades uses a hub (House of Hades) plus procedural runs.
**Needs:** `f-pillars` `p-gating`
**Feeds:** `g-explore` `p-gating` `w-level` `s-fasttravel` `s-map`

## Worldbuilding `w-building` (convention)
Creating a setting with internal logic, history, cultures and conflict so the world feels inhabited and discoveries mean something.
**Why:** A coherent world guides hundreds of content decisions, supports immersion and makes lore rewarding to find.
**Parts:** Core premise and its consequences; Rules (magic, tech, physics); History and timeline; Cultures and factions with wants; Geography and ecology; Naming conventions and language
**How:** Start from one strong premise and derive second-order consequences (if light is scarce, what is architecture like? what is money?). Keep a living world bible. Only polish what reaches the player; mark the rest as reference.
**Decide:** How much to explain vs leave mysterious; Original world vs adapted myth; Tone (grim, whimsical, melancholic)
**Do:** Derive mechanics from world rules; Leave deliberate gaps to fuel curiosity; Make factions want incompatible things
**Avoid:** Lore dumps in the opening hour; Encyclopaedias of lore that never reach the player; Rules broken for plot convenience
**Examples:** Dark Souls conveys its history through architecture and item descriptions.; Outer Wilds hides the Nomai civilisation's story in scattered text fragments you assemble.
**Needs:** `f-fantasy`
**Feeds:** `w-discovery` `w-npc` `n-main` `n-lore`

## Level Design `w-level` (convention)
Shaping spaces to deliver gameplay, guidance, pacing and story; where systems meet content.
**Why:** Levels are where the core loop is actually expressed.
**Parts:** Gameplay metrics (movement speed, attack range, light radius); Layout: paths, loops, chokepoints, vantage points; Guidance (landmarks, light, leading lines); Encounter spaces; Pacing beats; Secrets and optional paths; Teaching moments
**How:** Start from metrics, sketch on paper, greybox in engine, playtest for flow and readability, then dress with art while protecting readability. Structure teaching with kishotenketsu: introduce a mechanic safely, develop it, twist it, conclude with a test.
**Decide:** Linearity of each space; Density of combat vs exploration; Where to place shortcuts and save points
**Implement:** Use tile or modular kits sized to metrics; tag spaces with metadata (encounter zone, light level, safe area) consumed by systems such as the director and the light grid.
**Do:** Teach without text; Make the critical path readable and the optional path inviting; Loop spaces back with shortcuts
**Avoid:** Art before layout is proven; Long dead ends with no reward; Uniform spaces with no landmarks
**Examples:** Super Mario Bros. World 1-1 teaches jumping, enemies and power-ups through layout alone.; Dark Souls' Undead Burg loops back on itself with an elevator shortcut.
**Needs:** `w-structure` `g-mechanics`
**Feeds:** `g-encounter` `g-stealth` `w-level-guidance` `w-level-pacing` `w-discovery` `w-envstory` `s-secrets` `s-tutorial`

### Player Guidance & Landmarks `w-level-guidance` (convention)
Steering players without text: landmarks, lighting, composition, leading lines and occlusion.
**Why:** Lost players stop having fun; heavy UI guidance removes discovery.
**Parts:** Landmarks visible from afar; Light and colour contrast; Leading lines and framing; Occlusion and reveal; Audio beacons; Breadcrumb pickups
**How:** Place at least one landmark visible from every major space. Use occluding shapes to create reveals and route choices (Nintendo's triangle rule). Keep a consistent colour language for interactables and paths.
**Decide:** Diegetic guidance vs UI markers; How much to reveal at once
**Do:** Consistent visual vocabulary; Gradual reveals; Guidance strong on the critical path, subtle off it
**Avoid:** Waypoints for everything; Uniform lighting that flattens hierarchy; Landmarks that look alike
**Examples:** Breath of the Wild's triangle rule: triangular terrain hides what lies behind and offers a choice to go over or around; towers act as landmarks.
**Needs:** `w-level`

### Level Pacing & Beats `w-level-pacing` (convention)
Sequencing intensity, rest, exploration and story within a level to create rhythm.
**Why:** Monotony kills engagement; rhythm sustains it and makes peaks feel like peaks.
**Parts:** Beat chart; Intensity curve; Safe rooms; Set pieces; Rewards placed after peaks
**How:** Draw the intensity curve before building. Alternate high and low beats, escalate across the level, end with a climax and a reward. Validate with playtest heart-rate proxies (deaths, time spent, observed stress).
**Do:** Rest after every peak; Vary activity type, not just enemy count; Foreshadow the climax
**Avoid:** Flat intensity; Back-to-back peaks causing fatigue; Rewards before the challenge
**Examples:** Resident Evil 4 alternates combat, puzzles and merchant safe rooms.
**Needs:** `w-level`
**Feeds:** `x-tension`

## Exploration & Discovery Design `w-discovery` (convention)
Designing the world so curiosity is constantly provoked and reliably rewarded.
**Why:** Discovery is among the strongest intrinsic motivators.
**Parts:** POI density and spacing; Silhouettes visible at distance; Reward types: loot, lore, vistas, shortcuts, abilities, characters; Mystery hooks; Return incentives
**How:** Map POIs on a grid and check spacing by travel time. Mix reward types so players cannot predict the payoff. Make some rewards informational (a clue, a map fragment) to feed curiosity rather than satiate it.
**Do:** Visible-but-unreachable lures; Rewards that answer one question and raise another; Variety of reward types
**Avoid:** Icon checklists that convert curiosity into chores; Identical rewards everywhere
**Examples:** Breath of the Wild places something interesting in view from almost anywhere.; Outer Wilds rewards discoveries purely with knowledge.
**Needs:** `w-level` `w-building`
**Feeds:** `p-crafting` `x-curiosity` `s-collect`

## Environmental Storytelling `w-envstory` (convention)
Telling story through spaces and objects so players infer what happened: narrative architecture.
**Why:** It rewards attention, keeps pacing intact (no cutscene) and lets players author interpretations, which increases ownership of the story.
**Parts:** Vignettes (staged aftermath); Juxtaposition (a child's toy in a fortress); Traces of behaviour (barricades, scorch marks); Embedded documents; Environmental change over time
**How:** For each space ask Smith and Worch's question, "what happened here?" Stage the aftermath legibly from the player's camera. Pair vignettes with small mechanical consequences (a barricade is also cover).
**Do:** Small, legible vignettes; Consistent internal logic; Reward close inspection with something real
**Avoid:** Clutter that hides the story; Ambiguity with no intended answer
**Examples:** BioShock's Rapture tells its fall through spaces.; Fallout's skeleton tableaux.
**Needs:** `w-level`

## NPCs & Factions `w-npc` (convention)
Inhabitants with roles, routines, relationships and allegiances that make the world social and reactive.
**Why:** NPCs deliver services, story and emotional connection; factions turn choices into politics with consequences.
**Parts:** Roles; Schedules; Relationship values; Faction membership and reputation thresholds; Barks and reactions to world state; Change over time
**How:** Give key NPCs a want, a routine and an arc. Use reputation thresholds that unlock or close content. Make NPCs comment on the player's recent actions.
**Do:** NPCs who change as the world changes; Faction conflicts with no perfect answer; Reactivity in small lines
**Avoid:** Static quest dispensers; Reputation numbers with no visible consequence
**Examples:** Stardew Valley's villager schedules and heart events.; Fallout: New Vegas's faction reputations shape endings.
**Needs:** `w-building` `n-dialogue`
**Feeds:** `n-side` `x-attachment`

## Enemy Ecosystems `w-ecosystem` (convention)
Placing enemies as part of a world logic: habitats, food chains, territories and reactions to time and light.
**Why:** It makes regions feel distinct and believable, teaches players to read the world, and enables emergent encounters (predators attacking prey near the player).
**Parts:** Habitats per region; Territories and patrol ranges; Inter-enemy relations (predator, prey, symbiosis); Time-of-day and weather behaviour; Population and respawn rules
**How:** Assign each archetype a habitat logic and a regional roster. Let some enemies interact with each other. Use behaviour changes (night aggression) for variety instead of new enemies.
**Do:** Distinct regional rosters; Visible ecological logic; Enemies that react to world systems
**Avoid:** Random placement; Enemy types with no relation to their environment
**Examples:** Monster Hunter's turf wars between large monsters.; Subnautica's leviathan zones define safe and dangerous depths.
**Needs:** `g-enemy-design` `w-sim`

## World Simulation `w-sim` (convention)
Systems that keep the world running independently of the player: time, needs, economies, ecosystems.
**Why:** Simulation creates emergence and the sense of a world that exists without you, which strengthens immersion and player stories.
**Parts:** Simulation tick; Level of detail (full nearby, abstract far away); Persistent state; Event emission; Player-facing feedback
**How:** Simulate fully near the player and abstractly elsewhere. Route outcomes through events so other systems can react. Make simulation results visible; invisible simulation is wasted cost.
**Decide:** Simulated vs scripted; Tick rate and offline simulation; How much chaos to allow on the critical path
**Do:** Visible consequences; Bounded chaos near story content; Deterministic seeds for debugging
**Avoid:** Expensive invisible simulation; Simulation that breaks quest assumptions
**Examples:** RimWorld simulates colonists' needs, moods and relationships.; Dwarf Fortress generates centuries of history.
**Needs:** `t-state` `t-arch`
**Feeds:** `g-emergent` `w-ecosystem` `w-events` `w-daynight` `w-weather` `n-emergent`

## Dynamic Events `w-events` (convention)
Rule-triggered events (raids, storms, encounters) that break routine and create stories.
**Why:** They add unpredictability, revive familiar spaces and generate memorable moments.
**Parts:** Trigger conditions; Weighted event pool; Cooldowns and exclusions; Rewards; Director intensity control
**How:** Use a director that reads intensity and suppresses events after peaks or during story beats. Ensure events touch other systems (economy, reputation).
**Do:** Events that interact with systems; Cooldowns and context rules; Foreshadow big events
**Avoid:** Events interrupting dialogue; High repetition
**Examples:** Red Dead Redemption 2's roadside encounters.; RimWorld's storytellers schedule raids and events.
**Needs:** `w-sim`

## Day/Night Cycles `w-daynight` (convention)
Time-of-day systems that change visuals, enemies, NPC routines and opportunities.
**Why:** It adds rhythm and planning and lets the same space offer different experiences.
**Parts:** Cycle length; Lighting transitions; Spawn table per phase; NPC schedules; Time-gated content; Sleep, wait or skip
**How:** Choose cycle length from session length (a full cycle within a typical session). Give each phase a distinct gameplay meaning. Allow skipping to avoid waiting.
**Do:** Meaningful differences between phases; Skip options; Clear clock UI
**Avoid:** Cosmetic-only cycles; Content locked behind long waits
**Examples:** Stardew Valley's day is the core planning unit.; Dying Light makes night dramatically more dangerous.
**Needs:** `w-sim` `t-render`

## Weather & Environmental Hazards `w-weather` (convention)
Weather and hazards that change rules: visibility, movement, damage and resource drain.
**Why:** They create regional identity and planning challenges and give gear and abilities purpose.
**Parts:** Weather states and transitions; Hazard types; Counters (gear, consumables, abilities); Telegraphs and warnings
**How:** Tie each region to one hazard and one counter. Telegraph hazard onset. Make counters craftable or findable in or before the region.
**Do:** Counters available before the hazard is mandatory; Readable onset
**Avoid:** Unavoidable damage without counterplay; Weather that only hurts
**Examples:** Breath of the Wild's cold and heat require clothing or food.
**Needs:** `w-sim`
