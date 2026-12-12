# Red-flag checklist
One line per concept: the failure modes to look for. Use for the first pass; open the domain file only where a flag fires or a system needs depth.

## Foundations & Philosophy
- `f-concept` Concept Development & Ideation: Mistaking a setting or story for a game concept; Falling in love with the first idea; Combining three novel mechanics at once
- `f-fantasy` Core Fantasy & Player Promise: A fantasy the mechanics cannot deliver (promising "master detective" with only dialogue-tree deduction); Delaying the proof moment past the refund window
- `f-pillars` Design Pillars & Game Identity: Generic pillars every game could claim ("immersive", "polished"); Pillars written after the fact to justify features
- `f-audience` Target Audience & Player Motivations: Designing for the team's own taste only; Demographic personas with no behavioural content
- `f-genre` Genre Conventions & Innovation: Breaking conventions out of novelty, then needing heavy tutorials; Copying conventions that conflict with your pillars (quest markers in a curiosity game)
- `f-direction` Creative Direction & Cohesion: Each discipline optimising locally; Late art direction pivots that invalidate gameplay readability
- `f-constraints` Design Constraints & Trade-offs: Treating constraints as temporary and designing for the budget you wish you had
- `f-scope` Scope Definition: Scoping from the dream list instead of throughput; Adding systems late without auditing their content multiplication
- `f-inclusion` What Belongs (and What Doesn't): Feature parity with competitors as justification; Keeping features because work was already done (sunk cost)
- `f-mda` MDA Framework: Treating aesthetics as visuals (in MDA aesthetics means emotional response); Assuming mechanics map one-to-one to feelings
- `f-director` How Directors Think: Directing by adding features; Deferring the core loop until "after the content is in"

## Gameplay Systems
- `g-coreloop` Core Gameplay Loop: Loops that dead-end (rewards with no use); A long-term loop masking a weak inner loop; Too many parallel loops competing for attention
- `g-moment` Moment-to-Moment Gameplay: Judging fun with no feedback at all, or with only feedback; Autopilot periods with no decisions
- `g-mechanics` Primary & Secondary Mechanics: Secondary minigames that are mandatory and disconnected; Verbs that duplicate each other
- `g-movement` Player Movement & Controls: Sprite-sized hitboxes that snag on walls; Ice-physics without a reason
- `g-combat` Combat Systems: Damage sponges (HP scaling without new decisions); Unreadable attacks; Overlapping enemy types that ask the same question
- `g-combat-feedback` Hit Feedback & Impact: Uniform maximum juice on everything (fatigue and noise); No option to disable shake or flashes
- `g-enemy-design` Enemy Design: Palette-swap enemies with more HP only; Attacks without counters
- `g-encounter` Encounter Design: Enemies spawning behind the player without warning; Encounters solvable by one dominant tactic
- `g-stealth` Stealth: Insta-fail stealth sections in non-stealth games; Inconsistent perception
- `g-explore` Exploration Mechanics: Checklist exploration with icons everywhere; Rewards irrelevant to the player's build
- `g-puzzle` Puzzles: Pixel hunting; Solutions requiring designer-specific logic; Puzzles blocking the critical path without hints
- `g-interact` Interactions & Environmental Mechanics: Inconsistent exceptions (this barrel burns, that one does not); Interact prompts on everything
- `g-abilities` Player Abilities & Verbs: Abilities that are strictly better versions of earlier ones; Too many buttons
- `g-emergent` Emergent Gameplay: Emergence that produces softlocks or trivial exploits on the critical path; Hidden rules players cannot reason about
- `g-risk` Risk & Reward: Hidden risks; Rewards that do not matter; Losses so harsh players stop taking risks

## Progression & Economy
- `p-character` Character Progression: Linear stat increases with no decisions; Progression that trivialises content
- `p-skilltree` Skill Trees: +2% nodes everywhere; Dead ends; Obvious optimal path
- `p-xp` Experience & Leveling: Grind walls; XP for one activity only; Levels so fast they lose meaning
- `p-equipment` Equipment & Upgrades: Strict upgrades that make previous choices irrelevant; Inventory clutter
- `p-resource` Resource Management: Too many resource types; Hoarding incentives that make players never use consumables
- `p-currency` Currency & Trading: Unchecked faucets; No late-game uses; Multiple confusing currencies
- `p-crafting` Crafting: Recipe bloat; Crafting that is strictly worse than buying; Excessive material types
- `p-loot` Loot Systems: Pure randomness for critical items; Loot inflation; Exploitative randomised paid rewards
- `p-rewards` Rewards & Incentives: Overjustification: paying players to do what they would enjoy anyway; Reward clutter
- `p-difficulty` Difficulty Scaling: Full level scaling that removes the feeling of growth; Hidden DDA that players discover and resent
- `p-gating` Progression Gating: Arbitrary level gates; Invisible gates; Excessive backtracking
- `p-meta` Meta-Progression: Meta-progression that requires grinding to succeed

## World & Environment
- `w-structure` World Structure: Open worlds without reasons to explore; Linear structures disguised as open (fake choices); Travel time that grows faster than content density
- `w-building` Worldbuilding: Lore dumps in the opening hour; Encyclopaedias of lore that never reach the player; Rules broken for plot convenience
- `w-level` Level Design: Art before layout is proven; Long dead ends with no reward; Uniform spaces with no landmarks
- `w-level-guidance` Player Guidance & Landmarks: Waypoints for everything; Uniform lighting that flattens hierarchy; Landmarks that look alike
- `w-level-pacing` Level Pacing & Beats: Flat intensity; Back-to-back peaks causing fatigue; Rewards before the challenge
- `w-discovery` Exploration & Discovery Design: Icon checklists that convert curiosity into chores; Identical rewards everywhere
- `w-envstory` Environmental Storytelling: Clutter that hides the story; Ambiguity with no intended answer
- `w-npc` NPCs & Factions: Static quest dispensers; Reputation numbers with no visible consequence
- `w-ecosystem` Enemy Ecosystems: Random placement; Enemy types with no relation to their environment
- `w-sim` World Simulation: Expensive invisible simulation; Simulation that breaks quest assumptions
- `w-events` Dynamic Events: Events interrupting dialogue; High repetition
- `w-daynight` Day/Night Cycles: Cosmetic-only cycles; Content locked behind long waits
- `w-weather` Weather & Environmental Hazards: Unavoidable damage without counterplay; Weather that only hurts

## Narrative Systems
- `n-main` Main Storyline & Structure: Story disconnected from play; Long unskippable cutscenes; Stakes stated but never felt
- `n-side` Side Quests: Fetch quests without story; Quest logs overflowing with filler
- `n-arcs` Character Arcs: Static characters; Arcs that happen entirely off-screen
- `n-dialogue` Dialogue Systems: Walls of text; Dialogue that ignores world state
- `n-choice` Player Choices & Consequence: Illusory choices exposed by replay; Arbitrary consequences the player could not foresee
- `n-branching` Branching Structures: Full branching that explodes cost; Bottlenecks that ignore prior choices
- `n-lore` Lore & Codex: Mandatory lore dumps; Lore with no relation to play
- `n-pacing` Narrative Pacing: Long cutscenes up front; Story droughts mid-game
- `n-ludo` Story-Mechanics Integration: A pacifist story with mass-killing mechanics; Themes only in cutscenes
- `n-emergent` Emergent Narrative: Random noise with no causal chain

## Player Experience
- `x-immersion` Immersion: Pop-ups mid-action; Tone-breaking jokes in tense moments
- `x-feel` Game Feel: Animation locking that feels unresponsive; Feedback that hides information
- `x-flow` Designing for Flow: Unclear goals; Tutorial pop-ups mid-action; Difficulty spikes without new tools
- `x-emotion` Emotional Engagement: Forced emotion via cutscene only; Monotone mood
- `x-curiosity` Curiosity: Mysteries never resolved; Answers that are less interesting than the question
- `x-tension` Tension & Release: Constant tension; Release that removes all stakes for too long
- `x-anticipation` Anticipation: No visible future; Spoiling every surprise
- `x-agency` Player Agency: Illusory choices; Cutscene incompetence (the character does what the player would not)
- `x-mastery` Mastery: Low ceiling; No feedback
- `x-attachment` Attachment & Investment: Disposable everything

## Supporting Systems
- `s-inventory` Inventory & Equipment Management: Tetris inventories without a design purpose; No sorting; Hidden stat changes
- `s-quests` Quest Tracking & Journal: Marker-chasing that replaces exploration; Logs without context
- `s-collect` Collectibles: Hundreds of meaningless trinkets; Missable collectibles with no recovery
- `s-achieve` Achievements: Kill 10,000 enemies; Missable story achievements
- `s-secrets` Secrets: Unfair secrets that require guides
- `s-fasttravel` Fast Travel: Fast travel available everywhere from the start of an exploration game
- `s-save` Save/Load & Persistence: Bolting saves on late; Saving runtime object graphs directly
- `s-checkpoint` Checkpoints & Respawn: Long unskippable sequences before hard fights
- `s-tutorial` Tutorials & Onboarding: Front-loaded text; Teaching everything at once
- `s-ui` UI/UX: Deep menus; Inconsistent buttons; Tiny text
- `s-hud` HUD: Clutter; Crucial info in small text
- `s-audio` Audio Design: Audio as an afterthought; Music that ignores state
- `s-access` Accessibility: Colour-only information; Retrofitting late
- `s-settings` Settings & Options: Restart required for minor changes; Settings scattered across menus; Accessibility options hidden in submenus
- `s-camera` Camera: Camera lag hiding threats
- `s-map` Maps & Navigation Aids: Full maps that remove discovery

## Technical Systems
- `t-arch` Game Architecture: God objects; Tight coupling; Hard-coded content
- `t-data` Data Structures & Data-Driven Design: Magic numbers in code; Duplicate definitions drifting apart; IDs derived from display names
- `t-state` Game State Management: State duplicated across objects that disagree; Flags with ambiguous names; Unserializable state that cannot be saved
- `t-ai` AI Behavior: Unreadable "smart" AI; No debugging tools
- `t-physics` Physics & Collision: Mesh colliders on characters; Variable timestep causing inconsistent jumps or dashes; Unclear layer rules causing friendly-fire bugs
- `t-anim` Animation Systems: Long uncancellable player recoveries; Enemy attacks with no anticipation frames
- `t-render` Rendering: Mixed pixel densities; Post-processing that hides telegraphs
- `t-pipeline` Asset Pipelines: Manual re-slicing of sprite sheets; Untracked binary changes
- `t-perf` Performance: Optimising at the end; Profiling only on dev machines
- `t-test` Automated Testing: Relying entirely on manual QA; Tests that are flaky and ignored
- `t-debug` Debugging & Tools: No way to reproduce reported bugs; Designers waiting on engineers for content tweaks
- `t-modular` Modularity & Components: Deep inheritance hierarchies; Systems calling each other directly in cycles
- `t-scale` Scalability & Content Throughput: Starting production with slice-level handcrafting costs
- `t-random` Randomness & RNG: Pure RNG on progression-critical items; One global RNG for everything

## Overlooked Details
- `h-input` Input Buffering, Coyote Time & Forgiveness: Frame-perfect requirements without design intent; Enemy-favouring hitboxes
- `h-latency` Input Latency & Frame Pacing: Triple buffering by default in action games; Ignoring 1% low frame times
- `h-pause` Pause, Interruptibility & Session Respect: Unpausable cutscenes; Progress lost on quit
- `h-loading` Loading, Streaming & Time-to-Fun: Long unskippable logos; Stutter from runtime shader compilation
- `h-text` Text, Fonts & Readability: Thin fonts on busy backgrounds; Tiny tooltips
- `h-local` Localization & Internationalization: Concatenated sentences; Text baked into images
- `h-telegraph` Readability & Visual Language: Decoration that resembles interactables; Effects obscuring telegraphs
- `h-death` Failure States & Death Design: Long run-backs plus heavy penalties; Unclear deaths
- `h-firsthour` The First Hour (FTUE): Long intros; Teaching every system before letting players play
- `h-recap` Re-entry & Recaps: No context after a break; Requiring players to remember obscure goals
- `h-haptics` Haptics & Rumble: Constant rumble that numbs; No off switch
- `h-cert` Platform Certification & Ratings: Discovering requirements in the final month
- `h-exploits` Exploits & Sequence Breaks: Patching beloved tech without reason; Ignoring economy exploits
- `h-softlock` Softlocks & Recovery: Sellable key items; One-way drops with no exit
- `h-naming` Naming, Icons & Terminology: Synonyms for the same resource; Icons reused for different meanings

## Player Psychology
- `ps-motivation` Intrinsic vs Extrinsic Motivation: Audit reward schedules for activities that are fun by themselves; avoid converting play into work through daily chores and streak penalties.
- `ps-sdt` Self-Determination Theory: Use SDT as a diagnostic in playtests: where do players feel controlled, incompetent or alone?
- `ps-autonomy` Autonomy: Hundreds of unstructured options (choice overload); Punishing experimentation; Forced detours framed as freedom; Autonomy is not infinite choice; too many unstructured options overwhelm. Curate meaningful choices.
- `ps-competence` Competence: Hidden dynamic difficulty that players discover, which retroactively cheapens their wins; Feedback that only signals failure; Power growth so steep that skill becomes irrelevant; Competence must be earned honestly; fake difficulty (hidden rubber-banding discovered by players) undermines it.
- `ps-relatedness` Relatedness: Characters who only talk about quests; Guilt mechanics (pets that die if you do not log in); Relationships reduced to gift-spam meters; Avoid manufacturing parasocial dependency or guilt (characters begging players to return).
- `ps-flow` Flow Theory: Pop-up tutorials mid-combat; Difficulty spikes with no new tool; Long periods without goals; Flow can extend sessions beyond intent; respect stopping points and avoid exploiting it with endless loops.
- `ps-curiosity` Curiosity Gaps: Mysteries that are never resolved; Answers less interesting than the question; Over-signposting that removes the gap; Pay off mysteries; repeated unresolved teases erode trust.
- `ps-variable` Variable Reward Schedules: Critical progression locked behind random drops; Near-miss presentation designed to encourage another pull; Undisclosed odds; Avoid paid randomised rewards targeting compulsion; disclose odds; cap bad luck with pity timers.
- `ps-anticipation` Anticipation & Uncertainty: Every reward instant and unannounced (no build-up); Anticipation used to sell paid shortcuts; Uncertainty should create excitement, not anxiety about loss of money or time.
- `ps-mastery` Mastery & Skill Development: Low skill ceiling so experts plateau quickly; Mastery locked behind opaque rules nobody can learn from play; Provide accessible paths for players who want story over mastery.
- `ps-ownership` Ownership & Investment: Threatening loss of owned items to drive payment; Customisation with no persistence; Do not weaponise ownership by threatening loss to drive payments.
- `ps-choice` Meaningful Choices: Choices with an obviously optimal answer; Choices whose consequences are invisible; Too many choices at once, causing paralysis; Avoid fake choices; if consequences converge, acknowledge the choice in other ways.
- `ps-attachment` Emotional Attachment: Killing characters for shock without setup; Using attachment to guilt-trip players into returning; Use attachment for meaningful drama, not guilt-driven retention.
- `ps-tension` Tension & Release: Give players control over intensity (assist modes, horror intensity settings) and never trap them in sustained high stress.
- `ps-narrative` Narrative Investment: Opening lore dumps; Stakes stated but never felt mechanically; Breaking transportation with tone-deaf humour or UI interruptions; Respect players who prefer to skip; keep optional depth optional.
- `ps-social` Social Motivation: Avoid toxic comparison, social obligation pressure (friends needing you daily) and public shaming of performance.
- `ps-goalgradient` Goal Gradient & Completion: Enormous collections with no milestones; Near-complete sets designed to sell the last piece; Avoid artificial near-completion that leads to paid shortcuts.
- `ps-loss` Loss Aversion & Risk Perception: Permanent loss of hours of progress without warning; Expiring items used to pressure purchases; Avoid exploiting loss aversion through expiring paid items.
- `ps-player-types` Player Types & Motivation Models: Treating types as fixed identities; Using Bartle's MUD-era types as a universal taxonomy without evidence for your genre; Types are tendencies, not boxes; players shift motivations over time.
- `ps-ethics` Ethical Engagement & Dark Patterns: A practical test: would players still endorse this design if they fully understood how it works and why it is there?

## System Interdependencies
- `i-overview` Games as Ecosystems: Designing systems in isolation; Changing foundational numbers late without impact analysis
- `i-feedback` Feedback Loops: Runaway snowballing; Invisible rubber-banding that players resent
- `i-prog-explore` Progression ↔ Exploration: Progress walls requiring grind
- `i-scarcity` Resource Scarcity → Decisions: Permanent abundance (decisions vanish); Permanent starvation (frustration and grinding); Single-use resources players hoard and never use
- `i-level-loop` Level Design ↔ Core Loop: Levels that skip core verbs for long stretches; Levels designed before the loop is proven
- `i-narr-mech` Narrative Emerging Through Mechanics: Theme only in cutscenes; Mechanics that reward the opposite of the theme
- `i-ai-difficulty` Enemy AI ↔ Combat & Difficulty: Stat-only difficulty scaling; AI so smart it feels unfair or unreadable; Everyone attacking at once
- `i-craft-econ` Crafting ↔ Exploration ↔ Economy: Vendors selling everything; Materials worth more sold than used; Recipes needing materials from regions not yet reachable
- `i-reward-motiv` Rewards ↔ Motivation: Rewarding grind; Extrinsic counters on intrinsically fun activities; Rewards that make the optimal strategy boring
- `i-av-feel` Audio + Animation ↔ Game Feel: Sound triggered on input instead of on impact; Layers authored separately by different people with no sync
- `i-conflicts` Conflicting Systems: Ignoring conflicts until playtests show one system unused
- `i-cascade` Cascading Change: Late changes to movement speed or global damage without re-tuning levels and encounters
- `i-synergy` Synergies & Trade-offs: Hidden synergies that require a wiki; Synergies with no counterweight
- `i-mapping` How to Map Dependencies: Maps drawn once and abandoned; Edges without meaning
