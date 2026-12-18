---
title: "PathWaypoint"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/PathWaypoint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/PathWaypoint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/PathWaypoint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d578687cb3f25d0295e1f60bf8c93241acb4b135622ff1762c9c39da3726973
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PathWaypoint

A description of the steps required to reach the next waypoint in a path.

- **Kind:** datatype

## Description

The `PathWaypoint` data type is constructed by a [`Enum.PathWaypointAction`](../enums/PathWaypointAction.md)
action, [`Datatype.Vector3`](Vector3.md) position, and [`Library.string`](../libraries/string.md) label which is used
by the [`Class.PathfindingService`](../classes/PathfindingService.md) to create points along a generated path.

## Constructors

### PathWaypoint.new

Returns a [`Datatype.PathWaypoint`](PathWaypoint.md) object from the given [`Datatype.Vector3`](Vector3.md)
position, [`Enum.PathWaypointAction`](../enums/PathWaypointAction.md) action, and optional string label.

Returns a [`Datatype.PathWaypoint`](PathWaypoint.md) object from the given [`Datatype.Vector3`](Vector3.md)
position, [`Enum.PathWaypointAction`](../enums/PathWaypointAction.md) action, and optional string label.

- **Code samples:** datatype-PathWaypoint-new

**Parameters**

- `position` (`Vector3`, default `Vector3.zero`) — The 3D position of the waypoint.
- `action` (`PathWaypointAction`, default [`Enum.PathWaypointAction.Walk`](../enums/PathWaypointAction.md)) — The action to perform at the waypoint.
- `label` (`string`) — The name of the navigation area that generates the waypoint.

## Properties

### PathWaypoint.Action

The action to perform at this waypoint.

The action to perform at this waypoint as an [`Enum.PathWaypointAction`](../enums/PathWaypointAction.md).

- **Type:** `PathWaypointAction`

### PathWaypoint.Position

The 3D position of this waypoint.

The 3D position of this waypoint.

- **Type:** `Vector3`

### PathWaypoint.Label

The name of the navigation area that generates this waypoint.

The name of the navigation area that generates this waypoint. Automatic
jump links have `Jump` as their label.

- **Type:** `string`
