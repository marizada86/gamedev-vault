---
title: "PhysicsService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PhysicsService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PhysicsService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PhysicsService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b33b07b5136d3a764072c679a39892208ae24de27cbf9d5493aa78cde30c3a8b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PhysicsService

Service that provides methods for creating and managing collision groups,
which control whether sets of [`BaseParts`](BasePart.md) collide with each
other.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service
- **Deprecated:** This service has been deprecated in favor of per-world collision group
configuration through [`Class.WorldRoot`](WorldRoot.md) which should be used for collision
group management. Existing [`Class.PhysicsService`](PhysicsService.md) calls will forward to
[`Class.Workspace`](Workspace.md).

## Description

[`Class.PhysicsService`](PhysicsService.md) primarily contains methods for working with **collision
groups** which define whether a set of parts may or may not collide with parts
in other collision groups. You can register a collision group through
[`RegisterCollisionGroup()`](PhysicsService.md) and
assign parts to it by setting those parts'
[`CollisionGroup`](BasePart.md) property to the **name** of the
collision group.

Creating, deleting, and modifying collision relationships between collision
groups is limited to server-side [`Scripts`](Script.md).

See
[Collision Filtering](../../../workspace/collisions.md#collision-filtering)
for usage details in Studio and within scripts.

## Methods

### PhysicsService:CollisionGroupContainsPart

Returns whether the part is in the collision group.

Returns whether the specified part is in the specified collision group.
This method will throw a runtime error in the following circumstances:

- The specified group does not exist.
- The specified part is not a [`Class.BasePart`](BasePart.md).

- **Tags:** Deprecated
- **Deprecated:** This method has been deprecated. It's recommended that you query a part's
collision group through its [`CollisionGroup`](BasePart.md)
property.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `name` (`string`) — The name of the collision group to check.
- `part` (`BasePart`) — The `BasePart` to check for membership in the collision group.

**Returns**

- `boolean` — `true` if the part belongs to the specified collision group, `false` otherwise.

### PhysicsService:CollisionGroupsAreCollidable

Returns whether the two groups will collide.

Returns whether the two specified collision groups will collide. This
method will also return true if either of the groups are unregistered, as
the default collision mask collides with all groups.

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:CollisionGroupsAreCollidable()`](WorldRoot.md) which should be used for
all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name1` (`string`) — The name of the first collision group.
- `name2` (`string`) — The name of the second collision group.

**Returns**

- `boolean` — `true` if the two groups are set to collide, `false` otherwise. Also returns `true` if either group is unregistered.

### PhysicsService:CollisionGroupSetCollidable

Sets the collision status between two groups.

Sets the collision status between two groups. This method will throw an
error if either of the groups is unregistered, so it's recommended that
you confirm each group's registration through
[`Class.PhysicsService:IsCollisionGroupRegistered()`](PhysicsService.md) before making this
call.

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:CollisionGroupSetCollidable()`](WorldRoot.md) which should be used for
all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name1` (`string`) — The name of the first collision group.
- `name2` (`string`) — The name of the second collision group.
- `collidable` (`boolean`) — Whether the two groups should collide with each other.

**Returns**

- `()`

### PhysicsService:CreateCollisionGroup

Creates a new collision group with the given name, and returns the ID of
the created group.

Creates a new collision group with the given name, and returns the ID of
the created group.

- **Tags:** Deprecated
- **Deprecated:** This method has been superseded by
[`RegisterCollisionGroup()`](WorldRoot.md) which
should be used for all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `name` (`string`) — The name of the new collision group to create.

**Returns**

- `int` — The integer ID assigned to the newly created collision group.

### PhysicsService:GetCollisionGroupId

Returns the ID of the collision group with the specified name.

This method returns the ID of the collision group with the specified name.
It will throw an error if no group with the given name exists.

- **Tags:** Deprecated
- **Deprecated:** This method has been deprecated. It's recommended that you query collision
groups by **name** through a part's
[`CollisionGroup`](BasePart.md) property.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `name` (`string`) — The name of the collision group being retrieved.

**Returns**

- `int` — The ID of the retrieved collision group, or `nil` if no such group exists.

### PhysicsService:GetCollisionGroupName

Returns the name of the group with the corresponding ID.

Returns the name of the collision group with the corresponding ID, or an
empty string if that ID (`0`–`31`) has not been assigned to a group. The
method throws an error if the ID is outside the valid range.

- **Tags:** Deprecated
- **Deprecated:** This method has been deprecated. It's recommended that you query collision
groups by **name** through a part's
[`CollisionGroup`](BasePart.md) property.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `name` (`int`) — The integer ID of the collision group to look up.

**Returns**

- `string` — The name of the collision group with the given ID, or an empty string if the ID has not been assigned to a group.

### PhysicsService:GetCollisionGroups

Returns a table with info on all of the place's collision groups.

Returns a table with info on all of the place's collision groups. Each
value in the returned table is itself a table containing three members:

<table>
  <thead>
    <tr>
      <th>Member</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>id</td>
      <td>integer</td>
      <td>The ID of the group.</td>
    </tr>
    <tr>
      <td>mask</td>
      <td>integer</td>
      <td>The collision group's mask; only for internal use.</td>
    </tr>
    <tr>
      <td>name</td>
      <td>string</td>
      <td>The name of the collision group.</td>
    </tr>
  </tbody>
</table>

- **Tags:** Deprecated
- **Deprecated:** This method has been superseded by
[`GetRegisteredCollisionGroups()`](WorldRoot.md)
which should be used for all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `Array` — An array of tables, each containing `name` (string), `id` (integer), and `mask` (integer) fields for a registered collision group.

### PhysicsService:GetMaxCollisionGroups

Returns the maximum number of collision groups.

Returns the maximum number of collision groups the engine supports. This
value is currently 32.

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:GetMaxCollisionGroups()`](WorldRoot.md) which should be used for all new
work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Returns**

- `int` — The maximum number of collision groups supported, currently 32.

### PhysicsService:GetRegisteredCollisionGroups

Returns a table with info on all of the place's collision groups.

Returns a table with info on all of the place's collision groups. Each
value in the returned table is itself a table and containing two members:

<table>
  <thead>
    <tr>
      <th>Member</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>mask</td>
      <td>integer</td>
      <td>The collision group's mask; only for internal use.</td>
    </tr>
    <tr>
      <td>name</td>
      <td>string</td>
      <td>Name of the collision group.</td>
    </tr>
  </tbody>
</table>

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:GetRegisteredCollisionGroups()`](WorldRoot.md) which should be used for
all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Returns**

