# Foundations & Philosophy
How directors turn a spark into a coherent promise: fantasy, pillars, audience, scope and the discipline of saying no.

## Concept Development & Ideation `f-concept` (convention)
Generating many cheap ideas, then interrogating them until one has a clear player experience, a reason to exist and a feasible shape.
**Why:** Most failed games fail at concept: the idea was a setting, not a game, or the experience it promised could not be delivered at the team's scale.
**Parts:** Seed (mechanic, experience, theme, tech or constraint); Experience statement: what the player feels and does; Hook: the one-sentence reason someone tries it; Comparable titles (what it is like, how it differs); Riskiest assumption to test first
**How:** Diverge widely (game jams, constraint prompts, "verb + world" pairings), then converge with filters: Is there a verb the player repeats with pleasure? Is the experience communicable in one sentence? What is the riskiest assumption and can a prototype test it within two weeks?
**Decide:** Experience-first vs mechanic-first: experience-first protects cohesion, mechanic-first protects fun. Mature teams iterate between both.; Novelty budget: innovate on one or two axes, keep the rest conventional so players have footholds.; Personal vs market fit: passion sustains a multi-year project; market fit pays for it.
**Do:** Write the pitch as a player story ("You arrive... you discover... you decide..."); Kill ideas fast and without ceremony; keep an idea bank; Prototype the riskiest part first, not the most fun part
**Avoid:** Mistaking a setting or story for a game concept; Falling in love with the first idea; Combining three novel mechanics at once
**Examples:** Outer Wilds began as a thesis about curiosity-driven exploration before its time loop existed.; Minecraft remixed Infiniminer's block-mining with survival and creative building.

## Core Fantasy & Player Promise `f-fantasy` (convention)
The role the player gets to inhabit and the emotional promise the game makes; the north star that every system should serve.
**Why:** It is the filter for every decision.
**Parts:** Identity (who I am); Power (what I can do); Context (where and why); Feeling (the emotional payoff); Proof moment (the first time the game delivers it)
**How:** Phrase it as "Be X who does Y in Z, feeling W." Identify the earliest "proof moment" and move it as early as possible. Audit systems: does each one make the fantasy stronger, more frequent or more personal?
**Decide:** Power fantasy vs vulnerability fantasy (Doom vs Subnautica); Breadth (many roles) vs depth (one role, fully realised); How quickly the fantasy is granted vs earned
**Do:** Deliver a taste of the full fantasy early (a prologue at full power, or a tease) then rebuild toward it; Name it in the design doc header and in every feature spec
**Avoid:** A fantasy the mechanics cannot deliver (promising "master detective" with only dialogue-tree deduction); Delaying the proof moment past the refund window
**Examples:** Red Dead Redemption 2: be an outlaw at the end of an era; slow, deliberate systems (hygiene, horse bonding) serve the fantasy of living that life.; Doom (2016): be an unstoppable force; glory kills drop health so aggression is rewarded.
**Feeds:** `g-coreloop` `w-building` `n-main` `x-emotion`

## Design Pillars & Game Identity `f-pillars` (convention)
Three to five short, opinionated statements that define what the game is about and make trade-off decisions fast.
**Why:** On a team, hundreds of daily decisions are made without the director present.
**Parts:** Pillar statement (verb-led, specific); What it means (positive examples); What it rules out (negative examples); How we measure it (playtest signal)
**How:** Draft from the core fantasy, test each pillar by listing three features it would reject. If it rejects nothing, it is too vague. Revisit after prototyping; pillars can change in pre-production, rarely after.
**Decide:** Experience pillars ("feel alone") vs mechanical pillars ("light is a resource"); Ranked or unranked: ranking resolves conflicts between pillars
**Do:** Keep to 3-5; Make each one falsifiable in playtests; Attach a "does not mean" line to prevent misreadings
**Avoid:** Generic pillars every game could claim ("immersive", "polished"); Pillars written after the fact to justify features
**Examples:** Outer Wilds' first pillar was curiosity-driven exploration: exploration exists only to answer questions the player has.; Subnautica's team leaned into fear of the unknown and depth, which shaped biome layout and the near-absence of weapons.
**Feeds:** `g-mechanics` `w-structure`

