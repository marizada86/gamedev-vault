---
title: "GuiBase2d"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GuiBase2d.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GuiBase2d.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GuiBase2d
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5da436ca6688fe84c75b8858c08252049e0bff4a96f0c23b5c0bf60add711b28
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GuiBase2d

An abstract class inherited by 2D [`GuiObjects`](GuiObject.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** GuiBase
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** GuiObject, LayerCollector

## Description

[`Class.GuiBase2d`](GuiBase2d.md) is an abstract class inherited by 2D
[`GuiObjects`](GuiObject.md).

## Properties

### GuiBase2d.AbsolutePosition

Describes the actual screen position of a [`Class.GuiBase2d`](GuiBase2d.md) element, in
pixels.

[`AbsolutePosition`](GuiBase2d.md) is a read-only
property that provides the screen position of a [`Class.GuiBase2d`](GuiBase2d.md) element
in pixels. This represents the actual pixel position at which an element
renders as a result of its ancestors' sizes and positions. Note that
[`AbsolutePosition`](GuiBase2d.md) always represents the
top-left corner of the [`Class.GuiBase2d`](GuiBase2d.md) element.

If the [`Class.GuiBase2d`](GuiBase2d.md) is in a [`Class.ScreenGui`](ScreenGui.md), the
[`AbsolutePosition`](GuiBase2d.md) property uses the
[`CoreUISafeInsets`](../enums/ScreenInsets.md) viewport coordinate system. The
origin of this coordinate system is located at the bottom-left corner of
the Roblox top bar. Note that this is the same coordinate system used by
the [`Class.InputObject.Position`](InputObject.md) property.

*[image not included: Diagram showing the origin of the AbsolutePosition coordinate system.]*

See also [`AbsoluteRotation`](GuiBase2d.md) and
[`AbsoluteSize`](GuiBase2d.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiBase2d.AbsoluteRotation

Describes the actual screen rotation of a [`Class.GuiBase2d`](GuiBase2d.md) element, in
degrees.

[`AbsoluteRotation`](GuiBase2d.md) is a read-only
property that describes the actual screen rotation of a [`Class.GuiBase2d`](GuiBase2d.md)
element, in degrees. It does **not** perform bounds checking, so its value
may not be in the range `0` to `360`.

See also [`AbsolutePosition`](GuiBase2d.md) and
[`AbsoluteSize`](GuiBase2d.md).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiBase2d.AbsoluteSize

Describes the actual screen size of a [`Class.GuiBase2d`](GuiBase2d.md) element, in
pixels.

[`AbsoluteSize`](GuiBase2d.md) is a read-only property that
describes the actual screen size of a [`Class.GuiBase2d`](GuiBase2d.md) element, in
pixels.

See also [`AbsolutePosition`](GuiBase2d.md) and
[`AbsoluteRotation`](GuiBase2d.md).

- **Type:** `Vector2`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** Unsafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** UI

### GuiBase2d.AutoLocalize

When set to `true`, localization will be applied to this [`Class.GuiBase2d`](GuiBase2d.md)
and its descendants.

When set to `true`, localization will be applied to this [`Class.GuiBase2d`](GuiBase2d.md)
and its descendants. The entries used for localization are the same set of
entries returned by [`Class.LocalizationService:GetTableEntries()`](LocalizationService.md). Entries
with [`AutoLocalize`](GuiBase2d.md) enabled are automatically
re-translated after the cloud table loads if necessary.

See also [`RootLocalizationTable`](GuiBase2d.md).

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Localization
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase2d.Localize

Automatically set to true when a localization table's
[`Class.LocalizationTable.Root`](LocalizationTable.md) targets this object, or an ancestor of this
object.

This property is automatically set to true when a localization table's
[`Class.LocalizationTable.Root`](LocalizationTable.md) targets this object, or an ancestor of this
object. [`LocalizationTables`](LocalizationTable.md) with their
[`Class.LocalizationTable.Root`](LocalizationTable.md) property pointed at an instance will
localize all [`Class.TextLabel.TextButton`](TextLabel.md) that are descendants of the root
instance.

- **Type:** `boolean`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This item is deprecated. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Localization
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** UI

### GuiBase2d.RootLocalizationTable

A reference to a [`Class.LocalizationTable`](LocalizationTable.md) to be used to apply automated
localization to this [`Class.GuiBase2d`](GuiBase2d.md) and its descendants.

A reference to a [`Class.LocalizationTable`](LocalizationTable.md) to be used to apply automated
localization to this [`Class.GuiBase2d`](GuiBase2d.md) and its descendants.
[`AutoLocalize`](GuiBase2d.md) must be set to `true` on the
[`Class.GuiBase2d`](GuiBase2d.md) and its ancestors for automated localization to be
applied.

You can set this to reference a [`Class.LocalizationTable`](LocalizationTable.md) anywhere in the
[`Class.DataModel`](DataModel.md). The [`Class.GuiBase2d`](GuiBase2d.md) object and all of its children
will try to use that specific [`Class.LocalizationTable`](LocalizationTable.md) and its ancestors
for automatic text replacement before using the tables under
[`Class.LocalizationService`](LocalizationService.md) in an undefined order and the cloud table.

If there is no translation available in the referenced table, it will look
for a translation in the parent of that table, if it is also a
[`Class.LocalizationTable`](LocalizationTable.md), and so on.

See also [`Class.LocalizationService:GetTableEntries()`](LocalizationService.md) which explains how
the [`RootLocalizationTable`](GuiBase2d.md) is used
for automated localization.

- **Type:** `LocalizationTable`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Localization
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase2d.SelectionBehaviorDown

Customizes gamepad selection behavior in the down direction.

[`SelectionBehaviorDown`](GuiBase2d.md) customizes
how gamepad selection moves in the down direction out of a selection
group. It only has an effect when
[`SelectionGroup`](GuiBase2d.md) is `true`;
`SelectionGroup` is `false` by default, and while it remains `false` this
property has no effect.

Its default value is [`Enum.SelectionBehavior.Escape`](../enums/SelectionBehavior.md), which prioritizes
buttons within the selection group but allows the selection to move to a
[`Class.GuiObject`](GuiObject.md) outside the group in the down direction if no suitable
button is found inside. Setting it to [`Enum.SelectionBehavior.Stop`](../enums/SelectionBehavior.md)
instead constrains the selection to the group, preventing it from moving
downward out of the group.

See also [`SelectionGroup`](GuiBase2d.md).

- **Type:** `SelectionBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase2d.SelectionBehaviorLeft

Customizes gamepad selection behavior in the left direction.

[`SelectionBehaviorLeft`](GuiBase2d.md) customizes
how gamepad selection moves in the left direction out of a selection
group. It only has an effect when
[`SelectionGroup`](GuiBase2d.md) is `true`;
`SelectionGroup` is `false` by default, and while it remains `false` this
property has no effect.

Its default value is [`Enum.SelectionBehavior.Escape`](../enums/SelectionBehavior.md), which prioritizes
buttons within the selection group but allows the selection to move to a
[`Class.GuiObject`](GuiObject.md) outside the group in the left direction if no suitable
button is found inside. Setting it to [`Enum.SelectionBehavior.Stop`](../enums/SelectionBehavior.md)
instead constrains the selection to the group, preventing it from moving
leftward out of the group.

See also [`SelectionGroup`](GuiBase2d.md).

- **Type:** `SelectionBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase2d.SelectionBehaviorRight

Customizes gamepad selection behavior in the right direction.

[`SelectionBehaviorRight`](GuiBase2d.md) customizes
how gamepad selection moves in the right direction out of a selection
group. It only has an effect when
[`SelectionGroup`](GuiBase2d.md) is `true`;
`SelectionGroup` is `false` by default, and while it remains `false` this
property has no effect.

Its default value is [`Enum.SelectionBehavior.Escape`](../enums/SelectionBehavior.md), which prioritizes
buttons within the selection group but allows the selection to move to a
[`Class.GuiObject`](GuiObject.md) outside the group in the right direction if no suitable
button is found inside. Setting it to [`Enum.SelectionBehavior.Stop`](../enums/SelectionBehavior.md)
instead constrains the selection to the group, preventing it from moving
rightward out of the group.

See also [`SelectionGroup`](GuiBase2d.md).

- **Type:** `SelectionBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase2d.SelectionBehaviorUp

Customizes gamepad selection behavior in the up direction.

[`SelectionBehaviorUp`](GuiBase2d.md) customizes how
gamepad selection moves in the up direction out of a selection group. It
only has an effect when [`SelectionGroup`](GuiBase2d.md) is
`true`; `SelectionGroup` is `false` by default, and while it remains
`false` this property has no effect.

Its default value is [`Enum.SelectionBehavior.Escape`](../enums/SelectionBehavior.md), which prioritizes
buttons within the selection group but allows the selection to move to a
[`Class.GuiObject`](GuiObject.md) outside the group in the up direction if no suitable
button is found inside. Setting it to [`Enum.SelectionBehavior.Stop`](../enums/SelectionBehavior.md)
instead constrains the selection to the group, preventing it from moving
upward out of the group.

See also [`SelectionGroup`](GuiBase2d.md).

- **Type:** `SelectionBehavior`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

### GuiBase2d.SelectionGroup

Allows customization of gamepad selection movement.

Allows for customization of how gamepad selection can move between
buttons, which are descendants of the selection group, leave the group,
and select other buttons.

Setting [`SelectionGroup`](GuiBase2d.md) to `true` exposes
the [`SelectionBehaviorUp`](GuiBase2d.md),
[`SelectionBehaviorDown`](GuiBase2d.md),
[`SelectionBehaviorLeft`](GuiBase2d.md), and
[`SelectionBehaviorRight`](GuiBase2d.md)
properties. For these selection behaviors, a setting of
[`Enum.SelectionBehavior.Escape`](../enums/SelectionBehavior.md) (default) means the gamepad selection
tries to first find a selection within the selection group and only moves
outside if it does not find a suitable button. Alternatively, a setting of
[`Enum.SelectionBehavior.Stop`](../enums/SelectionBehavior.md) means gamepad selection only looks within
the selection group and does not move outside of the group from the
selection behavior direction.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Selection
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** UI

## Events

### GuiBase2d.SelectionChanged

Fires when the gamepad selection moves to, leaves, or changes within the
connected [`Class.GuiBase2d`](GuiBase2d.md) or any descendant
[`GuiObjects`](GuiObject.md).

This event fires when the gamepad selection moves to, leaves, or changes
within the connected [`Class.GuiBase2d`](GuiBase2d.md) or any descendant
[`GuiObjects`](GuiObject.md). When the selection highlight moves to a
[`Class.GuiObject`](GuiObject.md), the event bubbles from that [`Class.GuiObject`](GuiObject.md) to all of
its ancestors, informing them that the selection has
changed/entered/exited to a [`Class.GuiObject`](GuiObject.md) in their descendant tree.

- **security:** None
- **capabilities:** UI

**Parameters**

- `amISelected` (`boolean`) — True if the new selection matches the attached GuiBase2d.
- `previousSelection` (`GuiObject`) — The [`Class.GuiObject`](GuiObject.md) that was previously selected before the selection changed, or nil if nothing was selected.
- `newSelection` (`GuiObject`) — The [`Class.GuiObject`](GuiObject.md) that is now selected after the selection changed, or nil if nothing is selected.
