---
title: "UISizeConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UISizeConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UISizeConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UISizeConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ebdf5034f3970f46b8a29285ec37216dc20300111de8b32adb868bb73a9a2a9a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UISizeConstraint

Ensures a [`Class.GuiObject`](GuiObject.md) does not become larger or smaller than the
constraint's maximum size or minimum size.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIConstraint

## Description

The [`Class.UISizeConstraint`](UISizeConstraint.md) ensures a [`Class.GuiObject`](GuiObject.md) does not become
larger or smaller than the [`MaxSize`](UISizeConstraint.md) and
[`MinSize`](UISizeConstraint.md). For example, if
[`MaxSize`](UISizeConstraint.md) is set to
<Typography noWrap>`(200, 200)`</Typography> and
[`MinSize`](UISizeConstraint.md) to <Typography
noWrap>`(100, 100)`</Typography>, the constrained object cannot scale to be
larger than 200&times;200 pixels or smaller than 100&times;100 pixels.

Note that if the object with this constraint is also under the control of a
[`Class.UILayout`](UILayout.md) such as [`Class.UIGridLayout`](UIGridLayout.md), the **constraint** determines
the object's minimum/maximum size and overwrites any size the layout would
apply.

## Properties

### UISizeConstraint.MaxSize

The largest size, in pixels, the parent object is allowed to be.

The largest size, in pixels, the parent object is allowed to be. The **X**
and **Y** of this value must be greater than or equal to the corresponding
components of [`MinSize`](UISizeConstraint.md).

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UISizeConstraint.MinSize

The smallest size, in pixels, the object is allowed to be.

The smallest size, in pixels, the object is allowed to be. The **X** and
**Y** of this value must be less than or equal to the corresponding
components of [`MaxSize`](UISizeConstraint.md).

- **Type:** `Vector2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
