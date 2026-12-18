---
title: "Glossário PT → EN para buscar na documentação do Roblox"
roles:
  - miyazaki
  - indiano
vault_kind: curated
vault_status: "DRAFT r1"
vault_author: "Atena (unofficial, not Roblox content)"
---
# Glossário PT → EN (glossary Portuguese to English) — DRAFT r1

A busca do vault é lexical e não traduz: pergunte com os termos em inglês abaixo. This search is lexical; use the English terms.
Cada linha aponta a página espelhada que deve ser lida. Termos em inglês são nomes reais de API ou títulos de página.

| Português | English search terms | Ler / read |
|---|---|---|
| salvar dados do jogador, persistência, banco de dados | DataStore, DataStoreService, UpdateAsync, SetAsync, save player data, persistent data | [Data stores](../docs/cloud-services/data-stores/index.md), [DataStoreService](../docs/reference/engine/classes/DataStoreService.md) |
| limites e erros do DataStore | data store limits, error codes, throttling | [Error codes and limits](../docs/cloud-services/data-stores/error-codes-and-limits.md) |
| cliente e servidor, comunicação entre eles | client-server boundary, RemoteEvent, RemoteFunction, FireServer, OnServerEvent | [Remote events and callbacks](../docs/scripting/events/remote.md) |
| evento remoto, função remota | RemoteEvent, UnreliableRemoteEvent, RemoteFunction | [RemoteEvent](../docs/reference/engine/classes/RemoteEvent.md), [RemoteFunction](../docs/reference/engine/classes/RemoteFunction.md) |
| trapaça, hack, exploit, anti-cheat, segurança | cheat, exploit, exploiter, never trust the client, validate remote inputs, speed hack, security | [Security and cheat mitigation tactics](../docs/scripting/security/security-tactics.md) |
| validar entrada do cliente | validating remote inputs, context validation, type and structure validation | [Securing the client-server boundary](../docs/scripting/security/client-server-boundary.md) |
| detecção e punição no servidor | server-side detection, consequencing, heuristics | [Server-side detection](../docs/scripting/security/server-side-detection.md) |
| autoridade do servidor, predição no cliente | server authority, client-side prediction | [How Server Authority works (video captions)](../docs/videos/how-server-authority-works-on-roblox.md) |
| dono da rede, física, jogador controla peças | network ownership, physics exploits | [Network ownership](../docs/scripting/security/network-ownership.md) |
| onde colocar scripts, tipos de script, contexto de execução | script locations, RunContext, Script, LocalScript, ModuleScript, ServerScriptService, ReplicatedStorage | [Script types and locations](../docs/scripting/locations.md) |
| reutilizar código, módulo | ModuleScript, require | [Reuse code](../docs/scripting/module.md) |
| serviços do jogo | services, GetService | [Services](../docs/scripting/services.md) |
| atributos | attributes, SetAttribute, GetAttribute | [Attributes](../docs/scripting/attributes.md) |
| esperar, agendar, loop por frame | task.wait, task.spawn, task.defer, scheduler, Heartbeat, RunService | [Scheduler](../docs/scripting/scheduler.md), [RunService](../docs/reference/engine/classes/RunService.md) |
| paralelismo, threads | parallel Luau, Actor, multithreading | [Multithreading](../docs/scripting/multithreading.md) |
| tipagem, tipos em Luau | type checking, strict mode, --!strict | [Type checking](../docs/luau/type-checking.md) |
| metatabelas, herança | metatables, __index | [Metatables](../docs/luau/metatables.md) |
| anti-repique, evitar disparo repetido | debounce | [Debounce](../docs/scripting/debounce.md) |
| animação suave de propriedades | TweenService, TweenInfo, tween | [TweenService](../docs/reference/engine/classes/TweenService.md), [TweenInfo](../docs/reference/engine/datatypes/TweenInfo.md) |
| entrada do jogador, teclado, mouse | UserInputService, InputBegan, ContextActionService, Input Action System | [UserInputService](../docs/reference/engine/classes/UserInputService.md), [Input Action System (video)](../docs/videos/how-the-input-action-system-works-on-roblox.md) |
| teletransporte entre lugares | TeleportService, teleport | [TeleportService](../docs/reference/engine/classes/TeleportService.md) |
| caminho de NPC, navegação | PathfindingService, pathfinding, waypoints | [PathfindingService](../docs/reference/engine/classes/PathfindingService.md) |
| NPC guarda, máquina de estados | state machine, guard NPC | [Guard NPCs (video)](../docs/videos/how-to-make-guard-npcs-using-a-state-machine.md) |
| botão de interação no mundo | ProximityPrompt | [ProximityPrompt](../docs/reference/engine/classes/ProximityPrompt.md) |
| rotação e posição 3D | CFrame, Vector3, lookAt | [CFrame](../docs/reference/engine/datatypes/CFrame.md), [Vector3](../docs/reference/engine/datatypes/Vector3.md) |
| desempenho, otimização | performance optimization | [Performance optimization](../docs/performance-optimization/index.md) |
| diálogo de NPC | dialog system | [Dialog system (video)](../docs/videos/how-to-build-a-simple-dialog-system-on-roblox.md) |
