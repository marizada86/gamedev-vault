---
title: "UITableLayout"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UITableLayout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UITableLayout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UITableLayout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 52a023ee16ca818ca55bdc01bceb3bd91a6d56f29be7a46091e2aa206beb6681
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UITableLayout

Lays out sibling UI elements and their child UI elements as rows/columns and
cells in a table.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIGridStyleLayout
- **Code samples:** Build-UI-Table

## Description

A UITableLayout lays out sibling UI elements as rows in a table. Child UI
elements (the table cells) of these rows are then arranged in columns (within
rows). Each cell within a row has the same height, and each cell within a
column has the same width.

By changing the [`Class.UIGridStyleLayout.FillDirection`](UIGridStyleLayout.md), sibling UI elements
can act as columns instead.

When applied, a UITableLayout will take control of sibling and cell elements'
[`Class.GuiObject.Size`](GuiObject.md) and [`Class.GuiObject.Position`](GuiObject.md). Changing these in the
Properties window is still possible will not produce any effect.

Dimensions of the cells in the resulting table are controlled by the parent UI
element's dimensions. Unless [`Class.UITableLayout.FillEmptySpaceColumns`](UITableLayout.md) or
[`Class.UITableLayout.FillEmptySpaceRows`](UITableLayout.md) is enabled, the cell dimensions will
be that of the parent UI element (and thus tables with more than one cell
extend outside of their parent).

Cells will continue to respect [`Class.UISizeConstraint`](UISizeConstraint.md) objects within them.
In other words, setting [`Class.UISizeConstraint.MinSize`](UISizeConstraint.md) on
[`UISizeConstraints`](UISizeConstraint.md) within the header cells can
determine the size of the rest of the cells. If
[`Class.UISizeConstraint.MaxSize`](UISizeConstraint.md) restricts a cell's size from filling the
allotted space (i.e. another row/column is wider than it), it will align to
the top-left.

## Properties

### UITableLayout.FillEmptySpaceColumns

Determines whether cells are sized such that they occupy the horizontal
space of the parent UI element.

FillEmptySpaceColumns determines whether cells' X size are set such that
the entire horizontal space of the parent UI element is used. Enabling
this is useful for making sure your table takes up a more easily
predictable amount of horizontal space (the X-axis size of the parent UI
element). It is still possible that a [`Class.UISizeConstraint`](UISizeConstraint.md) applied to
cells will cause underflow/overflow.

When enabling this property, the column widths will be approximately equal
to the parent's [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md).X component divided by the
number of columns (not accounting for padding or other factors).

- **Type:** `boolean`
- **Code samples:** Build-UI-Table
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UITableLayout.FillEmptySpaceRows

Determines whether cells are sized such that they occupy the vertical
space of the parent UI element.

FillEmptySpaceRows determines whether cells' Y size are set such that the
entire vertical space of the parent UI element is used. Enabling this is
useful for making sure your table takes up a more easily predictable
amount of vertical space (the Y-axis size of the parent UI element). It is
still possible that a [`Class.UISizeConstraint`](UISizeConstraint.md) applied to cells will cause
underflow/overflow.

When enabling this property, the row heights will be approximately equal
to the parent's [`Class.GuiBase2d.AbsoluteSize`](GuiBase2d.md).Y component divided by the
number of rows (not accounting for padding or other factors).

- **Type:** `boolean`
- **Code samples:** Build-UI-Table
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UITableLayout.MajorAxis

Determines whether sibling UI elements are treated as rows or columns.

MajorAxis determines whether sibling UI elements are treated as rows or
columns.

- **Type:** `TableMajorAxis`
- **Code samples:** Build-UI-Table
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UITableLayout.Padding

Determines the empty space between cells.

Padding will position elements with extra space between them. This can be
done using Scale or Offset components of UDim2. Negative values can bring
elements closer together. When non-zero, the sibling UI elements may be
visible between the cells contained within them.

- **Type:** `UDim2`
- **Code samples:** Build-UI-Table
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
