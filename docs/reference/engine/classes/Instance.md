---
title: "Instance"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Instance.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Instance.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Instance
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1f6cce181ce587c9fa005bcbf4019f2281fcaddcc9b3e187838d09ad17720099
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Instance

`Instance` is the base class for all classes in the Roblox class hierarchy
which can be part of the [`Class.DataModel`](DataModel.md) tree.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotBrowsable
- **Descendants:** 354 classes (list omitted; see the class index)

## Description

`Instance` is the base class for all classes in the Roblox class hierarchy
which can be part of the [`Class.DataModel`](DataModel.md) tree.

It is not possible to directly create root `Instance` objects, but the special
[`Datatype.Instance.new()`](../datatypes/Instance.md) constructor creates objects via code, taking the
name of the class as a parameter and returning the created object.

## Properties

### Instance.Archivable

Determines if an [`Class.Instance`](Instance.md) and its descendants can be cloned using
[`Class.Instance:Clone()`](Instance.md), and can be saved/published.

This property determines whether the instance should be included when the
experience is published or saved, or when [`Clone()`](Instance.md)
is called on one of the instance's ancestors. Calling
[`Clone()`](Instance.md) directly on an instance will return `nil`
if that instance is **not** [`Archivable`](Instance.md).

Copying an object in Studio using the **Duplicate** or **Copy**/**Paste**
options will ignore its own [`Archivable`](Instance.md)
property and set [`Archivable`](Instance.md) to `true` for the
copy.

- **Type:** `boolean`
- **Code samples:** Instance-Archivable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":false}`

### Instance.archivable

- **Type:** `boolean`
- **Tags:** Hidden, NotReplicated, Deprecated
- **Deprecated:** This deprecated property is a variant of [`Class.Instance.Archivable`](Instance.md) which
should be used instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":false}`

### Instance.Capabilities

The set of capabilities allowed to be used for scripts inside this
container.

The set of capabilities allowed to be used for scripts inside this
instance. For the capabilities to take effect, [`Class.Instance.Sandboxed`](Instance.md)
property must be enabled.

This property is used by an experimental feature. See
[script capabilities](../../../scripting/capabilities.md) for further
details.

- **Type:** `SecurityCapabilities`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Permissions
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** CapabilityControl

### Instance.IsInSandbox

Indicates whether the instance is inside a sandboxed container.

This read-only property returns `true` if the instance is contained within
a sandboxed container — that is, if the instance itself or any of its
ancestors has [`Class.Instance.Sandboxed`](Instance.md) enabled. Otherwise it returns
`false`.

This property is not scriptable and is only visible in Studio's Properties
window. See [script capabilities](../../../scripting/capabilities.md) for
further details.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Permissions
- **serialization:** `{"can_load":false,"can_save":false}`

### Instance.Name

A non-unique identifier of the [`Class.Instance`](Instance.md).

A non-unique identifier of the [`Class.Instance`](Instance.md). Names are used to keep
the object hierarchy organized, along with allowing scripts to access
specific objects. The name of an instance cannot exceed 100 characters in
size.

The name of an object is often used to access the object through the data
model hierarchy using the following methods:

```
local Workspace = game:GetService("Workspace")

local baseplate = Workspace.Baseplate
local baseplate = Workspace["Baseplate"]
local baseplate = Workspace:FindFirstChild("BasePlate")
```

In order to make an object accessible using the dot operator (`.`), its
name must start with an underscore or letter, and the rest of the name can
only contain letters, numbers, or underscores (no other special
characters). If an object's name does not follow this syntax, it will not
be accessible using the dot operator and Luau will not interpret its name
as an identifier.

If more than one object with the same name are siblings, any attempt to
index an object by that name will return only one of the objects, similar
to [`Class.Instance:FindFirstChild()`](Instance.md), but not always the desired object.
If a specific object needs to be accessed through code, it's recommended
to give it a unique name or guarantee that none of its siblings share the
same name.

See also [`Class.Instance:GetFullName()`](Instance.md) to obtain a full name including
the object's hierarchy.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### Instance.Parent

Determines the hierarchical parent of the [`Class.Instance`](Instance.md).

The `Parent` property determines the hierarchical parent of the
[`Class.Instance`](Instance.md). The following terminology is commonly used when talking
about how this property is set:

- An object is a **child** of, or is **parented to**, another object when
  its `Parent` is set to that object.

- The **descendants** of an [`Class.Instance`](Instance.md) are the children of that
  object, plus the descendants of the children as well.

- The **ancestors** of an [`Class.Instance`](Instance.md) are all the objects that the
  instance is a descendant of.

It is from the `Parent` property that many other API members get their
name, such as [`GetChildren()`](Instance.md) and
[`FindFirstChild()`](Instance.md). This property is also
used to manage whether an object exists in the experience or needs to be
removed. As long as an object's parent is in the [`Class.DataModel`](DataModel.md), is
stored in a variable, or is referenced by another object's property, the
object remains in the experience; otherwise, the object will automatically
be removed.

Calling [`Destroy()`](Instance.md) will set the `Parent` of an
[`Class.Instance`](Instance.md) and all of its descendants to `nil`, and also **lock**
the `Parent` property. An error is raised when setting the `Parent` of a
destroyed object.

Newly created objects using [`Datatype.Instance.new()`](../datatypes/Instance.md) will not have a
parent, and usually will not be visible or function until one is set.

###### Object Replication

An object created by the server will not replicate to clients until it is
parented to some object that is replicated. When creating an object and
setting many properties, it's recommended to set the `Parent` property
**last**. This ensures the object replicates once, instead of replicating
many property changes.

```lua
local Workspace = game:GetService("Workspace")

-- Set new instance's parent last (recommended)
local part = Instance.new("Part")
part.Position = Vector3.new(0, 10, 0)
part.Parent = Workspace
```

However, if parenting parts to a [`Class.Model`](Model.md) whose parent hasn't been
set yet, parenting each part to that model is acceptable since the model
would not have replicated.

- **Type:** `Instance`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`

### Instance.PredictionMode

Reflects the client-side prediction mode applied to the instance under
server-authoritative physics.

This property reflects the [`Enum.PredictionMode`](../enums/PredictionMode.md) currently applied to the
instance, which determines whether the instance's state is predicted on
the client ahead of the authoritative server state under
server-authoritative physics. It defaults to
[`Automatic`](../enums/PredictionMode.md).

This property is read-only and cannot be assigned directly from a script;
the prediction mode is set through [`Class.RunService:SetPredictionMode()`](RunService.md).
The property is shown in Studio's Properties window only when the
experience uses server-authoritative physics.

- [`Automatic`](../enums/PredictionMode.md) (default) — the engine automatically
  decides whether to predict the instance. Currently, only
  [`BaseParts`](BasePart.md) near the local player character's
  [`Class.Humanoid`](Humanoid.md) are predicted, within a dynamic radius that grows and
  shrinks based on the device's capacity to handle the simulation load.
- [`On`](../enums/PredictionMode.md) — the instance is always predicted. If it is a
  [`Class.BasePart`](BasePart.md), its physics properties are predicted ahead of the
  replicated authoritative server state, and mismatches in the instance's
  attributes between the client and server cause a rollback and
  resimulation.
- [`Off`](../enums/PredictionMode.md) — the instance is not predicted, and regular
  network ownership semantics apply.

- **Type:** `PredictionMode`
- **Tags:** ReadOnly, NotReplicated, NotScriptable
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Instance.RobloxLocked

A deprecated property that used to protect [`Class.CoreGui`](CoreGui.md) objects.

This property used to protect objects in the [`Class.CoreGui`](CoreGui.md) service from
being altered by users in an unauthorized manner. It has been deprecated
and does not do anything.

- **Type:** `boolean`
- **Tags:** Hidden
- **Deprecated:** This property is deprecated and does not do anything.
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Instance.Sandboxed

When enabled, the instance can only access abilities in its `Capabilities`
list.

Turns the instance to be a **sandboxed container**, an experimental
feature which limits the actions that scripts inside a particular
container can perform. See
[script capabilities](../../../scripting/capabilities.md) for further
details.

- **Type:** `boolean`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Permissions
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** CapabilityControl

### Instance.UniqueId

A unique identifier for the instance.

A unique identifier for the instance, distinct from [`Class.Instance.Name`](Instance.md)
which is not necessarily unique. This property is visible in the
Properties window in Studio but is not readable or writable from scripts.

- **Type:** `UniqueId`
- **Tags:** NotReplicated
- **security:** `{"read":"RobloxScriptSecurity","write":"RobloxEngineSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### Instance:AddTag

Applies a tag to the instance.

This method applies a tag to the instance, with no effect if the tag is
already applied. Successfully adding a tag will fire a signal created by
[`Class.CollectionService:GetInstanceAddedSignal()`](CollectionService.md) with the given tag.

###### Warnings

- An instance's tags that were added client-side will be dropped if the
  server later adds or removes a tag on that instance because the server
  replicates all tags together and overwrites previous tags.

- When tagging an instance, it is common that some resources are used to
  give the tag its functionality, for example event connections or tables.
  To prevent memory leaks, it's a good idea to clean these up (disconnect,
  set to `nil`, etc.) when no longer needed for a tag. Do this when
  calling [`Class.Instance:RemoveTag()`](Instance.md), calling
  [`Class.Instance:Destroy()`](Instance.md), or in a function connected to a signal
  returned by [`Class.CollectionService:GetInstanceRemovedSignal()`](CollectionService.md).

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `tag` (`string`) — The tag to apply to the instance.

**Returns**

- `()`

### Instance:children

Returns an array of the object's children.

The children function returns an array of the object's children.

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by [`Class.Instance:GetChildren()`](Instance.md) which
should be used in all new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Instances` — Array of child objects/instances.

### Instance:ClearAllChildren

This method destroys all of an instance's children.

This method destroys all of an instance's children and descendants.

```
local part = Instance.new("Part")

-- Add some sparkles
for i = 1, 3 do
	local sparkles = Instance.new("Sparkles")
	sparkles.Parent = part

  local sc = Instance.new("Sparkles")
  sc.Parent = sparkles
end

print("Children:", #part:GetChildren())  --> Children: 3

part:ClearAllChildren()

print("Children:", #part:GetChildren())  --> Children: 0
```

If you do not wish to destroy **all** children and descendants, use either
[`Class.Instance:GetChildren()`](Instance.md) or [`Class.Instance:GetDescendants()`](Instance.md) to
loop through those children/descendants and select what to destroy. For
example, the following code sample will destroy all
[`BaseParts`](BasePart.md) descending from a [`Class.Model`](Model.md):

```
local Workspace = game:GetService("Workspace")

local model = Workspace:FindFirstChild("TestModel")

for _, descendant in model:GetDescendants() do
	if descendant:IsA("BasePart") then
		descendant:Destroy()
	end
end
```

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Instance:Clone

Create a copy of an instance and all its descendants, ignoring instances
that are not [`Archivable`](Instance.md).

`Clone()` creates a copy of an instance and all of its descendants,
ignoring all instances that are not
[`Archivable`](Instance.md). The copy of the root instance is
returned by this method and its [`Parent`](Instance.md) is set to
`nil`. Note that if the instance itself has
[`Archivable`](Instance.md) set to `false`, this method will
return `nil`.

If a reference property such as [`Class.ObjectValue.Value`](ObjectValue.md) is set in a
cloned instance, the value of the copy's property depends on the
original's value:

- If a reference property refers to an instance that was **also** cloned,
  the copy will refer to the copy.
- If a reference property refers to an instance that was **not** cloned,
  the same value is maintained in the copy.

- **Code samples:** Clone-Example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CreateInstances
- **simulationAccess:** true

**Returns**

- `Instance` — A copy of the instance, or `nil` if the instance is not [`Archivable`](Instance.md).

### Instance:clone

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Instance:Clone()`](Instance.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** CreateInstances
- **simulationAccess:** true

**Returns**

- `Instance`

### Instance:Destroy

Sets the [`Class.Instance.Parent`](Instance.md) property to `nil`, locks the
[`Class.Instance.Parent`](Instance.md) property, disconnects all connections, and calls
`Destroy()` on all children.

Sets the [`Class.Instance.Parent`](Instance.md) property to `nil`, locks the
[`Class.Instance.Parent`](Instance.md) property, disconnects all connections, and calls
`Destroy()` on all children. This method is the correct way to dispose of
objects that are no longer required.

Disposing of unneeded objects is important, since unnecessary objects and
connections in a place use up memory which can lead to serious performance
issues over time.

As a best practice after calling `Destroy()` on an object, set any
variables referencing the object (or its descendants) to `nil`. This
prevents your code from accessing anything to do with the object.

```lua
local part = Instance.new("Part")
part.Name = "Hello, world"
part:Destroy()
-- Don't do this:
print(part.Name)  --> "Hello, world"
-- Do this to prevent the above line from working:
part = nil
```

Once an [`Class.Instance`](Instance.md) has been destroyed by this method, it cannot be
reused because the [`Class.Instance.Parent`](Instance.md) property is locked. To
**temporarily** remove an object instead of destroying it, set
[`Parent`](Instance.md) to `nil`. For example:

```
local Workspace = game:GetService("Workspace")

object.Parent = nil
task.wait(2)
object.Parent = Workspace
```

To destroy an object after a set amount of time, use
[`Class.Debris:AddItem()`](Debris.md).

- **Code samples:** Instance-Destroy1
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Instance:destroy

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Instance:Destroy()`](Instance.md) which
should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Instance:FindFirstAncestor

Returns the first ancestor of the [`Class.Instance`](Instance.md) whose
[`Class.Instance.Name`](Instance.md) is equal to the given name.

Returns the first ancestor of the [`Class.Instance`](Instance.md) whose
[`Class.Instance.Name`](Instance.md) is equal to the given name.

This method works upwards, meaning it starts at the instance's immediate
[`Class.Instance.Parent`](Instance.md) and works up towards the [`Class.DataModel`](DataModel.md). If no
matching ancestor is found, it returns `nil`.

The following code snippet would find the first ancestor of the object
named `Car`.

```
local car = object:FindFirstAncestor("Car")
```

For variants of this method that find ancestors of a specific class,
please see [`Class.Instance:FindFirstAncestorOfClass()`](Instance.md) and
[`Class.Instance:FindFirstAncestorWhichIsA()`](Instance.md).

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `name` (`string`) — The [`Class.Instance.Name`](Instance.md) to be looked for.

**Returns**

- `Instance?` — The [`Class.Instance`](Instance.md) found.

### Instance:FindFirstAncestorOfClass

Returns the first ancestor of the [`Class.Instance`](Instance.md) whose
[`Class.Object.ClassName`](Object.md) is equal to the given className.

Returns the first ancestor of the [`Class.Instance`](Instance.md) whose
[`Class.Object.ClassName`](Object.md) is equal to the given className.

This method works upwards, meaning it starts at the instance's immediate
[`Class.Instance.Parent`](Instance.md) and works up towards the [`Class.DataModel`](DataModel.md). If no
matching ancestor is found, it returns `nil`.

A common use of this method is finding the [`Class.Model`](Model.md) a
[`Class.BasePart`](BasePart.md) belongs to. For example:

```
local model = part:FindFirstAncestorOfClass("Model")
```

This method is a variant of [`Class.Instance:FindFirstAncestor()`](Instance.md) which
checks the [`Class.Object.ClassName`](Object.md) property rather than
[`Class.Instance.Name`](Instance.md). [`Class.Instance:FindFirstAncestorWhichIsA()`](Instance.md) also
exists, using the [`Class.Object:IsA()`](Object.md) method instead to respect class
inheritance.

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `className` (`string`) — The [`Class.Object.ClassName`](Object.md) to be looked for.

**Returns**

- `Instance?` — The [`Class.Instance`](Instance.md) found.

### Instance:FindFirstAncestorWhichIsA

Returns the first ancestor of the [`Class.Instance`](Instance.md) for whom
[`Class.Object:IsA()`](Object.md) returns true for the given className.

Returns the first ancestor of the [`Class.Instance`](Instance.md) for whom
[`Class.Object:IsA()`](Object.md) returns true for the given className.

This method works upwards, meaning it starts at the instance's immediate
[`Class.Instance.Parent`](Instance.md) and works up towards the [`Class.DataModel`](DataModel.md). If no
matching ancestor is found, it returns `nil`.

Unlike [`Class.Instance:FindFirstAncestorOfClass()`](Instance.md), this method uses
[`Class.Object:IsA()`](Object.md) which respects class inheritance. For example:

```
print(part:IsA("Part"))  --> true
print(part:IsA("BasePart"))  --> true
print(part:IsA("Instance"))  --> true
```

Therefore, the following code sample will return the first
[`Class.BasePart`](BasePart.md) ancestor, regardless of if it is a [`Class.WedgePart`](WedgePart.md),
[`Class.MeshPart`](MeshPart.md) or [`Class.Part`](Part.md).

```
local part = object:FindFirstAncestorWhichIsA("BasePart")
```

See also [`Class.Instance:FindFirstAncestor()`](Instance.md).

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `className` (`string`) — The [`Class.Object.ClassName`](Object.md) to be looked for.

**Returns**

- `Instance?` — The [`Class.Instance`](Instance.md) found.

### Instance:FindFirstChild

Returns the first child of the [`Class.Instance`](Instance.md) found with the given name.

Returns the first child of the [`Class.Instance`](Instance.md) with the given name, or
`nil` if no such child exists. If the optional `recursive` argument is
`true`, this method searches all descendants rather than only the
immediate children of the [`Class.Instance`](Instance.md).

###### Checking the Existence of an Object

`FindFirstChild()` is necessary if you need to verify an object exists
before continuing. Attempting to index a child by name using the dot
operator throws an error if the child doesn't exist.

```lua
local Workspace = game:GetService("Workspace")

-- The following line errors if the part doesn't exist in the workspace
Workspace.Part.Transparency = 0.5
```

A better approach is to use `FindFirstChild()` to first check for `Part`,
then use an `if` statement to run code that needs it.

```lua
local Workspace = game:GetService("Workspace")

local part = Workspace:FindFirstChild("Part")
if part then
	part.Transparency = 0.5
end
```

###### Finding a Child Whose Name Matches a Property

Sometimes the [`Name`](Instance.md) of an object is the same as that
of a property of its [`Parent`](Instance.md). When using the dot
operator, properties take precedence over children if they share a name.

In the following example, a [`Class.Folder`](Folder.md) called `Color` is added to a
[`Class.Part`](Part.md), which also has the [`Class.Part.Color`](Part.md) property. Notice that
`part.Color` refers to the [`Datatype.Color3`](../datatypes/Color3.md) property value, not the child
[`Class.Folder`](Folder.md) instance. A benefit of using
[`FindFirstChild()`](Instance.md) is that the
introduction of new properties does not impose a risk on your code.

```lua
local part = Instance.new("Part")
local folder = Instance.new("Folder")
folder.Name = "Color"
folder.Parent = part
local c1 = part.Color  -- The property
local c2 = part:FindFirstChild("Color")  -- The child folder
```

###### Performance Notes

[`FindFirstChild()`](Instance.md) takes about 20% longer
than using the dot operator and almost 8 times longer than simply storing
a reference to an object. Therefore, you should avoid calling it in
performance-dependent code such as in tight loops or functions connected
to [`Class.RunService.Heartbeat`](RunService.md) and [`Class.RunService.PreRender`](RunService.md). Instead,
store the result in a variable, or consider using
[`ChildAdded`](Instance.md) or
[`WaitForChild()`](Instance.md) to detect when a child of a
given name becomes available.

- **Code samples:** Instance-FindFirstChild1
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `name` (`string`) — The [`Class.Instance.Name`](Instance.md) to be searched for.
- `recursive` (`boolean`, default `false`) — Whether or not the search should be conducted recursively.

**Returns**

- `Instance?` — The [`Class.Instance`](Instance.md) found.

### Instance:findFirstChild

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Instance:FindFirstChild()`](Instance.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `name` (`string`)
- `recursive` (`boolean`, default `false`)

**Returns**

- `Instance`

### Instance:FindFirstChildOfClass

Returns the first child of the [`Class.Instance`](Instance.md) whose
[`ClassName`](Object.md) is equal to the given class name.

Returns the first child of the [`Class.Instance`](Instance.md) whose
[`ClassName`](Object.md) is equal to the given `className`.
Unlike [`Class.Instance:FindFirstChildWhichIsA()`](Instance.md), this method only returns
objects whose class matches `className`, ignoring class inheritance. If no
matching child is found, this method returns `nil`.

- **Code samples:** Instance-FindFirstChildOfClass1
- **security:** None
- **thread_safety:** Safe

**Parameters**

- `className` (`string`) — The [`Class.Object.ClassName`](Object.md) to be looked for.

**Returns**

- `Instance?` — The [`Class.Instance`](Instance.md) found.

### Instance:FindFirstChildWhichIsA

Returns the first child of the [`Class.Instance`](Instance.md) for whom
[`Class.Object:IsA()`](Object.md) returns true for the given className.

Returns the first child of the [`Class.Instance`](Instance.md) for whom
[`Class.Object:IsA()`](Object.md) returns true for the given className.

If no matching child is found, this method returns `nil`. If the optional
recursive argument is true, this method searches all descendants rather
than only the immediate children of the [`Class.Instance`](Instance.md).

Unlike [`Class.Instance:FindFirstChildOfClass()`](Instance.md), this method uses
[`Class.Object:IsA()`](Object.md) which respects class inheritance. For example:

```lua
print(part:IsA("Part")) --> true
print(part:IsA("BasePart")) --> true
print(part:IsA("Instance")) --> true
```

Therefore, the following code sample will return the first
[`Class.BasePart`](BasePart.md) child, regardless of if it is a [`Class.WedgePart`](WedgePart.md),
[`Class.MeshPart`](MeshPart.md) or [`Class.Part`](Part.md).

```
local part = object:FindFirstChildWhichIsA("BasePart")
```

Developers looking for a child by name, should use
[`Class.Instance:FindFirstChild()`](Instance.md) instead.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `className` (`string`) — The [`Class.Object.ClassName`](Object.md) to be searched for.
- `recursive` (`boolean`, default `false`) — Whether or not the search should be conducted recursively.

**Returns**

- `Instance?` — The [`Class.Instance`](Instance.md) found.

### Instance:FindFirstDescendant

Returns the first descendant found with the given [`Class.Instance.Name`](Instance.md).

Returns the first descendant found with the given [`Class.Instance.Name`](Instance.md).

This method is disabled and cannot be used. To find the first descendant
of an instance, consider using the `recursive` parameter on
[`Class.Instance:FindFirstChild()`](Instance.md) instead.

- **security:** None
- **thread_safety:** Safe

**Parameters**

- `name` (`string`) — The [`Class.Instance.Name`](Instance.md) to search for.

**Returns**

- `Instance?` — The [`Class.Instance`](Instance.md) found.

### Instance:GetActor

Returns the [`Class.Actor`](Actor.md) associated with the Instance, if any.

If the [`Class.Instance`](Instance.md) is an [`Class.Actor`](Actor.md), the [`Class.Actor`](Actor.md) itself is
returned. Otherwise, its closest ancestor [`Class.Actor`](Actor.md) is returned. If no
ancestor is an [`Class.Actor`](Actor.md), the result is `nil`.

- **security:** None
- **thread_safety:** Safe

**Returns**

- `Actor?` — The [`Class.Actor`](Actor.md) found.

### Instance:GetAttribute

Returns the value which has been assigned to the given attribute name.

This method returns the value which has been assigned to the given
attribute name. If no attribute has been assigned, `nil` is returned.

For example, the following code snippet sets and then gets the value of
the instance's `InitialPosition` attribute:

```lua
local Workspace = game:GetService("Workspace")

local part = Workspace.Part
part:SetAttribute("InitialPosition", part.Position)

local initialPosition = instance:GetAttribute("InitialPosition")
print(initialPosition)
```

###### See Also

- [`Class.Instance:SetAttribute()`](Instance.md) which sets the attribute with the given
  name to the given value.
- [`Class.Instance:GetAttributes()`](Instance.md) which returns a dictionary of key‑value
  pairs for each of the instance's attributes.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `attribute` (`string`) — The name of the attribute being retrieved.

**Returns**

- `Variant` — The value which has been assigned to the given attribute name. If no attribute has been assigned, `nil` is returned.

### Instance:GetAttributeChangedSignal

Returns an event that fires when the given attribute changes.

This method returns an event that behaves exactly like the
[`Changed`](Object.md) event, except that it only fires when the
specific given attribute changes; effectively it is similar to
[`GetPropertyChangedSignal()`](Object.md) but
for attributes.

It's generally a good idea to use this method instead of a connection to
[`Changed`](Object.md) with a function that checks the attribute
name. Subsequent calls to this method on the same object with the same
attribute name return the same event.

The following code example returns a signal that fires the function
`attributeChanged()` when the part's `InitialPosition` attribute changes:

```lua
local Workspace = game:GetService("Workspace")

local part = Workspace.Part
part:SetAttribute("InitialPosition", part.Position)

local function attributeChanged()
	print("Attribute changed")
end

part:GetAttributeChangedSignal("InitialPosition"):Connect(attributeChanged)
```

See also [`Class.Instance.AttributeChanged`](Instance.md) which fires whenever any
attribute is changed on the instance.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `attribute` (`string`) — The name of the specified attribute for which the change signal is being returned.

**Returns**

- `RBXScriptSignal` — An event that fires when the given attribute changes.

### Instance:GetAttributes

Returns a dictionary of the instance's attributes.

This method returns a dictionary of key‑value pairs for each attribute
where the key is the attribute's name and the value is a non‑`nil` value.

For example, the following code snippet outputs an instance's attributes
and values:

```lua
local Workspace = game:GetService("Workspace")

local part = Workspace.Part
part:SetAttribute("InitialPosition", part.Position)
part:SetAttribute("CanUse", true)

for name, value in part:GetAttributes() do
	print(name .. " = " .. value)
end
```

See also [`Class.Instance:GetAttribute()`](Instance.md) which returns the value that has
been assigned to the given attribute name.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `Dictionary` — A dictionary of string → variant pairs for each attribute where the string is the name of the attribute and the variant is a non-nil value.

### Instance:GetChildren

Returns an array containing all of the instance's children.

Returns an array (a numerically indexed table) containing all of the
instance's direct children, or every [`Class.Instance`](Instance.md) whose
[`Parent`](Instance.md) is equal to the object. The array can be
iterated upon using either a numeric or generic `for` loop:

```lua
local Workspace = game:GetService("Workspace")

-- Numeric loop example
local children = Workspace:GetChildren()
for i = 1, #children do
	local child = children[i]
	print(child.Name .. " is child number " .. i)
end
```

```lua
local Workspace = game:GetService("Workspace")

-- Generic loop example
local children = Workspace:GetChildren()
for i, child in children do
	print(child.Name .. " is child number " .. i)
end
```

Note that the returned array is **not** sorted in any particular order, so
manual sorting (for example using [`Library.table.sort()`](../libraries/table.md)) is advised for
sorting the children returned by this method.

See also the [`GetDescendants()`](Instance.md) method.

- **Code samples:** Instance-GetChildren1
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `Instances` — An array containing the instance's children.

### Instance:getChildren

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Instance:GetChildren()`](Instance.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Instances`

### Instance:GetDebugId

Returns a coded string of the debug ID used internally by Roblox.

Returns a coded string of the debug ID used internally by Roblox. Note
that:

- This item is protected. Attempting to use it in a [`Class.Script`](Script.md) or
  [`Class.LocalScript`](LocalScript.md) will cause an error.
- A debug ID is an ID used in debugging processes. It allows a debugger to
  read each instruction before an application processes it. All objects in
  Roblox act like processes and each run instructions (or 'code') that can
  be debugged if needed.
- This can be helpful for plugins which need to distinguish similar
  objects from one-another (such as objects that share the same name).

- **Tags:** NotBrowsable
- **Code samples:** Instance-GetDebugId1
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `scopeLength` (`int`, default `4`) — The scope length.

**Returns**

- `string` — The Debug ID string.

### Instance:GetDescendants

Returns an array containing all of the descendants of the instance.

This object method returns an array that contains all of the descendants
of that object. Unlike [`Class.Instance:GetChildren()`](Instance.md), which only returns
the immediate children of an object, this method finds every child of the
object, every child of those children, and so on.

Note that the returned array is **not** sorted in any particular order, so
manual sorting (for example using [`Library.table.sort()`](../libraries/table.md)) is advised for
sorting the descendants returned by this method. Also consdier the
[`QueryDescendants()`](Instance.md) method to query
descendants by a combination of selectors and combinators.

- **Tags:** CustomLuaState
- **Code samples:** Instance-GetDescendants1
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `Instances` — An array containing the instance's descendants.

### Instance:GetFullName

Returns a string describing the instance's ancestry.

Returns a string describing the instance's ancestry. The string is a
concatenation of the [`Name`](Instance.md) of the object and its
ancestors, separated by periods. The [`Class.DataModel`](DataModel.md) (`game`) is not
considered. For example, a [`Class.Part`](Part.md) in the [`Class.Workspace`](Workspace.md) may
return [`Class.Workspace.Part`](Workspace.md).

When called on an [`Class.Instance`](Instance.md) that is not a descendant of the
[`Class.DataModel`](DataModel.md), this method considers all ancestors up to and including
the topmost one without a [`Parent`](Instance.md).

This method is useful for logging and debugging. You shouldn't attempt to
parse the returned string for any useful operation; this method does not
escape periods (or any other symbol) in object names. In other words,
although its output often appears to be a valid Luau identifier, it is not
guaranteed.

- **Code samples:** Instance-GetFullName1, instance-getfullname-lua-implementation
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `string` — The full name of the [`Class.Instance`](Instance.md).

### Instance:GetStyled

Returns the styled or explicitly modified value of the specified property,
or else the default property value if it hasn't been styled/modified.

This method returns the styled or explicitly modified value of the
specified property, or else the default property value if it hasn't been
styled/modified. This differs slightly from accessing the property value
directly, such as `[GuiObject].Rotation`, which returns the default or
modified value of the property.

- **Code samples:** Instance-GetStyled
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `name` (`string`) — Name of the property to query.
- `selector` (`string?`) — Optional selector for the pseudo instance you are targeting on the instance.

**Returns**

- `Variant` — The styled or explicitly modified value of the specified property, or else the default property value if it hasn't been styled/modified.

### Instance:GetStyledPropertyChangedSignal

Returns an event that fires when the given style property changes on the
instance.

This method returns an event that behaves exactly like the
[`StyledPropertiesChanged`](Instance.md) event,
except that it only fires when the given style property changes. It's
generally a good idea to use this method instead of a connection to
[`StyledPropertiesChanged`](Instance.md) with a
function that checks the property name. Subsequent calls to this method on
the same object with the same property name return the same event.

Note that this event will not pass any arguments to a connected function,
so the value of the changed property must be read directly within a
script.

- **Code samples:** Instance-GetStyledPropertyChangedSignal
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `property` (`string`) — Name of the style property for which to listen for changes.

**Returns**

- `RBXScriptSignal` — Event that fires when the given style property changes.

### Instance:GetTags

Gets an array of all tags applied to the instance.

This method returns an array of the tags applied to the given instance, as
strings. You can add tags either in Studio in the
[Properties](../../../studio/properties.md) window or at runtime with
[`AddTag()`](Instance.md).

This method is useful when you want to do something with multiple tags on
an instance at once. However, it is inefficient to use this method to
check for the existence of a single tag; instead, use
[`HasTag()`](Instance.md) to check for a specific tag.

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Returns**

- `Array` — An array of strings, each representing a tag applied to the instance.

### Instance:HasTag

Check whether the instance has a given tag.

This method returns `true` if the provided tag has been added to the
object. You can add tags either in Studio in the
[Properties](../../../studio/properties.md) window or at runtime with
[`AddTag()`](Instance.md).

- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `tag` (`string`) — The tag to check for on the instance.

**Returns**

- `boolean` — `true` if the instance has the given tag, `false` otherwise.

### Instance:IsAncestorOf

Returns true if an [`Class.Instance`](Instance.md) is an ancestor of the given
descendant.

Returns true if an [`Class.Instance`](Instance.md) is an ancestor of the given
descendant.

An [`Class.Instance`](Instance.md) is considered the ancestor of an object if the
object's [`Class.Instance.Parent`](Instance.md) or one of it's parent's
[`Class.Instance.Parent`](Instance.md) is set to the [`Class.Instance`](Instance.md).

See also, [`Class.Instance:IsDescendantOf()`](Instance.md).

- **Code samples:** Instance-IsAncestorOf1
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `descendant` (`Instance`) — The descendant [`Class.Instance`](Instance.md).

**Returns**

- `boolean` — True if the [`Class.Instance`](Instance.md) is an ancestor of the given descendant.

### Instance:IsDescendantOf

Returns `true` if an [`Class.Instance`](Instance.md) is a descendant of the given
ancestor.

Returns `true` if an [`Class.Instance`](Instance.md) is a descendant of the given
ancestor.

Note that `IsDescendantOf()` cannot be used with a parameter of `nil` to
check if an object has been removed.

See also [`Class.Instance:IsAncestorOf()`](Instance.md).

- **Code samples:** Instance-IsDescendantOf1
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `ancestor` (`Instance`) — The ancestor [`Class.Instance`](Instance.md).

**Returns**

- `boolean` — True if the [`Class.Instance`](Instance.md) is a descendant of the given ancestor.

### Instance:isDescendantOf

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Instance:IsDescendantOf()`](Instance.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `ancestor` (`Instance`)

**Returns**

- `boolean`

### Instance:IsPropertyModified

Returns `true` if the value stored in the specified property is not equal
to the code-instantiated default.

This method indicates whether a specific property has been modified from
the code‑instantiated default. If called on an instance newly created via
code ([`Datatype.Instance.new()`](../datatypes/Instance.md)), this method will return `false`. If
called on an object newly created by Studio workflows such as
[Explorer](../../../studio/explorer.md) window insertion, the result may
differ.

For example, querying the
[`BackgroundColor3`](TextLabel.md) property of a
[`Class.TextLabel`](TextLabel.md) inserted via the [Explorer](../../../studio/explorer.md)
will return `true`, but querying the same property of a [`Class.TextLabel`](TextLabel.md)
created through [`Datatype.Instance.new()`](../datatypes/Instance.md) will return `false`, assuming no
other changes were made to its
[`BackgroundColor3`](TextLabel.md).

Note that this method only returns useful results for services and
user‑creatable instances. Return values for system‑populated properties of
instances like [`Class.PackageLink`](PackageLink.md) is undefined behavior.

Also note that if this method returns `true`, styling will **not** affect
the property because explicitly modifying a property takes precedence over
styling it. To reset a property to its code‑instantiated default and allow
styling on it, use
[`ResetPropertyToDefault()`](Instance.md).

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `property` (`string`) — Name of the property to query.

**Returns**

- `boolean` — Boolean indicating whether the property is modified from its code‑instantiated default.

### Instance:QueryDescendants

Returns an array containing all descendants of the instance that match the
`selector` string.

This object method returns an array that contains all descendants of the
object that match the provided `selector` string. `selector` can include
multiple selectors and combinators to match characteristics such as the
class name, instance name, and hierarchy relationships, as well as
specific values of instance properties and attributes. The `selector`
grammar is similar to the one used in [`Class.StyleRule`](StyleRule.md), with only a few
differences regarding which parts of the grammar are supported or not.

###### Selectors

- `ClassName` — Matches instances of the specified class in a
  [`Class.Object:IsA()`](Object.md) relationship.
- `.Tag` — Matches instances tagged with a [`Class.CollectionService`](CollectionService.md) tag.
- `#Name` — Matches instances of a specific [`Class.Instance.Name`](Instance.md).
- `[property = value]` — Matches instances which have the specified
  property and that property has the specified value. Boolean, number, and
  string values are supported. Letters, numbers, `_`, and `-` can be used
  without putting the value in quotation marks.
- `[$attribute]` — Matches instances which have the specified
  [attribute](../../../studio/properties.md#instance-attributes) set.
- `[$attribute = value]` — Matches instances which have the specified
  attribute **and** that attribute has the specified value. Same
  limitations apply as for property selectors. If you want to check for
  the absence of an attribute, do not query it as `nil`; instead use the
  `:not` pseudo‑class as in `:not([$attribute])`.

Selectors can also be combined. For example,
`Model.Apple[$Variety = Fuji][$Flavor = 4]` will match instances which are
a [`Class.Model`](Model.md) tagged as `Apple` and which have a `Variety` attribute
equal to `Fuji` as well as a `Flavor` attribute equal to `4`.

```lua
local Workspace = game:GetService("Workspace")

-- Get all MeshPart descendants
print(Workspace:QueryDescendants("MeshPart"))

-- Get all descendants tagged as "Fruit"
print(Workspace:QueryDescendants(".Fruit"))

-- Get all descendants with the name "RedTree"
print(Workspace:QueryDescendants("#RedTree"))

-- Get all descendants with CanCollide property set to false
print(Workspace:QueryDescendants("[CanCollide = false]"))

-- Get all descendants with a "FuelCapacity" attribute assigned
print(Workspace:QueryDescendants("[$FuelCapacity]"))
-- Get all descendants with a "FuelCapacity" attribute set to 75
print(Workspace:QueryDescendants("[$FuelCapacity = 75]"))
```

###### Combinators

Combinators let you mix basic selectors to match deeper hierarchy
relationships.

- `>` — Matches instances that are **direct children** of the previous
  filter matches.

- `>>` — Matches instances that are **descendants** of the previous filter
  matches. This is the default first filter, meaning that `SpotLight.Red`
  is the same as `>> SpotLight.Red`.

- `,` — Specifies a list of multiple independent selectors for the
  descendant query. Only elements matching the filter are placed in the
  returned array; `nil` will not be included for non‑matches in a query
  list.

```lua
local Workspace = game:GetService("Workspace")

-- Get direct children of any Model that are tagged as "SwordPart"
print(Workspace:QueryDescendants("Model > .SwordPart"))

-- Get direct children which are a Part and are tagged as "Apple"
print(Workspace:QueryDescendants("> Part.Apple"))

-- Get descendants of any Model with an attribute "OnFire" set to true
print(Workspace:QueryDescendants("Model >> [$OnFire = true]"))

-- Get MeshPart descendants tagged as "SwordPart" OR with an attribute "OnFire" set to true
print(Workspace:QueryDescendants("MeshPart.SwordPart, MeshPart[$OnFire = true]"))
```

###### Pseudo-class selectors

- `:not(complex-selector-list)` — Allows selecting instances which do
  **not** match any of the selectors inside, effectively performing a
  negation of the selectors. Since the expression inside is a list of
  complex selectors, it's possible to filter based on multiple conditions.

- `:has(relative-selector-list)` — Allows selecting instances based on
  which instances they contain inside. The selector list is evaluated
  relative to each instance.

- `:in-radius(studs, complex-selector-list)` Selects instances within the
  specified number of studs. The selector list is evaluated against all
  instances matching the query. It's effectively evaluating a join.

```lua
local Workspace = game:GetService("Workspace")

-- Get all descendants which are NOT of class SpotLight
print(Workspace:QueryDescendants(":not(SpotLight)"))
-- Get all descendants which are NOT of class SpotLight OR PointLight
print(Workspace:QueryDescendants(":not(SpotLight, PointLight)"))
-- Get all descendants which do NOT have an attribute "OnFire"
print(Workspace:QueryDescendants(":not([$OnFire])"))
-- Get all descendants EXCEPT children of a Model tagged as "SwordPart"
print(Workspace:QueryDescendants(":not(Model > .SwordPart)"))

-- Get descendants which contain a Tool instance as their own descendant
print(Workspace:QueryDescendants(":has(Tool)"))
-- Get MeshPart descendants which contain a direct child tagged as "SwordPart"
print(Workspace:QueryDescendants("MeshPart:has(> .SwordPart)"))

-- Get MeshPart descendants with direct children NOT of SurfaceAppearance or Texture class
print(Workspace:QueryDescendants("MeshPart:has(> :not(SurfaceAppearance, Texture))"))

-- Get Fireball Models within 10 studs of a HumanoidRootPart (Players or NPC's)
print(Workspace:QueryDescendants("Model.FireBall:in-radius(10, Model:has(> Part#HumanoidRootPart))"))
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `selector` (`string`) — Selector string used to filter elements.

**Returns**

- `Instances` — An array of instances (empty if nothing matched the selector).

### Instance:Remove

Sets the object's `Parent` to `nil`, and does the same for all its
descendants.

This method sets the object's [`Class.Instance.Parent`](Instance.md) to `nil`, and does
the same for all its descendants.

If the object is referenced before being removed, it is possible to
retrieve the object at a later point.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated in favor of [`Class.Instance:Destroy()`](Instance.md) and
[`Class.Instance:ClearAllChildren()`](Instance.md). If you must remove an object from the
game, and wish to use the object later, set its `Parent` property to `nil`
instead of using this method.
- **Code samples:** Instance-Remove1
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Instance:remove

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.Instance:Remove()`](Instance.md) which
has also been deprecated. Neither function should be used in new work.
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`

### Instance:RemoveTag

Removes a tag from the instance.

This method removes a tag from an instance. It will not throw an error if
the object does not have the tag. Successfully removing a tag will fire a
signal created by [`Class.CollectionService:GetInstanceRemovedSignal()`](CollectionService.md)
with the given tag.

Note that when tagging an instance, it's common that some resources are
used to give the tag its functionality, for example event connections or
tables. To prevent memory leaks, it's a good idea to clean these up
(disconnect, set to `nil`, etc.) when no longer needed for a tag.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `tag` (`string`) — The tag to remove from the instance.

**Returns**

- `()`

### Instance:ResetPropertyToDefault

Resets a property to its default value.

Resets a property to its default value. For example, calling
`ResetPropertyToDefault("Rotation")` on a [`Class.TextLabel`](TextLabel.md) is equivalent
to setting its [`Rotation`](TextLabel.md) to `0` (the property's
default value). This method can be used to ensure styling will override
this property's default value.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `property` (`string`) — Name of the property to reset.

**Returns**

- `()`

### Instance:SetAttribute

Sets the attribute with the given name to the given value.

This method sets the attribute with the given name to the given value. If
the value given is `nil`, the attribute will be removed, since `nil` is
returned by default.

For example, the following code snippet sets the instance's
`InitialPosition` attribute to [`Vector3.new(0, 10, 0)`](../datatypes/Vector3.md):

```lua
local Workspace = game:GetService("Workspace")

local part = Workspace.Part
part:SetAttribute("InitialPosition", Vector3.new(0, 10, 0))
```

###### Limitations

Naming requirements and restrictions:

- Names must only use alphanumeric characters.
  - You may also include periods, hyphens, slashes, and underscores.
- No spaces or unique symbols (such as @, ~, !) are allowed.
- Strings must be 100 characters or less.
- Names are not allowed to start with **RBX** unless the caller is a
  Roblox core script (reserved for Roblox).

When attempting to set an attribute to an unsupported type, an error will
be thrown.

###### See Also

- [`Class.Instance:GetAttribute()`](Instance.md) which returns the value that has been
  assigned to the given attribute name.
- [`Class.Instance:GetAttributes()`](Instance.md) which returns a dictionary of key‑value
  pairs for each of the instance's attributes.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `attribute` (`string`) — The name of the attribute being set.
- `value` (`Variant`) — The value to set the specified attribute to.

**Returns**

- `()`

### Instance:WaitForChild

Returns the child of the [`Class.Instance`](Instance.md) with the given name. If the
child does not exist, it will yield the current thread until it does.

Returns the child of the [`Class.Instance`](Instance.md) with the given name. If the
child does not exist, it will yield the current thread until it does. If
the `timeOut` parameter is specified, this method will time out after the
specified number of seconds and return `nil`.

###### Primary Usage

[`WaitForChild()`](Instance.md) is extremely important when
working on code run by the client in a [`Class.LocalScript`](LocalScript.md). The Roblox
engine does not guarantee the time or order in which objects are
replicated from the server to the client. Additionally, if an experience
has [`Class.Workspace.StreamingEnabled`](Workspace.md) set to true,
[`BaseParts`](BasePart.md) that are far away from the player's character
may not be streamed to the client, potentially causing scripts to break
when indexing objects that do not yet exist on the client.

###### Notes

- This method does not yield if a child with the given name exists when
  the call is made.
- [`Class.Instance:FindFirstChild()`](Instance.md) is a more efficient alternative to
  [`WaitForChild()`](Instance.md) for objects that are
  assumed to exist.
- If a call to this method exceeds 5 seconds without returning, and no
  `timeOut` parameter has been specified, a warning will be printed to the
  output that the thread may yield indefinitely.

- **Tags:** CustomLuaState, CanYield
- **Code samples:** Instance-WaitForChild1
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `childName` (`string`) — The [`Class.Instance.Name`](Instance.md) to be looked for.
- `timeOut` (`double`) — An optional time out parameter.

**Returns**

- `Instance` — The [`Class.Instance`](Instance.md) found.

## Events

### Instance.AncestryChanged

Fires when the [`Class.Instance.Parent`](Instance.md) property of this object or one of
its ancestors is changed.

Fires when this instance is reparented or when any of its ancestors is
reparented.

You can use this event to track the deletion of an instance in Studio,
such as manual deletion in the Explorer or through a plugin. If you need
to detect when an instance is destroyed using [`Class.Instance:Destroy()`](Instance.md),
use the [`Class.Instance.Destroying`](Instance.md) event instead.

- **Code samples:** Instance-AncestryChanged1
- **security:** None

**Parameters**

- `child` (`Instance`) — The instance whose [`Parent`](Instance.md) property changed, which can be this instance or a more distant ancestor, **not** necessarily the instance the handler is connected to.
- `parent` (`Instance`) — The new parent of the `child` parameter.

### Instance.AttributeChanged

Fires whenever an attribute is changed on the [`Class.Instance`](Instance.md).

This event fires whenever any attribute is changed on the instance,
including when an attribute is set to `nil`. The name of the changed
attribute is passed to the connected function.

For example, the following code snippet connects the `attributeChanged()`
function to fire whenever one of the part's attributes changes:

```lua
local Workspace = game:GetService("Workspace")

local part = Workspace.Part

local function attributeChanged(attributeName)
	print(attributeName, "changed")
end

part.AttributeChanged:Connect(attributeChanged)
```

See also [`Class.Instance:GetAttributeChangedSignal()`](Instance.md) which returns an
event that fires when a specific given attribute changes.

- **security:** None

**Parameters**

- `attribute` (`string`) — The name of the attribute that has been changed.

### Instance.ChildAdded

Fires after an object is parented to this [`Class.Instance`](Instance.md).

Fires after an object is parented to this [`Class.Instance`](Instance.md).

Note, when using this method on a client to detect objects created by the
server it is necessary to use [`Class.Instance:WaitForChild()`](Instance.md) when
indexing these object's descendants. This is because the object and its
descendants are not guaranteed to replicate from the server to the client
simultaneously. For example:

```
local Workspace = game:GetService("Workspace")

Workspace.ChildAdded:Connect(function(child)
	-- Use WaitForChild() since descendants may not have replicated yet
	local head = child:WaitForChild("Head")
end)
```

Note, this event only operates for immediate children of the
[`Class.Instance`](Instance.md). For an event that captures all descendants, use
[`Class.Instance.DescendantAdded`](Instance.md).

See also [`Class.Instance.ChildRemoved`](Instance.md).

- **Code samples:** Instance-ChildAdded1
- **security:** None

**Parameters**

- `child` (`Instance`) — The [`Class.Instance`](Instance.md) that has been added.

### Instance.childAdded

- **Tags:** Deprecated
- **Deprecated:** This deprecated event is a variant of [`Class.Instance.ChildAdded`](Instance.md) which
should be used instead.
- **security:** None

**Parameters**

- `child` (`Instance`)

### Instance.ChildRemoved

Fires after a child is removed from this [`Class.Instance`](Instance.md).

Fires after a child is removed from this [`Class.Instance`](Instance.md).

Removed refers to when an object's parent is changed from this
[`Class.Instance`](Instance.md) to something other than this [`Class.Instance`](Instance.md). Note, this
event will also fire when a child is destroyed (using
[`Class.Instance:Destroy()`](Instance.md)) as the destroy function sets an object's
parent to `nil`.

This event only operates for immediate children of the [`Class.Instance`](Instance.md).
For an event that captures all descendants, use
[`Class.Instance.DescendantRemoving`](Instance.md).

See also [`Class.Instance.ChildAdded`](Instance.md).

- **Code samples:** Instance-ChildRemoved1
- **security:** None

**Parameters**

- `child` (`Instance`) — The [`Class.Instance`](Instance.md) that has been removed.

### Instance.DescendantAdded

Fires after a descendant is added to the [`Class.Instance`](Instance.md).

This event fires after a descendant is added to the [`Class.Instance`](Instance.md).

As it fires for every descendant, parenting an object to the
[`Class.Instance`](Instance.md) will fire the event for this object and all of its
descendants individually.

If you're only concerned with the **direct children** of the
[`Class.Instance`](Instance.md), use [`Class.Instance.ChildAdded`](Instance.md) instead.

See also [`Class.Instance.DescendantRemoving`](Instance.md).

- **Code samples:** Instance-DescendantAdded1
- **security:** None

**Parameters**

- `descendant` (`Instance`) — The [`Class.Instance`](Instance.md) that has been added.

### Instance.DescendantRemoving

Fires immediately before a descendant of the [`Class.Instance`](Instance.md) is removed.

This event fires **immediately before** the parent [`Class.Instance`](Instance.md)
changes such that a **descendant** instance will no longer be a
descendant. [`Destroy()`](Instance.md) changes an instance's
[`Parent`](Instance.md) to `nil`, so calling that method on a
descendant of the parent will cause this event to fire.

Since this event fires **before** the descendant's removal, the parent of
the descendant will be unchanged at the time of this event firing. If the
descendant is also a **direct child** of the parent, this event will fire
before [`Class.Instance.ChildRemoved`](Instance.md).

If a descendant has children, this event fires with the descendant first,
followed by its descendants.

###### Warning

This event fires with the descendant object that is being removed.
Attempting to set the [`Parent`](Instance.md) of the descendant to
something else will fail. Below is an example that demonstrates this:

```
local Workspace = game:GetService("Workspace")

Workspace.DescendantRemoving:Connect(function(descendant)
	-- Do not manipulate the parent of the descendant in this function!
	-- This event fires BECAUSE the parent was manipulated, and the change hasn't happened yet
	-- Therefore, it is problematic to change the parent like this:
	descendant.Parent = game
end)

local part = Instance.new("Part")
part.Parent = Workspace
part.Parent = nil
```

See also [`DescendantAdded`](Instance.md).

- **Code samples:** Instance-DescendantRemoving1
- **security:** None

**Parameters**

- `descendant` (`Instance`) — The [`Class.Instance`](Instance.md) that is being removed.

### Instance.Destroying

Fires immediately before (or is deferred until after) the instance is
destroyed via [`Class.Instance:Destroy()`](Instance.md).

The [`Class.Instance`](Instance.md) will never be deleted from memory while a connected
function is still using it. However, if the function yields at any point,
the [`Class.Instance`](Instance.md) and its descendants will be parented to `nil`.

If the [`Class.Workspace.SignalBehavior`](Workspace.md) property is set to
[`Enum.SignalBehavior.Immediate`](../enums/SignalBehavior.md), this event fires immediately before the
[`Class.Instance`](Instance.md) or one of its ancestors is destroyed with
[`Class.Instance:Destroy()`](Instance.md).

If the [`Class.Workspace.SignalBehavior`](Workspace.md) property is set to
[`Enum.SignalBehavior.Deferred`](../enums/SignalBehavior.md), this event fires at the next resumption
point, which will be after the [`Class.Instance`](Instance.md) or one of its ancestors is
destroyed with [`Class.Instance:Destroy()`](Instance.md).

With [`Deferred`](../enums/SignalBehavior.md) behavior, connecting a script
to its own [`Class.Instance.Destroying`](Instance.md) event is problematic, as the script
will be destroyed before the callback can be called (meaning it will not
execute).

When deleting an [`Class.Instance`](Instance.md) in Studio, such as manually deleting
through the [Explorer](../../../studio/explorer.md) or through a plugin,
the [`Class.Instance`](Instance.md) isn't destroyed. Instead, the parent is set to `nil`
which you can track with [`Class.Instance.AncestryChanged`](Instance.md).

- **Code samples:** Instance-Destroying-Immediate, Instance-Destroying-Deferred
- **security:** None

### Instance.StyledPropertiesChanged

Fires whenever any style property is changed on the instance, including
when a property is set to `nil`.

This event fires whenever any style property is changed on the instance,
including when a property is set to `nil`.

- **Code samples:** Instance-StyledPropertiesChanged
- **security:** None
