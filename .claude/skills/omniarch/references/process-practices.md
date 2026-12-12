# Development Roadmap
Phase-by-phase process from concept to post-launch, with gates and iteration loops.

## Development as Iteration `d-overview` (convention)
Development is a sequence of phases with gates, but every phase loops back when evidence says so. The roadmap is a funnel of decreasing uncertainty, not a straight line.

## Concept `d-concept`
Find a game worth making: an experience, a hook and an initial sense of feasibility.
**Goal:** Generate and select a concept with a clear player experience and a testable riskiest assumption.
**Answer:** What does the player do and feel?; Why would someone choose this over alternatives?; What is the riskiest assumption?; Can this team plausibly make it?
**Exit:** A concept the team is excited by, with an articulated experience and a prioritised risk list
**Pitfalls:** Choosing a setting instead of a game; Skipping risk identification; Evaluating ideas only by excitement

## Research `d-research`
Study the audience, the genre, comparable games, references and technical options before committing.
**Goal:** Ground the concept in evidence: audience expectations, competitor strengths, reference material and technical feasibility.
**Answer:** What do players of comparable games love and hate?; What conventions are expected?; What tech risks exist?; What references define tone?
**Exit:** Engine chosen; key risks either retired or scheduled for prototyping
**Pitfalls:** Research as procrastination; Copying competitors instead of learning from them

## Design Pillars `d-pillars`
Codify identity: fantasy, pillars and what the game is not, so later decisions are consistent.
**Goal:** Agree the core fantasy and 3-5 pillars with explicit inclusion and exclusion examples.
**Answer:** Does each pillar rule something out?; Can every discipline apply them?; What does success feel like?
**Exit:** Concept greenlight: pillars signed off by leadership
**Pitfalls:** Generic pillars; Pillars no one references afterwards

## Core Loop `d-coreloop`
Design the loops at every time scale and the verbs that drive them, before building content.
**Goal:** Define moment-to-moment, short, session and long-term loops, with verbs, rewards and how loops feed each other.
**Answer:** What does the player do every 10 seconds, every 5 minutes, every session?; Why go around again?; Where do rewards get spent?
**Exit:** Loop diagram agreed and a prototype plan targeting the innermost loop
**Pitfalls:** Designing long-term progression before the moment-to-moment loop is fun

## Prototyping `d-proto`
Build cheap, throwaway versions to find the fun and retire risks, one question per prototype.
**Goal:** Prove the core loop is fun and the riskiest mechanics work.
**Answer:** Is the innermost loop fun with placeholder art?; Do players understand the core mechanic?; Does the hook land?
**Exit:** The core loop is fun in a greybox for at least 15-30 minutes with fresh players
**Pitfalls:** Polishing prototypes; Testing too many questions at once; Keeping prototype code by default
**Loop back:** If not fun, return to Core Loop; if fun is found elsewhere, revise Pillars.

## System Design `d-sysdesign`
Specify each system's rules, variables, dependencies and data, informed by prototypes.
**Goal:** Turn proven mechanics into complete system specifications with dependencies mapped.
**Answer:** What does each system consume and produce?; What are its tunable variables?; What depends on it?
**Exit:** Specs for all slice systems reviewed; dependency map agreed
**Pitfalls:** Over-specifying untested systems; Specs nobody reads

## Vertical Slice `d-vslice`
Build a small portion of the game at final quality to prove the full experience and measure production costs.
**Goal:** Prove the game's quality bar, pipeline and costs with a polished 10-30 minute section.
**Answer:** Does the slice deliver the fantasy?; What does each content unit cost?; Is the pipeline ready?
**Exit:** Production greenlight: slice meets the bar and costs fit the budget
**Pitfalls:** Slices that are not representative; Hiding real costs; Crunching the slice
**Loop back:** If the slice exposes gaps, return to System Design; if feel is weak, return to Prototyping.

## Production `d-production`
Scale the team and build all systems to the plan in milestone increments, protecting the core proven in pre-production.
**Goal:** Implement every planned system to slice quality, in dependency order, while keeping the game playable end to end at each milestone.
**Answer:** Are milestones landing with the planned scope?; Which systems are behind and what depends on them?; Is the core loop still fun as systems are added?; What would we cut first today?
**Exit:** All systems implemented and integrated in at least greybox form across the game
**Pitfalls:** Scope creep from new ideas mid-production; Building systems in parallel that depend on each other; Losing the playable build for weeks
**Loop back:** New mechanics loop back to Prototyping before entering production.