- `Array` — An array of tables, each containing `name` (string) and `mask` (integer) fields for a registered collision group.

### PhysicsService:IsCollisionGroupRegistered

Checks if a collision group is registered.

Checks if a collision group is registered. It's recommended that you call
this method before calling methods that throw errors for unregistered
collision groups, such as
[`Class.PhysicsService:CollisionGroupSetCollidable()`](PhysicsService.md).

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:IsCollisionGroupRegistered()`](WorldRoot.md) which should be used for
all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name` (`string`) — The name of the collision group to check.

**Returns**

- `boolean` — `true` if a collision group with the given name is registered, `false` otherwise.

### PhysicsService:RegisterCollisionGroup

Registers a new collision group with the given name.

Registers a new collision group with the given name. The name cannot be
`"Default"`.

Note that this method has a slight performance overhead based on the
number of [`BaseParts`](BasePart.md) in the workspace, so it's recommended
that you register all collision groups at edit time through the Studio
[editor](../../../workspace/collisions.md#collision-groups) and call
[`UnregisterCollisionGroup()`](PhysicsService.md)
and [`RenameCollisionGroup()`](PhysicsService.md)
as infrequently as possible.

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:RegisterCollisionGroup()`](WorldRoot.md) which should be used for all
new work.
- **Code samples:** PhysicsService-RegisterCollisionGroup
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name` (`string`) — The name of the collision group to register.

**Returns**

- `()`

### PhysicsService:RemoveCollisionGroup

Removes the collision group with the given name.

Removes the collision group with the given name. If an invalid name is
provided, this method will not do anything, although if the reserved name
`"Default"` is provided, it will throw an error. If there are any parts in
the collision group when it is removed, these parts will still maintain
the same collision group ID. The physical behavior of parts in a removed
group is undefined, so it is recommended to move any parts in a removed
group to another group. This method will throw a runtime error in the
following circumstances:

- The name `"Default"` is provided.
- The method is called from a client.

- **Tags:** Deprecated
- **Deprecated:** This method has been superseded by
[`UnregisterCollisionGroup()`](WorldRoot.md)
which should be used for all new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `name` (`string`) — The name of the collision group to remove.

**Returns**

- `()`

### PhysicsService:RenameCollisionGroup

Renames specified collision group.

Renames the specified registered collision group, but does **not** rename
the [`CollisionGroup`](BasePart.md) property of parts that
utilize the group. The first argument of this method is the name of the
group to rename, the second argument is the new name for the group. If the
specified group does not exist, this method will not do anything. The
naming conventions for the new name follow the same rules as if the group
was being created with
[`RegisterCollisionGroup()`](PhysicsService.md).

This method will throw a runtime error in the following circumstances:

- Invalid or empty name provided for either argument.
- The method is called from a client.

Note that this method has a slight performance overhead based on the
number of [`BaseParts`](BasePart.md) in the workspace, so it's recommended
that you register all collision groups at edit time through the Studio
[editor](../../../workspace/collisions.md#collision-groups) and rename
them as infrequently as possible.

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:RenameCollisionGroup()`](WorldRoot.md) which should be used for all new
work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `from` (`string`) — The current name of the collision group to rename.
- `to` (`string`) — The new name for the collision group.

**Returns**

- `()`

### PhysicsService:SetPartCollisionGroup

Sets the collision group of a part.

This method sets the collision group of the specified part to the group
with the specified name. It is equivalent to setting the
[`Class.BasePart.CollisionGroupId`](BasePart.md), although calling this method is the
recommended approach.

This method will throw a runtime error in the following circumstances:

- The part parameter is not a [`Class.BasePart`](BasePart.md) instance.
- The specified group does not exist.

- **Tags:** Deprecated
- **Deprecated:** This method has been deprecated. It's recommended that you set a part's
collision group by **name** through its
[`CollisionGroup`](BasePart.md) property.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `part` (`BasePart`) — The part being set.
- `name` (`string`) — The name of collision group that the part's collision group is being set to.

**Returns**

- `()`

### PhysicsService:UnregisterCollisionGroup

Unregisters the collision group for the given name.

Unregisters the collision group for the given name, with the following
behaviors:

- If an invalid name is provided, the method will not do anything.
- If the reserved name `"Default"` is provided **or** if the method is
  called from a client, it will throw an error.
- If there are any parts in the collision group when it is removed, those
  parts will still maintain the same collision group name. The physical
  behavior of parts in a removed group is undefined, so it's recommended
  to move any parts in a removed group to another group, such as the
  `"Default"` group.

Note that this method has a slight performance overhead based on the
number of [`BaseParts`](BasePart.md) in the workspace, so it's recommended
that you register all collision groups at edit time through the Studio
[editor](../../../workspace/collisions.md#collision-groups) and call this
method as infrequently as possible.

- **Deprecated:** This method has been superseded by
[`Class.WorldRoot:UnregisterCollisionGroup()`](WorldRoot.md) which should be used for all
new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name` (`string`) — The name of the collision group to unregister.

**Returns**

- `()`
