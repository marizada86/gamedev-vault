---
title: "StarterPack"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StarterPack.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StarterPack.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StarterPack
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1bb8b4359a40d7fc4246246d03b2a2cb4411d87a7fbb436f2867dd897fda0d37
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StarterPack

A container whose contents are copied into each player's [`Class.Backpack`](Backpack.md) when
their player character spawns. It is generally used to hold
[`Tools`](Tool.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Code samples:** Empty-StarterPack

## Description

`StarterPack` is a service-level container whose contents are copied into each
player's [`Class.Backpack`](Backpack.md) when their player character spawns. It is generally
used to hold [`Tools`](Tool.md) but it can also hold
[`LocalScripts`](LocalScript.md) to ensure that each player gets a copy.

To ensure that certain [`Tools`](Tool.md) are available to specific players
instead of **all** players (`StarterPack`), use player‑specific
[`Class.StarterGear`](StarterGear.md) containers or parent those [`Tools`](Tool.md) directly to
player [`Backpacks`](Backpack.md).
