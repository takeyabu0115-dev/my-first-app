# System Interdependencies
How systems feed, constrain and amplify each other; feedback loops and cascades.

## Games as Ecosystems `i-overview` (recommendation)
Every system consumes outputs of others and produces inputs for others; quality comes from these connections.
**Why:** Isolated systems feel like content islands; connected systems create emergent decisions and make every activity matter.
**How:** Map systems as a graph. For each system list what it consumes and produces. Look for orphans (no consumers), bottlenecks (many dependents) and loops. Tune foundational systems first because changes cascade.
**Do:** Every system feeds at least two others; Identify foundational systems early; Model flows before tuning numbers
**Avoid:** Designing systems in isolation; Changing foundational numbers late without impact analysis
**Examples:** Subnautica connects exploration (scanning), crafting (blueprints), survival (oxygen, food) and progression (depth) into one loop.

## Feedback Loops `i-feedback` (convention)
Positive loops amplify (rich get richer); negative loops stabilise (catch-up). Both shape pacing and balance.
**Why:** Unchecked positive loops snowball and end games early or trivialise content; unchecked negative loops make skill feel irrelevant.
**Parts:** Positive loops (levels make killing easier which gives more XP); Negative loops (XP scaling down for low-level enemies, rubber-banding); Delays; Dampeners and caps
**How:** Identify loops in your system map. Use positive loops for short-term momentum and negative loops for long-term stability (diminishing returns, scaling costs).
**Do:** Name each loop; Pair positive loops with dampeners; Use visible negative loops
**Avoid:** Runaway snowballing; Invisible rubber-banding that players resent
**Examples:** Mario Kart's item distribution favours trailing players.; Diminishing XP from low-level enemies in RPGs.

## Progression ↔ Exploration `i-prog-explore` (recommendation)
Progression unlocks new places; places provide what progression needs. The relationship defines world pacing.
**Why:** Tight coupling creates a satisfying expansion rhythm; loose coupling creates aimlessness or grind.
**Parts:** Ability gates; Level-appropriate regions; Rewards per region; Backtracking incentives
**How:** Plot ability unlocks against region access. Ensure each new ability opens both new areas and secrets in old ones.
**Do:** Abilities opening old secrets; Visible gates
**Avoid:** Progress walls requiring grind
**Examples:** Metroidvanias; Breath of the Wild's stamina upgrades expanding climbable areas.

## Resource Scarcity → Decisions `i-scarcity` (recommendation)
Scarcity is the engine of decisions: when a resource is limited, every use has an opportunity cost; when it is abundant, choices vanish.
**Why:** Scarcity tuning is one of the most powerful levers on moment-to-moment tension and long-term planning.
**Parts:** Supply rate (drops, nodes, vendors); Demand rate (consumption per minute, per encounter); Caps and storage; Substitutes (alternative resources); Visibility (can the player see how much is left?); Recovery points (refills)
**How:** Model a typical 10-minute segment: expected supply vs expected demand. Aim for demand slightly above passive supply so players must engage optional systems (gathering, crafting) to stay comfortable. Vary scarcity by region to create rhythm: tight in dungeons, relaxed near hubs. Watch for hoarding: if players end the game with 40 unused potions, scarcity was perceived, not real.
**Decide:** Hard scarcity (survival) vs soft scarcity (action RPG); Whether scarcity scales with player power; Whether refills are free (checkpoints) or costed
**Do:** Contextual scarcity that changes by region and situation; Make the resource visible and its uses multiple; Track end-of-region stockpiles in telemetry
**Avoid:** Permanent abundance (decisions vanish); Permanent starvation (frustration and grinding); Single-use resources players hoard and never use
**Examples:** Resident Evil's ammo and inventory scarcity drives tense decisions about whether to fight or avoid.; Subnautica's oxygen turns every dive into a planned expedition.

## Level Design ↔ Core Loop `i-level-loop` (recommendation)
Levels exist to present the core loop in varied contexts; the loop dictates what every level must afford.
**Why:** If levels do not need the core verbs, the core loop feels irrelevant and players disengage.
**Parts:** Loop step requirements (which verbs each step uses); Spatial affordances (cover, light sources, vantage points); Variation axes (terrain, enemy mix, hazards, light level); Pacing (loop frequency per minute)
**How:** For each level, fill a matrix: loop steps as rows, how this level varies each step as columns. Every level should vary at least two steps and support all of them. Prototype the loop in a test room first; then design levels as variations on the test room.
**Do:** Vary context, not rules; Every level teaches or tests one loop variation; Loop rewards spent somewhere near (shops, upgrade stations)
**Avoid:** Levels that skip core verbs for long stretches; Levels designed before the loop is proven
**Examples:** Doom (2016) arenas are shaped for circle-strafing and pickups that support push-forward combat.; Hades' chambers vary terrain traps and enemy mixes around the same combat loop.

