---
title: "Snap"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Snap.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Snap.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Snap
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2613928cded043e0b5e2789b9750bb40c4f8f13c11155be1f01871dc0ceeb628
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Snap

Holds two parts together and functions identically to [`Class.Weld`](Weld.md).

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** JointInstance
- **Tags:** Deprecated

## Description

An object that holds two objects rigidly together. Most commonly created when
[`Class.BasePart:MakeJoints()`](BasePart.md) is called on parts where Inlet and Stud
[`Enum.SurfaceType`](../enums/SurfaceType.md) are touching.

Functionally identical to [`Class.Weld`](Weld.md).

See also [`Class.WeldConstraint`](WeldConstraint.md) for a newer alternative using the
[constraints](../../../physics/mechanical-constraints.md) system that does not
require [`C0`](JointInstance.md) or [`C1`](JointInstance.md) properties
to be manually set.

#### Root part

Every Assembly has a root part, see [`Class.BasePart:GetRootPart()`](BasePart.md). When a
Snap's [`C0`](JointInstance.md)/[`C1`](JointInstance.md) is modified the
root part will stay where it was.

#### Directionality

Snaps do not have any directionality. [`Part0`](JointInstance.md) or
[`Part1`](JointInstance.md), doesn't matter. You can imagine rigid
joints forming a tree branching down from the root part. All the parts down
the tree from root will move, and their welded "children" in this tree will
move with them.
