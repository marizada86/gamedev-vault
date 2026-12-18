---
title: "UIGridStyleLayout"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIGridStyleLayout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIGridStyleLayout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIGridStyleLayout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ddbf9e453f12aeecc622b1ecb28c34f4d2db281b1e7469d7aec3eb5ba0163443
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIGridStyleLayout

The base class for grid style UI layouts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UILayout
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** UIGridLayout, UIListLayout, UIPageLayout, UITableLayout

## Description

The base class for grid style UI layouts.

## Properties

### UIGridStyleLayout.AbsoluteContentSize

The absolute size of space being taken up by the grid layout.

The **AbsoluteContentSize** property of a [`Class.UIGridStyleLayout`](UIGridStyleLayout.md)
reveals how much space the elements of the grid are taking up, including
any padding created by the grid. This property is particularly useful to
size containers of grids such as [`Frames`](Frame.md) to make sure they
aren't any larger than the grid itself.

This property updates as soon as it's read. It will not fire a
[`Class.Object.Changed`](Object.md) event immediately after the UI has changed, but if
the value is read, it will become current and a [`Class.Object.Changed`](Object.md)
event will fire on the next render step.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### UIGridStyleLayout.FillDirection

Determines the axis in which UI objects are laid out.

The **FillDirection** property determines the axis in which UI elements
are laid out. [`Enum.FillDirection.Horizontal`](../enums/FillDirection.md) arranges objects from left
to right, while [`Enum.FillDirection.Vertical`](../enums/FillDirection.md) arranges objects from top to
bottom. To reverse elements, such as to arrange right to left, you'll need
to reverse the sorting; for example by negating the child UI objects'
[`Class.GuiObject.LayoutOrder`](GuiObject.md) values when
[`Class.UIGridStyleLayout.SortOrder`](UIGridStyleLayout.md) is set to
[`Enum.SortOrder.LayoutOrder`](../enums/SortOrder.md).

*[image not included]*

- **Type:** `FillDirection`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGridStyleLayout.HorizontalAlignment

Determines the horizontal alignment of UI elements within the parent
element.

The **HorizontalAlignment** property determines the **X** axis alignment
of the grid of UI elements, much like [`Class.TextLabel.TextXAlignment`](TextLabel.md)
does with [`Class.TextLabel.Text`](TextLabel.md).

- **Type:** `HorizontalAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Alignment
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGridStyleLayout.SortOrder

Determines the order in which child UI objects are placed in a layout.

The **SortOrder** property determines the order in which child UI objects
are placed in a layout.

For [`Enum.SortOrder.LayoutOrder`](../enums/SortOrder.md), an ascending sort is used on the
[`LayoutOrder`](GuiObject.md) property of child UI objects. If
two children share the same [`LayoutOrder`](GuiObject.md),
whichever was added sooner to the parent object takes precedence.

For [`Enum.SortOrder.Name`](../enums/SortOrder.md), an alphanumeric sort is used on the
[`Class.Instance.Name`](Instance.md) of the child UI objects.

*[image not included]*

- **Type:** `SortOrder`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGridStyleLayout.VerticalAlignment

Determines the vertical alignment of UI elements within the parent
element.

The **VerticalAlignment** property determines the **Y** axis alignment of
the grid of UI elements, much like [`Class.TextLabel.TextYAlignment`](TextLabel.md) does
with [`Class.TextLabel.Text`](TextLabel.md).

- **Type:** `VerticalAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Alignment
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Methods

### UIGridStyleLayout:ApplyLayout

Force re-layout of sibling UI elements.

The ApplyLayout method forces sibling UI elements to be re-laid out in
case the sorting criteria may have changed (such as when
[`Class.UIGridStyleLayout.SortOrder`](UIGridStyleLayout.md) is set to Custom, and the
[`Class.UIGridStyleLayout:SetCustomSortFunction()`](UIGridStyleLayout.md) behavior changed).
Re-layouts automatically happen when UI elements are added/removed, or
their [`Class.Instance.Name`](Instance.md) or [`Class.GuiObject.LayoutOrder`](GuiObject.md) change.

The manner in which sibling UI elements are laid out is dependent on the
implementation of this abstract class. In other words, a concrete class
like [`Class.UIListLayout`](UIListLayout.md) or [`Class.UIGridLayout`](UIGridLayout.md) is responsible for the
actual element positioning.

- **Tags:** Deprecated
- **Code samples:** UI-Sort-Order
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `()`

### UIGridStyleLayout:SetCustomSortFunction

Sets the function used to determine the order of elements when SortOrder
is set to Custom.

This method is deprecated. Use [`Class.UIGridStyleLayout.SortOrder`](UIGridStyleLayout.md)
instead.

The function should take two arguments (each will be an [`Class.Instance`](Instance.md)
child to compare), and return true if a comes before b, otherwise return
false. In other words, use this function the same way you would use a '
function. The sorting should be deterministic, otherwise sort will fail
and fall back to name order.

- **Tags:** Deprecated
- **Deprecated:** This method is deprecated in favor of using other SortOrder means, such as
by Name or LayoutOrder.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `function` (`Function`, default `nil`)

**Returns**

- `()`
