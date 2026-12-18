---
title: "SignalBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/SignalBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/SignalBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/SignalBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5ddc8e2e232a0482c29c28f12862c68ae77176079c1815adbcf95a3a13012d23
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# SignalBehavior

Determines when the engine resumes event handlers.

- **Kind:** enum

## Description

Determines when the engine resumes event handlers. At some future point, the
default mode will be `Deferred` but opt-out will still be possible through use
of `Immediate`.

For more information, see
[Deferred Events](../../../scripting/events/deferred.md).

## Items

- **Default** (value 0) — The default behavior; currently equivalent to `Immediate` but this will eventually change to `Deferred`.
- **Immediate** (value 1) — Event handlers are resumed immediately when the event occurs.
- **Deferred** (value 2) — All events are deferred and their handlers resumed at specific resumptions points each frame.
- **AncestryDeferred** (value 3) — Equivalent to `Deferred` but only for events triggered by changes in ancestry.
