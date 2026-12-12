# Gameplay Systems
The verbs, loops and rules the player actually touches every second.

## Core Gameplay Loop `g-coreloop` (convention)
The repeatable cycle of actions and rewards the player performs most; if it is not satisfying on its own, nothing layered on top will save it.
**Why:** Loops create rhythm and anticipation.
**Parts:** Goal; Action (verbs); Challenge/uncertainty; Feedback; Reward (resources, information, progress, story); Investment that improves the next cycle
**How:** Diagram the loop with real verbs. For each arrow ask: what does the player gain, and why do they want to go around again? Each nested loop should feed resources or meaning into the loop above it. Prototype the innermost loop first.
**Decide:** Loop length (30-second combat loop vs 20-minute expedition); What the reward currency of each loop is; Where friction and rest belong
**Implement:** Express loops as state transitions in code (explore state, encounter state, return state) and instrument them with telemetry to measure cycle time.
**Do:** Every loop ends by opening a new goal; Rewards from inner loops are spent in outer loops; Vary the loop with context (new enemies, terrain, modifiers) rather than adding new loops
**Avoid:** Loops that dead-end (rewards with no use); A long-term loop masking a weak inner loop; Too many parallel loops competing for attention
**Examples:** Halo's "30 seconds of fun" combat loop, repeated in different contexts, is often cited by Bungie veterans.; Stardew: plant, tend, harvest, sell, upgrade, plant more, within a daily time budget.
**Needs:** `f-fantasy` `g-mechanics`

## Moment-to-Moment Gameplay `g-moment` (convention)
What the player is doing second by second: moving, aiming, timing, reading. The innermost loop and the main driver of game feel.
**Why:** If moment-to-moment play is dull, players feel it immediately, regardless of story or progression.
**Parts:** Inputs and response; Micro-decisions; Readable threats; Feedback (visual, audio, haptic); Pace (intensity and rest)
**How:** Prototype in a grey box with placeholder art until a single room with two enemies is fun for ten minutes. Tune timings in frames. Add juice last, but before judging fun.
**Do:** Give every second a meaningful micro-choice; Tune timing windows with real players; Make threats readable at a glance
**Avoid:** Judging fun with no feedback at all, or with only feedback; Autopilot periods with no decisions
**Examples:** Hades: dash-cancel combat with constant small choices about positioning and cast timing.; Dark Souls: stamina makes every swing a commitment.
**Needs:** `g-movement` `x-feel`

## Primary & Secondary Mechanics `g-mechanics` (convention)
Primary mechanics are the core verbs used constantly; secondary mechanics support, vary or occasionally replace them.
**Why:** A clear hierarchy keeps focus.
**Parts:** Primary verbs (2-4); Secondary verbs; Modifiers (states that change verbs); Combinations (verb x verb interactions)
**How:** List all verbs. Draw a verb-interaction matrix; good mechanics interact with several others. Cut verbs with no interactions.
**Do:** Fewer verbs, more interactions; Teach each verb in isolation, then in combination; Let secondary mechanics produce resources for primary ones
**Avoid:** Secondary minigames that are mandatory and disconnected; Verbs that duplicate each other
**Examples:** Breath of the Wild: a few runes interact with a physics and chemistry engine to create many solutions.; Hades: attack, special, cast, dash; boons modify all four.
**Needs:** `f-pillars`
**Feeds:** `g-coreloop` `g-abilities` `w-level`

