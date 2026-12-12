# Player Experience
The felt qualities you are designing for: feel, flow, tension, agency, mastery.

## Immersion `x-immersion` (convention)
Absorption in the game world: sensory, challenge-based and imaginative immersion.
**Why:** Immersed players notice less friction, care more about outcomes and remember more.
**Parts:** Sensory: audio-visual coherence; Challenge: absorption in a task; Imaginative: identification with world and characters; Breaks: anything that pulls attention out
**How:** Audit immersion breakers: UI clutter, inconsistent rules, tonal whiplash, loading interruptions. Use diegetic or minimal UI where readability allows.
**Decide:** Diegetic UI vs clarity; Realism vs readability
**Do:** Consistent world rules; Audio that grounds the space; Minimal interruptions
**Avoid:** Pop-ups mid-action; Tone-breaking jokes in tense moments
**Examples:** Subnautica's audio and light falloff make the ocean feel deep and present.; Dead Space's diegetic health bar on the suit.
**Needs:** `f-direction`

## Game Feel `x-feel` (convention)
The tactile sensation of control: real-time control of a virtual object in a simulated space, enhanced by polish (Swink).
**Why:** Feel is the first thing players perceive and a primary driver of perceived quality.
**Parts:** Input (device, mapping); Response (how fast and how); Context (space and collision); Polish (animation, sound, particles); Metaphor (what it represents); Rules
**How:** Measure and minimise input latency; tune acceleration curves; add anticipation and follow-through to animations; layer feedback; test with blind A/B builds.
**Do:** Low latency; Animation priorities that keep control responsive; Consistent feedback language
**Avoid:** Animation locking that feels unresponsive; Feedback that hides information
**Examples:** Celeste's movement and forgiveness mechanics.; Vlambeer's screenshake demonstration.
**Needs:** `g-movement` `g-combat-feedback`
**Feeds:** `g-moment` `g-combat`

## Designing for Flow `x-flow` (research)
Shaping goals, feedback and challenge so players enter flow: absorbed, focused, losing track of time.
**Why:** Flow is intensely satisfying and associated with sustained engagement.
**Parts:** Clear proximate goals; Immediate feedback; Challenge-skill balance; Sense of control; Reduced interruptions
**How:** Remove friction from the core loop, ramp difficulty in a sawtooth, and protect sessions from interruptions. Provide assists so more players reach the channel.
**Do:** Minimal interruptions; Adaptive or selectable challenge; Visible next goal at all times
**Avoid:** Unclear goals; Tutorial pop-ups mid-action; Difficulty spikes without new tools
**Examples:** Tetris speeds up as skill grows.; Hades' heat system lets experts raise challenge.
**Needs:** `p-difficulty`

## Emotional Engagement `x-emotion` (convention)
Designing for specific emotions (awe, dread, joy, grief, pride) using mechanics, narrative and aesthetics together.
**Why:** Emotion makes experiences memorable and worth recommending.
**Parts:** Target emotion per beat; Triggers (mechanical, narrative, aesthetic); Contrast; Release and reflection
**How:** Map an emotional curve alongside the intensity curve. Use contrast (warm safe hub after cold danger). Earn big moments with setup.
**Do:** Contrast between beats; Mechanical participation in emotional moments; Quiet moments after peaks
**Avoid:** Forced emotion via cutscene only; Monotone mood
**Examples:** Journey's wordless companionship.; Shadow of the Colossus' melancholy after each victory.
**Needs:** `f-fantasy`

## Curiosity `x-curiosity` (research)
Designing questions players want answered: visible mysteries, partial information and satisfying payoffs.
**Why:** Curiosity drives exploration without extrinsic rewards.
**Parts:** Visible unknowns; Partial clues; Payoffs that raise new questions; Player-led investigation tools
**How:** Seed questions early, answer some quickly to build trust, and save the biggest for late. Give players tools to investigate (journals, maps).
**Do:** Mysteries visible from the start; Trustworthy payoffs
**Avoid:** Mysteries never resolved; Answers that are less interesting than the question
**Examples:** Outer Wilds' ship log tracks clues and connections.
**Needs:** `w-discovery`

