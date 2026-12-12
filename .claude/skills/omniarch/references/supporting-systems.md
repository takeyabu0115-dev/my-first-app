# Supporting Systems
The scaffolding that makes a game usable: UI, saving, onboarding, audio, accessibility.

## Inventory & Equipment Management `s-inventory` (convention)
How players store, sort, compare and equip items; the UI layer of the item economy.
**Why:** Inventory friction compounds over dozens of hours.
**Parts:** Capacity model (slots, weight, unlimited categories); Stacking rules; Sort and filter; Comparison tooltips; Equipment slots; Quick belt; Junk handling
**How:** Decide whether inventory limits are a design pressure (survival) or friction to remove (action RPG). Separate materials into an unlimited pouch when crafting is central. Always show stat deltas on hover.
**Decide:** Limited vs unlimited; Weight vs slots; Auto-sort vs manual
**Implement:** Items as data IDs with instance data (rolls, durability) stored separately; inventory as a list of stacks with category indices for fast filtering.
**Do:** Comparison deltas; Unlimited material storage; Mark-as-junk and bulk sell
**Avoid:** Tetris inventories without a design purpose; No sorting; Hidden stat changes
**Examples:** Resident Evil 4's attaché case makes inventory a deliberate puzzle.; Hades avoids inventory almost entirely.
**Needs:** `p-equipment` `t-data`

## Quest Tracking & Journal `s-quests` (convention)
Systems that record goals, steps and context so players can resume, plan and choose what to do next.
**Why:** Players juggle many goals across sessions.
**Parts:** Quest states (available, active, complete, failed); Objectives and sub-steps; Tracking and markers; Journal summaries; Categorisation; Clue boards
**How:** Store quests as state machines. Write journal entries as short recaps of why the quest matters. Match marker precision to pillars (curiosity games prefer vaguer hints).
**Do:** Recaps written in the character's voice; Pin/track controls; Vague-to-precise marker options
**Avoid:** Marker-chasing that replaces exploration; Logs without context
**Examples:** Outer Wilds' ship log shows rumours and connections instead of objectives.
**Needs:** `t-state` `n-side`
**Feeds:** `h-recap`

## Collectibles `s-collect` (convention)
Optional items that reward thoroughness: lore, cosmetics, power fragments or completion.
**Why:** They reward exploration and completion motivation and pace secrets across the world.
**Parts:** Types (lore, cosmetic, power, trophy); Set structure; Tracking UI; Rewards for completion; Hints for stragglers
**How:** Give collectibles intrinsic value (lore or power) not just checkmarks. Provide late-game hint tools (a map vendor) for completionists.
**Do:** Meaningful contents; Region counters; Late hint tools
**Avoid:** Hundreds of meaningless trinkets; Missable collectibles with no recovery
**Examples:** Breath of the Wild's Korok seeds expand inventory, giving a practical reason to collect.
**Needs:** `w-discovery`
**Feeds:** `s-achieve`

## Achievements `s-achieve` (convention)
Platform-level recognition of milestones and challenges; external goals that can guide or distort play.
**Why:** They highlight optional content and challenge modes and provide social signals.
**Parts:** Progress achievements; Skill achievements; Discovery achievements; Quirky achievements; Rarity
**How:** Use achievements to suggest interesting ways to play rather than to demand grinding. Avoid missable progress achievements.
**Decide:** Which behaviours to highlight; Hidden vs visible achievements
**Implement:** Achievements listen to the same event bus as quests; unlock conditions defined in data.
**Do:** Highlight hidden depth; No grinding requirements
**Avoid:** Kill 10,000 enemies; Missable story achievements
**Examples:** Many indies use achievements to hint at secret mechanics.
**Needs:** `s-collect`

## Secrets `s-secrets` (convention)
Hidden content that rewards attention and curiosity: hidden rooms, mechanics, characters.
**Why:** Secrets reward curiosity, create community discussion and give a sense of a deep world.
**Parts:** Hidden spaces; Hidden mechanics; Hint systems; Rewards
**How:** Plant subtle tells (a cracked wall, a draught). Make secrets fair: discoverable via consistent rules.
**Decide:** How subtle tells should be; Whether secrets are tracked
**Implement:** Secrets registered as data with region and type; optional late-game hint vendor reads remaining secrets per region.
**Do:** Consistent tells; Worthwhile rewards
**Avoid:** Unfair secrets that require guides
**Examples:** Tunic hides its manual pages and mechanics in plain sight.
**Needs:** `w-level`