## Player Movement & Controls `g-movement` (convention)
The most-used mechanic in almost every game; its acceleration, friction, responsiveness and forgiveness define how the game feels.
**Why:** Players move constantly.
**Parts:** Max speed; Acceleration and deceleration curves; Turn rate; Collision shape (often smaller than the sprite); Dodge or dash with recovery; Input mapping and remapping; Analog vs digital handling (8-way vs 360)
**How:** Expose all parameters as tunable data. Tune with a reference movement test level (corridors, corners, gaps). In top-down games use a collision box at the feet, slightly smaller than art, and corner-sliding so players do not snag.
**Decide:** Momentum vs instant response; 8-direction vs analog; Commitment (rolls lock direction) vs cancelability
**Implement:** Move in fixed timestep physics; read input every frame; buffer actions (see Input Buffering). Corner correction: when blocked, nudge perpendicular up to a few pixels if that clears the collision.
**Do:** Corner sliding and generous collision; Responsive start (reach full speed in under 0.1 s for action games); Full remapping
**Avoid:** Sprite-sized hitboxes that snag on walls; Ice-physics without a reason
**Examples:** Celeste's coyote time and jump buffering are well-documented forgiveness techniques.; Hyper Light Drifter's dash chain makes traversal itself expressive.
**Needs:** `t-physics` `h-input`
**Feeds:** `g-moment` `g-combat` `g-explore` `x-feel` `h-input`

## Combat Systems `g-combat` (convention)
A structured contest of reading, positioning, timing and resource use between the player and opponents.
**Why:** In action games combat is often the primary loop and the main test of competence; it also gates progression and delivers tension and release.
**Parts:** Player offensive and defensive verbs; Resources (stamina, mana, cooldowns); Damage model; Enemy archetypes and AI; Telegraphs and counters; Hit feedback; Encounter design; Difficulty and scaling
**How:** Define the combat question ("can you read and punish?" vs "can you manage crowds?"). Build a counter-relationship web: each enemy asks for a specific answer from the player's kit. Tune timings in frames; telegraphs typically 0.4-1.0 s for melee enemies in action-adventure games.
**Decide:** Real-time vs turn-based; Commitment (animation locks) vs fluidity (cancels); Stats-heavy vs skill-heavy; Lethality: few big hits vs many small hits
**Implement:** Separate hitboxes (attack volumes) and hurtboxes; resolve hits in a central combat resolver that applies damage, status and events; data-drive attacks (startup, active, recovery frames, damage, knockback).
**Do:** Every enemy teaches one idea, then remixes; Telegraph with animation, sound and colour; Reward aggression or caution according to your pillars; Give the player a defensive option with skill expression
**Avoid:** Damage sponges (HP scaling without new decisions); Unreadable attacks; Overlapping enemy types that ask the same question
**Examples:** Doom (2016): glory kills and enemy drops push players forward.; Dark Souls: stamina, commitment and telegraphed attacks make each fight a read.
**Needs:** `g-movement` `g-abilities` `x-feel` `t-ai`
**Feeds:** `g-enemy-design` `p-difficulty` `x-mastery`

### Hit Feedback & Impact `g-combat-feedback` (convention)
Hitstop, screenshake, flashes, knockback, particles and sound that make hits feel powerful and readable.
**Why:** Feedback is information.
**Parts:** Hitstop (freeze frames on impact, often 2-6 frames); Hit flash and damage numbers (optional); Knockback and stagger; Screenshake scaled to impact; Particles and decals; Layered SFX (transient + body + tail); Haptics
**How:** Scale feedback to importance: light hits get subtle feedback, crits and kills get more. Always include an accessibility option to reduce shake and flashes.
**Do:** Different feedback for dealing vs receiving damage; Consistent colour language for damage types
**Avoid:** Uniform maximum juice on everything (fatigue and noise); No option to disable shake or flashes
**Examples:** Vlambeer's "Art of Screenshake" talk demonstrates layering small feedback techniques to transform the feel of a shooter.
**Needs:** `s-audio` `t-anim`
**Feeds:** `x-feel` `h-haptics`

### Enemy Design `g-enemy-design` (convention)
Enemies are questions the player answers with their kit; archetypes, telegraphs and weaknesses make those questions legible.
**Why:** Variety in questions, not in hit points, is what keeps combat interesting.
**Parts:** Archetype role (swarmer, charger, ranged, tank, support, ambusher); Silhouette and readability; Attack set and telegraph; Weakness or counter; Behaviour in groups; Variant modifiers (elite affixes)
**How:** Build a role matrix: archetypes vs the player's verbs. Each archetype should be best answered by a different verb. Create variants by changing one parameter or adding one affix.
**Do:** Distinct silhouettes readable at small sizes; One new idea per enemy; Combinations create emergent challenges
**Avoid:** Palette-swap enemies with more HP only; Attacks without counters
**Examples:** Doom (2016) defines demons by role so arenas can be composed like music.; Hollow Knight builds enemy sets per area that teach that area's movement skills.
**Needs:** `g-combat` `t-ai`
**Feeds:** `g-encounter` `w-ecosystem`

### Encounter Design `g-encounter` (convention)
Composing enemies, terrain, timing and resources into a specific challenge with a shape: setup, escalation, climax and release.
**Why:** The same enemies in different compositions produce very different experiences.
**Parts:** Enemy composition and roles; Spawn timing and waves; Arena geometry (cover, hazards, choke points); Player resources available; Escape options; Reward
**How:** Write an intensity target per encounter. Mix roles (one tank + two ranged forces repositioning). Use terrain to create choices. Track encounter difficulty on a pacing chart.
**Do:** Introduce, develop, twist, conclude (kishotenketsu for encounters); Give players a moment to read the arena before enemies engage; End with a breather and reward
**Avoid:** Enemies spawning behind the player without warning; Encounters solvable by one dominant tactic
**Examples:** Left 4 Dead's AI Director builds encounters dynamically from player stress estimates.
**Needs:** `g-enemy-design` `w-level`

## Stealth `g-stealth` (convention)
Avoiding detection through information asymmetry: the player reads AI perception and exploits it.
**Why:** Stealth creates tension through anticipation and offers an alternative to combat, supporting autonomy.
**Parts:** Perception model (vision cones, light, sound radius); Awareness states (unaware, suspicious, searching, alert); Feedback (detection meters); Concealment (shadows, cover, disguises); Tools (distractions, takedowns); Fail-forward (combat or escape when detected)
**How:** Make AI perception readable and consistent. Use graded awareness with grace periods rather than instant detection. Let detection lead to interesting consequences, not just a reload.
**Do:** Clear UI for detection; Multiple routes; Recoverable failure
**Avoid:** Insta-fail stealth sections in non-stealth games; Inconsistent perception
**Examples:** Thief's light gem tied stealth directly to lighting; Lanternfall's lantern dimming draws from the same idea.
**Needs:** `t-ai` `w-level`

## Exploration Mechanics `g-explore` (convention)
The verbs and rules that make moving through space rewarding: traversal, scanning, mapping, revealing and returning.
**Why:** Exploration is a primary motivator (discovery aesthetic).
**Parts:** Traversal verbs (climb, glide, grapple); Vision limits (fog, darkness, line of sight); Mapping (manual, automatic, markers); Reveal tools (scanners, light); Return incentives (gated secrets)
**How:** Pair each region with a traversal or perception challenge. Make information, not just loot, a reward. Leave visible-but-unreachable spots to create goals.
**Do:** Visible goals before reachable goals; Rewards that change how you explore (abilities); Map tools that leave room for player inference
**Avoid:** Checklist exploration with icons everywhere; Rewards irrelevant to the player's build
**Examples:** Breath of the Wild: climbing and paragliding make any visible point a potential goal.; Subnautica: depth and oxygen limits turn exploration into risk-managed expeditions.
**Needs:** `g-movement` `w-structure`

## Puzzles `g-puzzle` (convention)
Challenges of insight rather than execution; good puzzles teach a rule, then ask the player to apply it in a surprising way.
**Why:** They provide the "aha" moment, a distinct form of competence, and pacing contrast with combat.
**Parts:** Rule introduction; Practice instance; Twist (rule in new context); Solution feedback; Hint system
**How:** Each puzzle should rely on one insight. Remove red herrings that punish reasonable ideas. Offer layered hints for accessibility. Test with first-time players and watch silently.
**Do:** Fair: all information available; Consistent rules; Celebrate the solve
**Avoid:** Pixel hunting; Solutions requiring designer-specific logic; Puzzles blocking the critical path without hints
**Examples:** Portal's test chambers introduce one concept at a time, then combine.; Outer Wilds treats the entire world as a knowledge puzzle.
**Needs:** `g-interact`

