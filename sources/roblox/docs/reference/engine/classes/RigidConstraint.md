---
title: "RigidConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RigidConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RigidConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RigidConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 51c8dfeed1937e0f62eec4186a28cefcded32420d540f6dc3feedb5e5f182236
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RigidConstraint

Creates a rigid connection between two [`Attachments`](Attachment.md) or
[`Bones`](Bone.md).

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint

## Description

**RigidConstraint** connects two [`Attachments`](Attachment.md) or
[`Bones`](Bone.md) and ensures they stay in the same relative
position/orientation to each other. This flexibility gives it additional
functionality beyond [`Class.WeldConstraint`](WeldConstraint.md), such as attaching accessories to
[`Attachments`](Attachment.md) on a character rig.

The fastest way to create this constraint is by selecting
**Rigid&nbsp;Constraint** through Studio's **Create** menu in the toolbar's
**Model** tab.

Note that this tool behaves differently depending on whether you click on
existing [`BaseParts`](BasePart.md), [`Attachments`](Attachment.md), or
[`Bones`](Bone.md) after the tool is activated:

- Clicking on an existing [`Class.BasePart`](BasePart.md) creates a new [`Class.Attachment`](Attachment.md)
  upon it as the intended [`Class.RigidConstraint.Attachment0`](RigidConstraint.md) or
  [`Class.RigidConstraint.Attachment1`](RigidConstraint.md).
- Clicking on an existing [`Class.Attachment`](Attachment.md) or [`Class.Bone`](Bone.md) uses that
  instance as the intended [`Class.RigidConstraint.Attachment0`](RigidConstraint.md) or
  [`Class.RigidConstraint.Attachment1`](RigidConstraint.md).

Following the second valid click, a new [`Class.RigidConstraint`](RigidConstraint.md) is created to
connect the two new attachments. If either the first or second click is
**not** made on a [`Class.BasePart`](BasePart.md), [`Class.Attachment`](Attachment.md), or [`Class.Bone`](Bone.md), the
workflow is canceled and no constraint is created.
