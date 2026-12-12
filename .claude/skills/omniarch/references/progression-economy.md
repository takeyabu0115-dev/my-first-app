# Progression & Economy
How power, resources and rewards change over time, and how value flows in and out.

## Character Progression `p-character` (convention)
How the player's avatar grows: vertical power (numbers go up) and horizontal options (new ways to play).
**Why:** Progression gives a sense of growth (competence), long-term goals and identity.
**Parts:** Progression currencies (XP, skill points); Stats; Skills and abilities; Gear; Respec rules; Caps
**How:** Separate what grows power from what grows options. Match progression pacing to content pacing. Allow respecs to encourage experimentation.
**Decide:** Vertical vs horizontal emphasis; Classes vs classless; Permanent vs respec
**Do:** Visible milestones; Choices that change play, not just numbers; Respec to avoid build regret
**Avoid:** Linear stat increases with no decisions; Progression that trivialises content
**Examples:** Dark Souls: soft caps on stats encourage hybrid builds.; Breath of the Wild: hearts and stamina vs exploration-based gear.
**Needs:** `g-abilities` `p-xp`
**Feeds:** `g-abilities` `p-skilltree` `p-xp` `p-equipment` `p-difficulty` `p-meta`

## Skill Trees `p-skilltree` (convention)
Graphs of unlockable abilities with prerequisites that turn progression into a series of build choices.
**Why:** They make long-term goals visible, support identity through builds, and provide meaningful choices.
**Parts:** Branches (themes); Tiers and gates; Node types: stat, modifier, active, keystone; Point economy; Respec
**How:** Each branch should support a playstyle. Mix small and large nodes. Avoid mandatory "tax" nodes. Ensure every tier offers at least two good options.
**Decide:** Fixed vs open trees; Points from XP vs from exploration; Respec cost
**Do:** Every node changes behaviour or enables a choice; Clear previews; Cross-branch synergies
**Avoid:** +2% nodes everywhere; Dead ends; Obvious optimal path
**Examples:** Path of Exile's passive tree supports extreme build diversity.; Hades' Mirror of Night offers binary choices per tier.
**Needs:** `p-character`

## Experience & Leveling `p-xp` (convention)
XP converts activity into level-ups; the XP curve controls pacing of power gains across the whole game.
**Why:** Leveling provides steady feedback and long-term goals and rewards the activities you want players to do.
**Parts:** XP sources and weights; Curve formula (polynomial or exponential); Level rewards; Cap; Catch-up or diminishing returns
**How:** Choose a curve where time-to-level grows gently. Common forms: XP(L) = a*L^b (b between 1.5 and 2.5) or exponential with small growth. Weight XP sources to reward desired behaviour. Simulate expected level vs hours.
**Decide:** Polynomial vs exponential; Over-level penalties; Shared vs per-activity XP
**Implement:** Store curves as data; generate tables in tooling; log time-to-level in telemetry; compare to the target.
**Do:** Predictable early levels, gentle later slope; Multiple XP sources; Level-ups that change something
**Avoid:** Grind walls; XP for one activity only; Levels so fast they lose meaning
**Examples:** Many RPGs use polynomial curves so early levels come quickly.
**Needs:** `p-character`
**Feeds:** `p-character`

## Equipment & Upgrades `p-equipment` (convention)
Gear as a progression and expression layer: slots, tiers, modifiers and upgrade paths.
**Why:** Gear provides tangible rewards, build expression and a sink for resources.
**Parts:** Slots; Tiers; Base stats and modifiers; Upgrade paths; Set bonuses; Durability (optional)
**How:** Decide replacement vs upgrade models. Ensure each tier offers new choices. Use upgrades as resource sinks tied to exploration.
**Decide:** Loot-driven vs crafted vs upgraded; Durability or not; Transmog
**Do:** Visible changes (looks, effects); Meaningful side-grades; Upgrade paths connected to regions
**Avoid:** Strict upgrades that make previous choices irrelevant; Inventory clutter
**Examples:** Dark Souls: weapon upgrades keep favourite weapons viable.; Diablo: loot replacement as the core loop.
**Needs:** `p-character` `p-crafting`
**Feeds:** `s-inventory`

## Resource Management `p-resource` (convention)
Players allocating limited resources (health, fuel, time, materials) across competing needs; the engine of strategic decisions.
**Why:** Scarcity creates decisions.
**Parts:** Resource types; Sources (faucets); Uses (sinks); Caps and storage; Conversion paths
**How:** Map each resource's sources, sinks, caps and conversion. Tune scarcity to create tension without frustration. Use Machinations-style diagrams to model flows.
**Do:** Few resources with multiple uses; Clear UI; Scarcity that varies by context
**Avoid:** Too many resource types; Hoarding incentives that make players never use consumables
**Examples:** Subnautica: oxygen, food, water and battery power create expedition planning.; Resident Evil: limited ammo and inventory.
**Needs:** `p-currency`
**Feeds:** `g-risk` `p-currency` `p-crafting`

## Currency & Trading `p-currency` (convention)
An abstract exchange medium with faucets (sources) and sinks (drains); the balance between them determines inflation.
**Why:** Currency converts diverse activities into flexible choices.
**Parts:** Currency types (soft, hard, specialised); Faucets; Sinks; Vendors and price curves; Trading or auction; Inflation controls
**How:** Model hourly income and spending per stage. Ensure sinks scale with income. Add prestige sinks for late game.
**Do:** Single main currency; Scaling sinks; Late-game prestige sinks
**Avoid:** Unchecked faucets; No late-game uses; Multiple confusing currencies
**Examples:** EVE Online employs economists and publishes economic reports.; Diablo III removed its Auction House in 2014 because it undermined loot finding.
**Needs:** `p-resource`
**Feeds:** `p-resource`

