---
title: "NoCollisionConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NoCollisionConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NoCollisionConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NoCollisionConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 69041bce7af180cbd951a98979bc52ad622585a6570cbb6a862719f59647cffa
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NoCollisionConstraint

An instance used to prevent collisions between two specific parts.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Instance

## Description

The **NoCollisionConstraint** prevents collisions between two specific parts,
but those parts may still register collisions with the rest of the world.
Compared to
[collision groups](../../../workspace/collisions.md#collision-filtering), it
provides a direct way to disable specific collisions, such as the wheel of a
car scraping against the car's body.

The most common way to create this constraint is by selecting
**No&nbsp;Collision** through Studio's **Create** menu in the toolbar's
**Model** tab.

Unlike most constraints, [`Class.NoCollisionConstraint`](NoCollisionConstraint.md) does not utilize any
[`Attachments`](Attachment.md). Note that the tool acts differently based on
how many parts are selected when the tool is activated:

<table>
<thead>
  <tr>
    <td>Option</td>
    <td>Tool Behavior</td>
  </tr>
</thead>
<tbody>
  <tr>
    <td>No parts selected</td>
    <td>The next two parts that are clicked will be linked together. If the same part is clicked twice, no link will be created.</td>
  </tr>
  <tr>
    <td>One part selected</td>
    <td>The next part that is clicked will be linked to the selected part.</td>
  </tr>
  <tr>
    <td>Two parts selected</td>
    <td>Both selected parts will be linked together.</td>
  </tr>
</tbody>
</table>

## Properties

### NoCollisionConstraint.Enabled

Determines whether the two linked [`BaseParts`](BasePart.md) will collide
with each other.

This property determines whether the two linked parts,
[`Part0`](NoCollisionConstraint.md) and
[`Part1`](NoCollisionConstraint.md), will collide with each other.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### NoCollisionConstraint.Part0

The second [`Class.BasePart`](BasePart.md) that the constraint connects.

The second [`Class.BasePart`](BasePart.md) that the constraint connects.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Parts
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true

### NoCollisionConstraint.Part1

The first [`Class.BasePart`](BasePart.md) that the constraint connects.

The first [`Class.BasePart`](BasePart.md) that the constraint connects.

- **Type:** `BasePart`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Parts
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Physics
- **simulationAccess:** true
