---
title: "UIListLayout"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UIListLayout.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UIListLayout.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UIListLayout
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 543da6746fae4c3ca04fc1c68619d91e01283566eb495dc62c29a09a7b36c8a0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UIListLayout

Positions sibling UI elements in rows or columns within the parent UI
container.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** UIGridStyleLayout

## Description

A [`Class.UIListLayout`](UIListLayout.md) positions sibling UI elements in rows or columns within
the parent UI container, based on the
[`FillDirection`](UIListLayout.md). The
[`Position`](GuiObject.md) and [`Rotation`](GuiObject.md)
properties of each sibling [`Class.GuiObject`](GuiObject.md) are either ignored or overridden
by the list layout, while each sibling retains its defined
[`Size`](GuiObject.md) unless the layout is configured to utilize a flex
layout. See [List and Flex Layouts](../../../ui/list-flex-layouts.md) for
further information.

<img src="../../../assets/engine-api/classes/UIListLayout/FillDirection.png"
width="720" alt="UIListLayouts illustrating FillDirection of either horizontal
or vertical." />

To control the layout order of siblings, set
[`SortOrder`](UIListLayout.md) to either [`Enum.SortOrder.Name`](../enums/SortOrder.md) or
[`Enum.SortOrder.LayoutOrder`](../enums/SortOrder.md), then rename siblings in alphanumerical order or
set their [`LayoutOrder`](GuiObject.md) value, respectively.
[`Class.UIListLayout`](UIListLayout.md) will automatically re‑layout elements when elements are
added/removed, or if a sibling's [`Name`](Instance.md) or
[`LayoutOrder`](GuiObject.md) changes.

<img src="../../../assets/engine-api/classes/UIListLayout/SortOrder.png"
width="720" alt="List layout examples illustrating numerical LayoutOrder
sorting or alphanumerical Name sorting." />

