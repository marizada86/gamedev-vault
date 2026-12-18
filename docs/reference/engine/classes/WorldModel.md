---
title: "WorldModel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WorldModel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WorldModel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WorldModel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5d065cf56bc36c8ec66202fbcfc9f3802f0d941e6d970704e45847f37a264a50
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WorldModel

Extends limited physics to its children.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** WorldRoot

## Description

When parented to a [`Class.ViewportFrame`](ViewportFrame.md), `WorldModel` extends limited physics
for its children on to that [`Class.ViewportFrame`](ViewportFrame.md). For example,
[`BaseParts`](BasePart.md) that are parented to the `WorldModel` can be
animated and spatially queried (for example by raycasts) but those parts are
**not** simulated. Furthermore, you can put [`Class.Humanoid`](Humanoid.md) characters in the
`WorldModel` and their joints will be set up correctly for animation.

`WorldModel` also exposes the
[`UseWorkspaceCollisionGroups`](WorldModel.md)
property to determine whether it uses [`Class.Workspace`](Workspace.md) collision groups or
its own independent collision groups for queries.

To avoid possible performance issues, make sure to only create `WorldModels`
when you want to show them and to delete `WorldModels` that are currently not
in use.

## Properties

### WorldModel.UseWorkspaceCollisionGroups

Determines whether this `WorldModel` uses [`Class.Workspace`](Workspace.md) collision
groups or its own independent collision groups for queries.

When `false` (default), this `WorldModel` uses its own collision groups
for all collision-related behavior.

When `true`, this `WorldModel` uses [`Class.Workspace`](Workspace.md) collision groups.
Additionally, the collision group state of this `WorldModel` can continue
to be modified.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
