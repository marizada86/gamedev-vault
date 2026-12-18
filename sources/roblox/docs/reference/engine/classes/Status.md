---
title: "Status"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Status.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Status.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Status
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 91355fcaff6ff3f842768dff7131d28f17037b47bd4c9c66b5e7ac10665b8633
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Status

An unfinished object which offers no functionality to developers.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Model
- **Tags:** NotCreatable, Deprecated
- **Deprecated:** Status is an unfinished object designed to store custom [`Class.Humanoid`](Humanoid.md)
statuses. It has been deprecated and should not be used by developers in new
work.

Developers looking to implement custom [`Class.Humanoid`](Humanoid.md) statuses should use
[Character Physics Controllers](https://devforum.roblox.com/t/releasing-character-physics-controllers/2623426),
as they are written in Luau and are easily extendable.

## Description

Used as a storage for custom Humanoid statuses. This object would've been
officially used in the RbxStatus library, but remains unfinished.
