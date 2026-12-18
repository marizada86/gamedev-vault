---
title: "Weld"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Weld.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Weld.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Weld
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b39c9aca0fa892af0365246d1dd342bf5e43c6785aa6a078d0b70278dc9dc0c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Weld

Holds two [`BaseParts`](BasePart.md) together in a fixed relative position,
regardless of whether they're touching.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** JointInstance

## Description

An object used to hold two objects together in a relative position, regardless
of whether they're touching. This object is placed inside of a
[`Class.BasePart`](BasePart.md) and the [`Part1`](JointInstance.md) property determines
which other part should be welded to the original part. Two
[`CFrames`](../datatypes/CFrame.md), [`C0`](JointInstance.md) and
[`C1`](JointInstance.md), then determine how the parts should be placed.

See also [`Class.RigidConstraint`](RigidConstraint.md) for a newer alternative using the constraints
system that does not require [`C0`](JointInstance.md) or
[`C1`](JointInstance.md), but instead uses [`Attachments`](Attachment.md)
to control offsets through [`Class.Constraint.Attachment0`](Constraint.md) and
[`Class.Constraint.Attachment1`](Constraint.md).

While the weld is [`Active`](JointInstance.md), it maintains the part
positions such that:

`part1.CFrame * C1 == Part0.CFrame * C0`

###### Root Part

Every assembly has a root part (see [`Class.BasePart:GetRootPart()`](BasePart.md)). When a
weld's [`C0`](JointInstance.md)/[`C1`](JointInstance.md) is modified,
the root part will stay where it was.

###### Directionality

Welds do not have any directionality. Imagine rigid joints forming a tree,
branching up from the root part such that all the parts up the tree from the
root will move and their welded "children" will move with them.
