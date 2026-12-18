---
title: "StarterCharacterScripts"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StarterCharacterScripts.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StarterCharacterScripts.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StarterCharacterScripts
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d37e9fa7f80993bc97f64db31afbe7a4ab89ed6b49bb978baaa6d6be29d69f97
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StarterCharacterScripts

Stores instances to be parented to a player's character when it spawns.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** StarterPlayerScripts
- **Tags:** NotCreatable

## Description

The [`Class.StarterCharacterScripts`](StarterCharacterScripts.md) container stores scripts to be parented to
a player's [`Class.Player.Character`](Player.md) when it spawns. Unlike scripts stored in
the [`Class.StarterPlayerScripts`](StarterPlayerScripts.md) folder, these scripts will not persist when
the character respawns.

If a [`Class.LocalScript`](LocalScript.md) named `Animate`, `Sound`, or `Health` is placed in
this container, it will replace the default script that manages character
animations, character sounds, and character health regeneration respectively.
