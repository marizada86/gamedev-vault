---
title: "Tool"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Tool.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Tool.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Tool
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bc4b46bc647727b287b890a88a59937dded4091f574ab82b3337c6f2392bd3e0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Tool

An object, such as a weapon, that can be equipped by a [`Class.Humanoid`](Humanoid.md).

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** BackpackItem
- **Code samples:** Explode-Tool-Example, Sword-Tool-Example
- **Descendants:** Flag

## Description

A `Tool` is an object that a [`Class.Humanoid`](Humanoid.md) object can equip. For players,
they are stored in a [`Class.Backpack`](Backpack.md) object parented to a [`Class.Player`](Player.md)
object. In-experience, players may have multiple tools which appear as icons
at the bottom of the screen. Equipping a tool moves it from the
[`Class.Backpack`](Backpack.md) and into a [`Class.Player.Character`](Player.md) model in the
[`Class.Workspace`](Workspace.md). By default, tools are held in the right hand and have a
handle in them, which is a [`Class.BasePart`](BasePart.md) named `Handle` inside (although
one isn't required if [`Class.Tool.RequiresHandle`](Tool.md) is `false`). Tools that are
to be provided to (re)spawning players should be stored in the
[`Class.StarterPack`](StarterPack.md).

## Properties

### Tool.CanBeDropped

Controls whether the player can drop the tool.

The CanBeDropped property controls whether the player can drop the
[`Class.Tool`](Tool.md).

If true, when the backspace button is pressed, the tool will be parented
to [`Class.Workspace`](Workspace.md) and removed from the player's [`Class.Backpack`](Backpack.md). If
false, nothing will happen when backspace is pressed, and the tool will
remain equipped.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### Tool.Enabled

Relates to whether or not the tool can be used.

The **Enabled** property relates to whether or not the [`Class.Tool`](Tool.md) can be
used. This is useful if you want to prevent a player from using a tool,
but don't want to remove it from their [`Class.Backpack`](Backpack.md).

When set to `true`, the player can use the tool. When set to `false`, the
tool is disabled and the player cannot use it; this prevents the tool from
being activated or deactivated by the [`Class.Tool:Activate()`](Tool.md) and
[`Class.Tool:Deactivate()`](Tool.md) methods, and it prevents the
[`Class.Tool.Activated`](Tool.md) and [`Class.Tool.Deactivated`](Tool.md) events from firing.

- **Type:** `boolean`
- **Code samples:** superjump-tool
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** State
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input
- **simulationAccess:** true

### Tool.Grip

Stores the tool's "grip" properties as one [`Datatype.CFrame`](../datatypes/CFrame.md).

The `Grip` property stores the tool's "grip" properties as a single
[`Datatype.CFrame`](../datatypes/CFrame.md). These properties position how the player holds the tool
and include [`GripUp`](Tool.md), [`GripRight`](Tool.md),
[`GripForward`](Tool.md), and [`GripPos`](Tool.md).

- **Type:** `CFrame`
- **Code samples:** grip-stick
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input
- **simulationAccess:** true

### Tool.GripForward

Represents the `R02`, `R12`, and `R22` values of the grip
[`Datatype.CFrame`](../datatypes/CFrame.md) rotation matrix.

One of the properties that specifies a tool's orientation in a character's
hand. This represents the `R02`, `R12`, and `R22` values of the grip
[`Datatype.CFrame`](../datatypes/CFrame.md) rotation matrix.

Other tool properties that control how a character holds a tool include
[`Class.Tool.GripUp`](Tool.md), [`Class.Tool.GripRight`](Tool.md), and [`Class.Tool.GripPos`](Tool.md). All
of these properties are stored in a single [`Datatype.CFrame`](../datatypes/CFrame.md) in the
[`Class.Tool.Grip`](Tool.md) property.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **Code samples:** grip-stick
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### Tool.GripPos

The positional offset of the tool's weld matrix.

This property controls the positional offset of the tool's weld matrix. It
is one of several properties used to position how the player character
holds the tool.

Other properties that control how a character holds a tool include
[`Class.Tool.GripUp`](Tool.md), [`Class.Tool.GripRight`](Tool.md), and [`Class.Tool.GripForward`](Tool.md).
All of these properties are stored in a single [`Datatype.CFrame`](../datatypes/CFrame.md) in the
[`Class.Tool.Grip`](Tool.md) property.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **Code samples:** grip-stick
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### Tool.GripRight

Represents the `R00`, `R10`, and `R20` values of the grip
[`Datatype.CFrame`](../datatypes/CFrame.md) rotation matrix.

One of the properties that specifies a tool's orientation in a character's
hand. This represents the `R00`, `R10`, and `R20` values of the grip
[`Datatype.CFrame`](../datatypes/CFrame.md) rotation matrix.

Other tool properties that control how a character holds a tool include
[`Class.Tool.GripUp`](Tool.md), [`Class.Tool.GripForward`](Tool.md), and [`Class.Tool.GripPos`](Tool.md).
All of these properties are stored in a single [`Datatype.CFrame`](../datatypes/CFrame.md) in the
[`Class.Tool.Grip`](Tool.md) property.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **Code samples:** grip-stick
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### Tool.GripUp

Represents the `R01`, `R11`, and `R21` values of the grip
[`Datatype.CFrame`](../datatypes/CFrame.md) rotation matrix.

One of the properties that specifies a tool's orientation in a character's
hand. This represents the `R01`, `R11`, and `R21` values of the grip
[`Datatype.CFrame`](../datatypes/CFrame.md) rotation matrix.

Other tool properties that control how a character holds a tool include
[`Class.Tool.GripRight`](Tool.md), [`Class.Tool.GripForward`](Tool.md), and
[`Class.Tool.GripPos`](Tool.md). All of these properties are stored in a single
[`Datatype.CFrame`](../datatypes/CFrame.md) in the [`Class.Tool.Grip`](Tool.md) property.

- **Type:** `Vector3`
- **Tags:** Hidden, NotReplicated
- **Code samples:** grip-stick
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Input

### Tool.ManualActivationOnly

Controls whether the [`Class.Tool`](Tool.md) can be activated without executing
[`Class.Tool:Activate()`](Tool.md).

This property controls whether the [`Class.Tool`](Tool.md) can be activated without
explicitly executing [`Class.Tool:Activate()`](Tool.md) in a script.

When set to `true`, the tool will only fire [`Class.Tool.Activated`](Tool.md) when
[`Class.Tool:Activate()`](Tool.md) is called. This also suppresses the
[`Class.ContextActionService:BindActivate()`](ContextActionService.md) function.

When set to `false`, mouse clicks (when the tool is equipped) will also
fire [`Class.Tool.Activated`](Tool.md).

- **Type:** `boolean`
- **Code samples:** sprint-tool
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### Tool.RequiresHandle

Determines whether a [`Class.Tool`](Tool.md) functions without a handle.

This property determines whether a [`Class.Tool`](Tool.md) functions without a
handle.

A tool has a handle when it contains a child part named **Handle**. Tools
with handles typically require the player equipping them to hold an object
to use them, for instance weapons. Tools without handles typically don't
require the player equipping them to hold anything to use them, for
instance "fly" or "summon" tools.

When set to `true`, the tool will function only with a handle. When set to
`false`, the tool will function even without a handle.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

### Tool.ToolTip

Controls the message displayed when the player's mouse hovers over the
tool in their backpack.

The ToolTip property controls the message that will be displayed when the
player's [`Class.Mouse`](Mouse.md) hovers over the [`Class.Tool`](Tool.md) in their
[`Class.Backpack`](Backpack.md).

Generally, the value of this property should describe the what the tool is
or its use. For instance, for a shovel tool, you may choose to set the
ToolTip to:

```lua
tool.ToolTip = "Shovel"
```

or

```lua
tool.ToolTip = "Use to dig"
```

or

```lua
tool.ToolTip = "Shovel - Use to dig"
```

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Appearance
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Input

## Methods

### Tool:Activate

Simulates activation of the [`Class.Tool`](Tool.md).

This function simulates activation of the [`Class.Tool`](Tool.md). The tool must be
equipped for this function to work.

- **Code samples:** invisibility-tool
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

### Tool:Deactivate

Simulates deactivation of the [`Class.Tool`](Tool.md).

This function simulates deactivation of the [`Class.Tool`](Tool.md). The tool must be
equipped for this function to work.

- **Code samples:** invisibility-tool
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Input

**Returns**

- `()`

## Events

### Tool.Activated

Fires when the player clicks while the tool is equipped.

This event fires when the player clicks while the [`Class.Tool`](Tool.md) is
equipped. It is **not** fired if the <kbd>Ctrl</kbd> key is pressed during
the click.

This event is typically used to perform an action when the player uses the
tool, for instance to launch a rocket from a rocket launcher weapon tool.

The below code, when placed in a [`Class.LocalScript`](LocalScript.md), creates a tool in
the local player's [`Class.Backpack`](Backpack.md) and prints "Tool activated" when the
player clicks while the created tool is equipped.

- **Code samples:** Tool-Activated
- **security:** None
- **capabilities:** Input

### Tool.Deactivated

Fires when the player releases their click while the tool is equipped and
activated.

This event fires when the player releases their click while the
[`Class.Tool`](Tool.md) is equipped and activated. It is typically used to perform an
action when the player stops using a tool.

The below code, when placed in a [`Class.LocalScript`](LocalScript.md), creates a tool in
the local player's [`Class.Backpack`](Backpack.md) and prints "Tool deactivated" when the
player releases their click while the tool is equipped and activated.

- **Code samples:** Tool-Deactivated
- **security:** None
- **capabilities:** Input

### Tool.Equipped

Fires when the tool is equipped.

This event fires when a player equips the [`Class.Tool`](Tool.md) (takes it out of
their [`Class.Backpack`](Backpack.md)).

The opposite of this event, [`Class.Tool.Unequipped`](Tool.md), can be used to
determine when the player unequips the tool by putting it in their
backpack.

Note that this event does **not** fire when [`Class.Tool.RequiresHandle`](Tool.md) is
enabled and no handle is present.

- **Code samples:** Tool-Equipped1
- **security:** None
- **capabilities:** Input

**Parameters**

- `mouse` (`Mouse`) — The player's mouse.

### Tool.Unequipped

Fires when the tool is unequipped.

This event fires when a player unequips the [`Class.Tool`](Tool.md) (puts it in their
[`Class.Backpack`](Backpack.md)).

The opposite of this event, [`Class.Tool.Equipped`](Tool.md), can be used to
determine when the player equips the tool by taking it out of their
backpack.

Note that this event does **not** fire when [`Class.Tool.RequiresHandle`](Tool.md) is
enabled and no handle is present.

- **security:** None
- **capabilities:** Input