## Narrative Emerging Through Mechanics `i-narr-mech` (recommendation)
Mechanics can carry story directly: resources, consequences and rules that embody the theme make players enact the narrative.
**Why:** Enacted stories are felt more strongly and remembered longer than told stories, and they make the narrative personal.
**Parts:** Thematic resource or rule; Choices that pit the theme against convenience; Consequences that persist; Endings that reflect play patterns
**How:** State the theme as a tension. Find the mechanic where the player resolves that tension repeatedly. Let accumulated choices shape endings, NPC reactions and the world state.
**Do:** Put the theme in the core resource; Let the epilogue read the player's behaviour back to them
**Avoid:** Theme only in cutscenes; Mechanics that reward the opposite of the theme
**Examples:** Hades turns repeated death into family drama.; Papers, Please turns paperwork into moral pressure.

## Enemy AI ↔ Combat & Difficulty `i-ai-difficulty` (convention)
AI behaviour defines difficulty more than stats; readability, fairness and pressure are AI design problems.
**Why:** Behaviour-based difficulty creates new decisions; stat-based difficulty only lengthens fights.
**Parts:** Aggression and attack frequency; Attack tokens (cap simultaneous attackers); Telegraph duration per difficulty; Perception ranges; Group roles (support buffs, tanks body-block); Retreat and flanking logic
**How:** Use an attack-token system so only N enemies attack at once (others posture and reposition). Scale difficulty by token count, telegraph duration and behaviour complexity, then by stats. Expose AI parameters to designers per difficulty level.
**Do:** Attack tokens for fairness in groups; Off-screen enemies never attack without warning; Difficulty modes changing behaviour, not just HP
**Avoid:** Stat-only difficulty scaling; AI so smart it feels unfair or unreadable; Everyone attacking at once
**Examples:** Many action games use attack tokens or slots so crowds feel threatening but fair.; Left 4 Dead's Director varies pressure based on estimated player stress.

## Crafting ↔ Exploration ↔ Economy `i-craft-econ` (recommendation)
Materials come from places, crafting converts them into power, the economy prices the alternatives: together they make exploration purposeful.
**Why:** Balanced, every region matters because it holds something you need.
**Parts:** Region-specific materials; Recipe requirements; Vendor buy prices for outputs; Vendor sell prices for materials; Gathering rates; Stack and storage limits
**How:** Rules of thumb: crafting an item should cost roughly 50-70% of its vendor price when materials are valued at sell price, so crafting is rewarding but buying remains a fallback; materials should sell for little (about 25% of buy) to discourage farming-to-sell; signature items should be craft-only with materials from one specific region.
**Do:** Signature materials per region; Craft-only items for key upgrades; Low sell values to prevent farming loops
**Avoid:** Vendors selling everything; Materials worth more sold than used; Recipes needing materials from regions not yet reachable
**Examples:** Monster Hunter ties weapon crafting to hunting specific monsters in specific habitats.; Subnautica gates blueprints behind scanning in particular biomes.

## Rewards ↔ Motivation `i-reward-motiv` (research)
What you reward is what players do; reward structures steer behaviour and can crowd out intrinsic motivation.
**Why:** Misaligned rewards create degenerate play (grinding, cheesing) and can undermine intrinsic interest in activities that were fun on their own.
**Parts:** Rewarded behaviours; Reward types (power, information, access, cosmetic); Schedules; Magnitude and frequency; Opportunity cost of alternatives
**How:** List the behaviours your pillars want, then check that each is rewarded and that no undesired behaviour is rewarded more efficiently. Prefer informational and enabling rewards. Test for degenerate optimisation by watching expert players.
**Do:** Reward behaviours your pillars want; Make the most fun approach also the efficient one; Use rewards that open new play
**Avoid:** Rewarding grind; Extrinsic counters on intrinsically fun activities; Rewards that make the optimal strategy boring
**Examples:** Stealth games that give equal or better rewards for non-lethal play support their pillar.; Lanternfall gives skill points for discovery (Memory Embers), not kills, so exploration is the efficient path to new abilities.