## Target Audience & Player Motivations `f-audience` (convention)
Who the game is for, what they want from play, and what they will tolerate; defined by motivations, not demographics.
**Why:** Difficulty, onboarding, session length, UI density, narrative tone and monetisation all depend on who is playing.
**Parts:** Primary persona (motivation-led); Secondary persona; Genre literacy and expectations; Session length and context (handheld commute vs desk); Accessibility needs; Deal-breakers
**How:** Use a motivation model (Quantic Foundry's 12 motivations, Bartle's types for multiplayer) to describe the primary audience. Recruit playtesters that match it. Comparable titles indicate expectations.
**Decide:** Core vs broad audience; Hardcore challenge vs assist options; Short sessions vs long immersion
**Do:** Write personas as motivations plus context; Validate with playtesters from the real target audience, not just the team; Keep an anti-persona to avoid scope creep
**Avoid:** Designing for the team's own taste only; Demographic personas with no behavioural content
**Examples:** Dark Souls targets players who find meaning in hard-won mastery; it signals this from the first boss.; Stardew Valley targets low-stress, creative and social motivations with forgiving systems.

## Genre Conventions & Innovation `f-genre` (convention)
Genres are contracts of expectation; innovate deliberately on a few axes while honouring the conventions that give players footholds.
**Why:** Every unfamiliar rule costs learning effort.
**Parts:** Must-have conventions (expected baseline); Optional conventions; Deliberate breaks (the hook); Hybrid genre seams
**How:** List the top 10 genre conventions. Mark each keep, bend or break, with a reason. For each break, plan how you will teach it. Hybrid genres need a primary genre whose rules dominate.
**Decide:** Which conventions to break; How to signal the break (tutorial, framing, marketing)
**Do:** Break conventions only in service of a pillar; Keep controls and UI conventional unless the break is the point
**Avoid:** Breaking conventions out of novelty, then needing heavy tutorials; Copying conventions that conflict with your pillars (quest markers in a curiosity game)
**Examples:** Breath of the Wild broke the Zelda dungeon-and-item gating convention for systemic, physics-driven freedom.; Hades broke the roguelike convention that death is pure loss: dying advances story.

## Creative Direction & Cohesion `f-direction` (convention)
Holding mechanics, narrative, visuals, audio and systems to one shared intent so the game feels authored rather than assembled.
**Why:** Players perceive cohesion as quality.
**Parts:** Experience goal; Tetrad alignment: mechanics, story, aesthetics, technology; Style guides (art bible, audio direction, writing voice); Review rituals (direction reviews, kill/keep meetings)
**How:** Translate the core fantasy into a shared vocabulary (mood boards, reference reels, voice samples). Review features against pillars, not taste. Make the director's intent legible in documents so decisions survive without them.
**Decide:** Auteur-led vs collaborative direction; How strictly to enforce style (style guide vs exploration)
**Do:** One motif expressed in every discipline (Lanternfall: light); Regular cross-discipline reviews of the same build; Direction documents with "why", not only "what"
**Avoid:** Each discipline optimising locally; Late art direction pivots that invalidate gameplay readability
**Examples:** Hades: art, music, dialogue and mechanics all express "defiant, stylish escape from home".; Subnautica: sound, light falloff and biome depth all express fear and awe of the deep.
**Feeds:** `n-ludo` `x-immersion` `h-telegraph`

### Elemental Tetrad `f-tetrad` (expert view)
Schell's four elements of any game: mechanics, story, aesthetics and technology; all four must reinforce the same experience.
**Why:** A strong game aligns all four; a weak one has one element pulling against the others.
**How:** For a feature, write one line per element showing how it supports the experience goal.
**Examples:** Lanternfall's lantern: a mechanic (resource), a story element (inherited from the mentor), an aesthetic anchor (the only warm light) and a technical system (2D lights plus a gameplay light grid).

