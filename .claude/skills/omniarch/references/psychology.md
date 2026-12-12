# Player Psychology
Why players care: motivation, curiosity, reward, mastery, attachment, and the ethics of engagement.

## Intrinsic vs Extrinsic Motivation `ps-motivation` (research)
Intrinsic motivation comes from the activity itself; extrinsic from separable outcomes. Rewards can support or undermine the former.
**Mechanism:** Intrinsically motivated behaviour is done for its inherent satisfaction. A meta-analysis by Deci, Koestner and Ryan (1999) found that expected, tangible rewards contingent on doing a task tend to reduce free-choice intrinsic motivation (the overjustification effect), while informational positive feedback tends to increase it.
**In play:** Make the core activity enjoyable on its own, then use rewards that inform ("you mastered this") or enable new play rather than rewards that feel like payment. Avoid putting extrinsic counters on activities players already love (kill 500 wolves).
**Responsible:** Audit reward schedules for activities that are fun by themselves; avoid converting play into work through daily chores and streak penalties.
**Levers:** p-rewards s-achieve g-coreloop

## Self-Determination Theory `ps-sdt` (research)
People are most engaged when three basic needs are satisfied: autonomy, competence and relatedness.
**Mechanism:** Ryan and Deci's SDT proposes universal psychological needs whose satisfaction supports intrinsic motivation and wellbeing. Ryan, Rigby and Przybylski (2006) found that perceived autonomy and competence in games predicted enjoyment and future play; the PENS model operationalises these needs for games.
**In play:** Autonomy: meaningful choices, multiple approaches, self-set goals. Competence: clear feedback, optimal challenge, visible growth. Relatedness: characters who respond to you, companions, community.
**Responsible:** Use SDT as a diagnostic in playtests: where do players feel controlled, incompetent or alone?
**Levers:** x-agency x-mastery w-npc

### Autonomy `ps-autonomy` (research)
The need to feel volitional: acting from one's own choices rather than being controlled.
**Mechanism:** Perceived autonomy depends on meaningful options and on how choices are framed. Controlling language and forced paths reduce it even if options exist.
**In play:** Offer multiple valid routes, build choices, side content order, and self-directed goals. Frame instructions as invitations. Avoid punishing experimentation (allow respec).
**Patterns:** Patterns: semi-open region order; multiple solutions to obstacles; respec; optional content players can ignore without penalty; invitations rather than commands in dialogue ("You could try the Foundry" vs "Go to the Foundry").
**Misuse:** Hundreds of unstructured options (choice overload); Punishing experimentation; Forced detours framed as freedom
**Responsible:** Autonomy is not infinite choice; too many unstructured options overwhelm. Curate meaningful choices.
**Levers:** x-agency n-choice p-skilltree w-structure

### Competence `ps-competence` (research)
The need to feel effective and growing in skill.
**Mechanism:** Competence is satisfied by optimal challenge and positive informational feedback. In games, perceived competence strongly predicts enjoyment.
**In play:** Clear feedback on success, readable failures, gradual difficulty, visible growth (new abilities, beating once-hard enemies easily).
**Patterns:** Implementation patterns: (1) a "revisit" moment where an early enemy type returns and the player now dispatches it easily; (2) damage numbers or stagger feedback that make improvement visible; (3) boss attempt history so players see progress between attempts; (4) skill-check encounters placed right after the tool that solves them is learned.
**Misuse:** Hidden dynamic difficulty that players discover, which retroactively cheapens their wins; Feedback that only signals failure; Power growth so steep that skill becomes irrelevant
**Responsible:** Competence must be earned honestly; fake difficulty (hidden rubber-banding discovered by players) undermines it.
**Levers:** x-mastery p-character p-difficulty g-combat-feedback

### Relatedness `ps-relatedness` (research)
The need to feel connected to others and to matter to them.
**Mechanism:** Relatedness can be satisfied by other players and by non-player characters who respond to the player.
**In play:** Companions with reactive dialogue, NPCs who remember the player, communities, cooperative play, asynchronous messages.
**Patterns:** Patterns: companions comment on the player's choices and recent events; NPCs greet the player by deeds; small reciprocal favours (the smith saves you an item); shared hardship scenes; epilogues that acknowledge relationships. Keep lines short and frequent rather than rare and long.
**Misuse:** Characters who only talk about quests; Guilt mechanics (pets that die if you do not log in); Relationships reduced to gift-spam meters
**Responsible:** Avoid manufacturing parasocial dependency or guilt (characters begging players to return).
**Levers:** w-npc n-arcs n-dialogue