Padding between siblings is controlled through the
[`Padding`](UIListLayout.md) property, and wrapping within the parent
container's bounds through the [`Wraps`](UIListLayout.md) boolean.
Alignment of siblings within the parent container is controlled through
[`HorizontalAlignment`](UIListLayout.md) and
[`VerticalAlignment`](UIListLayout.md) unless the layout is
configured to utilize a
[flex layout](../../../ui/list-flex-layouts.md#flex-layouts).

Note that there are performance implications of using a
[flex‑enabled](../../../ui/list-flex-layouts.md#flex-layouts) list layout,
since extra calculations are needed to calculate flex basis sizes, flexed
sizes, and line wrapping. Flex is enabled on a [`Class.UIListLayout`](UIListLayout.md) when the
following properties are set, or if any [`Class.GuiObject`](GuiObject.md) sibling has a
[`Class.UIFlexItem`](UIFlexItem.md) parented to it:

- [`HorizontalFlex`](UIListLayout.md) and/or
  [`VerticalFlex`](UIListLayout.md) are **not** set to
  [`Enum.UIFlexAlignment.None`](../enums/UIFlexAlignment.md).
- [`ItemLineAlignment`](UIListLayout.md) is **not** set to
  [`Enum.ItemLineAlignment.Automatic`](../enums/ItemLineAlignment.md).
- [`Wraps`](UIListLayout.md) is `true`.

## Properties

### UIListLayout.HorizontalFlex

Controls how to distribute extra horizontal space.

When the list layout's [`FillDirection`](UIListLayout.md) is
set to [`Enum.FillDirection.Horizontal`](../enums/FillDirection.md), the
[`HorizontalFlex`](UIListLayout.md) property specifies how
to distribute extra horizontal space in the parent container.

<table size="small">
  <thead>
    <tr>
      <th>Setting</th>
      <th>Sibling Behavior</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Enum.UIFlexAlignment.None|None</code></td>
      <td>No flex behavior; siblings maintain their defined width.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.Fill|Fill</code></td>
      <td>Siblings resize horizontally to fill the entire parent container, overriding their defined width. The number of siblings in a row remain unchanged; for example, if three siblings fit horizontally within the container's width under the <code>Enum.UIFlexAlignment.None|None</code> setting, those three siblings will resize to fill the entire width.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.SpaceAround|SpaceAround</code></td>
      <td>Siblings maintain their defined width. Equal spacing is added on both sides of each sibling.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.SpaceBetween|SpaceBetween</code></td>
      <td>Siblings maintain their defined width. Equal spacing is added <b>between</b> siblings, but no additional space is added <b>around</b> siblings.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.SpaceEvenly|SpaceEvenly</code></td>
      <td>Siblings maintain their defined width. Equal spacing is added both <b>between</b> and <b>around</b> siblings.</td>
    </tr>
  </tbody>
</table>

*[image not included: UIListLayout examples showing how each HorizontalFlex option affects the size and spacing of sibling UI objects.]*

###### Cross-Direction Behavior

In **vertical** list layouts
([`FillDirection`](UIListLayout.md) set to
[`Enum.FillDirection.Vertical`](../enums/FillDirection.md)), the
[`HorizontalFlex`](UIListLayout.md) property specifies how
to distribute the siblings across the **horizontal cross‑direction**. In
such layouts, a setting of [`Enum.UIFlexAlignment.Fill`](../enums/UIFlexAlignment.md) makes the siblings
fill the entire horizontal space while vertical spacing adheres to
[`VerticalFlex`](UIListLayout.md).

*[image not included: Diagram showing how HorizontalFlex affects the horizontal size of sibling UI objects when the UIListLayout fill direction is set to vertical.]*

###### AutomaticSize Interaction

If [`Class.GuiObject.AutomaticSize`](GuiObject.md) is enabled for a child of the
[`Class.UIListLayout`](UIListLayout.md) in the
[`FillDirection`](UIListLayout.md), it is interpreted as
"automatic flex basis" and it defines the size of the [`Class.GuiObject`](GuiObject.md)
from which it can grow or shrink.

If [`Class.GuiObject.AutomaticSize`](GuiObject.md) is enabled for a child of the
[`Class.UIListLayout`](UIListLayout.md) in the **cross‑direction**, it is interpreted as
"automatic cross size" and it defines the minimum size needed to contain
all the child's content in the cross‑direction.

- **Type:** `UIFlexAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Alignment
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIListLayout.ItemLineAlignment

In a flex layout, defines the **cross-directional** alignment of siblings
within a line.

In a [flex layout](../../../ui/list-flex-layouts.md#flex-layouts), defines
the **cross-directional** alignment of siblings within a line. See
[`Enum.ItemLineAlignment`](../enums/ItemLineAlignment.md) for visual examples.

<table size="small">
  <thead>
    <tr>
      <th>Setting</th>
      <th>Sibling Behavior</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Enum.ItemLineAlignment.Automatic|Automatic</code></td>
      <td>Aligns the layout's siblings or the specific <code>Class.UIFlexItem</code> parent to the layout's <code>Class.UIListLayout.HorizontalAlignment|HorizontalAlignment</code> or <code>Class.UIListLayout.VerticalAlignment|VerticalAlignment</code>, depending on its <code>Class.UIListLayout.FillDirection|FillDirection</code>.</td>
    </tr>
    <tr>
      <td><code>Enum.ItemLineAlignment.Start|Start</code></td>
      <td>Aligns the layout's siblings or the specific <code>Class.UIFlexItem</code> parent to the line's <b>top</b> in a horizontal fill or the line's <b>left</b> in a vertical fill.</td>
    </tr>
    <tr>
      <td><code>Enum.ItemLineAlignment.Center|Center</code></td>
      <td>Aligns the layout's siblings or the specific <code>Class.UIFlexItem</code> parent to the line's <b>center</b> in either a horizontal or vertical fill.</td>
    </tr>
    <tr>
      <td><code>Enum.ItemLineAlignment.End|End</code></td>
      <td>Aligns the layout's siblings or the specific <code>Class.UIFlexItem</code> parent to the line's <b>bottom</b> in a horizontal fill or the line's <b>right</b> in a vertical fill.</td>
    </tr>
    <tr>
      <td><code>Enum.ItemLineAlignment.Stretch|Stretch</code></td>
      <td>Stretches the layout's siblings or the specific <code>Class.UIFlexItem</code> parent to fill the entire cross‑direction of the line in either a horizontal or vertical fill.</td>
    </tr>
  </tbody>
</table>

*[image not included: Examples of options for ItemLineAlignment in a horizontal fill direction.]*

- **Type:** `ItemLineAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Alignment
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIListLayout.Padding

Amount of free space between each element.

Determines the amount of free space between each element, set to either a
scale (percentage of the parent's size in the current direction) or an
offset (static spacing value similar to pixel size).

- **Type:** `UDim`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIListLayout.VerticalFlex

Controls how to distribute extra vertical space.

When the list layout's [`FillDirection`](UIListLayout.md) is
set to [`Enum.FillDirection.Vertical`](../enums/FillDirection.md), the
[`VerticalFlex`](UIListLayout.md) property specifies how to
distribute extra vertical space in the parent container.

<table size="small">
  <thead>
    <tr>
      <th>Setting</th>
      <th>Sibling Behavior</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Enum.UIFlexAlignment.None|None</code></td>
      <td>No flex behavior; siblings maintain their defined height.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.Fill|Fill</code></td>
      <td>Siblings resize vertically to fill the entire parent container, overriding their defined height. The number of siblings in a column remain unchanged; for example, if three siblings fit vertically within the container's height under the <code>Enum.UIFlexAlignment.None|None</code> setting, those three siblings will resize to fill the entire height.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.SpaceAround|SpaceAround</code></td>
      <td>Siblings maintain their defined height. Equal spacing is added on both sides of each sibling.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.SpaceBetween|SpaceBetween</code></td>
      <td>Siblings maintain their defined height. Equal spacing is added <b>between</b> siblings, but no additional space is added <b>around</b> siblings.</td>
    </tr>
    <tr>
      <td><code>Enum.UIFlexAlignment.SpaceEvenly|SpaceEvenly</code></td>
      <td>Siblings maintain their defined height. Equal spacing is added both <b>between</b> and <b>around</b> siblings.</td>
    </tr>
  </tbody>
</table>

*[image not included: UIListLayout examples showing how each VerticalFlex option affects the size and spacing of sibling UI objects.]*

###### Cross-Direction Behavior

In **horizontal** list layouts
([`FillDirection`](UIListLayout.md) set to
[`Enum.FillDirection.Horizontal`](../enums/FillDirection.md)), the
[`VerticalFlex`](UIListLayout.md) property specifies how to
distribute the siblings across the **vertical cross direction**. In such
layouts, a setting of [`Enum.UIFlexAlignment.Fill`](../enums/UIFlexAlignment.md) makes the siblings fill
the entire vertical space while horizontal spacing adheres to
[`HorizontalFlex`](UIListLayout.md).

*[image not included: Diagram showing how VerticalFlex affects the vertical size of sibling UI objects when the UIListLayout fill direction is set to horizontal.]*

###### AutomaticSize Interaction

If [`Class.GuiObject.AutomaticSize`](GuiObject.md) is enabled for a child of the
[`Class.UIListLayout`](UIListLayout.md) in the
[`FillDirection`](UIListLayout.md), it is interpreted as
"automatic flex basis" and it defines the size of the [`Class.GuiObject`](GuiObject.md)
from which it can grow or shrink.

If [`Class.GuiObject.AutomaticSize`](GuiObject.md) is enabled for a child of the
[`Class.UIListLayout`](UIListLayout.md) in the **cross‑direction**, it is interpreted as
"automatic cross size" and it defines the minimum size needed to contain
all the child's content in the cross‑direction.

- **Type:** `UIFlexAlignment`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Alignment
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### UIListLayout.Wraps

Controls whether siblings within the parent container wrap.

Controls whether siblings within the parent container wrap to another line
when their default size exceeds the width/height of the container's
bounds.

*[image not included: Diagram showing how Wraps affects how siblings are distributed within the parent container's bounds.]*

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI
