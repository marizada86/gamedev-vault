---
title: "WorldRoot"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/WorldRoot.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/WorldRoot.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/WorldRoot
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c026c1e5820a2d34bd2f3b34d4dfb9b1435dc89534bb7e183041aacf111ff759
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# WorldRoot

Base class for handling physics simulation and 3D spatial queries.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Model
- **Tags:** NotCreatable
- **Descendants:** Workspace, WorldModel

## Description

This base class provides an API for any instance intended for handling 3D
spatial queries and simulation, such as [`Class.Workspace`](Workspace.md) and
[`Class.WorldModel`](WorldModel.md).

## Methods

### WorldRoot:ArePartsTouchingOthers

Returns true if any of the given [`Class.BasePart`](BasePart.md) are touching any other
parts.

**ArePartsTouchingOthers** returns true if at least one of the given
[`Class.BasePart`](BasePart.md) are touching any other parts. Two parts are considered
"touching" if they are within the distance threshold, `overlapIgnored`.

If no parts are provided, false is returned.

- **Code samples:** checking-for-touching-parts
- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `partList` (`Instances`) — A list of parts checks to see if any parts in the list are touching any parts not in the list.
- `overlapIgnored` (`float`, default `0.000199999995`) — The part overlap threshold in studs that is ignored before parts are considered to be touching.

**Returns**

- `boolean` — True if and only if any of the [`parts`](Part.md) in `partList` are touching any other parts (parts not in the partList). False if no parts are passed.

### WorldRoot:Blockcast

Casts a block shape in a given direction and returns a
[`Datatype.RaycastResult`](../datatypes/RaycastResult.md) if the shape hits a [`Class.BasePart`](BasePart.md) or
[`Class.Terrain`](Terrain.md) cell.

Casts a block shape in a given direction and returns the first collision
with a [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell. This is analogous to how
[`Class.WorldRoot:Raycast()`](WorldRoot.md) casts a linear ray in a direction to find a
collision, but it uses a 3D shape instead of a ray.

Unlike [`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md), this method does not detect
[`BaseParts`](BasePart.md) that **initially** intersect the shape.

If a hit is detected, a [`Datatype.RaycastResult`](../datatypes/RaycastResult.md) is returned containing
the hit information. The [`Distance`](../datatypes/RaycastResult.md)
property represents the distance the shape has to travel to find a hit,
and the [`Position`](../datatypes/RaycastResult.md) property represents the
intersection point that causes the hit.

This method throws an error if it is passed invalid [`Datatype.CFrame`](../datatypes/CFrame.md),
size, or direction inputs.

- **Code samples:** worldroot---blockcast
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `cframe` (`CFrame`) — The initial position and rotation of the cast block shape.
- `size` (`Vector3`) — The size of the cast block shape in studs. The maximum size is 512 studs.
- `direction` (`Vector3`) — Direction of the shapecast, with the magnitude representing the maximum distance the shape can travel. The maximum distance is 1024 studs.
- `params` (`RaycastParams`, default `RaycastParams{IgnoreWater=false, Margin=0, SizeGradient=0, BruteForceAllSlow=false, RespectCanCollide=false, CollisionGroup=Default, FilterDescendantsInstances={}}`) — An object used to specify hit eligibility in the shapecast operation. If not provided, default values are used where all parts are considered and [`Class.Terrain`](Terrain.md) water is not ignored.

**Returns**

- `RaycastResult?` — Contains the result of the shapecast operation, or `nil` if no eligible [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell was hit.

### WorldRoot:BulkMoveTo

Moves an array of [`BaseParts`](BasePart.md) to an array of
[`CFrames`](../datatypes/CFrame.md).

This function moves an array of [`BaseParts`](BasePart.md) to an array of
[`CFrames`](../datatypes/CFrame.md) without necessarily firing the default property
[`Changed`](Object.md) events. This provides a very fast way to
move large numbers of parts, as you don't have to pay the cost of separate
property sets for each individual part.

Both `partList` and `cframeList` are sequential arrays (Luau tables with
integer indices starting at 1), not dictionaries. Each part at index `i`
in `partList` is moved to the [`CFrame`](../datatypes/CFrame.md) at index `i` in
`cframeList`. The arrays must contain the same number of entries.

```lua
local Workspace = game:GetService("Workspace")

local partList = { Workspace.Part1, Workspace.Part2 }
local cframeList = { CFrame.new(0, 5, 0), CFrame.new(10, 5, 0) }
Workspace:BulkMoveTo(partList, cframeList, Enum.BulkMoveMode.FireCFrameChanged)
```

The third argument allows you to further optimize the movement operation.
By default, the [`Changed`](Object.md) event of each part fires
for [`Position`](BasePart.md),
[`Orientation`](BasePart.md), and
[`CFrame`](BasePart.md). However, if you specify
[`FireCFrameChanged`](../enums/BulkMoveMode.md) as the third argument, only the
[`Changed`](Object.md) event for the
[`CFrame`](BasePart.md) property will fire.

Note that you should only use this function if you're sure that part
movement is a bottleneck in your code. Simply setting the
[`CFrame`](BasePart.md) property of individual parts and welded
models is fast enough in the majority of cases.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `partList` (`Instances`) — An array of [`BaseParts`](BasePart.md) to be moved. Each entry is matched by index to the corresponding entry in `cframeList`.
- `cframeList` (`Array`) — An array of [`CFrames`](../datatypes/CFrame.md) that the parts will be moved to, matched by index to `partList`. Both arrays must be the same length.
- `eventMode` (`BulkMoveMode`, default `FireAllEvents`) — An [`Enum.BulkMoveMode`](../enums/BulkMoveMode.md) enum specifying which [`Changed`](Object.md) events fire during the move. Default is [`FireAllEvents`](../enums/BulkMoveMode.md).

**Returns**

- `()`

### WorldRoot:CollisionGroupsAreCollidable

Returns whether the two groups will collide in this world.

Returns whether the two specified collision groups will collide in this
world. This method will also return `true` if either of the groups are
unregistered in this world, as the default collision mask collides with
all groups.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name1` (`string`)
- `name2` (`string`)

**Returns**

- `boolean`

### WorldRoot:CollisionGroupSetCollidable

Sets the collision status between two groups in this world.

Sets the collision status between two groups in this world. This method
will throw an error if either of the groups is unregistered in this world,
so it's recommended that you confirm each group's registration through
[`Class.WorldRoot:IsCollisionGroupRegistered()`](WorldRoot.md) before making this call.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name1` (`string`)
- `name2` (`string`)
- `collidable` (`boolean`)

**Returns**

- `()`

### WorldRoot:FindPartOnRay

Returns the first [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell intersecting
with the given [`Datatype.Ray`](../datatypes/Ray.md).

**FindPartOnRay** uses [raycasting](../../../workspace/raycasting.md) to
find the first [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell intersecting with
a given [`Datatype.Ray`](../datatypes/Ray.md). This function returns the [`Class.BasePart`](BasePart.md) or
terrain cell hit, the point of intersection, the surface normal at the
point of intersection, and the associated [`Enum.Material`](../enums/Material.md) hit.

If the `ignoreDescendantsInstance` parameter is provided, the raycasting
calculation will ignore the given object and all of its descendants. It
behaves similar to the [`Class.Mouse.TargetFilter`](Mouse.md) property.

The `terrainCellsAreCubes` and `ignoreWater` parameters determine whether
[`Class.Terrain`](Terrain.md) cells should be treated as cubes or not, and whether water
should be ignored or not.

In order to include or exclude multiple objects and their descendants, use
the [`Class.WorldRoot:FindPartOnRayWithWhitelist()`](WorldRoot.md) and
[`Class.WorldRoot:FindPartOnRayWithIgnoreList()`](WorldRoot.md) variants.

###### Notes

- Theoretically, a ray extends infinitely in one direction. However, the
  max length of the direction vector on Roblox is 15000 studs.
- The length (magnitude) of the directional vector is important, as parts
  further away than its length will not be tested.
- If the ray does not intersect anything, the return values will be `nil`
  and the point at the end of the ray, respectively.
- Parts that are in a
  [collision group](../../../workspace/collisions.md#collision-filtering)
  that does not collide with the "Default" collision group are ignored
  implicitly.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use [`Class.WorldRoot:Raycast()`](WorldRoot.md) along
with [`Datatype.RaycastParams`](../datatypes/RaycastParams.md) for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `ray` (`Ray`) — A [`Datatype.Ray`](../datatypes/Ray.md) whose origin and direction define the raycast.
- `ignoreDescendantsInstance` (`Instance`, default `nil`) — An [`Class.Instance`](Instance.md) whose descendants are ignored in the raycast.
- `terrainCellsAreCubes` (`boolean`, default `false`) — Whether [`Class.Terrain`](Terrain.md) cells are treated as full cubes when calculating intersection. Default is false.
- `ignoreWater` (`boolean`, default `false`) — Whether [`Class.Terrain`](Terrain.md) water cells are ignored by the ray. Default is false.

**Returns**

- `Tuple` — The [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell hit, the [`Datatype.Vector3`](../datatypes/Vector3.md) point of intersection, the [`Datatype.Vector3`](../datatypes/Vector3.md) surface normal at the point of intersection, and the [`Enum.Material`](../enums/Material.md) of the [`Class.BasePart`](BasePart.md) or terrain cell hit.

### WorldRoot:findPartOnRay

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of [`Class.WorldRoot:FindPartOnRay()`](WorldRoot.md)
which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `ray` (`Ray`)
- `ignoreDescendantsInstance` (`Instance`, default `nil`)
- `terrainCellsAreCubes` (`boolean`, default `false`)
- `ignoreWater` (`boolean`, default `false`)

**Returns**

- `Tuple`

### WorldRoot:FindPartOnRayWithIgnoreList

Returns the first [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell intersecting
with the given [`Datatype.Ray`](../datatypes/Ray.md) that isn't in, nor is a descendant of an
object in, the given ignore list.

This function is a variant of [`Class.WorldRoot:FindPartOnRay()`](WorldRoot.md) with the
addition of an ignore list. This lets you ignore certain parts or
[`Models`](Model.md).

Those looking to **include** a specific group of objects should instead
use [`Class.WorldRoot:FindPartOnRayWithWhitelist()`](WorldRoot.md).

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use [`Class.WorldRoot:Raycast()`](WorldRoot.md) along
with [`Datatype.RaycastParams`](../datatypes/RaycastParams.md) for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `ray` (`Ray`) — A [`Datatype.Ray`](../datatypes/Ray.md) whose origin and direction define the raycast.
- `ignoreDescendantsTable` (`Instances`) — An array of objects whose descendants are excluded from the raycast.
- `terrainCellsAreCubes` (`boolean`, default `false`) — Whether [`Class.Terrain`](Terrain.md) cells are treated as full cubes when calculating intersection. Default is false.
- `ignoreWater` (`boolean`, default `false`) — Whether [`Class.Terrain`](Terrain.md) water cells are ignored by the ray. Default is false.

**Returns**

- `Tuple` — The [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell hit, the [`Datatype.Vector3`](../datatypes/Vector3.md) point of intersection, the [`Datatype.Vector3`](../datatypes/Vector3.md) surface normal at the point of intersection, and the [`Enum.Material`](../enums/Material.md) of the [`Class.BasePart`](BasePart.md) or terrain cell hit.

### WorldRoot:FindPartOnRayWithWhitelist

Returns the first [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell intersecting
with the given [`Datatype.Ray`](../datatypes/Ray.md) that is in, or is a descendant of an object
in, the given inclusion list.

This function is a variant of [`Class.WorldRoot:FindPartOnRay()`](WorldRoot.md) with the
addition of an inclusion list. This lets you detect only certain parts or
[`Models`](Model.md) and is particularly useful when, for example, looking
for points of intersection between a ray and a single part.

If a `nil` value is given in the inclusion list, instances after it will
be disregarded.

Those looking to **exclude** a specific group of objects should instead
use [`Class.WorldRoot:FindPartOnRayWithIgnoreList()`](WorldRoot.md).

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use [`Class.WorldRoot:Raycast()`](WorldRoot.md) along
with [`Datatype.RaycastParams`](../datatypes/RaycastParams.md) for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `ray` (`Ray`) — A [`Datatype.Ray`](../datatypes/Ray.md) whose origin and direction define the raycast.
- `whitelistDescendantsTable` (`Instances`) — An array of objects whose descendants are the only candidates considered in the raycast.
- `ignoreWater` (`boolean`, default `false`) — Whether [`Class.Terrain`](Terrain.md) water cells are ignored by the ray. Default is false.

**Returns**

- `Tuple` — The [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell hit, the [`Datatype.Vector3`](../datatypes/Vector3.md) point of intersection, the [`Datatype.Vector3`](../datatypes/Vector3.md) surface normal at the point of intersection, and the [`Enum.Material`](../enums/Material.md) of the [`Class.BasePart`](BasePart.md) or terrain cell hit.

### WorldRoot:FindPartsInRegion3

Returns an array of [`BaseParts`](BasePart.md) in the given
[`Datatype.Region3`](../datatypes/Region3.md).

Returns an array of [`BaseParts`](BasePart.md) in the given
[`Datatype.Region3`](../datatypes/Region3.md).

This function takes an optional maxParts parameter (default 20) which
limits the number of [`BaseParts`](BasePart.md) that can be returned. Once
this number has been reached, the search for [`BaseParts`](BasePart.md)
will stop. This means some [`BaseParts`](BasePart.md) may not be returned
even if they are within the [`Datatype.Region3`](../datatypes/Region3.md)

The optional `ignoreDescendantsInstance` parameter can be used to specify
a specific instance for whom itself and all of its descendants should be
ignored by this function. This can be useful when, for example, looking to
see if any [`BaseParts`](BasePart.md) are inside a [`Class.BasePart`](BasePart.md) other
than the [`Class.BasePart`](BasePart.md) itself.

```
local min = part.Position - (0.5 * part.Size)
local max = part.Position + (0.5 * part.Size)
local region = Region3.new(min, max)
local parts = worldroot:FindPartsInRegion3(region, part)  -- Ignore part
```

The [`Class.WorldRoot:FindPartsInRegion3WithIgnoreList()`](WorldRoot.md) and
[`Class.WorldRoot:FindPartsInRegion3WithWhiteList()`](WorldRoot.md) variants of this
method exist to provide specific exclusion and inclusion functionality.

If no [`BaseParts`](BasePart.md) are found, an empty array will be
returned.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use
[`Class.WorldRoot:GetPartBoundsInBox()`](WorldRoot.md) along with [`Datatype.OverlapParams`](../datatypes/OverlapParams.md)
for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `region` (`Region3`) — The [`Datatype.Region3`](../datatypes/Region3.md) to be checked.
- `ignoreDescendantsInstance` (`Instance`, default `nil`) — An [`Class.Instance`](Instance.md) to be ignored.
- `maxParts` (`int`, default `20`) — The maximum amount of [`BaseParts`](BasePart.md) to be returned.

**Returns**

- `List<BasePart>` — An array of [`BaseParts`](BasePart.md) within the [`Datatype.Region3`](../datatypes/Region3.md).

### WorldRoot:findPartsInRegion3

- **Tags:** Deprecated
- **Deprecated:** This deprecated function is a variant of
[`Class.WorldRoot:FindPartsInRegion3()`](WorldRoot.md) which should be used instead.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `region` (`Region3`)
- `ignoreDescendantsInstance` (`Instance`, default `nil`)
- `maxParts` (`int`, default `20`)

**Returns**

- `List<BasePart>`

### WorldRoot:FindPartsInRegion3WithIgnoreList

Returns an array of [`BaseParts`](BasePart.md) in the given
[`Datatype.Region3`](../datatypes/Region3.md) that aren't in, or a descendant of an entry in, the
given ignore list.

Returns an array of [`BaseParts`](BasePart.md) in the given
[`Datatype.Region3`](../datatypes/Region3.md) that aren't in, or a descendant of an entry in, the
given ignore list.

If a `nil` value is given in the ignore list, instances after this value
will not be ignored. If no [`BaseParts`](BasePart.md) are found, an empty
array will be returned.

This function is a variant of [`Class.WorldRoot:FindPartsInRegion3()`](WorldRoot.md) with
the addition of an ignore list. This allows the developer to exclude
certain [`BaseParts`](BasePart.md) or [`Models`](Model.md) from the
search. Those looking to find [`BaseParts`](BasePart.md) in a
[`Datatype.Region3`](../datatypes/Region3.md) using an inclusion list should use
[`Class.WorldRoot:FindPartsInRegion3WithWhiteList()`](WorldRoot.md).

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use
[`Class.WorldRoot:GetPartBoundsInBox()`](WorldRoot.md) along with [`Datatype.OverlapParams`](../datatypes/OverlapParams.md)
for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `region` (`Region3`) — The [`Datatype.Region3`](../datatypes/Region3.md) to be checked.
- `ignoreDescendantsTable` (`Instances`) — An array of objects to be ignored.
- `maxParts` (`int`, default `20`) — The maximum number of [`BaseParts`](BasePart.md) to be returned.

**Returns**

- `List<BasePart>` — An array of [`BaseParts`](BasePart.md) found within the [`Datatype.Region3`](../datatypes/Region3.md).

### WorldRoot:FindPartsInRegion3WithWhiteList

Returns an array of [`BaseParts`](BasePart.md) in the given
[`Datatype.Region3`](../datatypes/Region3.md) that are in, or descendant of an entry in, the given
inclusion list.

Returns an array of [`BaseParts`](BasePart.md) in the given
[`Datatype.Region3`](../datatypes/Region3.md) that are in, or descendant of an entry in, the given
inclusion list.

If a `nil` value is given in the inclusion list, instances after this
value will not be ignored. If no [`BaseParts`](BasePart.md) are found, an
empty array will be returned.

This function is a variant of [`Class.WorldRoot:FindPartsInRegion3()`](WorldRoot.md) with
the addition of an inclusion list. This allows the developer to include
only certain [`BaseParts`](BasePart.md) or [`Models`](Model.md) in the
search. Those looking to find [`BaseParts`](BasePart.md) in a
[`Datatype.Region3`](../datatypes/Region3.md) using an exclusion list should use
[`Class.WorldRoot:FindPartsInRegion3WithIgnoreList()`](WorldRoot.md).

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use
[`Class.WorldRoot:GetPartBoundsInBox()`](WorldRoot.md) along with [`Datatype.OverlapParams`](../datatypes/OverlapParams.md)
for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `region` (`Region3`) — The [`Datatype.Region3`](../datatypes/Region3.md) to be checked.
- `whitelistDescendantsTable` (`Instances`) — An array of objects to check.
- `maxParts` (`int`, default `20`) — The maximum number of [`BaseParts`](BasePart.md) to be returned.

**Returns**

- `List<BasePart>` — An array of [`BaseParts`](BasePart.md) within the [`Datatype.Region3`](../datatypes/Region3.md).

### WorldRoot:GetMaxCollisionGroups

Returns the maximum number of collision groups in this world.

Returns the maximum number of collision groups the engine supports per
world. This value is currently 32.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Returns**

- `int`

### WorldRoot:GetPartBoundsInBox

Returns an array of parts whose **bounding boxes** overlap a given box.

[`Class.WorldRoot:GetPartBoundsInBox()`](WorldRoot.md) returns an array of parts whose
**bounding boxes** overlap a box whose volume is described using the given
center ([`Datatype.CFrame`](../datatypes/CFrame.md)) and size ([`Datatype.Vector3`](../datatypes/Vector3.md)).

As emphasized, this spatial query method efficiently considers the volume
of parts' bounding boxes rather than their actual occupied volume. This
may be important when considering cylinders, spheres, unions, and
[`MeshParts`](MeshPart.md) which have non-block shapes. For cases where
accuracy especially matters, use [`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md)
instead, or further filter the results of this method yourself.

This method uses a [`Datatype.OverlapParams`](../datatypes/OverlapParams.md) object to describe reusable
portions of the spatial query, such as an inclusion or exclusion list, the
maximum number of parts to query, what
[collision group](../../../workspace/collisions.md#collision-filtering) to
use, and whether the query favors an intersected part's
[`Class.BasePart.CanCollide`](BasePart.md) value over its [`Class.BasePart.CanQuery`](BasePart.md)
value.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `cframe` (`CFrame`) — The location of the center of the given box volume to be queried.
- `size` (`Vector3`) — The size of the given box volume to be queried.
- `overlapParams` (`OverlapParams`, default `OverlapParams{MaxParts=0, Tolerance=0, BruteForceAllSlow=false, RespectCanCollide=false, CollisionGroup=Default, FilterDescendantsInstances={}}`) — Contains reusable portions of the spatial query parameters.

**Returns**

- `List<BasePart>` — An array of [`BaseParts`](BasePart.md) which matched the spatial query.

### WorldRoot:GetPartBoundsInRadius

Returns an array of parts whose **bounding boxes** overlap a given sphere.

[`Class.WorldRoot:GetPartBoundsInRadius()`](WorldRoot.md) returns an array of parts whose
**bounding boxes** overlap a sphere whose volume is described using the
given center ([`Datatype.Vector3`](../datatypes/Vector3.md)) and radius (number).

As emphasized, this spatial query method efficiently considers the volume
of parts' bounding boxes rather than their actual occupied volume. This
may be important when considering cylinders, spheres, unions, and
[`MeshParts`](MeshPart.md) which have non-block shapes. For cases where
accuracy especially matters, use [`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md)
instead, or further filter the results of this method yourself.

This method uses a [`Datatype.OverlapParams`](../datatypes/OverlapParams.md) object to describe reusable
portions of the spatial query, such as an inclusion or exclusion list, the
maximum number of parts to query, what
[collision group](../../../workspace/collisions.md#collision-filtering) to
use, and whether the query favors an intersected part's
[`Class.BasePart.CanCollide`](BasePart.md) value over its [`Class.BasePart.CanQuery`](BasePart.md)
value.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `position` (`Vector3`) — The location of the center of the given sphere volume to be queried.
- `radius` (`float`) — The radius of the given sphere volume to be queried.
- `overlapParams` (`OverlapParams`, default `OverlapParams{MaxParts=0, Tolerance=0, BruteForceAllSlow=false, RespectCanCollide=false, CollisionGroup=Default, FilterDescendantsInstances={}}`) — Contains reusable portions of the spatial query parameters.

**Returns**

- `List<BasePart>` — An array of [`BaseParts`](BasePart.md) which matched the spatial query.

### WorldRoot:GetPartsInPart

Returns an array of parts whose occupied space is shared with the given
part.

[`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md) returns an array of parts whose
occupied space is shared with the given part (which must exist in the same
[`Class.WorldRoot`](WorldRoot.md) as the parts to be queried). This method can be used in
place of [`Class.BasePart:GetTouchingParts()`](BasePart.md) and is generally a better
choice.

As noted, this spatial query method considers the **exact volume**
occupied by the given part using a full geometric collision check. As an
example, a concave/hollow part won't match queried parts within it unless
they actually overlap/touch such a part. For simpler volumes, consider
using [`Class.WorldRoot:GetPartBoundsInBox()`](WorldRoot.md) or
[`Class.WorldRoot:GetPartBoundsInRadius()`](WorldRoot.md), as they are less accurate but
perform more efficiently.

This method uses a [`Datatype.OverlapParams`](../datatypes/OverlapParams.md) object to describe reusable
portions of the spatial query, such as an inclusion or exclusion list, the
maximum number of parts to query, what
[collision group](../../../workspace/collisions.md#collision-filtering) to
use, and whether the query favors an intersected part's
[`Class.BasePart.CanCollide`](BasePart.md) value over its [`Class.BasePart.CanQuery`](BasePart.md)
value.

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `part` (`BasePart`) — The part whose volume is to be checked against other parts.
- `overlapParams` (`OverlapParams`, default `OverlapParams{MaxParts=0, Tolerance=0, BruteForceAllSlow=false, RespectCanCollide=false, CollisionGroup=Default, FilterDescendantsInstances={}}`) — Contains reusable portions of the spatial query parameters.

**Returns**

- `List<BasePart>` — An array of [`BaseParts`](BasePart.md) which matched the spatial query.

### WorldRoot:GetRegisteredCollisionGroups

Returns a table with info on all of this world's collision groups.

Returns a table with info on all of this world's collision groups. Each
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

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Returns**

- `Array`

### WorldRoot:IKMoveTo

Moves the specified part to the specified location via inverse kinematics
rather than moving it there directly, to ensure any joints, constraints,
or collisions that part is participating in remain physically satisfied.

This function moves the specified part to the specified location via
[inverse kinematics](https://en.wikipedia.org/wiki/Inverse_kinematics)
rather than moving it there directly, to ensure any joints,
[`constraints`](Constraint.md), or collisions that part is participating
in remain physically satisfied. Currently this function is only available
in Studio to [`plugins`](Plugin.md), as it currently conflicts with the
physics of a running game.

**Translate stiffness** is a number between 0 and 1 specifying how
aggressively to match the part's position to the position part of the
target CFrame. **Rotate stiffness** is a number between 0 and 1 specifying
how aggressively to match the part's rotation to the rotation part of the
target CFrame.

For example:

- If translate stiffness and rotate stiffness are both equal to 1, then
  the part will be moved exactly to the target CFrame regardless of what
  physical constraints there are on it.
- If translate stiffness and rotate stiffness are both equal to 0.5, then
  the part will try to move to exactly the target CFrame, but may be
  pushed out of the way by physical constraints on it.
- If translate stiffness and rotate stiffness are both equal to 0, then
  the target CFrame will be ignored and physical constraints will be
  solved for the object at the position where it was.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `part` (`BasePart`) — The part being moved.
- `target` (`CFrame`) — The location to move the specified part.
- `translateStiffness` (`float`, default `0.5`) — A number between 0 and 1 specifying how aggressively to match the part's position to the position part of the target [`Datatype.CFrame`](../datatypes/CFrame.md).
- `rotateStiffness` (`float`, default `0.5`) — A number between 0 and 1 specifying how aggressively to match the part's rotation to the rotation part of the target [`Datatype.CFrame`](../datatypes/CFrame.md).
- `collisionsMode` (`IKCollisionsMode`, default `OtherMechanismsAnchored`) — Allows you to specify what objects should be effected by the physical resolution.

**Returns**

- `()`

### WorldRoot:IsCollisionGroupRegistered

Checks if a collision group is registered in this world.

Checks if a collision group is registered in this world. It's recommended
that you call this method before calling methods that throw errors for
unregistered collision groups, such as
[`Class.WorldRoot:CollisionGroupSetCollidable()`](WorldRoot.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name` (`string`)

**Returns**

- `boolean`

### WorldRoot:IsRegion3Empty

Returns a bool indicating whether there are no [`BaseParts`](BasePart.md)
within the given [`Datatype.Region3`](../datatypes/Region3.md).

**IsRegion3Empty** returns a bool indicating whether there are no
[`BaseParts`](BasePart.md) within the given [`Datatype.Region3`](../datatypes/Region3.md).

The optional `ignoreDescendantsInstance` parameter can be used to specify
a specific instance for whom itself and all of its descendants should be
ignored by this function. This can be useful when, for example, looking to
see if any [`BaseParts`](BasePart.md) are inside a [`Class.BasePart`](BasePart.md) other
than the [`Class.BasePart`](BasePart.md) itself.

```
local min = part.Position - (0.5 * part.Size)
local max = part.Position + (0.5 * part.Size)
local region = Region3.new(min, max)
local isPartEmpty = worldroot:IsRegion3Empty(region, part)  -- Ignore part
```

If more than one object and its descendants need to be excluded from the
search, developers should use
[`Class.WorldRoot:IsRegion3EmptyWithIgnoreList()`](WorldRoot.md).

This function only returns if a region is empty or not. Developers looking
to find [`BaseParts`](BasePart.md) in a region should use
[`Class.WorldRoot:FindPartsInRegion3()`](WorldRoot.md).

###### How do Region3 checks work?

Checking if a part overlaps a [`Datatype.Region3`](../datatypes/Region3.md) is not a simple process.
It actually is time consuming and complicated. Instead it checks if parts
are roughly in the same area. When this function is called, it figures out
which voxels contain the [`Datatype.Region3`](../datatypes/Region3.md). It then figures out which
parts might be in those voxels. It does this by comparing the axis-aligned
bounding box (sometimes called the AABB) of the part with the voxels. The
axis-aligned bounding box can be seen in Roblox Studio when a part is
selected.

This means that the area that is inspected by the function may be larger
than the [`Datatype.Region3`](../datatypes/Region3.md). For this reason it is recommended to make
sure that the [`Datatype.Region3`](../datatypes/Region3.md) is on the voxel grid. The best way to do
this is by setting the coordinates of the [`Datatype.Region3`](../datatypes/Region3.md) to multiples
of 4 (since voxels are 4 x 4 x 4 studs).

This method is a fairly quick and easy way to see if any parts are in a
general area. If a game needs to know if parts are exactly in an area,
then [`Class.BasePart:GetTouchingParts()`](BasePart.md) should be used. There is a higher
cost to using [`Class.BasePart:GetTouchingParts()`](BasePart.md) since a part is needed
in the [`Class.WorldRoot`](WorldRoot.md) and the function takes more time to run.

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use
[`Class.WorldRoot:GetPartBoundsInBox()`](WorldRoot.md) along with [`Datatype.OverlapParams`](../datatypes/OverlapParams.md)
for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `region` (`Region3`) — The [`Datatype.Region3`](../datatypes/Region3.md) to be checked.
- `ignoreDescendentsInstance` (`Instance`, default `nil`) — An [`Class.Instance`](Instance.md) to be ignored.

**Returns**

- `boolean` — True if the [`Datatype.Region3`](../datatypes/Region3.md) is empty.

### WorldRoot:IsRegion3EmptyWithIgnoreList

Returns a boolean indicating whether there are no
[`BaseParts`](BasePart.md) within the given [`Datatype.Region3`](../datatypes/Region3.md), ignoring
any [`BaseParts`](BasePart.md) that are descendants of the objects within
the given ignore list.

Returns a boolean indicating whether there are no
[`BaseParts`](BasePart.md) within the given [`Datatype.Region3`](../datatypes/Region3.md), ignoring
any [`BaseParts`](BasePart.md) that are descendants of the objects within
the given ignore list. If a `nil` value is given in the ignore list,
instances after this value will not be ignored.

This function only returns if a region is empty or not. Developers looking
to find specific [`BaseParts`](BasePart.md) in a region should use
[`Class.WorldRoot:FindPartsInRegion3WithIgnoreList()`](WorldRoot.md).

This function is a variant of [`Class.WorldRoot:IsRegion3Empty()`](WorldRoot.md) with the
addition of an ignore list. In cases where an inclusion list is required
instead, developers should check to see if any parts are returned by
[`Class.WorldRoot:FindPartsinRegion3WithWhitelist()`](WorldRoot.md).

- **Tags:** Deprecated
- **Deprecated:** This function has been deprecated. Use
[`Class.WorldRoot:GetPartBoundsInBox()`](WorldRoot.md) along with [`Datatype.OverlapParams`](../datatypes/OverlapParams.md)
for new work.
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `region` (`Region3`) — The [`Datatype.Region3`](../datatypes/Region3.md) to be checked.
- `ignoreDescendentsTable` (`Instances`) — An array of objects to be ignored.

**Returns**

- `boolean` — True if the [`Datatype.Region3`](../datatypes/Region3.md) is empty.

### WorldRoot:Raycast

Casts a ray using an origin, direction, and optional
[`Datatype.RaycastParams`](../datatypes/RaycastParams.md), then returns a [`Datatype.RaycastResult`](../datatypes/RaycastResult.md) if an
eligible object or terrain intersects the ray.

Casts a ray using an origin, direction, and optional
[`Datatype.RaycastParams`](../datatypes/RaycastParams.md). If it finds an eligible [`Class.BasePart`](BasePart.md) or
[`Class.Terrain`](Terrain.md) cell, a [`Datatype.RaycastResult`](../datatypes/RaycastResult.md) is returned containing
the results of the operation. If no [`Datatype.RaycastParams`](../datatypes/RaycastParams.md) object is
provided, the defaults are used (all parts are considered and
[`Class.Terrain`](Terrain.md) water is not ignored).

Note that the length (magnitude) of the directional vector is important,
as objects/terrain further away than its length will not be tested. If
you're using a [`Datatype.CFrame`](../datatypes/CFrame.md) to help create the ray components,
consider using [`Datatype.CFrame.LookVector`](../datatypes/CFrame.md) as the directional vector and
multiply it by the desired length as shown in the example below. The
maximum length of the direction vector is 15,000 studs.

This method does **not** use a [`Datatype.Ray`](../datatypes/Ray.md) object, but its origin and
direction components can be borrowed from [`Datatype.Ray.Origin`](../datatypes/Ray.md) and
[`Datatype.Ray.Direction`](../datatypes/Ray.md).

- **Code samples:** worldroot---raycast
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `origin` (`Vector3`) — The origin point of the ray.
- `direction` (`Vector3`) — The directional vector of the ray. Note that the length of this vector matters, as parts/terrain further away than its length will not be tested.
- `raycastParams` (`RaycastParams`, default `RaycastParams{IgnoreWater=false, Margin=0, SizeGradient=0, BruteForceAllSlow=false, RespectCanCollide=false, CollisionGroup=Default, FilterDescendantsInstances={}}`) — An object used to specify hit eligibility in the raycast operation. If not provided, default values are used where all parts are considered and [`Class.Terrain`](Terrain.md) water is not ignored.

**Returns**

- `RaycastResult?` — Contains the results of a raycast operation, or `nil` if no eligible [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell was hit.

### WorldRoot:RegisterCollisionGroup

Registers a new collision group in this world with the given name.

Registers a new collision group in this world with the given name. The
name cannot be `"Default"`.

Note that this method has a slight performance overhead based on the
number of [`BaseParts`](BasePart.md) in the world, so it's recommended
that you register all collision groups at edit time through the Studio
[editor](../../../workspace/collisions.md#collision-groups) and call
[`UnregisterCollisionGroup()`](WorldRoot.md)
and [`RenameCollisionGroup()`](WorldRoot.md) as
infrequently as possible.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name` (`string`)

**Returns**

- `()`

### WorldRoot:RenameCollisionGroup

Renames specified collision group in this world.

Renames the specified registered collision group in this world, but does
**not** rename the [`CollisionGroup`](BasePart.md) property
of parts that utilize the group. The first argument of this method is the
name of the group to rename, the second argument is the new name for the
group. If the specified group does not exist, this method will not do
anything. The naming conventions for the new name follow the same rules as
if the group was being created with
[`RegisterCollisionGroup()`](WorldRoot.md).

This method will throw a runtime error in the following circumstances:

- Invalid or empty name provided for either argument.
- The method is called from a client.

Note that this method has a slight performance overhead based on the
number of [`BaseParts`](BasePart.md) in the world, so it's recommended
that you register all collision groups at edit time through the Studio
[editor](../../../workspace/collisions.md#collision-groups) and rename
them as infrequently as possible.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `from` (`string`)
- `to` (`string`)

**Returns**

- `()`

### WorldRoot:Shapecast

Casts the shape of a given [`Class.BasePart`](BasePart.md) in a direction and returns a
[`Datatype.RaycastResult`](../datatypes/RaycastResult.md) if the shape hits a [`Class.BasePart`](BasePart.md) or
[`Class.Terrain`](Terrain.md) cell.

Casts the shape of the given [`Class.BasePart`](BasePart.md) in a given direction and
returns the first collision with a [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md)
cell. This is analogous to how [`Class.WorldRoot:Raycast()`](WorldRoot.md) casts a linear
ray in a direction to find a collision, but it uses a 3D shape instead of
a ray. Unlike [`Class.WorldRoot:Blockcast()`](WorldRoot.md) and
[`Class.WorldRoot:Spherecast()`](WorldRoot.md), which use a simple box or sphere, this
method casts the actual geometry of the provided part.

Unlike [`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md), this method does not detect
[`BaseParts`](BasePart.md) that **initially** intersect the shape.

If a hit is detected, a [`Datatype.RaycastResult`](../datatypes/RaycastResult.md) is returned containing
the hit information. The [`Distance`](../datatypes/RaycastResult.md)
property represents the distance the shape has to travel to find a hit,
and the [`Position`](../datatypes/RaycastResult.md) property represents the
intersection point that causes the hit.

This method throws an error if it is passed a non-existent part, an
invalid direction, or a part with [`Class.Terrain`](Terrain.md) geometry.

- **security:** None
- **thread_safety:** Unsafe
- **simulationAccess:** true

**Parameters**

- `part` (`BasePart`) — The part whose shape is cast. The cast uses this part's geometry (block, ball, mesh, and so on) and size; excessively large parts may not be supported, and it cannot be a [`Class.Terrain`](Terrain.md) part.
- `direction` (`Vector3`) — Direction of the shapecast, with the magnitude representing the maximum distance the shape can travel. The maximum distance is 1024 studs.
- `params` (`RaycastParams`, default `RaycastParams{IgnoreWater=false, Margin=0, SizeGradient=0, BruteForceAllSlow=false, RespectCanCollide=false, CollisionGroup=Default, FilterDescendantsInstances={}}`) — An object used to specify hit eligibility in the shapecast operation. If not provided, default values are used where all other parts are considered and [`Class.Terrain`](Terrain.md) water is not ignored. The part being cast is always excluded from the results.
- `cframeOverride` (`CFrame?`, default `nil`) — The [`Datatype.CFrame`](../datatypes/CFrame.md) from which the shape begins the cast. If not provided, the part's own [`CFrame`](BasePart.md) is used.
- `sizeOverride` (`Vector3?`, default `nil`) — The size of the cast shape. If not provided, the part's own [`Size`](BasePart.md) is used. Every component must be finite and greater than or equal to `0`, and the shape must not exceed the maximum supported side length.

**Returns**

- `RaycastResult?` — Contains the result of the shapecast operation, or `nil` if no eligible [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell was hit.

### WorldRoot:Spherecast

Casts a spherical shape in a given direction and returns a
[`Datatype.RaycastResult`](../datatypes/RaycastResult.md) if the shape hits a [`Class.BasePart`](BasePart.md) or
[`Class.Terrain`](Terrain.md) cell.

Casts a spherical shape in a given direction and returns the first
collision with a [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell. This is
analogous to how [`Class.WorldRoot:Raycast()`](WorldRoot.md) casts a linear ray in a
direction to find a collision, but it uses a 3D shape instead of a ray.

Unlike [`Class.WorldRoot:GetPartsInPart()`](WorldRoot.md), this method does not detect
[`BaseParts`](BasePart.md) that **initially** intersect the shape.

If a hit is detected, a [`Datatype.RaycastResult`](../datatypes/RaycastResult.md) is returned containing
the hit information. The [`Distance`](../datatypes/RaycastResult.md)
property represents the distance the shape has to travel to find a hit,
and the [`Position`](../datatypes/RaycastResult.md) property represents the
intersection point that causes the hit.

This method throws an error if it is passed invalid radius or direction
inputs.

- **Code samples:** worldroot---spherecast
- **security:** None
- **thread_safety:** Safe
- **simulationAccess:** true

**Parameters**

- `position` (`Vector3`) — The initial position of the cast spherical shape.
- `radius` (`float`) — The radius of the cast spherical shape in studs. The maximum radius is 256 studs.
- `direction` (`Vector3`) — Direction of the shapecast, with the magnitude representing the maximum distance the shape can travel. The maximum distance is 1024 studs.
- `params` (`RaycastParams`, default `RaycastParams{IgnoreWater=false, Margin=0, SizeGradient=0, BruteForceAllSlow=false, RespectCanCollide=false, CollisionGroup=Default, FilterDescendantsInstances={}}`) — An object used to specify hit eligibility in the shapecast operation. If not provided, default values are used where all parts are considered and [`Class.Terrain`](Terrain.md) water is not ignored.

**Returns**

- `RaycastResult?` — Contains the result of the shapecast operation, or `nil` if no eligible [`Class.BasePart`](BasePart.md) or [`Class.Terrain`](Terrain.md) cell was hit.

### WorldRoot:StepPhysics

Advances the simulation for parts in the world forward based on a
specified time increment and an optional set of
[`BaseParts`](BasePart.md).

Advances the simulation for parts in the world forward based on a
specified time increment and an optional set of [`Class.BasePart`](BasePart.md). When a
set of parts is specified, only these parts will be simulated and all
other parts in the world will be treated as anchored. When this argument
is left out, all parts in the world will be included in the simulation.
The specified time increment can be any positive number, with larger
values increasing the runtime of the function. Depending on the value of
the time increment, the physics system may subdivide it into multiple
individual steps to maintain the accuracy and stability of the simulation.
Even if the function performs multiple substeps, the results of the
simulation will only be seen once the function completes. To visualize the
individual steps of a simulation, the function can be called once per
RenderStep via the [`Class.RunService.RenderStepped`](RunService.md) event.

- **Code samples:** worldroot---stepphysics
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `dt` (`float`) — The amount of time that will be simulated. This argument must be a positive number. Larger values will increase the runtime of this function.
- `parts` (`Instances`, default `{}`) — Optional array of parts that will be simulated. This set must contain instances that are of type [`Class.BasePart`](BasePart.md); any other types will be ignored.

**Returns**

- `()`

### WorldRoot:UnregisterCollisionGroup

Unregisters the collision group for the given name in this world.

Unregisters the collision group for the given name in this world, with the
following behaviors:

- If an invalid name is provided, the method will not do anything.
- If the reserved name `"Default"` is provided **or** if the method is
  called from a client, it will throw an error.
- If there are any parts in the collision group when it is removed, those
  parts will still maintain the same collision group name. The physical
  behavior of parts in a removed group is undefined, so it's recommended
  to move any parts in a removed group to another group, such as the
  `"Default"` group.

Note that this method has a slight performance overhead based on the
number of [`BaseParts`](BasePart.md) in the world, so it's recommended
that you register all collision groups at edit time through the Studio
[editor](../../../workspace/collisions.md#collision-groups) and call this
method as infrequently as possible.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics
- **simulationAccess:** true

**Parameters**

- `name` (`string`)

**Returns**

- `()`
