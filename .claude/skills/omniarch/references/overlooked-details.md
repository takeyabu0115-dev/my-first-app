# Overlooked Details
Small, invisible systems with outsized influence on perceived quality.

## Input Buffering, Coyote Time & Forgiveness `h-input` (convention)
Invisible leniency that makes controls feel responsive: buffered inputs, grace windows and player-favouring hitboxes.
**Why:** Human timing is imprecise; strict rules feel unfair even when technically correct.
**Parts:** Input buffer (commonly 4-8 frames); Coyote time (around 0.1 s); Generous player attack hitboxes, smaller player hurtboxes; Corner correction and ledge assists; Cancel windows
**How:** Buffer attack, dodge and interact. Make player hurtboxes smaller than sprites. Log where players "almost" succeeded to tune windows.
**Do:** Buffer the most frequent actions; Favour the player in close calls; Tune with playtest data
**Avoid:** Frame-perfect requirements without design intent; Enemy-favouring hitboxes
**Examples:** Celeste's developer publicly described its coyote time and jump buffering as key to its feel.
**Needs:** `g-movement`
**Feeds:** `g-movement`

## Input Latency & Frame Pacing `h-latency` (convention)
The delay between input and visible response, and how evenly frames are delivered; felt before it is noticed.
**Why:** High or inconsistent latency makes controls feel mushy and reduces precision; uneven pacing reads as stutter even at high average frame rates.
**Parts:** Polling rate; Simulation step; Render queue depth; V-sync and buffering; Display processing
**How:** Measure with high-speed camera or latency tools; reduce queued frames; offer low-latency modes; keep frame times steady rather than chasing peak fps.
**Do:** Measure end to end; Steady frame times; Low-latency options
**Avoid:** Triple buffering by default in action games; Ignoring 1% low frame times
**Examples:** Fighting game communities routinely measure input latency across versions and platforms.
**Needs:** `t-perf`

## Pause, Interruptibility & Session Respect `h-pause` (convention)
Respecting players' time: pause anywhere, skip anything seen, save on quit, resume instantly.
**Why:** Players are interrupted constantly; games that punish interruption lose sessions and goodwill.
**Parts:** Pause anywhere (single-player); Skip and fast-forward for seen content; Save on quit; Quick resume; Session-length design (natural stopping points)
**How:** Audit every non-interactive sequence for pause and skip. Provide natural stopping points every 20-40 minutes for typical sessions.
**Do:** Pause and skip everywhere; Clear stopping points
**Avoid:** Unpausable cutscenes; Progress lost on quit
**Examples:** Handheld-first games commonly support instant suspend and resume.
**Needs:** `s-save`

## Loading, Streaming & Time-to-Fun `h-loading` (convention)
How fast players get from boot to play, and how loading is hidden during play.
**Why:** Every second before play loses some players, especially on return visits.
**Parts:** Boot sequence length; Continue-first main menu; Region streaming; Loading screen content (tips, lore); Shader compilation strategy
**How:** Put Continue first, skippable logos, stream adjacent regions, precompile shaders during first boot with progress feedback.
**Do:** Continue button as default focus; Streaming hidden behind transitions; Measure boot-to-control time
**Avoid:** Long unskippable logos; Stutter from runtime shader compilation
**Examples:** Many games hide loads behind narrow passages or elevator rides.
**Needs:** `t-perf`

## Text, Fonts & Readability `h-text` (convention)
Text size, contrast, line length and pacing determine whether players actually read your story and UI.
**Why:** Unreadable text excludes players with low vision or on handheld screens, and buries information players need.
**Parts:** Minimum font size at target resolution; Contrast and backgrounds; Line length (short lines read faster); Text speed and instant-complete; Scalable text option; Font coverage for localization
**How:** Test on the smallest target screen at typical distance; offer text scaling; provide backgrounds behind subtitles; keep lines short.
**Do:** Scalable text; High contrast; Instant text option
**Avoid:** Thin fonts on busy backgrounds; Tiny tooltips
**Examples:** Accessibility guidelines recommend scalable text and subtitle backgrounds.
**Needs:** `s-ui`

## Localization & Internationalization `h-local` (convention)
Preparing text, UI and content for other languages and cultures from day one.
**Why:** Localization expands the audience significantly; retrofitting hard-coded strings and fixed layouts is expensive.
**Parts:** String IDs and tables; Variables in strings; Plural/gender handling; Font glyph coverage; Text expansion (German, Russian often longer); Cultural review; Pseudo-localization
**How:** Externalise every string from the first prototype. Run pseudo-localization (expanded, accented strings) to find truncation. Give translators context and screenshots.
**Do:** No hard-coded strings; Layouts that grow; Context for translators
**Avoid:** Concatenated sentences; Text baked into images
**Examples:** Pseudo-localization is a standard technique to catch layout issues before translation.
**Needs:** `t-data`

## Readability & Visual Language `h-telegraph` (convention)
Consistent silhouettes, colours and shapes so players instantly read threats, interactables and rewards.
**Why:** Fair challenge requires instant reading.
**Parts:** Silhouette distinctness; Colour language (danger, interactable, collectible); Shape language (round friendly, spiky hostile); Telegraph conventions; Foreground vs background value contrast
**How:** Write a one-page visual language guide. Test screens in greyscale and at small size. Reserve your accent colour for gameplay-critical signals.
**Do:** Greyscale tests; Reserved signal colours; Distinct silhouettes
**Avoid:** Decoration that resembles interactables; Effects obscuring telegraphs
**Examples:** Hades keeps enemy telegraphs readable amid intense effects through consistent colour and shape cues.
**Needs:** `f-direction`

