---
title: "PathfindingService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PathfindingService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PathfindingService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PathfindingService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 04354dfc9b854189540733bda58ca08760e487f82a74de280d9352178ff12be9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PathfindingService

Used to find logical paths between two points.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated
- **Code samples:** using-the-pathfinding-service

## Description

`PathfindingService` is used to find logical paths between two points,
ensuring that characters can move between the points without running into
walls or other obstacles. By default, the shortest path is calculated, but you
can implement pathfinding modifiers to compute smarter paths across various
materials, around defined regions, or through obstacles.

See [Pathfinding](../../../characters/pathfinding.md) for details on
implementing character pathfinding.

## Properties

### PathfindingService.EmptyCutoff

Sets the percent of a voxel has to be occupied to be considered empty.
Defaults to 0.16.

This function worked with the legacy pathfinding system. The pathfinding
system currently uses a navigation grid and the EmptyCutoff is unused.

When the [`Class.PathfindingService`](PathfindingService.md) computes a path using
[`Class.PathfindingService:ComputeRawPathAsync()`](PathfindingService.md) or
[`Class.PathfindingService:ComputeRawPathAsync()`](PathfindingService.md) it uses the voxel
representation of the world. A voxel is one cube in a grid overlaid on the
world. In this case the voxels being used are 4x4x4. This property sets
the percent of a voxel has to be occupied to be considered empty. Defaults
to 0.16.

- **Type:** `float`
- **Tags:** NotReplicated, Deprecated
- **Deprecated:** This property is deprecated, since the legacy pathfinding system using it
has since been removed. Do not use it for new work.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Basic

## Methods

### PathfindingService:ComputeRawPathAsync

Computes and returns a [`Class.Path`](Path.md) between two
[`Vector3s`](../datatypes/Vector3.md). If the given MaxDistance is greater than 512,
an error will be thrown. (MaxDistance is too large).

This function computes and returns a [`Class.Path`](Path.md) between two
[`Vector3s`](../datatypes/Vector3.md). If the given MaxDistance is greater than 512,
an error will be thrown. (MaxDistance is too large).

- **Tags:** Yields, Deprecated
- **Deprecated:** This item has been superseded by
[`Class.PathfindingService:FindPathAsync()`](PathfindingService.md) which should be used in all new
work instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `start` (`Vector3`)
- `finish` (`Vector3`)
- `maxDistance` (`float`)

**Returns**

- `Path` — A [`Class.Path`](Path.md) object.

### PathfindingService:ComputeSmoothPathAsync

Computes and returns a smooth [`Class.Path`](Path.md) between two
[`Vector3s`](../datatypes/Vector3.md).

This function computes and returns a smooth [`Class.Path`](Path.md) between two
[`Vector3s`](../datatypes/Vector3.md). This function fulfills the same purpose as
[`Class.PathfindingService:ComputeRawPathAsync()`](PathfindingService.md), but creates a much
smoother path for an NPC to follow in comparison.

- **Tags:** Yields, Deprecated
- **Deprecated:** This item has been superseded by
[`Class.PathfindingService:FindPathAsync()`](PathfindingService.md) which should be used in all new
work instead.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `start` (`Vector3`)
- `finish` (`Vector3`)
- `maxDistance` (`float`)

**Returns**

- `Path`

### PathfindingService:CreatePath

Creates a [`Class.Path`](Path.md) object based on the given agent parameters.

Creates a [`Class.Path`](Path.md) object based on various agent parameters. Valid
keys and values in the `agentParameters` table are as follows:

<table>
    <thead>
        <tr>
            <th>Key</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><code>AgentRadius</code></td>
            <td>integer</td>
            <td><code>2</code></td>
            <td>Determines the minimum amount of horizontal space required
            for empty space to be considered traversable.</td>
        </tr>
        <tr>
            <td><code>AgentHeight</code></td>
            <td>integer</td>
            <td><code>5</code></td>
            <td>Determines the minimum amount of vertical space required
            for empty space to be considered traversable.</td>
        </tr>
        <tr>
            <td><code>AgentCanJump</code></td>
            <td>boolean</td>
            <td><code>true</code></td>
            <td>Determines whether jumping during pathfinding is
            allowed.</td>
        </tr>
        <tr>
            <td><code>AgentCanClimb</code></td>
            <td>boolean</td>
            <td><code>false</code></td>
            <td>Determines whether climbing <code>Class.TrussPart|TrussParts</code>
            during pathfinding is allowed.</td>
        </tr>
        <tr>
            <td><code>WaypointSpacing</code></td>
            <td>number</td>
            <td>4</td>
            <td>Determines the spacing between intermediate waypoints in
            path.</td>
        </tr>
        <tr>
            <td><code>Costs</code></td>
            <td>table</td>
            <td><code>{}</code></td>
            <td>Table of materials or defined
            <code>Class.PathfindingModifier|PathfindingModifiers</code> and their
            "cost" for traversal. Useful for making the agent prefer
            certain materials/regions over others.</td>
        </tr>
    </tbody>
</table>

- **Code samples:** pathfinding---creating-path-with-params
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `agentParameters` (`Dictionary`, default `nil`) — Lua table which lets you fine-tune the path based on various agent parameters.

**Returns**

- `Path` — A [`Class.Path`](Path.md) object.

### PathfindingService:FindPathAsync

Finds a [`Class.Path`](Path.md) between the two provided points.

This function is used to find a [`Class.Path`](Path.md) between two provided points.
This path uses the navigation grid created by [`Class.PathfindingService`](PathfindingService.md)
and makes sure that the path can be followed by a regular-sized Roblox
character.

This function returns a [`Class.Path`](Path.md) object which contains the coordinates
of the path. If no path is found between the two points, this function
will still return a [`Class.Path`](Path.md) object, but that object's
[`Class.Path.Status`](Path.md) will be [`Enum.PathStatus.NoPath`](../enums/PathStatus.md).

To get the waypoints of a [`Class.Path`](Path.md) object, you can use the
[`Class.Path:GetWaypoints()`](Path.md) function.

- **Tags:** Yields
- **Deprecated:** This function has been superseded by the sequential method of calling
[`Class.PathfindingService:CreatePath()`](PathfindingService.md) followed by
[`Path`](Path.md). This lets you create a [`Class.Path`](Path.md)
object using various custom parameters and then compute or re-compute a
path on the same object if any dynamic changes within the place block the
path.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `start` (`Vector3`) — Path start coordinates.
- `finish` (`Vector3`) — Path finish coordinates.

**Returns**

- `Path` — A [`Class.Path`](Path.md) object.
