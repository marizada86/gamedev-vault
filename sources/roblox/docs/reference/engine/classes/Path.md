---
title: "Path"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Path.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Path.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Path
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9d860b74df3312f41bb44e8fa6f30feeb7796f9146a0a1ac830ba1ce0a1abb8c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Path

Stores the result of paths created by [`Class.PathfindingService:CreatePath()`](PathfindingService.md).

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

`Path` objects store the result of paths created by
[`Class.PathfindingService:CreatePath()`](PathfindingService.md).

Once a `Path` object is created, you can call
[`ComputeAsync()`](Path.md) with a starting point and ending
point. This will attempt to compute a valid path for a character to move
along, based on default or custom parameters passed to
[`CreatePath()`](PathfindingService.md). If
[`ComputeAsync()`](Path.md) successfully finds a path, the
`Path` object will have a [`Status`](Path.md) value of
[`Enum.PathStatus.Success`](../enums/PathStatus.md). Otherwise the status will be
[`Enum.PathStatus.NoPath`](../enums/PathStatus.md) which can occur if there are obstacles between the
two points (and no way around) or if the points are inside of solid objects.

In addition to [`ComputeAsync()`](Path.md), `Path` objects have
the [`GetWaypoints()`](Path.md) method which returns a list of
waypoints representing the points a character should follow in sequence to get
from the beginning to the end of the path.

Finally, `Path` objects can be **connected** to the
[`Blocked`](Path.md) event which will fire if, at any time during the
path's existence, the path is blocked. Note that this can occur **behind** a
character moving along the path, not just in front of it.

See [Pathfinding](../../../characters/pathfinding.md) for details on
implementing character pathfinding.

## Properties

### Path.Status

The [`Enum.PathStatus`](../enums/PathStatus.md) of the generated `Path`.

The [`Enum.PathStatus`](../enums/PathStatus.md) of the generated `Path`.

- **Type:** `PathStatus`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

## Methods

### Path:CheckOcclusionAsync

Checks if a path is blocked starting at a specific waypoint.

This function checks if a path is blocked starting at the waypoint
indicated by **start**.

It returns the first waypoint of occlusion if blocked, -1 if not. it
returns an error if **start** is less than 0 or greater than the number of
waypoints in the `Path`.

- **Tags:** Yields
- **Deprecated:** This function has been superseded by the [`Blocked`](Path.md)
event which you can connect to a `Path` object and should be used instead.
This lets you detect if the path becomes blocked at any time during its
existence.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `start` (`int`) — The 1-based index of the waypoint from which to begin checking for occlusion.

**Returns**

- `int` — The 1-based index of the first blocked waypoint starting from `start`, or `-1` if the path is not blocked.

### Path:ComputeAsync

Computes a `Path` from a start position to an end position.

This function computes a `Path` from a start position to an end position.
This function is not automatically called when a path is created and must
be invoked each time the path needs to be updated.

Once the path is computed, it will have a series of waypoints that, when
followed, can lead a character along the path. These points are gathered
with the [`GetWaypoints()`](Path.md) function.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `start` (`Vector3`) — The world position where the computed path begins.
- `finish` (`Vector3`) — The world position where the computed path finishes.

**Returns**

- `()`

### Path:GetPointCoordinates

Returns a table of `Path` instances.

This function returns a table of `Path` instances.

- **Tags:** Deprecated
- **Deprecated:** This item has been superseded by
[`GetWaypoints()`](Path.md) which should be used in all new
work instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Array` — An array of [`Datatype.Vector3`](../datatypes/Vector3.md) positions for each waypoint in the path.

### Path:GetWaypoints

Returns an array of points in the path.

This method returns an array of all the
[`PathWaypoints`](../datatypes/PathWaypoint.md) in a `Path` as computed by
[`ComputeAsync()`](Path.md).

Each waypoint in the array specifies a [`Datatype.Vector3`](../datatypes/Vector3.md) position and
[`Enum.PathWaypointAction`](../enums/PathWaypointAction.md) to take when the waypoint is reached. The array
is arranged in the order of waypoints from the path start to path end.

If a path could not be computed, this function will return an empty array.

- **Code samples:** Path-GetWaypoints1
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `Array` — An array of [`PathWaypoints`](../datatypes/PathWaypoint.md) ordered from path start to path end.

## Events

### Path.Blocked

Fires when the computed path becomes blocked.

Fires when the computed path becomes blocked. Note that paths may become
blocked somewhere **behind** the agent, such as a pile of rubble falling
on a path as the agent runs away. See
[blocked paths](../../../characters/pathfinding.md#blocked-paths) for
details on checking the forward waypoint progress of an agent along a
path.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `blockedWaypointIdx` (`int`) — The 1-based index of the waypoint at which the path became blocked.

### Path.Unblocked

Fires when a computed path that was blocked becomes unblocked.

Fires when a computed path that was blocked becomes unblocked. Note that a
blocked path may become unblocked somewhere **behind** the agent,
effectively making reaction to this event unnecessary. See
[blocked paths](../../../characters/pathfinding.md#blocked-paths) for
details on checking the forward waypoint progress of an agent along a
path.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `unblockedWaypointIdx` (`int`) — The 1-based index of the waypoint at which the path became unblocked.
