---
title: "OverlapParams"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/OverlapParams.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/OverlapParams.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/OverlapParams
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6a0597ea526724fd65c285bcecaa38446b35c51f80670a33fbbd4182a8b0cfa3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OverlapParams

Stores parameters used in boundary-querying functions.

- **Kind:** datatype

## Description

The [`Datatype.OverlapParams`](OverlapParams.md) data type stores parameters for use with
[`Class.WorldRoot`](../classes/WorldRoot.md) boundary-querying functions, in particular
[`Class.WorldRoot:GetPartBoundsInBox()`](../classes/WorldRoot.md),
[`Class.WorldRoot:GetPartBoundsInRadius()`](../classes/WorldRoot.md) and
[`Class.WorldRoot:GetPartsInPart()`](../classes/WorldRoot.md). The
[`ExcludeInstances`](OverlapParams.md) and
[`IncludeInstances`](OverlapParams.md) properties store a
set of objects and their descendants that will be excluded and included from
the query. The [`Datatype.OverlapParams.CollisionGroup`](OverlapParams.md) property can specify a
collision group for the boundary query operation.

Unlike most data types in Luau, you can change all of the members of
[`Datatype.OverlapParams`](OverlapParams.md) without creating a new object, allowing you to reuse
the same object repeatedly.

## Constructors

### OverlapParams.new

Returns a blank [`Datatype.OverlapParams`](OverlapParams.md) object.

Returns a blank [`Datatype.OverlapParams`](OverlapParams.md) object. Unlike other data type
constructors, this constructor does not have any parameters, so you should
set its properties appropriately.

## Properties

### OverlapParams.ExcludeInstances

An optional array of instances whose descendants will be excluded from the
query.

An optional array of instances whose descendants will be excluded from the
query. This property can be used simultaneously with
[`IncludeInstances`](OverlapParams.md) to allow for
mixed filtering, for example including a large folder but excluding
specific child instances. If an instance matches both an exclude and
include filter, exclusions take priority over inclusions.

- **Type:** `{Instance}?`

### OverlapParams.IncludeInstances

An optional array of instances whose descendants will be included in the
query.

An optional array of instances whose descendants will be included in the
query. This property can be used simultaneously with
[`ExcludeInstances`](OverlapParams.md) to allow for
mixed filtering. If an instance matches both an exclude and include
filter, exclusions take priority over inclusions.

Setting `IncludeInstances` to `nil` versus an empty array (`{}`) has
opposite effects. `IncludeInstances = nil` is the most permissive filter
(includes everything), whereas `IncludeInstances = {}` is the most
restrictive filter (includes nothing).

- **Type:** `{Instance}?`

### OverlapParams.MaxParts

The maximum amount of parts to be returned by the query.

The maximum amount of parts to be returned by the query. The default value
of zero (`0`) represents no limit.

- **Type:** `number`

### OverlapParams.CollisionGroup

The collision group used for the operation.

Specifies a collision group for the operation. Parts in collision groups
that are set to **not** collide with this group are ignored. If this
property is omitted, the operation assumes the **Default** collision
group.

- **Type:** `string`

### OverlapParams.Tolerance

Slightly increases the volume of the boundary-querying operation.

Slightly increases the volume of the boundary-querying operation, clamped
between `0` and `0.05` studs.

- **Type:** `number`

### OverlapParams.RespectCanCollide

Determines whether the boundary-querying operation considers a part's
[`Class.BasePart.CanCollide`](../classes/BasePart.md) property value over its
[`Class.BasePart.CanQuery`](../classes/BasePart.md) value.

This property, if `true`, makes the boundary-querying operation use an
intersected part's [`Class.BasePart.CanCollide`](../classes/BasePart.md) value in favor of its
[`Class.BasePart.CanQuery`](../classes/BasePart.md) value when determining whether that part is
included in the array of spatial query results.

- **Type:** `bool`

### OverlapParams.BruteForceAllSlow

When enabled, the query will ignore all part collision properties and
perform a brute-force check on every part.

When enabled, the query will ignore all part collision properties and
perform a brute-force check on every part. This will negatively impact
performance and should not be used in live experiences.

- **Type:** `bool`

### OverlapParams.FilterDescendantsInstances

An array of objects whose descendants are used in filtering candidates.

An array of objects whose descendants are used in filtering candidates.
Note that this property has been superseded by
[`ExcludeInstances`](OverlapParams.md) and
[`IncludeInstances`](OverlapParams.md) which should be
used for new work.

- **Type:** `Array`

### OverlapParams.FilterType

Determines whether the
[`FilterDescendantsInstances`](OverlapParams.md)
array is used as an exclude or include list.

Determines whether the
[`FilterDescendantsInstances`](OverlapParams.md)
array is used as an exclude or include list. Note that this property has
been superseded by
[`ExcludeInstances`](OverlapParams.md) and
[`IncludeInstances`](OverlapParams.md) which should be
used for new work.

- **Type:** `RaycastFilterType`

## Methods

### OverlapParams:AddToFilter

Adds the instances provided to
[`FilterDescendantsInstances`](OverlapParams.md).

Adds the instances provided to
[`FilterDescendantsInstances`](OverlapParams.md).
Note that this property has been superseded by
[`ExcludeInstances`](OverlapParams.md) and
[`IncludeInstances`](OverlapParams.md) which should be
used for new work.

**Parameters**

- `instances` (`Instance | Array`) — An instance or an array containing instances to add.

**Returns**

- `()`
