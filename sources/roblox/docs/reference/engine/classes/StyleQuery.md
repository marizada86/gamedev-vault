---
title: "StyleQuery"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StyleQuery.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StyleQuery.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StyleQuery
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bb02c201a017d14312391aa1eeefef5801a564979a7980f693594da14c816bb4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StyleQuery

Instance used to set conditions such as `"MaxSize"` and `"PreferredInput"` for
a [`Class.StyleRule`](StyleRule.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

`StyleQuery` is an instance used to set conditions like `"MaxSize"` and
`"PreferredInput"` for a [`Class.StyleRule`](StyleRule.md). If the conditions are `true`, the
rule's `@` selector is enabled. This is helpful to author styling with dynamic
container sizes and cross-platform UI.

## Properties

### StyleQuery.IsActive

A boolean that determines whether a [`Class.StyleRule.Selector`](StyleRule.md) of `@` will
match the [`Class.StyleQuery`](StyleQuery.md) name.

A boolean that determines whether a [`Class.StyleRule.Selector`](StyleRule.md) of `@` will
match the `StyleQuery` name. For example, if a `StyleQuery` named
`SmGamepad` has conditions set for [`Class.UserInputService.PreferredInput`](UserInputService.md)
of [`Gamepad`](../enums/PreferredInput.md) and
[`Class.GuiService.ViewportDisplaySize`](GuiService.md) of [`Small`](../enums/DisplaySize.md)
and both of these conditions are `true` (player is playing on a small
display size and using a gamepad), the parent of the `StyleQuery` will
match any [`Class.StyleRule.Selector`](StyleRule.md) `@SmGamepad`.

###### Conditions

<table>
<thead>
  <tr>
    <th>Condition</th>
    <th>Type</th>
    <th>Description</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td><code>AspectRatioRange</code></td>
    <td><code>Datatype.NumberRange</code></td>
    <td>Evaluates to <code>true</code> if the parent width-to-height ratio of <code>Class.GuiBase2d.AbsoluteSize</code> is greater than or equal to <code>AspectRatioRange.Min</code> and less than <code>AspectRatioRange.Max</code>.</td>
  </tr>
  <tr>
    <td><code>MaxSize</code></td>
    <td><code>Datatype.Vector2</code></td>
    <td>Evaluates to <code>true</code> if the parent <code>Class.GuiBase2d.AbsoluteSize</code> is less than <code>MaxSize</code>.</td>
  </tr>
  <tr>
    <td><code>MinSize</code></td>
    <td><code>Datatype.Vector2</code></td>
    <td>Evaluates to <code>true</code> if the parent <code>Class.GuiBase2d.AbsoluteSize</code> is greater than or equal to <code>MinSize</code>.</td>
  </tr>
  <tr>
    <td><code>PreferredInput</code></td>
    <td><code>Enum.PreferredInput</code></td>
    <td>Evaluates to <code>true</code> if <code>PreferredInput</code> matches <code>Class.UserInputService.PreferredInput</code>.</td>
  </tr>
  <tr>
    <td><code>PreferredTextSize</code></td>
    <td><code>Enum.PreferredTextSize</code></td>
    <td>Evaluates to <code>true</code> if <code>PreferredTextSize</code> matches <code>Class.GuiService.PreferredTextSize</code>.</td>
  </tr>
  <tr>
    <td><code>ReducedMotionEnabled</code></td>
    <td>boolean</td>
    <td>Evaluates to <code>true</code> if <code>ReducedMotionEnabled</code> matches <code>Class.GuiService.ReducedMotionEnabled</code>.</td>
  </tr>
  <tr>
    <td><code>ViewportDisplaySize</code></td>
    <td><code>Enum.DisplaySize</code></td>
    <td>Evaluates to <code>true</code> if <code>ViewportDisplaySize</code> matches <code>Class.GuiService.ViewportDisplaySize</code>.</td>
  </tr>
</tbody>
</table>

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** UI

## Methods

### StyleQuery:GetCondition

Returns the value of a specific condition in the `StyleQuery`.

Returns the value of a specific condition in the `StyleQuery`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `name` (`string`) — String name of the condition, for example `"MaxSize"` or `"ViewportDisplaySize"`.

**Returns**

- `Variant` — Value of the condition.

### StyleQuery:GetConditions

Returns a dictionary of key-value pairs describing the conditions set on
the `StyleQuery`.

Returns a dictionary of key-value pairs describing the conditions set on
the `StyleQuery`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Returns**

- `Dictionary` — Dictionary of key-value pairs describing the conditions set on the `StyleQuery`.

### StyleQuery:SetCondition

Sets a new condition (or modifies an existing condition) for the
`StyleQuery`. The `name` parameter should be a valid condition of
`StyleQuery`, and the assigned value should match the condition's value
type, for example [`Datatype.Vector2`](../datatypes/Vector2.md) for `MaxSize` or
[`Enum.PreferredInput`](../enums/PreferredInput.md) for `PreferredInput`.

Attempts to assign invalid condition names such as `"Size"` or `"Input"`
will silently fail. Type mismatches such as [`Datatype.UDim2`](../datatypes/UDim2.md) for `MaxSize`
or `string` for `ReducedMotionEnabled` will also fail.

To set multiple conditions for a `StyleQuery` at once, see
[`SetConditions()`](StyleQuery.md).

- **Code samples:** StyleQuery-SetCondition
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `name` (`string`) — Condition name to set, for example `"MinSize"`.
- `value` (`Variant`) — Condition value to set, for example `Datatype.Vector2.new(100, 0)`.

**Returns**

- `()`

### StyleQuery:SetConditions

Lets you declare and set multiple conditions of the `StyleQuery` at once.

Similar to [`SetCondition()`](StyleQuery.md) but lets you
declare and set multiple conditions of the `StyleQuery` at once. Each
`name` parameter should be a valid condition of `StyleQuery`, and the
assigned value should match the condition's value type, for example
[`Datatype.Vector2`](../datatypes/Vector2.md) for `MaxSize` or [`Enum.PreferredInput`](../enums/PreferredInput.md) for
`PreferredInput`.

Attempts to assign invalid condition names such as `"Size"` or `"Input"`
will silently fail. Type mismatches such as [`Datatype.UDim2`](../datatypes/UDim2.md) for `MaxSize`
or `string` for `ReducedMotionEnabled` will also fail.

To set/update just one condition of a `StyleQuery`, see
[`SetCondition()`](StyleQuery.md).

- **Code samples:** StyleQuery-SetConditions
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** UI

**Parameters**

- `conditions` (`Dictionary`) — Dictionary of key-value pairs defining the conditions to set.

**Returns**

- `()`