## Crafting `p-crafting` (convention)
Converting gathered resources into items; links exploration to progression and gives players agency over rewards.
**Why:** Crafting turns exploration into a purposeful activity, gives choice over rewards and provides resource sinks.
**Parts:** Materials and sources; Recipes; Stations; Recipe discovery; Quality and randomness; Outputs
**How:** Map each material to regions and activities; ensure each recipe has a purpose. Keep recipe trees shallow enough to understand.
**Do:** Materials tied to places; Clear recipe UI; Crafting that enables new options
**Avoid:** Recipe bloat; Crafting that is strictly worse than buying; Excessive material types
**Examples:** Subnautica: blueprints from scanning drive exploration.; Monster Hunter: monster parts tie crafting to combat goals.
**Needs:** `p-resource` `p-loot` `w-discovery`
**Feeds:** `p-equipment`

## Loot Systems `p-loot` (convention)
Randomised or authored rewards from enemies, chests and activities; rarity, distribution and pity rules shape excitement and fairness.
**Why:** Loot creates anticipation and variable rewards and lets players chase goals.
**Parts:** Loot tables; Rarity weights; Item pools by region; Guaranteed drops; Bad-luck protection (pity); Affixes and rolls
**How:** Combine authored drops (key items) with random drops. Use pity timers to cap bad luck. Tune drop rates against desired time-to-reward.
**Decide:** Random vs authored; Personal vs shared loot; Rarity visibility
**Do:** Authored rewards for key moments; Pity timers; Readable rarity colours
**Avoid:** Pure randomness for critical items; Loot inflation; Exploitative randomised paid rewards
**Examples:** Diablo III's Loot 2.0 increased the relevance of drops to the player's class.
**Needs:** `p-rewards`
**Feeds:** `p-crafting`

## Rewards & Incentives `p-rewards` (research)
The full taxonomy of what players get: power, options, information, access, story, cosmetics and recognition.
**Why:** Rewards motivate and teach (what you reward is what players do), but extrinsic rewards can undermine intrinsic interest if overused.
**Parts:** Reward types (power, access, information, sustenance, glory, facility); Schedules (fixed, variable); Frequency and magnitude; Presentation
**How:** Map rewards to motivations; schedule small frequent rewards and larger rarer ones. Make rewards informational (you did well) rather than controlling.
**Do:** Rewards that open new play; Mix of predictable and surprising rewards; Celebrate meaningful moments
**Avoid:** Overjustification: paying players to do what they would enjoy anyway; Reward clutter
**Examples:** Hades rewards death with story and upgrades.; Breath of the Wild rewards climbing with views and Korok seeds.
**Needs:** `ps-motivation`
**Feeds:** `p-loot`

## Difficulty Scaling `p-difficulty` (convention)
Matching challenge to player skill and power over time: static curves, level scaling, dynamic adjustment and player-chosen difficulty.
**Why:** Mismatched difficulty breaks flow: too easy is boring, too hard is frustrating.
**Parts:** Base difficulty curve; Region or level scaling; Dynamic difficulty adjustment (DDA); Difficulty modes and assists; Optional challenges
**How:** Plan a sawtooth curve: challenge spikes in new regions, the player catches up, then bosses spike. Use behaviour complexity, not just HP. Offer assists.
**Decide:** Fixed difficulty vs modes vs DDA; Level scaling or not
**Do:** Behaviour-based difficulty; Transparent assists; Optional challenge for experts
**Avoid:** Full level scaling that removes the feeling of growth; Hidden DDA that players discover and resent
**Examples:** Left 4 Dead's AI Director manages intensity.; Celeste's Assist Mode allows granular adjustments.
**Needs:** `p-character` `g-combat`
**Feeds:** `x-flow`

## Progression Gating `p-gating` (convention)
Controlling access to content through abilities, items, story or stats so players experience it in a coherent order.
**Why:** Gating creates goals, pacing and the satisfaction of returning with new powers.
**Parts:** Gate type; Visibility (shown before accessible); Key location; Shortcut and backtracking; Sequence breaks
**How:** Show gates before giving keys so players anticipate returning. Prefer ability gates that also change play. Consider knowledge gates (Outer Wilds).
**Do:** Visible gates; Abilities as keys; Respect sequence breaks where safe
**Avoid:** Arbitrary level gates; Invisible gates; Excessive backtracking
**Examples:** Metroid and Castlevania define the ability-gated "metroidvania" structure.; Outer Wilds uses knowledge as its only key.
**Needs:** `w-structure` `g-abilities`
**Feeds:** `w-structure` `x-anticipation`

## Meta-Progression `p-meta` (convention)
Persistent progress that carries across runs or attempts, softening failure and providing long-term goals.
**Why:** It reframes failure as progress and keeps players returning.
**Parts:** Persistent currencies; Unlock trees; Story progress; Difficulty adjustments
**How:** Balance persistent power so skill still matters. Use meta-progression to unlock options as well as power.
**Do:** Unlock variety, not only power; Story progress on failure
**Avoid:** Meta-progression that requires grinding to succeed
**Examples:** Hades: Mirror of Night, keepsakes and story progress.; Rogue Legacy: inheritance across generations.
**Needs:** `p-character`
