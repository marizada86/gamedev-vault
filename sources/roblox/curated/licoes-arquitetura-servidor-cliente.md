---
title: "Lessons: server-authoritative architecture for a small action game"
tags:
  - roblox
  - roblox/lessons
roles:
  - miyazaki
  - indiano
vault_kind: curated
vault_status: "DRAFT r1"
vault_author: "Atena (unofficial, not Roblox content)"
---
# Lessons: server-authoritative architecture for a small action game — DRAFT r1

**Origin.** Design and implementation notes from one local Roblox project (a solo survivor-style slice), 2026. Private evidence.
Each point says whether it was **implemented and tested in Studio** or is only a **proposal**. Roblox's documentation wins where it
differs; the linked pages are the sources of the underlying rules.

## Implemented in the project (27 Studio QA checks passed; this is not a security audit)

1. **The client asks, the server decides.** Damage, XP, rewards, upgrade offers and run completion are computed on the server.
   The client sends intent (move, use ability, pick offer number) and the server validates state, range, frequency and that the
   offer is currently eligible. See [Securing the client-server boundary](../docs/scripting/security/client-server-boundary.md) and
   [Map: client, server and security](mapa-cliente-servidor-e-seguranca.md).
2. **One entry script per side, logic in modules.** The server entry script starts modules for the session (rules and
   lifecycle), enemy behaviors, map building and player profiles (saved data); the client entry script starts modules for HUD,
   presentation of snapshots, the pause menu, language and mouse/touch controls. This matches the recommendation in
   [Script types and locations](../docs/scripting/locations.md) (one entry point per side, code in ModuleScripts).
3. **Shared config carries contracts, not authority.** A shared module describes values and shapes; it does not give the client
   control over damage or rewards.
4. **A single request channel from client to server.** The client sends an intent with a payload; the server handler validates it
   before acting. The server also handles `Players.PlayerRemoving` to clean up the player's session.
5. **Pause lives on the server.** The menu pauses the run on the server (clock, enemies, projectiles stop).
6. **Test the negative cases**, not only the happy path: repeated ability use, invalid target, forged damage or XP, expired or
   duplicated offer, duplicate damage in one resolution, disconnect, retry during end-of-round, simultaneous win and death.
   The project kept these as named checks.

## Proposals that were not run (treat as hypotheses)

- One participant per session first; retry does a full cleanup; co-op later, because it needs new rules for pause, choices and loot
  (not just a higher player cap). Written as a plan; the project shipped solo only.
- Do not port a very large single script (the source game had one of about 4,000 lines) as one Luau script; split by responsibility.
- Avoid a full `Humanoid` and pathfinding per enemy for a large horde without a baseline; measure a simpler representation updated
  in batches first. Add pooling, spatial grids or a separate visual representation only if measurement shows a need.
- Do not rely on streaming to solve an expensive simulation; streaming loads and unloads instances, it does not reduce simulation cost.
  See [Improve performance](../docs/performance-optimization/improve.md).
- Start with a low enemy cap (the plan suggested 30) and raise it only after evidence; measure 30, 60 and 120 as separate scenarios.
  Later builds of the project used a cap of 60.
  Method in [measuring performance](licoes-medicao-de-desempenho.md).

## Limits

One game, one author. "Tests passed" means those checks passed in Studio; it is not proof against a determined exploiter, and the
project did not claim it was. Subjective qualities (feel, difficulty, fun) were judged by the owner after playing.
