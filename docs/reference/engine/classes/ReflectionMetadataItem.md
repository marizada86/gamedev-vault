---
title: "ReflectionMetadataItem"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ReflectionMetadataItem.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ReflectionMetadataItem.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ReflectionMetadataItem
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1a361046f1c7c41f4c94d2efe01222a761fabec48c901c84bd048fefedcf2ebc
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ReflectionMetadataItem

Acts as abstract properties for generic information about Classes, Members,
Enums, and EnumItems.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable
- **Descendants:** ReflectionMetadataClass, ReflectionMetadataEnum, ReflectionMetadataEnumItem, ReflectionMetadataMember

## Description

Acts as abstract properties for generic information about Classes, Members,
Enums, and EnumItems.

## Properties

### ReflectionMetadataItem.Browsable

Whether or not this can be seen in studio.

When this value is true, it means that this property/class can be seen in
Studio, e.g. in the explorer.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.ClassCategory

Describes the category of this class.

The category name used to group this class in Studio's Insert Object
window. When set, the class is listed under a heading matching this
category; when left at its default empty string, the class is grouped
under "Uncategorized". This applies to class-level reflection metadata and
has no effect on individual members.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.ClientOnly

Whether this item is only meaningful on the client.

When this value is true, this reflection item is only meaningful on the
client and shouldn't be read or set on the server. Defaults to false.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.Constraint

Describes a constraint for a single-argument function whose argument type
is a [`Class.Object.ClassName`](Object.md).

Describes a constraint for a single-argument function whose argument type
is a [`Class.Object.ClassName`](Object.md). Currently there are two constraints
available:

<table>
<tbody><tr>
<th>Constraint</th>
<th>Description</th>
</tr>
<tr>
<td>isScriptCreatable</td>
<td>The specified class must be creatable with Instance.new</td>
</tr>
<tr>
<td>isService</td>
<td>The specified class must be a service.</td>
</tr>
</tbody></table>

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.Deprecated

Whether or not this item is deprecated.

When an object is deprecated, it should not be used anymore for new
scripts.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.EditingDisabled

Toggles whether this property can be edited from the Properties window.

When this value is true, the property is shown as read-only in Studio's
Properties window: its value is still displayed but cannot be edited
there. Defaults to false, in which case the property can be edited
normally.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.EditorType

Names the editor used for this property in the Properties window.

Identifies the specialized editor used to display and edit this property
in Studio's Properties window. Defaults to an empty string, in which case
the default editor for the property's value type is used.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.FFlag

Names a setting that controls whether this item is browsable.

Names a Studio setting whose state controls whether this item is
browsable. When set, the item is hidden unless that setting is on;
prefixing the name with `!` inverts this. Defaults to an empty string, in
which case visibility is governed only by
[`Class.ReflectionMetadataItem.Browsable`](ReflectionMetadataItem.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.IsBackend

Vague value for showing if this depends on backend stuff.

This should determine if a method needs to use stuff on the Roblox main
servers. This property isn't applied where it should be, though.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.PropertyOrder

The sort position of this property within its category in the Properties
window.

Controls where this property appears relative to others in its category in
the Properties window; lower values appear higher. Defaults to 5000, which
leaves room to order properties before or after those that have no
explicit order.

- **Type:** `int`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.ScriptContext

Describes the context where this member can be used. If set to "Server",
this member will not be available to auto fill when editing a
[`Class.LocalScript`](LocalScript.md). If set to "Client", this member will not be available
to auto fill when editing a [`Class.Script`](Script.md).

Describes the context where this member can be used. If set to
<a href="../../../luau/strings.md">"Server"</a>, this member will not be
available to auto fill when editing a [`Class.LocalScript`](LocalScript.md). If set to
<a href="../../../luau/strings.md">"Client"</a>, this member will not be
available to auto fill when editing a [`Class.Script`](Script.md).

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.ServerOnly

Whether this item is only meaningful on the server.

When this value is true, this reflection item is only meaningful on game
servers and shouldn't be read or set on the client. Defaults to false.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.SliderScaling

The scaling mode for this property's slider bar in the Properties window.

Determines how the Properties-window slider maps tick positions to values
between [`Class.ReflectionMetadataItem.UIMinimum`](ReflectionMetadataItem.md) and
[`Class.ReflectionMetadataItem.UIMaximum`](ReflectionMetadataItem.md). When set to "Square", the slider
uses a quadratic mapping so that ticks near the minimum give finer
control; any other value, including the default empty string, uses a
linear mapping. The slider only takes effect when its range is configured
through [`Class.ReflectionMetadataItem.UIMinimum`](ReflectionMetadataItem.md),
[`Class.ReflectionMetadataItem.UIMaximum`](ReflectionMetadataItem.md), and
[`Class.ReflectionMetadataItem.UINumTicks`](ReflectionMetadataItem.md), which all default to 0.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.UIMaximum

The maximum value of this property. Used with
[`Class.ReflectionMetadataItem.UIMinimum`](ReflectionMetadataItem.md) to control the slider bar of this
property in the `Properties` window.

The upper bound of the slider shown for this numeric property in Studio's
Properties window, used together with
[`Class.ReflectionMetadataItem.UIMinimum`](ReflectionMetadataItem.md). Both default to 0, and Studio
only shows a slider when the minimum and maximum differ; with the default
values the property is edited through a plain input field with no slider.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.UIMinimum

The minimum value of this property. Used with
[`Class.ReflectionMetadataItem.UIMaximum`](ReflectionMetadataItem.md) to control the slider bar of this
property in the `Properties` window.

The lower bound of the slider shown for this numeric property in Studio's
Properties window, used together with
[`Class.ReflectionMetadataItem.UIMaximum`](ReflectionMetadataItem.md). Both default to 0, and Studio
only shows a slider when the minimum and maximum differ; with the default
values the property is edited through a plain input field with no slider.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`

### ReflectionMetadataItem.UINumTicks

The number of potential values the property's slider bar can be set to,
[`Class.ReflectionMetadataItem.UIMinimum`](ReflectionMetadataItem.md) and
[`Class.ReflectionMetadataItem.UIMaximum`](ReflectionMetadataItem.md).

The number of discrete tick positions on this property's Properties-window
slider, mapping each tick to a value between
[`Class.ReflectionMetadataItem.UIMinimum`](ReflectionMetadataItem.md) and
[`Class.ReflectionMetadataItem.UIMaximum`](ReflectionMetadataItem.md). Defaults to 0, in which case
Studio substitutes a built-in default number of intervals. It only takes
effect when the slider is active, which requires
[`Class.ReflectionMetadataItem.UIMinimum`](ReflectionMetadataItem.md) and
[`Class.ReflectionMetadataItem.UIMaximum`](ReflectionMetadataItem.md) to be set to different values.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Reflection
- **serialization:** `{"can_load":true,"can_save":true}`