## Flow Theory `ps-flow` (research)
A state of deep absorption when challenge matches skill, goals are clear and feedback is immediate.
**Mechanism:** Csikszentmihalyi described flow as optimal experience characterised by concentration, loss of self-consciousness, altered time perception and intrinsic reward. It requires a balance between perceived challenge and skill; anxiety above, boredom below.
**In play:** Clear proximate goals, tight feedback loops, difficulty that tracks skill growth, minimal interruptions.
**Patterns:** Patterns: sawtooth difficulty, short feedback loops (hit, reward, next), optional challenge modifiers, assist options, and removal of interruptions in combat and traversal. Measure deaths per encounter and session length to detect anxiety and boredom zones.
**Misuse:** Pop-up tutorials mid-combat; Difficulty spikes with no new tool; Long periods without goals
**Responsible:** Flow can extend sessions beyond intent; respect stopping points and avoid exploiting it with endless loops.
**Levers:** x-flow p-difficulty g-moment h-pause

## Curiosity Gaps `ps-curiosity` (research)
Curiosity arises when people notice a gap between what they know and what they want to know.
**Mechanism:** Loewenstein's information-gap theory: curiosity is triggered by awareness of a specific knowledge gap and increases as the gap narrows (people are most curious when close to the answer).
**In play:** Create visible unknowns (a locked door, a strange symbol, a distant tower), give partial information, and pay off reliably. Rewards that are information keep curiosity self-sustaining.
**Patterns:** Patterns: a visible landmark with no obvious route; partial lore fragments that reference each other; sounds from unseen places; locked doors with readable but unexplained symbols; a journal that records open questions. Answer small questions quickly to build trust, save big answers for late.
**Misuse:** Mysteries that are never resolved; Answers less interesting than the question; Over-signposting that removes the gap
**Responsible:** Pay off mysteries; repeated unresolved teases erode trust.
**Levers:** w-discovery n-lore x-curiosity s-secrets

## Variable Reward Schedules `ps-variable` (research)
Rewards delivered unpredictably produce persistent behaviour; powerful, and ethically sensitive.
**Mechanism:** Ferster and Skinner showed variable-ratio schedules produce high, steady response rates resistant to extinction. Reward prediction error research (Schultz et al., 1997) shows dopamine neurons respond to unexpected rewards.
**In play:** Loot drops, random encounters and crits add surprise. Combine with authored rewards and bad-luck protection so outcomes feel exciting but fair.
**Patterns:** Responsible patterns: authored milestone rewards for guaranteed progress; random rewards layered on top for surprise; pity counters (guarantee a rare within N tries); odds visible in UI; no real-money purchase of randomised rewards.
**Misuse:** Critical progression locked behind random drops; Near-miss presentation designed to encourage another pull; Undisclosed odds
**Responsible:** Avoid paid randomised rewards targeting compulsion; disclose odds; cap bad luck with pity timers.
**Levers:** p-loot t-random p-rewards

## Anticipation & Uncertainty `ps-anticipation` (research)
Expecting a possible reward is itself rewarding; uncertainty amplifies attention.
**Mechanism:** Reward prediction error theory: dopamine activity shifts to cues that predict reward, and unexpected outcomes generate learning signals. Moderate uncertainty heightens engagement.
**In play:** Show rewards before they are obtainable; build reveals (chest opening, boss intros); use uncertainty in outcomes that are recoverable.
**Patterns:** Patterns: show the locked door before the key; preview next skill node and its effect; let players see a boss arena from afar; stagger reward reveals (chest opening, item identification); put a visible goal on the horizon of every region.
**Misuse:** Every reward instant and unannounced (no build-up); Anticipation used to sell paid shortcuts
**Responsible:** Uncertainty should create excitement, not anxiety about loss of money or time.
**Levers:** x-anticipation p-gating p-loot