## Content Creation `d-content`
Build regions, encounters, quests, items and dialogue at throughput rates measured in the slice, using stable systems and kits.
**Goal:** Produce all planned content to the slice's quality bar, within the measured unit costs.
**Answer:** Is throughput matching the plan?; Which content type is most over budget?; Which content is weakest in playtests?; Is optional content connected to systems?
**Exit:** All content in at least first-pass quality; critical path final
**Pitfalls:** Building content on unstable systems (rework); Hero-polishing early content while late content starves; Disconnected optional content
**Loop back:** Playtest findings in Testing loop back here for content fixes.

## Integration `d-integration`
Connect all systems and content into one coherent, playable-from-start-to-finish build and fix the seams.
**Goal:** Reach alpha: feature complete, all content present (some placeholder), playable start to finish.
**Answer:** Do systems interact as designed across all content?; Can a player finish the game?; Where do save, quest or progression states break?
**Exit:** Alpha: feature complete, start-to-finish playable, no blocking bugs on the critical path
**Pitfalls:** Integrating everything at the end (big-bang integration); Saves breaking when systems change; Untested cross-system interactions

## Testing `d-testing`
Systematically find and fix bugs, usability problems and experience issues, from automated checks to external playtests.
**Goal:** Stabilise the game and confirm players understand and enjoy it as intended.
**Answer:** What breaks and how often?; Where do players get confused, stuck or bored?; Does the first hour work for new players?; Are accessibility features working?
**Exit:** No critical or high-severity bugs; key usability issues resolved
**Pitfalls:** Treating QA as a phase at the end instead of continuous; Ignoring usability findings because "it's working as designed"
**Loop back:** Playtest findings loop back to Content Creation for fixes.

## Balancing `d-balance`
Tune difficulty, economy, progression and pacing against targets using spreadsheets, telemetry and playtests.
**Goal:** Hit target curves: time-to-level, time-to-kill, currency balance, difficulty and reward frequency.
**Answer:** Do players level at the intended pace?; Is any build or item dominant?; Do players hoard or run dry?; Where are difficulty spikes?
**Exit:** Key metrics within target ranges for target audience cohorts
**Pitfalls:** Balancing by feel only; Changing root values late; Balancing only for expert testers
**Loop back:** If balance requires a rule change, loop back to System Design.

## Polish `d-polish`
Raise perceived quality through feel, feedback, presentation and the hundreds of small details players notice subconsciously.
**Goal:** Elevate feel, readability, audio-visual feedback, UI and transitions to the quality bar; remove friction.
**Answer:** What do players touch most often?; What feels rough or unclear?; Where does presentation break immersion?
**Exit:** Beta to gold: quality bar met, performance stable, certification passed
**Pitfalls:** No time reserved for polish; Polishing rarely seen content first

## Launch `d-launch`
Ship: certification, release builds, store presence, day-one support and monitoring.
**Goal:** Release a stable build on all target platforms with readiness to respond quickly.
**Answer:** Has certification passed?; Are crash reporting and telemetry live?; Is the hotfix pipeline tested?
**Exit:** Released and stable
**Pitfalls:** Untested patch pipeline; No crash reporting; Unrealistic dates forcing crunch
**Loop back:** Launch issues feed straight into post-launch patches.

## Post-launch `d-post`
Support, patch, balance and extend based on telemetry and community feedback; run a postmortem.
**Goal:** Fix issues, improve balance and quality of life, and decide on additional content.
**Answer:** What issues affect the most players?; Where do players drop off?; What do players ask for?
**Exit:** Support plan completed; postmortem written
**Pitfalls:** Ignoring telemetry; Neglecting community communication
**Loop back:** Telemetry loops back to Balancing for patches.

# Industry Practices
Documents, prototyping, testing, telemetry, balancing and scope methods used by professional teams.

