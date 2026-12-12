# Narrative Systems
Story structure, choice, dialogue and lore, and how they bind to mechanics.

## Main Storyline & Structure `n-main` (convention)
The spine of the narrative: protagonist goal, opposing force, acts and the beats that drive player goals.
**Why:** It gives play purpose and context and provides the emotional arc that ties regions and systems together.
**Parts:** Premise and inciting incident; Protagonist goal and need; Antagonist or opposing force; Act structure; Midpoint reversal; Climax and resolution; Epilogue reflecting choices
**How:** Align story beats with gameplay milestones (a new ability lands at a story turning point). Write the critical path as a beat list with the gameplay change at each beat.
**Decide:** Linear vs branching main plot; Protagonist voiced vs silent; Front-loaded vs discovered story
**Do:** Story beats double as gameplay milestones; Stakes the player can feel through systems; A twist recontextualising mechanics
**Avoid:** Story disconnected from play; Long unskippable cutscenes; Stakes stated but never felt
**Examples:** Hades progresses its main story through repeated escape attempts, so failure is narrative progress.
**Needs:** `f-fantasy` `w-building`
**Feeds:** `n-side` `n-arcs` `n-pacing`

## Side Quests `n-side` (convention)
Optional stories that deepen characters, world and systems, and give players reasons to explore.
**Why:** They add depth, variety and texture and reward players who invest in the world.
**Parts:** Quest archetypes (memory, rescue, hunt, delivery, mystery); Giver and stakes; Steps and states; Rewards (items, story, relationships, world change); Links to main story or factions
**How:** Make each side quest reveal a character or a facet of the world and touch a system (economy, reputation, companion). Avoid pure fetch by adding a twist or decision.
**Do:** Memorable characters with wants; Consequences visible in the world; Varied quest shapes
**Avoid:** Fetch quests without story; Quest logs overflowing with filler
**Examples:** The Witcher 3's Bloody Baron questline is often cited for moral ambiguity and consequence.
**Needs:** `n-main` `w-npc`
**Feeds:** `s-quests`

## Character Arcs `n-arcs` (convention)
How characters change over the story; arcs earn emotional investment.
**Why:** Change is what makes characters feel real; players invest in people who grow, especially when they helped.
**Parts:** Starting belief or wound; Inciting event; Tests and choices; Turning point; End state
**How:** Tie arcs to player interaction (companion quests, gifts, choices) so the player feels responsible for the change. Show progress through dialogue variations and visual changes.
**Do:** Arcs advanced by player action; Small reactive moments between big beats
**Avoid:** Static characters; Arcs that happen entirely off-screen
**Examples:** Hades' relationships (Zagreus and Hades, Megaera, Achilles and Patroclus) progress through many short conversations.
**Needs:** `n-main`

