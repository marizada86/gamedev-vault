---
title: "AvatarUnificationMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AvatarUnificationMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AvatarUnificationMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AvatarUnificationMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6dd45119e69ae9de9c00cb924c9e7872481146f8511c660005a02d2d6a5d0196
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AvatarUnificationMode

Controls whether the R6 to R15 adapter is active, allowing R15 avatars to join
R6 experiences.

- **Kind:** enum

## Description

When enabled, R15 avatars joining an R6 experience receive adapter parts,
invisible [`MeshParts`](../classes/MeshPart.md) with R6-compatible names welded to their
corresponding R15 parts. The adapter preserves R6-like scale and movement
while enabling R15 features such as layered clothing and animatable heads.
Used by [`Class.Workspace.AvatarUnificationMode`](../classes/Workspace.md).

## Items

### Default

Resolves to the engine's current built-in default for avatar unification,
which currently behaves the same as `Disabled`.

- **Value:** 0
- **Tags:** Deprecated
- **Deprecated:** [`Class.Workspace.AvatarUnificationMode`](../classes/Workspace.md) no longer has an effect; R6
avatars always load as R6 rigs.

### Disabled

Disables the R6-to-R15 adapter; R6 avatars in an R6 experience load using
the standard R6 rig with no adapter parts applied.

- **Value:** 1
- **Tags:** Deprecated
- **Deprecated:** [`Class.Workspace.AvatarUnificationMode`](../classes/Workspace.md) no longer has an effect; R6
avatars always load as R6 rigs.

### Enabled

Enables the R6-to-R15 adapter; R6 avatars joining an R6 experience receive
invisible R15 adapter [`MeshParts`](../classes/MeshPart.md) welded to their R6-named
joints, preserving R6 scale while enabling R15 features such as layered
clothing and animatable heads.

- **Value:** 2
- **Tags:** Deprecated
- **Deprecated:** [`Class.Workspace.AvatarUnificationMode`](../classes/Workspace.md) no longer has an effect; R6
avatars always load as R6 rigs.