## Fast Travel `s-fasttravel` (convention)
Removing traversal friction once traversal has delivered its value, while preserving geography's meaning.
**Why:** Backtracking without fast travel becomes tedium; too-early fast travel trivialises the world.
**Parts:** Unlock rules; Network nodes; Cost (if any); Diegetic framing; Interaction with danger
**How:** Unlock nodes by visiting them; make them part of the fiction; keep some regions travel-restricted for tension.
**Do:** Diegetic nodes; Unlocked by discovery
**Avoid:** Fast travel available everywhere from the start of an exploration game
**Examples:** Dark Souls withholds warping until midgame, making early geography memorable.
**Needs:** `w-structure`

## Save/Load & Persistence `s-save` (convention)
Persisting game state reliably: what is saved, when, how, and how failure is handled.
**Why:** Lost progress destroys trust.
**Parts:** What persists (player, world flags, quests, entities); When (manual, auto, checkpoints); Slots; Versioning and migration; Corruption protection; Cloud sync
**How:** Design the save schema early; give every persistent entity a stable ID; write atomically (write temp, then rename); keep backups; version and migrate.
**Decide:** Save anywhere vs checkpoints; Autosave frequency; Permadeath
**Implement:** Serialise a game state model separate from runtime objects; systems implement save and load interfaces; test round-trips automatically.
**Do:** Build save early; Autosave on transitions; Atomic writes and backups
**Avoid:** Bolting saves on late; Saving runtime object graphs directly
**Examples:** Many games autosave on region transitions and before bosses.
**Needs:** `t-state` `t-data`
**Feeds:** `s-checkpoint` `h-pause`

## Checkpoints & Respawn `s-checkpoint` (convention)
Where and how players resume after failure; a primary lever on difficulty and frustration.
**Why:** Distance to retry strongly affects perceived difficulty and willingness to try again.
**Parts:** Checkpoint placement; What resets (enemies, items); Death penalty; Run-back distance; Shortcuts
**How:** Place checkpoints before skill checks; shorten run-backs for bosses; make death penalties recoverable.
**Do:** Short run-backs; Recoverable penalties
**Avoid:** Long unskippable sequences before hard fights
**Examples:** Dark Souls' bonfires respawn enemies and refill flasks, framing rest as risk.
**Needs:** `s-save` `h-death`
**Feeds:** `h-death`

## Tutorials & Onboarding `s-tutorial` (convention)
Teaching rules and controls through play, in context, at the moment they matter.
**Why:** Players who do not understand the game quit.
**Parts:** Safe practice spaces; Contextual prompts; Layered introduction; Reinforcement; Help reference
**How:** Teach one thing at a time, in a safe space, then test it, then combine it. Use level design before text. Keep a reference for later.
**Do:** Learn by doing; Spaced introduction of systems; Reference codex
**Avoid:** Front-loaded text; Teaching everything at once
**Examples:** Super Mario Bros. 1-1.; Portal's test chambers.
**Needs:** `w-level` `s-ui`
**Feeds:** `h-firsthour`

## UI/UX `s-ui` (convention)
Menus, screens and interaction flows; the usability layer between player intent and game systems.
**Why:** Poor UX hides depth and creates friction across every session.
**Parts:** Information architecture; Navigation patterns; Visual hierarchy; Feedback states; Input parity (controller, keyboard, touch); Localization space
**How:** Map player tasks, design flows, test with paper mock-ups and usability tests. Follow established patterns.
**Do:** Few clicks for frequent tasks; Consistent patterns; Controller-first navigation where relevant
**Avoid:** Deep menus; Inconsistent buttons; Tiny text
**Examples:** Celia Hodent's UX work on Fortnite emphasises usability testing and clarity.
**Needs:** `s-access`
**Feeds:** `s-tutorial` `s-hud` `s-access` `h-text` `h-naming`

## HUD `s-hud` (convention)
The persistent information layer during play: health, resources, objectives and alerts.
**Why:** The HUD must communicate state instantly without cluttering the view.
**Parts:** Vital resources; Contextual elements; Alerts; Minimap or compass; Diegetic elements
**How:** Show only what is needed now; use contextual fade; make critical information readable peripherally.
**Decide:** Diegetic vs overlay; Always-on vs contextual; Minimap vs compass vs none
**Implement:** HUD elements subscribe to state events (HealthChanged, LumenChanged) rather than polling; fade rules driven by context (combat, low resource).
**Do:** Contextual display; Peripheral readability; Customisation
**Avoid:** Clutter; Crucial info in small text
**Examples:** Dead Space's diegetic health spine.; Hollow Knight's minimal HUD keeps the screen clear.
**Needs:** `s-ui`