## Dialogue Systems `n-dialogue` (convention)
How characters speak: trees, hubs, barks and state-driven reactive selection.
**Why:** Dialogue delivers story, character and choice; reactivity is what makes a world feel aware of the player.
**Parts:** Structure (linear, tree, hub); Conditions and state variables; Priority and freshness rules; Barks (short contextual lines); Presentation; Localization pipeline
**How:** Author in a narrative scripting language (ink, Yarn Spinner). Select lines by matching world state against conditions and choose the most specific match (Valve's fuzzy pattern matching). Track which lines were seen to avoid repeats.
**Decide:** Voiced vs text; Player voice vs silent; Reactive pool vs authored trees
**Implement:** Store lines with IDs, speaker, conditions, priority and once-only flags. Export string tables for localization.
**Do:** Short exchanges; Reactive one-liners referencing recent events; Clear choice consequences
**Avoid:** Walls of text; Dialogue that ignores world state
**Examples:** Hades uses a prioritised pool of conversations that react to deaths, weapons and relationships.; Valve's dynamic dialog selects lines by fuzzy-matching rules against state.
**Needs:** `t-data` `t-state`
**Feeds:** `w-npc` `n-choice`

## Player Choices & Consequence `n-choice` (convention)
Decisions that change story or world; meaningful when stakes are understood and results are visible.
**Why:** Choices create agency and ownership; consequences make players reflect on values.
**Parts:** Decision points; State variables; Immediate consequences; Delayed consequences; Feedback and acknowledgement; Endings or epilogues
**How:** Make choices informed (clear stakes), personal (tied to characters) and consequential (visible change). Prefer value conflicts over right and wrong answers.
**Do:** Clear stakes; Visible, remembered consequences; Mechanical consequences, not only text
**Avoid:** Illusory choices exposed by replay; Arbitrary consequences the player could not foresee
**Examples:** Telltale's The Walking Dead acknowledges choices with "will remember that".
**Needs:** `n-dialogue` `t-state`
**Feeds:** `n-branching` `x-agency`

## Branching Structures `n-branching` (expert view)
Patterns for structuring choice-based narratives within budget: branch and bottleneck, gauntlet, open map, sorting hat, loop and grow.
**Why:** Fully branching stories grow exponentially in cost.
**Parts:** Time cave (heavy branching); Gauntlet (linear with side failures); Branch and bottleneck (diverge, reconverge, track state); Quest (modular, geographic); Open map; Sorting hat (early choice sets a branch); Floating modules; Loop and grow
**How:** Use branch and bottleneck with state variables that colour later scenes. Reserve true divergence for endings.
**Do:** State over branches; Bottlenecks for production sanity; Divergent endings fed by accumulated state
**Avoid:** Full branching that explodes cost; Bottlenecks that ignore prior choices
**Examples:** Mass Effect uses branch and bottleneck with imported state across games.
**Needs:** `n-choice`

## Lore & Codex `n-lore` (convention)
Optional background knowledge delivered through collectibles, descriptions and a codex; a reward for curiosity.
**Why:** It rewards curiosity, deepens immersion and gives completionists meaningful goals.
**Parts:** Delivery vectors (items, notes, murals, NPCs); Codex or journal; Fragment structure (pieces that combine); Connections to mechanics
**How:** Place lore as an exploration reward. Fragment it so pieces combine into revelations. Connect lore to mechanics (lore that reveals a weakness or a secret).
**Do:** Short entries; Lore with gameplay value; Fragments that recontextualise each other
**Avoid:** Mandatory lore dumps; Lore with no relation to play
**Examples:** Dark Souls' item descriptions.; Outer Wilds' translated Nomai texts form a knowledge web.
**Needs:** `w-building`

## Narrative Pacing `n-pacing` (convention)
The rhythm of story delivery relative to gameplay; short frequent beats beat rare long ones.
**Why:** Too much story stalls play; too little drains meaning.
**Parts:** Beat frequency; Beat length; Optional depth layers; Recaps for returning players
**How:** Interleave short beats with gameplay, put optional depth in side content, and place a story hook at the end of each session-length chunk.
**Do:** Short beats; Session-end hooks; Optional depth
**Avoid:** Long cutscenes up front; Story droughts mid-game
**Examples:** Hades delivers story in short conversations between runs.
**Needs:** `n-main`

## Story-Mechanics Integration `n-ludo` (expert view)
Making mechanics express the story's themes so playing is storytelling; avoiding ludonarrative dissonance.
**Why:** When mechanics carry the theme, players feel the story in their decisions instead of being told it.
**Parts:** Theme statement; Mechanics that express the theme; Consequences that test it; Dissonance audit
**How:** State the theme as a question ("what are you willing to forget to move forward?"). Find the mechanic where the player answers it repeatedly. Audit every system for contradictions.
**Do:** A core resource that embodies the theme; Endings shaped by how you played
**Avoid:** A pacifist story with mass-killing mechanics; Themes only in cutscenes
**Examples:** Hades makes death part of the story.; Papers, Please turns bureaucracy into moral pressure.
**Needs:** `f-direction`

## Emergent Narrative `n-emergent` (convention)
Stories generated by systems rather than authored; players retell what happened to them.
**Why:** It creates personal, unrepeatable stories and long-term replayability.
**Parts:** Characters with traits and needs; Relationships; Events and a pacing director; Recording and recall (logs, memorials)
**How:** Give systems narrative hooks and make the player able to perceive causes. Record events so players can recall them.
**Do:** Narrative hooks on entities; Readable causes; Recording of history
**Avoid:** Random noise with no causal chain
**Examples:** RimWorld positions itself as a story generator with AI storytellers pacing events.
**Needs:** `g-emergent` `w-sim`