## Game Design Documents `m-gdd` (convention)
Living, layered documentation: a one-pager for vision, a GDD wiki for systems, feature specs for implementation.
**Why:** Documents align a team that cannot all be in every conversation, record decisions and reasons, and onboard new people.
**Parts:** One-pager (vision); Pillars and audience; Core loop diagrams; System pages; Content lists; Glossary; Decision log
**How:** Write for the reader who must make a decision. Lead with intent ("why"), then rules, then examples. Link instead of duplicating. Assign owners and review dates.
**Do:** Diagrams over paragraphs; Decision logs with reasons; Owner per page
**Avoid:** 300-page documents nobody reads; Specs that describe what was planned, not what was built
**Checklist:** One-pager exists and fits on one page; Pillars include "does not mean" lines; Every system page links to its dependencies; Glossary maintained; Decision log updated this milestone

## Mechanics Documentation `m-mechdoc` (convention)
Describing a mechanic precisely enough to implement and tune: intent, rules, variables, edge cases, feedback.
**Why:** Ambiguity in mechanics produces implementation guesswork, inconsistent feel and rework.
**Parts:** Intent and pillar; Player-facing description; Rules and states; Variables with defaults and ranges; Edge cases; Feedback (visual, audio, haptic); Telemetry hooks
**How:** Write the intent first, then the rules as states and transitions, then a variables table. Include frame timings for action mechanics.
**Do:** Variables table with ranges; State diagrams; Explicit edge cases
**Avoid:** Prose-only descriptions; Missing feedback specs
**Checklist:** Intent stated; All variables have defaults and ranges; States and transitions drawn; Edge cases listed; Feedback specified; Telemetry events named

## System Specifications `m-spec` (convention)
A system spec defines a whole system (economy, quests, AI) including data model, interfaces with other systems and tuning approach.
**Why:** Systems touch many disciplines; a spec is the contract between design, engineering, UI, audio and QA.
**Parts:** Purpose and pillars; Player experience goals; Rules; Data model; Inputs and outputs (events); Dependencies; UI/UX requirements; Audio/VFX requirements; Tuning plan; Test plan; Open questions
**How:** Co-write with the implementing engineer. Include the dependency map excerpt. Mark open questions explicitly.
**Do:** Inputs/outputs section; Open questions list; Engineer co-authorship
**Avoid:** Specs without data models; Specs not updated after implementation
**Checklist:** Dependencies listed both directions; Events named; Schemas reviewed by engineering; Tuning targets set; Test plan written

## Player Journey Mapping `m-journey` (convention)
Mapping the player's experience over time (actions, emotions, touchpoints, pain points) to design the arc deliberately.
**Why:** Designers see systems; players experience time.
**Parts:** Phases; Player goals per phase; Actions and systems introduced; Emotional curve; Pain points; Opportunities; Metrics (retention checkpoints)
**How:** Draft from the design, then overlay playtest observations and telemetry drop-off points. Revisit at each milestone.
**Do:** Overlay real data; Mark system introductions to avoid overload; Plan emotional contrast
**Avoid:** Maps based only on intent; Introducing five systems in one phase
**Checklist:** Every major system introduced in a specific phase; Emotional curve has contrast; Drop-off metrics defined per phase; Updated with playtest data

