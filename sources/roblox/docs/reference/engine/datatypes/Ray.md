---
title: "Ray"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Ray.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Ray.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Ray
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 474450abd47d1c54747da1fe305bf0067a98602d90f88aea11baf406a2ceaa26
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Ray

Represents a line with a starting point that casts infinitely in a specific
direction.

- **Kind:** datatype

## Description

The [`Datatype.Ray`](Ray.md) data type represents a half-line, finite in one direction
but infinite in the other. It can be defined by a 3D point, where the line
originates from, and a direction vector, which is the direction it goes in.

## Constructors

### Ray.new

Returns a [`Datatype.Ray`](Ray.md) with the given `Origin` and `Direction`.

Returns a new [`Datatype.Ray`](Ray.md) with given `Origin` and `Direction`.

- **Code samples:** datatype-Ray-new

**Parameters**

- `Origin` (`Vector3`, default `Vector3.zero`) — The starting point of the ray in 3D space.
- `Direction` (`Vector3`, default `Vector3.zero`) — The direction vector of the ray. Does not need to be a unit vector.

## Properties

### Ray.Unit

The [`Datatype.Ray`](Ray.md) with a normalized direction (the direction has a
magnitude of `1`).

The [`Datatype.Ray`](Ray.md) with a normalized direction (the direction has a
magnitude of `1`).

- **Type:** `Ray`
- **Code samples:** datatype-Ray-Unit

### Ray.Origin

The position of the origin.

The position of the origin.

- **Type:** `Vector3`
- **Code samples:** datatype-Ray-Origin

### Ray.Direction

The direction vector of the [`Datatype.Ray`](Ray.md).

The direction vector of the [`Datatype.Ray`](Ray.md).

- **Type:** `Vector3`
- **Code samples:** datatype-Ray-Direction

### Ray.unit

The [`Datatype.Ray`](Ray.md) with a normalized direction (the direction has a
magnitude of `1`).

The [`Datatype.Ray`](Ray.md) with a normalized direction (the direction has a
magnitude of `1`).

- **Type:** `Ray`
- **Deprecated:** This property is functionally equivalent to [`Datatype.Ray.Unit`](Ray.md).

## Methods

### Ray:ClosestPoint

Returns a [`Datatype.Vector3`](Vector3.md) projected onto the ray so that it is within
the [`Datatype.Ray`](Ray.md) line of sight.

Returns a [`Datatype.Vector3`](Vector3.md) projected onto the ray so that it is within
the [`Datatype.Ray`](Ray.md) line of sight.

**Note:** the [`Datatype.Ray`](Ray.md) **must** be a unit ray for this method to
behave as expected!

- **Code samples:** datatype-Ray-ClosestPoint

**Parameters**

- `point` (`Vector3`) — The point in 3D space to project onto the ray.

**Returns**

- `Vector3` — The point on the ray closest to the given point, or the ray origin if the projection falls behind it.

### Ray:Distance

Returns the distance between the given point and the closest point on the
[`Datatype.Ray`](Ray.md).

Returns the distance between the given point and the point on the ray
nearest to the given point ([`Datatype.Ray.ClosestPoint(point)`](Ray.md)).

- **Code samples:** datatype-Ray-Distance

**Parameters**

- `point` (`Vector3`) — The point in 3D space to measure distance from.

**Returns**

- `number` — The shortest distance between the given point and the closest point on the ray.
