---
title: "UITextSizeConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UITextSizeConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UITextSizeConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UITextSizeConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 285c13a63e9783d8230debe1828d9c2fa9b3a70d9c39d986a899c2cdeeb5354a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UITextSizeConstraint

Ensures that the size of text rendered by certain [`Class.GuiObject`](GuiObject.md) classes
lies within the range described by
[`MaxTextSize`](UITextSizeConstraint.md) and
[`MinTextSize`](UITextSizeConstraint.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIConstraint

## Description

A **UITextSizeConstraint** ensures that the size of text rendered by certain
[`Class.GuiObject`](GuiObject.md) classes ([`Class.TextLabel`](TextLabel.md), [`Class.TextButton`](TextButton.md), or
[`Class.TextBox`](TextBox.md)) lies within the range described by
[`MaxTextSize`](UITextSizeConstraint.md) and
[`MinTextSize`](UITextSizeConstraint.md). It is meant to be used
alongside [`Class.TextLabel.TextScaled`](TextLabel.md), which automatically scales text to
fill its containing object. Like other UI constraints, it is applied when
parented to the object to be constrained.

It's recommended that no values lower than 9 be used for
[`MinTextSize`](UITextSizeConstraint.md) property, otherwise text
may not be readable to most users.

## Properties

### UITextSizeConstraint.MaxTextSize

The largest size in pixels the font is allowed to be.

This property indicates the largest size in pixels the font is allowed to
be. It defaults to 1000 pixels and must be set larger than or equal to the
[`MinTextSize`](UITextSizeConstraint.md) property.

If the affected [`Class.GuiObject`](GuiObject.md) has its
[`TextScaled`](TextLabel.md) property set to true the text size
constrained by this property will scale dynamically with the container's
size. It will scale upwards with the GuiObject's size until the max size
is reached, at which point it will stay constant if the UI element
continues to grow.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UITextSizeConstraint.MinTextSize

The smallest size in pixels the font is allowed to be.

This property indicated the smallest size in pixels the font is allowed to
be. This value defaults to 1 pixel and must be set less than or equal to
[`Class.UITextSizeConstraint.MaxTextSize`](UITextSizeConstraint.md).

If the affected [`Class.GuiObject`](GuiObject.md) has its
[`TextScaled`](TextLabel.md) property set to true the text size
constrained by this property will scale dynamically with the container's
size. It will scale downwards with the GuiObject's size until the min size
is reached, at which point it will stay constant if the UI element
continues to shrink.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
