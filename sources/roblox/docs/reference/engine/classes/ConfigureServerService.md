---
title: "ConfigureServerService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ConfigureServerService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ConfigureServerService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ConfigureServerService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: edc88a165ce94cdcec0071b8edce1f8081eae2e01883cce0ceac4ad058865377
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ConfigureServerService

Configures a server's [`Class.DataModel`](DataModel.md) for a place session during game-server
startup.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

Internal-only service; not accessible from scripts and exposes no scriptable
properties, methods, events, or callbacks. Configures a [`Class.DataModel`](DataModel.md) for
a place session and starts it running on the game server. During server
startup it applies incoming join settings (place and universe identifiers,
matchmaking context, players, localization, voice and avatar-chat options, and
similar values), then either starts the [`Class.RunService`](RunService.md) so simulation and
scripts begin, or loads the place without running it for editing and other
non-play sessions.