## Paper Prototyping `m-paper` (convention)
Testing rules, economies and flows with cards, dice and paper before code; minutes to change instead of days.
**Why:** Many design questions (is this choice interesting?
**Parts:** Question to answer; Components (cards, tokens, dice); Rules sheet; Facilitator role; Observation notes
**How:** Abstract away real-time elements; simulate the decision layer. Play many rounds quickly, change rules between rounds.
**Do:** One question per prototype; Fast rule changes; Observe without explaining
**Avoid:** Testing feel on paper (feel needs software); Over-producing components
**Checklist:** Single question defined; Rules fit on one page; At least 5 rounds played; Dominant strategies noted; Decision logged

## Greyboxing `m-greybox` (convention)
Building levels from simple untextured shapes to test layout, metrics, pacing and flow before art.
**Why:** Layout problems are cheap to fix in greybox and very expensive after art.
**Parts:** Metrics kit (standard sizes); Placeholder materials with meaning (colour-coded); Gameplay objects; Lighting for guidance; Playtest notes
**How:** Build from metrics; colour-code (red hazard, yellow interactable); playtest; iterate; lock layout; hand off to art with notes on sightlines and landmarks that must be preserved.
**Do:** Metrics-based kits; Colour-coded meaning; Layout lock before art
**Avoid:** Greybox so rough it cannot be read; Art pass that breaks sightlines
**Checklist:** Built from metrics kit; Critical path readable without art; Playtested by someone new; Layout locked; Art notes written

## Vertical Slices `m-vslice` (convention)
A short section built to final quality across every discipline to prove the experience and measure real costs.
**Why:** It proves that the game can be as good as promised and gives real production costs for scheduling.
**Parts:** Representative section (not the opening); Final-quality art, audio, UI; Core loop and key systems; Cost tracking per unit; Postmortem
**How:** Pick a representative mid-game section. Track hours per asset type. Review with fresh players. Use measured costs to plan production.
**Do:** Representative content; Honest cost tracking; External playtests
**Avoid:** Faking systems with scripts; Crunching it; Slicing the tutorial, which is atypical
**Checklist:** Representative of mid-game; Cost per unit measured; External playtest done; Postmortem written; Production plan updated with real costs

## Playtesting `m-playtest` (convention)
Watching real players play to learn what they actually experience; the most important feedback loop in game development.
**Why:** Designers cannot unsee their own knowledge.
**Parts:** Research questions; Recruitment (target audience); Session script; Observation protocol; Questionnaires (pre, post); Analysis and prioritisation; RITE (fix between sessions)
**How:** Define questions; recruit target players; observe silently; ask open questions after; triage findings by frequency and severity. Microsoft's RITE method fixes issues between sessions to verify fixes quickly.
**Do:** Observe behaviour over opinions; Recruit outside the team; Test early and often; Separate findings from solutions
**Avoid:** Leading questions; Only testing with friends and developers; Arguing with testers
**Checklist:** Research questions written; Target players recruited; Observers briefed not to help; Findings ranked by severity x frequency; Fixes verified next session

## Telemetry & Analytics `m-telemetry` (convention)
Recording gameplay events to measure what players actually do at scale: deaths, paths, times, choices, drop-off.
**Why:** Playtests show why; telemetry shows how much and how often.
**Parts:** Event taxonomy; Context fields (level, position, build version); Pipeline and storage; Dashboards (funnels, heatmaps); Privacy and consent
**How:** Define questions before events. Log state changes, not every frame. Version events. Combine with qualitative tests. Respect privacy laws and disclose collection.
**Do:** Questions first; Small stable event set; Heatmaps of deaths and paths; Build version on every event
**Avoid:** Logging everything without questions; Optimising engagement metrics at the cost of player wellbeing
**Checklist:** Questions mapped to events; Privacy reviewed; Dashboards for top 5 questions; Build version tagged

## Difficulty Balancing `m-diffbal` (convention)
Tuning challenge with explicit targets: time-to-kill, damage taken, deaths per encounter, and the intended difficulty curve.
**Why:** Difficulty is felt through many interacting numbers; without targets, tuning becomes opinion battles.
**Parts:** Target metrics (TTK, hits to die, deaths per boss attempt); Player power model by stage; Enemy scaling formulas; Difficulty modes; Cohorts (novice, core, expert)
**How:** Model expected player power per region; set TTK targets per archetype (e.g., basic enemies 3-5 hits); derive enemy HP; verify with telemetry; adjust behaviour before stats.
**Do:** Targets per archetype; Separate behaviour and stat tuning; Test with novices and experts
**Avoid:** Tuning only for the dev team's skill; HP inflation as the main lever
**Checklist:** Targets documented; Player power model updated; Telemetry compared to targets; Novice cohort tested

## Economy Balancing `m-econbal` (recommendation)
Modelling currency and resource flows (faucets, sinks, conversion rates) to keep value meaningful from start to end.
**Why:** Inflation or starvation destroys reward value and decision-making; economies are hard to fix after launch.
**Parts:** Faucet inventory; Sink inventory; Income per hour by stage; Spending per hour by stage; Price curves; Stockpile telemetry
**How:** Build a spreadsheet: expected income per region vs planned spending. Target players being able to afford about 70-80% of what they want at each stage (so choices remain). Add scaling and prestige sinks for late game.
**Do:** Income vs spend projections; Scaling sinks; Watch median wallet over time
**Avoid:** Unchecked faucets late game; No sinks after main upgrades
**Checklist:** All faucets and sinks listed; Projection per region; Median wallet tracked; Late-game sinks present

## Feature Prioritization `m-prioritize` (convention)
Ranking features by value to the experience, cost and risk, using MoSCoW, Kano or value/effort matrices.
**Why:** Teams always have more ideas than capacity; prioritisation protects the core.
**Parts:** MoSCoW (Must, Should, Could, Won't); Kano (basic, performance, delight); Value vs effort matrix; Risk weighting; Dependency awareness
**How:** Score features by pillar contribution, player impact and cost. Must-haves are those without which the core fantasy fails. Re-prioritise each milestone.
**Do:** Tie priority to pillars; Revisit each milestone; Define cut order early
**Avoid:** Everything is a must; Prioritising by who argues loudest
**Checklist:** Every feature has MoSCoW; Cut order defined; Reviewed this milestone

## Scope Management `m-scope` (convention)
Controlling scope continuously: measuring throughput, tracking estimates against actuals, and cutting early and deliberately.
**Why:** Scope creep is the most common cause of crunch and failure.
**Parts:** Estimates with confidence; Throughput tracking; Change control; Buffers (20-30%); Planned cut lines
**How:** Estimate from slice costs; track actuals weekly; any addition requires a removal; cut at milestones, not at the end.
**Do:** Additions require removals; Buffers; Cut early
**Avoid:** Adding without removing; Cutting only at the end
**Checklist:** Throughput tracked; Buffer remains; Change requests logged; Cut lines reviewed

## Agile & Iterative Development `m-agile` (convention)
Short iterations, working builds, and regular reflection, adapted for games' creative uncertainty.
**Why:** Games discover their design through iteration; agile methods keep the build playable and decisions evidence-based.
**Parts:** Backlog; Sprints (1-3 weeks); Playable build every sprint; Reviews with playtests; Retrospectives; Milestone planning
**How:** Use Kanban in pre-production (flow of experiments) and Scrum-like sprints in production. Review the game, not the task list.
**Do:** Playable build always; Reviews that play the game; Honest retrospectives
**Avoid:** Agile rituals without playable builds; Sprints full of tasks that do not touch the player experience
**Checklist:** Build playable at sprint end; Review includes play; Retro actions tracked

## Technical Architecture Planning `m-techarch` (convention)
Planning engine choice, system boundaries, data flow and tooling before production so content can scale.
**Why:** Architecture mistakes are expensive to fix after content depends on them.
**Parts:** Engine and platform choices; Architecture layers; Data and save models; Tooling plan; Performance budgets; Technical risks and spikes
**How:** Write the TDD in pre-production; spike risky tech; lock core architecture at production greenlight.
**Do:** Spikes for risks; Budgets early; Save system early
**Avoid:** No TDD; Save system last
**Checklist:** Engine chosen with spike; Save schema drafted; Budgets set; Tooling plan approved

## QA Methodologies `m-qa` (convention)
Systematic quality assurance: functional, regression, compatibility, exploratory and certification testing.
**Why:** Bugs harm trust, reviews and sales; systematic QA catches what ad-hoc play misses.
**Parts:** Test plans; Bug reporting standards; Severity and priority; Regression suites; Exploratory testing; Compatibility testing; Certification testing
**How:** Integrate QA from pre-production; standardise bug reports (steps, expected, actual, build, attachments); automate regressions where possible.
**Do:** Clear bug standards; Early QA involvement; Automation for regressions
**Avoid:** QA only at the end; Vague bug reports
**Checklist:** Bug template used; Severity rules agreed; Regression suite runs per build; Cert checklist tracked
**Feeds:** `h-cert`

## Postmortems & Retrospectives `m-postmortem` (convention)
Structured reflection on what went right and wrong, at milestones and after ship, to improve the next cycle.
**Why:** Teams repeat mistakes without explicit reflection.
**Parts:** What went right; What went wrong; Root causes; Action items; Owners
**How:** Blameless format; focus on systems and decisions; assign actions.
**Do:** Blameless; Actionable
**Avoid:** Blame; No follow-up
**Checklist:** Blameless framing; Root causes identified; Actions assigned