## Failure States & Death Design `h-death` (expert view)
What happens when players fail, and how failure teaches and motivates rather than only punishing.
**Why:** Jesper Juul argues failure is central to why games matter: it creates the stakes that make success meaningful.
**Parts:** Penalty severity; Clarity of cause; Retry distance and speed; Recoverable losses; Narrative framing of failure
**How:** Make the cause visible, make retry fast, make losses recoverable, and where possible give failure narrative or progression value.
**Do:** Clear cause; Fast retry; Failure that teaches
**Avoid:** Long run-backs plus heavy penalties; Unclear deaths
**Examples:** Hades turns every death into story and upgrades.; Dark Souls' recoverable soul drop creates tension rather than pure loss.
**Needs:** `s-checkpoint`
**Feeds:** `s-checkpoint`

## The First Hour (FTUE) `h-firsthour` (convention)
The first-time user experience decides retention: hook fast, teach in play, prove the fantasy, promise more.
**Why:** Many players decide whether to continue within the first session; platform refund windows sharpen this.
**Parts:** Time to first control; Hook moment; Teaching sequence; Proof of fantasy; Tease of depth; Session-end hook
**How:** Measure time to first input and first proof moment in playtests. Cut anything that delays them. End the first session with a clear goal and a mystery.
**Do:** Control within a minute; Proof moment early; Clear next goal at session end
**Avoid:** Long intros; Teaching every system before letting players play
**Examples:** Doom (2016) gives the player a gun and enemies within moments of starting.
**Needs:** `s-tutorial`

## Re-entry & Recaps `h-recap` (convention)
Helping returning players remember what they were doing and why it mattered.
**Why:** Most players play in sessions days apart; confusion on return is a major cause of abandonment in long games.
**Parts:** Load-screen recap; Journal summaries; Current goal highlight; Control refreshers after long absence; Map pins
**How:** Generate a short recap from quest state and last events on load. Show the tracked goal immediately.
**Do:** Auto recaps; Visible current goal
**Avoid:** No context after a break; Requiring players to remember obscure goals
**Examples:** Episodic and long-form games often show "previously" recaps on load.
**Needs:** `s-quests`

## Haptics & Rumble `h-haptics` (convention)
Controller vibration as a feedback and information channel.
**Why:** Haptics add impact and can carry information (low health heartbeat, directional threat) through a channel that does not compete with sight.
**Parts:** Impact patterns; Warning patterns; Ambient textures; Intensity settings; Accessibility uses (sound substitutes)
**How:** Design a small vocabulary of patterns; scale with importance; always provide intensity settings and off.
**Do:** Distinct, meaningful patterns; Settings
**Avoid:** Constant rumble that numbs; No off switch
**Examples:** PlayStation 5 titles use DualSense haptics for surfaces and weapon resistance.
**Needs:** `g-combat-feedback`

## Platform Certification & Ratings `h-cert` (convention)
Platform technical requirements and age ratings that must be met to ship; plan them, do not discover them.
**Why:** Failing certification delays launch and costs resubmission time.
**Parts:** Platform requirement checklists; Save and account handling; Terminology rules; Rating questionnaires; Submission timeline
**How:** Read requirements in pre-production; build compliant save and account flows early; schedule pre-cert passes.
**Do:** Early compliance; Pre-cert testing passes
**Avoid:** Discovering requirements in the final month
**Examples:** Teams commonly schedule several weeks for certification and resubmission in launch plans.
**Needs:** `m-qa`

## Exploits & Sequence Breaks `h-exploits` (convention)
Unintended strategies: decide which ones to embrace, which to fix, and which reveal a deeper design problem.
**Why:** Some exploits delight players and speedrunners; others collapse the economy or difficulty and make the intended experience pointless.
**Parts:** Detection (telemetry outliers, community reports); Triage: harmless, economy-breaking, progression-breaking; Fix or embrace; Root-cause analysis
**How:** Watch telemetry for outlier income or speed. Fix economy exploits quickly; consider embracing movement tech. Ask what need the exploit serves; it may reveal friction.
**Do:** Embrace harmless creativity; Fix infinite money loops fast; Learn from why players exploit
**Avoid:** Patching beloved tech without reason; Ignoring economy exploits
**Examples:** Speedrunning communities celebrate sequence breaks that developers sometimes deliberately preserve.
**Needs:** `g-emergent`

## Softlocks & Recovery `h-softlock` (convention)
States where progress becomes impossible without reloading; prevent by design and validate by tooling.
**Why:** They destroy trust and can invalidate dozens of hours of play.
**Parts:** Key items unsellable and undroppable; Gate validation (always reachable); Quest state guards; Recovery fallbacks (respawn key items); Automated graph checks
**How:** Make critical items non-losable; run reachability checks on the world and quest graph for every ordering; add recovery logic (lost key reappears at origin).
**Do:** Graph validation in CI; Recovery fallbacks
**Avoid:** Sellable key items; One-way drops with no exit
**Examples:** Many RPGs mark quest items as unsellable precisely to prevent softlocks.
**Needs:** `t-state`

## Naming, Icons & Terminology `h-naming` (convention)
Consistent names and icons for systems so players build accurate mental models.
**Why:** If "Ember", "Light" and "Fuel" all mean the same thing in different screens, players assume they are different systems.
**Parts:** Glossary; Icon set with one meaning each; Colour mapping; Style rules for capitalisation; Review step in content pipeline
**How:** Maintain a glossary owned by UX; lint strings for banned synonyms; pair each term with one icon.
**Do:** One term, one icon; Glossary reviews
**Avoid:** Synonyms for the same resource; Icons reused for different meanings
**Examples:** Large teams keep terminology databases to keep UI and dialogue consistent.
**Needs:** `s-ui`
