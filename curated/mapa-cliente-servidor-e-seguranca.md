---
title: "Map: client, server and security"
roles:
  - miyazaki
  - indiano
vault_kind: curated
vault_status: "DRAFT r1"
vault_author: "Atena (unofficial, not Roblox content)"
---
# Map: client, server and security (cheat, exploit, validate) — DRAFT r1

Mapa de leitura. Ler a página citada antes de decidir. Facts below were taken from the linked pages of the pinned snapshot.

## Principles (from the documentation)

- **Never trust the client.** The documentation states that an exploiter has complete control over their local state and network
  traffic, so client-side enforcement cannot be relied on; critical logic must be validated server-side or run only on the server.
  Source: [Security and cheat mitigation tactics](../docs/scripting/security/security-tactics.md).
- **The server is the source of truth**: receive input, validate it is possible and permissible, execute, replicate the result.
  Source: [Security and cheat mitigation tactics](../docs/scripting/security/security-tactics.md).
- **Design over detection**: prefer designs where cheating gives no advantage over chasing it with detection code.
  Source: [Defensive design tactics](../docs/scripting/security/defensive-design.md).

## Remotes

- `RemoteEvent` is one-way and does not yield; `UnreliableRemoteEvent` trades ordering/reliability for performance on
  non-critical continuous data; `RemoteFunction` is two-way and yields for a response.
  Source: [Remote events and callbacks](../docs/scripting/events/remote.md). API pages: [RemoteEvent](../docs/reference/engine/classes/RemoteEvent.md), [RemoteFunction](../docs/reference/engine/classes/RemoteFunction.md).
- Every piece of data sent from a client must be validated by the server. The documentation describes **context/permission
  validation** (for example, is the player allowed or close enough) and **type and structure validation** (oversized or
  malformed data, tables sent in place of an Instance).
  Source: [Securing the client-server boundary](../docs/scripting/security/client-server-boundary.md).

## After a request is valid but looks abusive

- Detection and consequences live on the server; the documentation advises against banning on client-side detections, to
  neutralize harm first (its example for speed hacking is rubber-banding the player back to the last valid position) and to be
  proportional and reversible.
  Source: [Server-side detection and consequencing](../docs/scripting/security/server-side-detection.md).
- Physics and character movement: [Network ownership, movement validation and physics exploits](../docs/scripting/security/network-ownership.md).
- Other security pages: [access control](../docs/scripting/security/access-control.md), [device trust](../docs/scripting/security/device-trust.md), [third-party vulnerabilities](../docs/scripting/security/third-party-vulnerabilities.md).

## Server authority (newer model)

- The video captions describe running the game on the server while hiding latency through client-side prediction; the client
  sends inputs, not positions; enabled by a setting in Workspace.
  Sources: [How Server Authority works](../docs/videos/how-server-authority-works-on-roblox.md), [How to start using Server Authority](../docs/videos/how-to-start-using-server-authority-on-roblox.md).
  Caveat: video captions can contain wrong API names; the page links to the written documentation (`projects/server-authority`), which is not in this vault yet.

## Where scripts run

- `Script` runs on server or client depending on location and `RunContext`; `LocalScript` runs only on the client;
  `ModuleScript` is reusable code. Default `RunContext` is `Legacy` (server-side; runs in server containers such as
  ServerScriptService or Workspace). The page recommends one client Script (RunContext `Client`) in ReplicatedStorage and one
  server Script (RunContext `Server`) in ServerScriptService, with ModuleScripts for most code.
  Source: [Script types and locations](../docs/scripting/locations.md). Related: [Reuse code](../docs/scripting/module.md), [Services](../docs/scripting/services.md).
- Architecture overview (video captions): [How client-server architecture works](../docs/videos/how-client-server-architecture-works-on-roblox.md).