## Interactions & Environmental Mechanics `g-interact` (convention)
Systemic objects (flammable grass, conductive metal, breakable walls) that respond consistently to player verbs and each other.
**Why:** Consistent, systemic interactions multiply the value of each verb and enable emergent solutions.
**Parts:** Object properties (flammable, conductive, heavy); Interaction rules (fire + grass = spread); Feedback; Interaction prompts; Persistence (does a broken wall stay broken?)
**How:** Define a small property set and rules between properties rather than scripting each object. Communicate properties visually.
**Do:** Rules over scripts; Visual affordances; Persistence where it matters to player memory
**Avoid:** Inconsistent exceptions (this barrel burns, that one does not); Interact prompts on everything
**Examples:** Breath of the Wild's chemistry engine: fire, wind, electricity and materials follow consistent rules.
**Needs:** `t-physics` `t-data`
**Feeds:** `g-puzzle` `g-emergent`

## Player Abilities & Verbs `g-abilities` (convention)
The player's toolkit; abilities expand verbs over time and are the primary channel for progression and expression.
**Why:** New abilities refresh the core loop, unlock world areas and give players identity through builds.
**Parts:** Active vs passive; Cost model (cooldown, resource, charges); Targeting; Synergy tags; Unlock path; Upgrade path
**How:** Give each ability a combat use and an exploration use where possible. Tag abilities for synergy (fire, light, mobility). Limit active slots to force choices.
**Do:** Dual-use abilities; Visible synergies; Limited loadouts for meaningful choice
**Avoid:** Abilities that are strictly better versions of earlier ones; Too many buttons
**Examples:** Metroid's morph ball serves both combat and traversal.; Hades' boons modify existing verbs instead of adding buttons.
**Needs:** `g-mechanics` `p-character`
**Feeds:** `g-combat` `p-character` `p-gating`

## Emergent Gameplay `g-emergent` (convention)
Outcomes not explicitly authored, arising from interacting rules; the source of player stories and creative solutions.
**Why:** It multiplies content, supports autonomy and expression, and generates memorable personal stories.
**Parts:** Simple, consistent rules; Many interacting entities; Player tools that affect system state; Feedback that makes causes visible
**How:** Design systems with general rules and shared properties. Add tools that let players affect system variables. Test for degenerate strategies and keep the ones that are fun.
**Do:** Readable causes and effects; Celebrate player creativity; Bound chaos where it would break pacing
**Avoid:** Emergence that produces softlocks or trivial exploits on the critical path; Hidden rules players cannot reason about
**Examples:** RimWorld generates stories from colonist needs, traits and the AI storyteller.; Minecraft: redstone circuits were never a designed puzzle.
**Needs:** `g-interact` `w-sim` `t-ai`
**Feeds:** `n-emergent` `h-exploits`

## Risk & Reward `g-risk` (convention)
Offering choices where greater danger yields greater payoff, so players modulate their own challenge.
**Why:** They create meaningful decisions, tension and self-directed difficulty.
**Parts:** Risk (what can be lost); Reward (what can be gained); Information (how well risk is understood); Exit points (cashing out)
**How:** Make both risk and reward legible. Ensure the reward is valuable to the player's current goals. Provide cash-out points.
**Do:** Player-chosen risk; Clear stakes; Recoverable loss
**Avoid:** Hidden risks; Rewards that do not matter; Losses so harsh players stop taking risks
**Examples:** Dark Souls' dropped souls: risk of losing everything if you die before recovering them.; Hades' Pact of Punishment: chosen heat for better rewards.
**Needs:** `p-resource`
