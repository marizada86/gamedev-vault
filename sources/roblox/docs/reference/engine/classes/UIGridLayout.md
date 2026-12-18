---
title: "UIGridLayout"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIGridLayout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIGridLayout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIGridLayout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d9a9cd4816984fd82bac3c05f1daff9a5034e927b9b72f6a1abda52e2a36af0e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIGridLayout

Positions sibling UI elements by filling rows using the space of the parent UI
element.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIGridStyleLayout

## Description

A UIGridLayout (not to be confused with the abstract [`Class.UIGridStyleLayout`](UIGridStyleLayout.md)
from which this class inherits) lays out sibling UI elements in multiple rows
within the parent UI element, adding elements to a row one-by-one until the
next element would not fit. It then continues adding elements in the next row.
A UIGridLayout will take UI elements' [`Class.GuiObject.Size`](GuiObject.md) and
[`Class.GuiObject.Position`](GuiObject.md) under control. While under control, these UI
elements' properties will not be editable in the Properties window.

By default, it lays out elements in **ascending** order where lower values
take more priority over higher values, but this can be changed to use
elements' names by changing [`Class.UIListLayout.SortOrder`](UIListLayout.md) to **Name**. A
UIListLayout will automatically re-layout elements when elements are
added/removed, or if a relevant property changes:
[`Class.GuiObject.LayoutOrder`](GuiObject.md) or [`Class.Instance.Name`](Instance.md). This can be triggered
manually by calling [`Class.UIGridStyleLayout:ApplyLayout()`](UIGridStyleLayout.md), though this is
typically not necessary.

The actual cell sizes are the same for all cells. A UIGridLayout will respect
UI constraints placed with it, such as [`Class.UISizeConstraint`](UISizeConstraint.md) and
[`Class.UIAspectRatioConstraint`](UIAspectRatioConstraint.md). Elements in the layout can span multiple
cells if they have a [`Class.UISizeConstraint`](UISizeConstraint.md) with a
[`MinSize`](UISizeConstraint.md) set higher than the
[`CellSize`](UIGridLayout.md). It is possible to limit the number of
elements per row using [`Class.UIGridLayout.FillDirectionMaxCells`](UIGridLayout.md). If set to
1, it is possible to create a single row of elements (as each element would be
positioned in its own row).

This layout is appropriate when line breaks are OK after arbitrary cells. For
example, a set of inventory spaces is a good use of this layout. If building a
table of values in which a line break is not appropriate in the middle of
tabular data, it might be a better idea to use a [`Class.UITableLayout`](UITableLayout.md)
instead.

## Properties

### UIGridLayout.AbsoluteCellCount

The number of elements in the grid.

Measures the maximum number of elements in each direction. Read-only.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### UIGridLayout.AbsoluteCellSize

The absolute size of each element in the grid.

Provides the size of each element of the grid in offsets. Read-only. Not
affected by any [`Class.UIScale`](UIScale.md), [`Class.UISizeConstraint`](UISizeConstraint.md) or
[`Class.UIAspectRatioConstraint`](UIAspectRatioConstraint.md) applied to any individual element in the
grid.

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### UIGridLayout.CellPadding

Determines how much space there is between elements in the grid.

(default {0, 5},{0, 5}) Determines how much space there is between
elements in the grid. As with all UDim2s, this space can be both in a
percentage of the parent container's size and raw pixel offset.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGridLayout.CellSize

Determines the size of each element in the grid.

(default {0, 100},{0, 100}) Determines the size of each element in the
grid. As with all UDim2s, this size can be both in a percentage of the
parent container's size and raw pixel offset. If the element being size
has a [`Class.UIConstraint`](UIConstraint.md) then the size will be determined by the
constraint, not the grid.

- **Type:** `UDim2`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGridLayout.FillDirectionMaxCells

Determines the maximum number of cells that may be used in a row or column
before the next one is started.

FillDirectionMaxCells determines the number of cells in the grid that can
be used before continuing on the next row/column (whether this is a row or
column is dependent on [`Class.UIGridStyleLayout.FillDirection`](UIGridStyleLayout.md)). This
value must be non-negative.

- If set to zero, there is no maximum number of cells that may appear in
  one row/column except for how many can fit within the parent UI element.
- If set to one, this creates a list similar to those created by
  [`Class.UIListLayout`](UIListLayout.md).

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIGridLayout.StartCorner

Determines from which corner the grid starts laying out UI elements.

StartCorner ([`Enum.StartCorner`](../enums/StartCorner.md)) determines from which corner the grid
starts laying out UI elements. The grid continues in the
[`Class.UIGridStyleLayout.FillDirection`](UIGridStyleLayout.md), filling elements one by one until
[`Class.UIGridLayout.FIllDirectionMaxCells`](UIGridLayout.md) cells have been laid out in
that row/column or if all the parent UI element's space has been occupied
by previous cells.

Above, the potion is the first [`Class.ImageLabel`](ImageLabel.md), followed by the gem and
the sword. The UIGridLayout is using a [`Enum.StartCorner`](../enums/StartCorner.md) of BottomRight.
The [`Class.UIGridStyleLayout.FillDirection`](UIGridStyleLayout.md) is Horizontal.

- **Type:** `StartCorner`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
