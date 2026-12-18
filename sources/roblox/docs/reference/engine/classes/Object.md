---
title: "Object"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Object.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Object.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Object
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 338450f259d5acec7f739498c824b884bc86c57d7bc2fd16b54da3797eb113c5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Object

`Object` is the base class for all classes in the Roblox class hierarchy.

- **Kind:** class
- **Memory category:** Instances
- **Tags:** NotCreatable, NotReplicated
- **Descendants:** Capture, ConfigSnapshot, EditableImage, EditableMesh, Instance, Logger, MLSession, TestCase, TestExecutionContext, TestFailure, TestResult, TestRunResult, TestSuite, VideoSampler, WebStreamClient, VirtualInput, PluginConnection

## Description

`Object` is the base class for all classes in the Roblox class hierarchy.
Every other class that the Roblox Engine defines inherits all of the members
of `Object`. It is not possible to directly create an `Object`.

## Properties

### Object.ClassName

A read-only string representing the class this [`Class.Object`](Object.md) belongs to.

A read-only string representing the class this [`Class.Object`](Object.md) belongs to.

This property can be used with various other functions that are used to
identify objects by type, such as [`Class.Object:IsA()`](Object.md) or
[`Class.Instance:FindFirstChildOfClass()`](Instance.md).

Note this property is read only and cannot be altered by scripts.
Developers wishing to change an object's class will instead have to create
a new [`Class.Object`](Object.md).

Unlike [`Class.Object:IsA()`](Object.md), ClassName can be used to check if an object
belongs to a specific class ignoring class inheritance. For example:

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Object-ClassName
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Object.className

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of [`Class.Object.ClassName`](Object.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### Object:GetPropertyChangedSignal

Get an event that fires when a given property of the object changes.

This method returns an event that behaves exactly like the
[`Changed`](Object.md) event, except that it only fires when the
given property changes. It's generally a good idea to use this method
instead of a connection to [`Changed`](Object.md) with a function
that checks the property name. Subsequent calls to this method on the same
object with the same property name return the same event.

[`Class.ValueBase`](ValueBase.md) objects, such as [`Class.IntValue`](IntValue.md) and
[`Class.StringValue`](StringValue.md), use a modified [`Changed`](Object.md) event
that fires with the contents of their `Value` property. As such, this
method provides a way to detect changes in other properties of those
objects.

Note that this event will not pass any arguments to a connected function,
so the value of the changed property must be read directly within a
script.

###### Limitations

The event returned by this method does **not** fire for physics-related
changes, such as when the [`CFrame`](BasePart.md),
[`AssemblyLinearVelocity`](BasePart.md),
[`AssemblyAngularVelocity`](BasePart.md),
[`Position`](BasePart.md), or
[`Orientation`](BasePart.md) properties of a [`Class.BasePart`](BasePart.md)
change due to gravity. To detect changes in these properties, consider
using a physics-based event like [`Class.RunService.PreSimulation`](RunService.md).

Additionally, the returned event may not fire on every modification of
properties that change very frequently, and/or it may not fire for such
properties at all. It's recommended that you carefully test for property
changes that impact game logic.

- **Code samples:** Changed-Old-to-New, Changed-and-GetPropertyChangedSignal
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `property` (`string`) — The property to connect to.

**Returns**

- `RBXScriptSignal` — A signal that fires whenever the property changes.

### Object:IsA

Returns true if an object's class matches or inherits from a given class.

IsA returns true if the object's class is **equivalent to** or a
**subclass** of a given class. This function is similar to the
**instanceof** operators in other languages, and is a form of
[type introspection](https://en.wikipedia.org/wiki/Type_introspection). To
ignore class inheritance, test the [`ClassName`](Object.md)
property directly instead. For checking native Luau data types (number,
string, etc) use the functions `type` and `typeof`.

Most commonly, this function is used to test if an object is some kind of
part, such as [`Class.Part`](Part.md) or [`Class.WedgePart`](WedgePart.md), which inherits from
[`Class.BasePart`](BasePart.md) (an abstract class). For example, if your goal is to
change all of a character's limbs to the same color, you might use
[`GetChildren`](Instance.md) to iterate over the children,
then use IsA to filter non-[`Class.BasePart`](BasePart.md) objects which lack the
[`Datatype.BrickColor`](../datatypes/BrickColor.md) property:

```lua
local Players = game:GetService("Players")

local function paintFigure(character, color)
	-- Iterate over the child objects of the character
	for _, child in character:GetChildren() do
		-- Filter out non-part objects, such as Shirt, Pants and Humanoid
		-- R15 use MeshPart and R6 use Part, so we use BasePart here to detect both:
		if child:IsA("BasePart") then
			child.BrickColor = color
		end
	end
end
paintFigure(Players.Player.Character, BrickColor.new("Bright blue"))
```

Since all classes inherit from [`Class.Object`](Object.md), calling
`object:IsA("Object")` will always return true.

- **Tags:** CustomLuaState
- **Code samples:** Instance-IsA1
- **security:** None
- **thread_safety:** Safe

**Parameters**

- `className` (`string`) — The class against which the Object's class will be checked. Case-sensitive.

**Returns**

- `boolean` — Describes whether the Object's class matched or is a subclass of the given class.

### Object:isA

- **Tags:** Deprecated, CustomLuaState
- **Deprecated:** This deprecated function is a variant of [`Class.Object:IsA()`](Object.md) which should
be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `className` (`string`)

**Returns**

- `boolean`

## Events

### Object.Changed

Fires immediately after a property of the object changes, with some
limitations.

This event fires immediately after an object property is changed, with
some exceptions (see below). The new value of a changed property is
**not** passed as a parameter. Instead, you can access it using
`object[property]`:

```
object.Changed:Connect(function(property)
	print("The new property's value is", object[property])
end)
```

- If you are only interested in listening for changes to one specific
  property, consider using the
  [`GetPropertyChangedSignal()`](Object.md)
  method instead.
- To listen for changes in attributes, see
  [`Class.Instance:GetAttributeChangedSignal()`](Instance.md) and
  [`Class.Instance.AttributeChanged`](Instance.md).
- To detect when children are added or removed, see
  [`Class.Instance.ChildAdded`](Instance.md) and [`Class.Instance.ChildRemoved`](Instance.md).

For [`Class.ValueBase`](ValueBase.md) objects such as [`Class.IntValue`](IntValue.md) and
[`Class.StringValue`](StringValue.md), this event only fires when the object's `Value`
property changes. To detect other changes in [`Class.ValueBase`](ValueBase.md) objects,
use [`GetPropertyChangedSignal()`](Object.md).

###### Limitations

This event does **not** fire for physics-related changes, such as when the
[`CFrame`](BasePart.md),
[`AssemblyLinearVelocity`](BasePart.md),
[`AssemblyAngularVelocity`](BasePart.md),
[`Position`](BasePart.md), or
[`Orientation`](BasePart.md) properties of a [`Class.BasePart`](BasePart.md)
change due to gravity. To detect changes in these properties, consider
using a physics-based event like [`Class.RunService.PreSimulation`](RunService.md).
Similarly, the `Changed` event does not fire when
[`AssemblyMass`](BasePart.md) updates due to a change in
material, size, or density for a welded part (but the event does fire for
[`Mass`](BasePart.md) if you modify a part's size).

For properties that change frequently, the `Changed` event might not fire
for every modification, or it might not fire at all. **If a property
change impacts your game logic, test carefully** to ensure the event is
firing as you expect.

- **Code samples:** Changed-Event, Change-Detector
- **security:** None

**Parameters**

- `property` (`string`) — The name of the property that changed.