## Mastery & Skill Development `ps-mastery` (expert view)
Learning curves and skill atoms: players enjoy learning patterns, and fun fades when nothing is left to learn.
**Mechanism:** Koster frames fun as the pleasure of learning patterns. Dan Cook's skill atoms model loops of action, simulation, feedback and modelling that chain into skill chains.
**In play:** Introduce mechanics one at a time, combine them, then test mastery. Offer optional expert challenges.
**Patterns:** Patterns: teach a mechanic in isolation, then combine with another, then test under pressure; add optional "expert" variants of encounters; expose depth through advanced techniques (dodge cancels, light-flare stuns) players can discover; give post-fight performance feedback.
**Misuse:** Low skill ceiling so experts plateau quickly; Mastery locked behind opaque rules nobody can learn from play
**Responsible:** Provide accessible paths for players who want story over mastery.
**Levers:** x-mastery g-combat s-tutorial

## Ownership & Investment `ps-ownership` (research)
People value things more when they own them or built them (endowment and IKEA effects).
**Mechanism:** Kahneman, Knetsch and Thaler (1990) documented the endowment effect. Norton, Mochon and Ariely (2012) documented the IKEA effect: people value self-made products more.
**In play:** Customisation, building, naming, crafting and persistent changes to the world increase attachment.
**Patterns:** Patterns: let players name, customise, build or restore something persistent (a hub, a lantern, a companion's gear); show the history of their investment (a plaque, a changed skyline); make crafted items feel personal (maker's mark).
**Misuse:** Threatening loss of owned items to drive payment; Customisation with no persistence
**Responsible:** Do not weaponise ownership by threatening loss to drive payments.
**Levers:** x-attachment p-crafting

## Meaningful Choices `ps-choice` (expert view)
Choices matter when options are distinct, consequences are understood and trade-offs are real.
**Mechanism:** Sid Meier described games as a series of interesting decisions: no option is always best, the player has enough information, and outcomes matter.
**In play:** Build-defining skill picks, branching narrative, resource allocation, risk-reward routes.
**Patterns:** Checklist for an interesting decision: at least two viable options; trade-offs visible enough to reason about; consequences that persist; no dominant option across contexts; feedback after the choice. Apply to skills (exclusive capstones), resources (spend oil now or keep for the dungeon) and story (who to help).
**Misuse:** Choices with an obviously optimal answer; Choices whose consequences are invisible; Too many choices at once, causing paralysis
**Responsible:** Avoid fake choices; if consequences converge, acknowledge the choice in other ways.
**Levers:** n-choice p-skilltree g-risk

## Emotional Attachment `ps-attachment` (research)
Players form bonds with characters, creatures and places, especially those who respond to them over time.
**Mechanism:** Repeated positive interaction, shared adversity and responsiveness build attachment; parasocial relationships with media characters are well documented.
**In play:** Companions with arcs, pets, reactive NPCs, places that change because of the player.
**Patterns:** Patterns: time together (companions travel with you), vulnerability (they can be hurt, need help), reciprocity (they help you), growth (their arc changes because of you), memory (they recall shared events). Make loss rare and earned so it lands.
**Misuse:** Killing characters for shock without setup; Using attachment to guilt-trip players into returning
**Responsible:** Use attachment for meaningful drama, not guilt-driven retention.
**Levers:** x-attachment n-arcs w-npc

## Tension & Release `ps-tension` (research)
Arousal and relief cycles: moderate arousal sharpens engagement; sustained high arousal fatigues; relief after stress is itself rewarding.
**Mechanism:** The Yerkes-Dodson relationship describes performance improving with arousal up to a point, then declining. Relief following threat is experienced as pleasurable, which is why safe rooms feel so good after danger.
**In play:** Pacing curves, safe zones, music intensity layers, scarcity followed by abundance, boss build-up followed by quiet reward rooms.
**Responsible:** Give players control over intensity (assist modes, horror intensity settings) and never trap them in sustained high stress.
**Levers:** x-tension w-level-pacing w-events