## Tension & Release `x-tension` (convention)
Cycles of building and releasing intensity to sustain engagement without exhaustion.
**Why:** Sustained high intensity fatigues players; rhythm keeps peaks meaningful.
**Parts:** Build-up; Peak; Release; Rest; Recovery reward
**How:** Plot intended intensity over time. Use safe rooms, hubs and quiet traversal as release. Let a director modulate intensity dynamically.
**Do:** Rest after peaks; Scarcity to build tension, safety to release it
**Avoid:** Constant tension; Release that removes all stakes for too long
**Examples:** Left 4 Dead's AI Director builds up, peaks, then relaxes.
**Needs:** `w-level-pacing`

## Anticipation `x-anticipation` (research)
The pleasure of looking forward: visible goals, foreshadowing and progress indicators.
**Why:** Anticipation extends the value of a reward across the time spent working toward it.
**Parts:** Visible goals; Foreshadowing; Progress indicators; Unlock previews
**How:** Show gates before keys; preview next unlocks; foreshadow bosses.
**Decide:** What to reveal early vs keep secret; How long the wait between sight and access should be (minutes for small, hours for big)
**Implement:** Track "seen but not reached" points per player in telemetry to verify that anticipation targets are being seen.
**Do:** Visible goals; Previewed rewards
**Avoid:** No visible future; Spoiling every surprise
**Examples:** Metroidvania gates seen hours before they can be opened.
**Needs:** `p-gating`

## Player Agency `x-agency` (research)
The player's capacity to act meaningfully and see consequences of those actions.
**Why:** It is the experiential core of autonomy, a basic psychological need.
**Parts:** Options; Consequences; Feedback; Expression
**How:** Offer multiple valid approaches, acknowledge choices, and avoid invalidating player plans with scripted events.
**Decide:** How many solutions per obstacle; Whether story choices are binary or graded; How strongly the world reacts
**Implement:** Store choices as world flags with readable names; have systems (dialogue, vendors, encounters) query them so consequences appear in many places cheaply.
**Do:** Multiple solutions; Acknowledged choices
**Avoid:** Illusory choices; Cutscene incompetence (the character does what the player would not)
**Examples:** Dishonored's multiple approaches to each target.
**Needs:** `n-choice`

## Mastery `x-mastery` (research)
The long arc of skill growth and the satisfaction of visibly improving.
**Why:** It sustains engagement long after novelty fades, and is a core source of competence satisfaction.
**Parts:** Skill ceiling; Feedback on performance; Escalating challenges; Optional expert content
**How:** Design a high skill ceiling with a low floor, give clear performance feedback, and offer optional hard content.
**Decide:** Where to place optional expert content; Whether to rank performance (grades, timers)
**Implement:** Record attempt counts and best times; expose optional performance feedback after boss fights.
**Do:** Low floor, high ceiling; Visible improvement
**Avoid:** Low ceiling; No feedback
**Examples:** Dark Souls boss mastery.; Celeste's B and C sides.
**Needs:** `g-combat`

## Attachment & Investment `x-attachment` (research)
Players caring about characters, places and possessions they have invested time and choices in.
**Why:** It increases engagement and makes loss and change meaningful.
**Parts:** Characters with history; Possessions shaped by the player; Places changed by the player; Shared experiences
**How:** Let players invest effort into things that persist and show change.
**Decide:** What persists and visibly changes because of the player; How much companions react
**Implement:** A relationship model with values and memory flags; hub state machine that swaps art and NPC placement as projects complete.
**Do:** Persistent investment; Visible change
**Avoid:** Disposable everything
**Examples:** Stardew's farm and friendships.; Red Dead Redemption 2's horse bonding.
**Needs:** `w-npc`