## Design Constraints & Trade-offs `f-constraints` (convention)
Constraints (team, budget, tech, platform, time) are design inputs; every choice trades one quality for another.
**Why:** Pretending there are no trade-offs produces games that are mediocre on every axis.
**Parts:** Hard constraints (budget, platform, deadline); Soft constraints (team skill, tools); Trade-off register: decision, options, chosen, why, what we gave up
**How:** Keep a decision log. For each major feature, write what it costs and what it displaces. Use constraints creatively: small teams favour systemic depth over handcrafted volume.
**Decide:** Where to be excellent vs adequate; What to do procedurally vs by hand
**Do:** Turn limits into style (a 2D team choosing pixel art with strong lighting); Write down rejected options so they are not relitigated
**Avoid:** Treating constraints as temporary and designing for the budget you wish you had
**Examples:** Stardew Valley's solo developer favoured systems with long replay value over large handcrafted content volume.; Minecraft's blocky aesthetic made procedural worlds readable and cheap to render.

## Scope Definition `f-scope` (convention)
Defining how much game you are making: content volume, system count and polish level, matched to team capacity.
**Why:** Over-scoping is the most common cause of crunch, cuts and cancelled games.
**Parts:** Feature list with MoSCoW priority; Content counts (regions, enemies, quests, hours); Polish targets; Cost estimates and confidence; Cut lines
**How:** Estimate content as unit costs (e.g., one enemy = design 2d + art 6d + anim 8d + audio 2d + tuning 2d). Multiply out. Plan to cut 20-30 percent; define cut lines in advance so cuts preserve the core.
**Decide:** Fixed scope vs fixed date; Depth in few systems vs breadth in many
**Do:** Build the vertical slice before committing to content counts; Track "cost per minute of play" for each content type; Prefer reusable systems that generate content combinations
**Avoid:** Scoping from the dream list instead of throughput; Adding systems late without auditing their content multiplication
**Examples:** Outer Wilds was originally planned to be much shorter and smaller before Mobius funded a full team.

## What Belongs (and What Doesn't) `f-inclusion` (recommendation)
A repeatable test for features: does it serve the fantasy, honour a pillar, connect to the core loop, and earn its cost?
**Why:** Features that do not connect to the core loop become isolated content islands players skip, while still costing full price to make and maintain.
**Parts:** 1. Fantasy fit; 2. Pillar fit (which one, how); 3. Loop connection (what does it feed, what feeds it); 4. Cost and risk; 5. What it displaces
**How:** Score each candidate 0-2 on the five questions. Anything without a loop connection either gets one or gets cut. Minigames are fine if they feed resources, story or rest.
**Do:** Ask "what does the player do differently because this exists?"; Cut features that only add numbers to manage
**Avoid:** Feature parity with competitors as justification; Keeping features because work was already done (sunk cost)
**Examples:** Subnautica largely avoided weapons, keeping vulnerability and avoidance central to its experience of the unknown.

## MDA Framework `f-mda` (research)
Mechanics produce Dynamics produce Aesthetics. Designers build rules; players experience emotions; dynamics are the bridge.
**Why:** Designers can only directly change mechanics.
**Parts:** Mechanics: rules, data, algorithms; Dynamics: emergent behaviour over time; Aesthetics: the 8 kinds of fun
**How:** Start from target aesthetics, hypothesise dynamics that produce them, then design mechanics. Verify in playtests by observing dynamics, not by asking players about mechanics.
**Do:** Name target aesthetics per feature; Use it in postmortems: which dynamic produced the unexpected feeling?
**Avoid:** Treating aesthetics as visuals (in MDA aesthetics means emotional response); Assuming mechanics map one-to-one to feelings
**Examples:** Poker's betting mechanic creates bluffing dynamics, producing challenge and fellowship aesthetics.

## How Directors Think `f-director` (expert view)
Heuristics veteran directors use: protect the core, decide reversibly when possible, find the fun before scaling, and make intent legible.
**Why:** Direction is mostly judgement under uncertainty.
**Parts:** Protect the core loop above all; Prefer reversible decisions early; delay irreversible ones until evidence arrives; Find the fun in a prototype before producing content; Make one great thing rather than five good ones; Every system must talk to at least two others; Playtest early, playtest weekly
**How:** Ask in every review: What is the player doing? Why do they care? What are they feeling? What did we learn from the last playtest? What would we cut first?
**Do:** Kill darlings that contradict pillars; Write intent, not just specs; Hold the vision while letting the team own solutions
**Avoid:** Directing by adding features; Deferring the core loop until "after the content is in"
**Examples:** Sid Meier frames a game as a series of interesting decisions.; Supergiant used Early Access on Hades to test iteratively with players.