## Audio Design `s-audio` (convention)
Sound effects, music and voice that convey information, emotion and space; half of game feel.
**Why:** Audio provides feedback, spatial cues, emotional tone and immersion.
**Parts:** SFX (feedback, telegraphs); Adaptive music (layers, stingers); Ambience; Voice and barks; Mixing and ducking; Accessibility (visual sound cues)
**How:** Treat sound as information: every threat has an audio telegraph. Use adaptive layers tied to game state. Mix for clarity.
**Do:** Audio telegraphs; Adaptive layering; Subtitles and visual cues
**Avoid:** Audio as an afterthought; Music that ignores state
**Examples:** Hades' music and voice integrated with narrative design.; Subnautica's leviathan roars as distance cues.
**Needs:** `t-arch`
**Feeds:** `g-combat-feedback`

## Accessibility `s-access` (convention)
Designing so people with different abilities can play: motor, visual, auditory and cognitive accommodations.
**Why:** A large share of players have some form of disability; accessible design also improves usability for everyone.
**Parts:** Motor (remapping, toggles, timing assists); Visual (text size, contrast, colour-blind modes); Auditory (subtitles, visual cues); Cognitive (reminders, pacing); Difficulty assists
**How:** Follow Game Accessibility Guidelines and Xbox Accessibility Guidelines from the start. Test with disabled players.
**Do:** Full remapping; Subtitles with speaker names; Assist modes without shaming
**Avoid:** Colour-only information; Retrofitting late
**Examples:** Celeste's Assist Mode.; The Last of Us Part II's extensive accessibility options.
**Needs:** `s-ui`
**Feeds:** `s-ui` `s-settings`

## Settings & Options `s-settings` (convention)
Player control over presentation, controls, difficulty and performance.
**Why:** Settings let players adapt the game to their hardware, needs and preferences.
**Parts:** Graphics; Audio; Controls; Gameplay; Accessibility; Presets
**How:** Offer presets plus granular control. Apply settings live with preview.
**Decide:** Which options to expose; Presets vs granular; Per-profile storage
**Implement:** Settings stored separately from saves; applied live; validated against hardware capability.
**Do:** Live preview; Presets
**Avoid:** Restart required for minor changes; Settings scattered across menus; Accessibility options hidden in submenus
**Examples:** Many PC games preview graphics changes live.; Accessibility presets in recent AAA games bundle related options.
**Needs:** `s-access`

## Camera `s-camera` (convention)
The player's eye; framing, follow behaviour and look-ahead determine readability and comfort.
**Why:** A poor camera hides threats and causes discomfort.
**Parts:** Follow and dead zone; Look-ahead; Zoom; Shake; Framing rules; Room transitions
**How:** Use dead zones and look-ahead in the movement direction; frame bosses; offer shake reduction.
**Decide:** Fixed vs follow; Look-ahead amount; Room-locked vs free scrolling
**Implement:** Camera target = player position + look-ahead vector toward movement or aim; critically damped smoothing; screenshake as additive trauma value decaying over time.
**Do:** Look-ahead; Smooth damping; Shake options
**Avoid:** Camera lag hiding threats
**Examples:** Many top-down games shift the camera toward the aim direction.
**Needs:** `t-render`

## Maps & Navigation Aids `s-map` (convention)
World maps, minimaps, compasses and markers that support orientation and planning.
**Why:** Orientation reduces frustration; how much the map shows shapes exploration.
**Parts:** World map; Minimap; Compass; Markers and pins; Fog of war
**How:** Reveal the map through exploration. Allow player pins. Choose precision to fit pillars.
**Decide:** Auto-map vs purchased vs drawn; Marker precision
**Implement:** Map reveal stored as a fog bitmap per region; pins as player-editable records saved with the game.
**Do:** Player pins; Exploration reveals map
**Avoid:** Full maps that remove discovery
**Examples:** Hollow Knight requires buying maps from Cornifer and quills to update them.
**Needs:** `w-structure`