## Narrative Investment `ps-narrative` (research)
Narrative transportation: being absorbed in a story increases emotional engagement and belief change.
**Mechanism:** Green and Brock (2000) defined transportation as immersion in narrative, associated with stronger emotional responses.
**In play:** Characters with goals, mysteries, stakes, and player participation in story.
**Patterns:** Patterns: an early personal hook (someone the player cares about is at stake); mysteries that pay off; characters with wants; player participation in key moments (the player acts rather than watches); consistent tone. Respect skippers with summaries.
**Misuse:** Opening lore dumps; Stakes stated but never felt mechanically; Breaking transportation with tone-deaf humour or UI interruptions
**Responsible:** Respect players who prefer to skip; keep optional depth optional.
**Levers:** n-main n-arcs n-ludo

## Social Motivation `ps-social` (research)
Cooperation, competition, recognition and shared experience as motivators, including asynchronous and parasocial forms.
**Mechanism:** Yee's empirical motivation research found social components (socialising, relationships, teamwork) distinct from achievement and immersion. Social comparison drives competition; shared experiences increase enjoyment.
**In play:** Co-op, leaderboards, asynchronous traces of other players (messages, ghosts), shareable moments, community challenges. In single-player games, social motivation is partly served by reactive characters.
**Responsible:** Avoid toxic comparison, social obligation pressure (friends needing you daily) and public shaming of performance.
**Levers:** w-npc s-achieve

## Goal Gradient & Completion `ps-goalgradient` (research)
Effort increases as people approach a goal; progress bars and near-complete sets pull players forward.
**Mechanism:** Kivetz, Urminsky and Zheng (2006) found people accelerate effort as they near a reward. Unfinished tasks may stay salient (Zeigarnik), though replication is mixed.
**In play:** Progress bars, collection counters, region completion percentages.
**Patterns:** Patterns: per-region completion counters; bundles of 4-6 items rather than 100; progress bars that start partially filled by prior actions (endowed progress); clear "one more" moments near completion.
**Misuse:** Enormous collections with no milestones; Near-complete sets designed to sell the last piece
**Responsible:** Avoid artificial near-completion that leads to paid shortcuts.
**Levers:** s-collect s-quests

## Loss Aversion & Risk Perception `ps-loss` (research)
Losses loom larger than equivalent gains, shaping how players react to penalties and risk.
**Mechanism:** Prospect theory (Kahneman and Tversky, 1979): losses weigh roughly twice as much as gains in many choices.
**In play:** Frame penalties carefully; recoverable losses create tension; heavy unrecoverable losses cause risk aversion.
**Patterns:** Patterns: make losses recoverable (corpse runs, echoes); frame penalties as delayed gains when possible ("bank your embers"); cap maximum loss; give players control over risk (carry more for more reward). Offer accessibility toggles for loss mechanics.
**Misuse:** Permanent loss of hours of progress without warning; Expiring items used to pressure purchases
**Responsible:** Avoid exploiting loss aversion through expiring paid items.
**Levers:** g-risk h-death

## Player Types & Motivation Models `ps-player-types` (research)
Models that describe what different players seek: Bartle's types, Quantic Foundry's motivations.
**Mechanism:** Bartle (1996) proposed achievers, explorers, socialisers and killers for MUDs. Yee's empirical work and Quantic Foundry's model identify clusters such as action, social, mastery, achievement, immersion and creativity.
**In play:** Use models to identify target motivations and to check whether content serves them.
**Patterns:** Use the model to check coverage: for each target motivation, list the content that serves it and its share of playtime. Recruit playtesters across motivation profiles. Avoid designing exclusively for the motivation the team shares.
**Misuse:** Treating types as fixed identities; Using Bartle's MUD-era types as a universal taxonomy without evidence for your genre
**Responsible:** Types are tendencies, not boxes; players shift motivations over time.
**Levers:** f-audience

## Ethical Engagement & Dark Patterns `ps-ethics` (research)
Using psychology to create value for players, not to extract time or money against their interests.
**Mechanism:** Zagal, Bjork and Lewis (2013) define dark patterns as designs a developer knowingly uses to create negative experiences for players against their interests, across temporal (grinding, playing by appointment), monetary (pay to skip, recurring fees disguised) and social (social pyramid schemes, impersonation) categories.
**In play:** Respect time (no appointment mechanics that punish absence), disclose odds, avoid pay-to-skip grind you created, avoid guilt-based retention, never hide the cost of choices.
**Responsible:** A practical test: would players still endorse this design if they fully understood how it works and why it is there?
**Levers:** p-loot p-rewards p-currency