## Audio + Animation ↔ Game Feel `i-av-feel` (convention)
Feel emerges from the synchronisation of input, animation, sound, camera and haptics; desync makes good mechanics feel weak.
**Why:** Players perceive these layers as a single event.
**Parts:** Frame-accurate events; Layer stack (anim, hitstop, SFX, VFX, camera, haptics); Priority and ducking; Scaling by importance
**How:** Author feedback as data-driven "impact profiles" fired by one gameplay event, so every layer stays in sync and can be tuned together. Review feel in slow motion and frame-step.
**Do:** One event triggers all layers; Impact profiles per attack class; Frame-step reviews
**Avoid:** Sound triggered on input instead of on impact; Layers authored separately by different people with no sync
**Examples:** Vlambeer's "Art of Screenshake" demonstrates how many small synced layers transform feel.

## Conflicting Systems `i-conflicts` (recommendation)
Systems that undermine each other: fast travel vs exploration, vendors vs crafting, level scaling vs progression, markers vs curiosity.
**Why:** Unresolved conflicts make expensive systems redundant and send mixed signals about what the game values.
**Parts:** Fast travel vs exploration; Vendors vs crafting; Level scaling vs sense of growth; Quest markers vs curiosity; Save-anywhere vs tension; Trading vs loot excitement
**How:** List system pairs and ask "does A remove the reason for B?" Resolve with constraints (fast travel only between discovered nodes), differentiation (crafted items unique), or by cutting one system.
**Do:** Write each resolution in the design doc; Prefer constraints over cuts when both systems serve pillars
**Avoid:** Ignoring conflicts until playtests show one system unused
**Examples:** Diablo III removed its Auction House in 2014 because buying gear undercut the core loop of finding it.

## Cascading Change `i-cascade` (expert view)
Changing one value ripples through many systems; Bungie's Halo 3 sniper rifle timing talk is the classic illustration.
**Why:** Foundational parameters (movement speed, light radius, damage formula) have many dependents.
**Parts:** Dependency maps; Impact analysis checklist; Regression test levels; Balance spreadsheets with derived values; Telemetry comparison before and after
**How:** Before changing a foundational value, list direct and second-order dependents using the dependency map, predict effects, change in a branch, run regression levels and compare telemetry. Prefer changing leaf values (one enemy's HP) over roots (the damage formula) late in production.
**Do:** Lock foundational metrics after the vertical slice; Derive dependent values from roots in spreadsheets; Keep regression test levels
**Avoid:** Late changes to movement speed or global damage without re-tuning levels and encounters
**Examples:** Griesemer's sniper rifle example.; Changing a top-down game's movement speed late invalidates every gap, chase and dodge timing.

## Synergies & Trade-offs `i-synergy` (recommendation)
Synergies multiply value when systems combine; trade-offs force choices between them. Depth lives in both.
**Why:** Synergies reward knowledge and create build identity; trade-offs make choices meaningful.
**Parts:** Synergy tags (fire, light, bleed); Combo rules; Mutually exclusive choices; Opportunity costs
**How:** Tag abilities and items. Design a few strong cross-system synergies players can discover. Pair each strong synergy with a trade-off so no single build dominates.
**Do:** Discoverable, visible synergies; Each strong synergy has a cost
**Avoid:** Hidden synergies that require a wiki; Synergies with no counterweight
**Examples:** Hades' duo boons reward combining specific gods.

## How to Map Dependencies `i-mapping` (convention)
Practical methods to visualise and analyse system relationships: dependency graphs, design structure matrices and resource-flow diagrams.
**Why:** Maps reveal hidden dependencies, foundational systems, orphan systems and feedback loops before they surface as bugs or balance problems.
**Parts:** Dependency graph; Design structure matrix (DSM); Resource flow diagram; Feedback loop annotations; Change impact notes
**How:** 1. List systems. 2. For each, list inputs and outputs. 3. Draw edges. 4. Rank systems by number of transitive dependents to find the foundations. 5. Annotate loops as positive or negative. 6. Keep it in the design wiki and update at milestones.
**Do:** Rank foundations and lock them early; Update at each milestone; Annotate edges with "if A goes up, B..."
**Avoid:** Maps drawn once and abandoned; Edges without meaning
**Examples:** Adams and Dormans' Machinations diagrams model game economies as flows.; This knowledge system's Dependency view ranks foundational systems automatically.
