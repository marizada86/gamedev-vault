---
title: "NavigationAgent2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationagent2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationagent2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationagent2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 99c66ebb525d0aec92dbf328b8c0b6a080b75c1751d748e826187203d466bc5f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationAgent2D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

A 2D agent used to pathfind to a position while avoiding obstacles.

## Description

A 2D agent used to pathfind to a position while avoiding static and dynamic obstacles. The calculation can be used by the parent node to dynamically move it along the path. Requires navigation data to work correctly.

Dynamic obstacles are avoided using RVO collision avoidance. Avoidance is computed before physics, so the pathfinding information can be used safely in the physics step.

**Note:** After setting the [target_position](class_navigationagent2d.md) property, the [get_next_path_position()](class_navigationagent2d.md) method must be used once every physics frame to update the internal path logic of the navigation agent. The vector position it returns should be used as the next movement position for the agent's parent node.

**Note:** Several methods of this class, such as [get_next_path_position()](class_navigationagent2d.md), can trigger a new path calculation. Calling these in your callback to an agent's signal, such as [waypoint_reached](class_navigationagent2d.md), can cause infinite recursion. It is recommended to call these methods in the physics step or, alternatively, delay their call until the end of the frame (see [Object.call_deferred()](class_object.md) or [Object.CONNECT_DEFERRED](class_object.md)).

## Tutorials

- [Using NavigationAgents](../tutorials/navigation/navigation_using_navigationagents.md)

## Properties

| [bool](class_bool.md) | [avoidance_enabled](class_navigationagent2d.md) | `false` |
| --- | --- | --- |
| [int](class_int.md) | [avoidance_layers](class_navigationagent2d.md) | `1` |
| [int](class_int.md) | [avoidance_mask](class_navigationagent2d.md) | `1` |
| [float](class_float.md) | [avoidance_priority](class_navigationagent2d.md) | `1.0` |
| [bool](class_bool.md) | [debug_enabled](class_navigationagent2d.md) | `false` |
| [Color](class_color.md) | [debug_path_custom_color](class_navigationagent2d.md) | `Color(1, 1, 1, 1)` |
| [float](class_float.md) | [debug_path_custom_line_width](class_navigationagent2d.md) | `-1.0` |
| [float](class_float.md) | [debug_path_custom_point_size](class_navigationagent2d.md) | `4.0` |
| [bool](class_bool.md) | [debug_use_custom](class_navigationagent2d.md) | `false` |
| [int](class_int.md) | [max_neighbors](class_navigationagent2d.md) | `10` |
| [float](class_float.md) | [max_speed](class_navigationagent2d.md) | `100.0` |
| [int](class_int.md) | [navigation_layers](class_navigationagent2d.md) | `1` |
| [float](class_float.md) | [neighbor_distance](class_navigationagent2d.md) | `500.0` |
| [float](class_float.md) | [path_desired_distance](class_navigationagent2d.md) | `20.0` |
| [float](class_float.md) | [path_max_distance](class_navigationagent2d.md) | `100.0` |
| \|bitfield\|\[[PathMetadataFlags](class_navigationpathqueryparameters2d.md)\] | [path_metadata_flags](class_navigationagent2d.md) | `7` |
| [PathPostProcessing](class_navigationpathqueryparameters2d.md) | [path_postprocessing](class_navigationagent2d.md) | `0` |
| [float](class_float.md) | [path_return_max_length](class_navigationagent2d.md) | `0.0` |
| [float](class_float.md) | [path_return_max_radius](class_navigationagent2d.md) | `0.0` |
| [float](class_float.md) | [path_search_max_distance](class_navigationagent2d.md) | `0.0` |
| [int](class_int.md) | [path_search_max_polygons](class_navigationagent2d.md) | `4096` |
| [PathfindingAlgorithm](class_navigationpathqueryparameters2d.md) | [pathfinding_algorithm](class_navigationagent2d.md) | `0` |
| [float](class_float.md) | [radius](class_navigationagent2d.md) | `10.0` |
| [float](class_float.md) | [simplify_epsilon](class_navigationagent2d.md) | `0.0` |
| [bool](class_bool.md) | [simplify_path](class_navigationagent2d.md) | `false` |
| [float](class_float.md) | [target_desired_distance](class_navigationagent2d.md) | `10.0` |
| [Vector2](class_vector2.md) | [target_position](class_navigationagent2d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [time_horizon_agents](class_navigationagent2d.md) | `1.0` |
| [float](class_float.md) | [time_horizon_obstacles](class_navigationagent2d.md) | `0.0` |
| [Vector2](class_vector2.md) | [velocity](class_navigationagent2d.md) | `Vector2(0, 0)` |

## Methods

| [float](class_float.md) | [distance_to_target](class_navigationagent2d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [get_avoidance_layer_value](class_navigationagent2d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [get_avoidance_mask_value](class_navigationagent2d.md)(mask_number\: [int](class_int.md)) \|const\| |
| [PackedVector2Array](class_packedvector2array.md) | [get_current_navigation_path](class_navigationagent2d.md)() \|const\| |
| [int](class_int.md) | [get_current_navigation_path_index](class_navigationagent2d.md)() \|const\| |
| [NavigationPathQueryResult2D](class_navigationpathqueryresult2d.md) | [get_current_navigation_result](class_navigationagent2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_final_position](class_navigationagent2d.md)() |
| [bool](class_bool.md) | [get_navigation_layer_value](class_navigationagent2d.md)(layer_number\: [int](class_int.md)) \|const\| |
| [RID](class_rid.md) | [get_navigation_map](class_navigationagent2d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_next_path_position](class_navigationagent2d.md)() |
| [float](class_float.md) | [get_path_length](class_navigationagent2d.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_navigationagent2d.md)() \|const\| |
| [bool](class_bool.md) | [is_navigation_finished](class_navigationagent2d.md)() |
| [bool](class_bool.md) | [is_target_reachable](class_navigationagent2d.md)() |
| [bool](class_bool.md) | [is_target_reached](class_navigationagent2d.md)() \|const\| |
| \|void\| | [set_avoidance_layer_value](class_navigationagent2d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_avoidance_mask_value](class_navigationagent2d.md)(mask_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_layer_value](class_navigationagent2d.md)(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) |
| \|void\| | [set_navigation_map](class_navigationagent2d.md)(navigation_map\: [RID](class_rid.md)) |
| \|void\| | [set_velocity_forced](class_navigationagent2d.md)(velocity\: [Vector2](class_vector2.md)) |

----

## Signals

**link_reached**(details\: [Dictionary](class_dictionary.md)) [🔗](class_navigationagent2d.md)

Signals that the agent reached a navigation link. Emitted when the agent moves within [path_desired_distance](class_navigationagent2d.md) of the next position of the path when that position is a navigation link.

The details dictionary may contain the following keys depending on the value of [path_metadata_flags](class_navigationagent2d.md):

- `position`: The start position of the link that was reached.

- `type`: Always [NavigationPathQueryResult2D.PATH_SEGMENT_TYPE_LINK](class_navigationpathqueryresult2d.md).

- `rid`: The [RID](class_rid.md) of the link.

- `owner`: The object which manages the link (usually [NavigationLink2D](class_navigationlink2d.md)).

- `link_entry_position`: If `owner` is available and the owner is a [NavigationLink2D](class_navigationlink2d.md), it will contain the global position of the link's point the agent is entering.

- `link_exit_position`: If `owner` is available and the owner is a [NavigationLink2D](class_navigationlink2d.md), it will contain the global position of the link's point which the agent is exiting.

----

**navigation_finished**() [🔗](class_navigationagent2d.md)

Signals that the agent's navigation has finished. If the target is reachable, navigation ends when the target is reached. If the target is unreachable, navigation ends when the last waypoint of the path is reached. This signal is emitted only once per loaded path.

This signal will be emitted just after [target_reached](class_navigationagent2d.md) when the target is reachable.

----

**path_changed**() [🔗](class_navigationagent2d.md)

Emitted when the agent had to update the loaded path:

- because path was previously empty.

- because navigation map has changed.

- because agent pushed further away from the current path segment than the [path_max_distance](class_navigationagent2d.md).

----

**target_reached**() [🔗](class_navigationagent2d.md)

Signals that the agent reached the target, i.e. the agent moved within [target_desired_distance](class_navigationagent2d.md) of the [target_position](class_navigationagent2d.md). This signal is emitted only once per loaded path.

This signal will be emitted just before [navigation_finished](class_navigationagent2d.md) when the target is reachable.

It may not always be possible to reach the target but it should always be possible to reach the final position. See [get_final_position()](class_navigationagent2d.md).

----

**velocity_computed**(safe_velocity\: [Vector2](class_vector2.md)) [🔗](class_navigationagent2d.md)

Notifies when the collision avoidance velocity is calculated. Emitted every update as long as [avoidance_enabled](class_navigationagent2d.md) is `true` and the agent has a navigation map.

----

**waypoint_reached**(details\: [Dictionary](class_dictionary.md)) [🔗](class_navigationagent2d.md)

Signals that the agent reached a waypoint. Emitted when the agent moves within [path_desired_distance](class_navigationagent2d.md) of the next position of the path.

The details dictionary may contain the following keys depending on the value of [path_metadata_flags](class_navigationagent2d.md):

- `position`: The position of the waypoint that was reached.

- `type`: The type of navigation primitive (region or link) that contains this waypoint.

- `rid`: The [RID](class_rid.md) of the containing navigation primitive (region or link).

- `owner`: The object which manages the containing navigation primitive (region or link).

----

## Property Descriptions

[bool](class_bool.md) **avoidance_enabled** = `false` [🔗](class_navigationagent2d.md)

- |void| **set_avoidance_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_avoidance_enabled**()

If `true` the agent is registered for an RVO avoidance callback on the [NavigationServer2D](class_navigationserver2d.md). When [velocity](class_navigationagent2d.md) is used and the processing is completed a `safe_velocity` Vector2 is received with a signal connection to [velocity_computed](class_navigationagent2d.md). Avoidance processing with many registered agents has a significant performance cost and should only be enabled on agents that currently require it.

----

[int](class_int.md) **avoidance_layers** = `1` [🔗](class_navigationagent2d.md)

- |void| **set_avoidance_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_avoidance_layers**()

A bitfield determining the avoidance layers for this NavigationAgent. Other agents with a matching bit on the [avoidance_mask](class_navigationagent2d.md) will avoid this agent.

----

[int](class_int.md) **avoidance_mask** = `1` [🔗](class_navigationagent2d.md)

- |void| **set_avoidance_mask**(value\: [int](class_int.md))
- [int](class_int.md) **get_avoidance_mask**()

A bitfield determining what other avoidance agents and obstacles this NavigationAgent will avoid when a bit matches at least one of their [avoidance_layers](class_navigationagent2d.md).

----

[float](class_float.md) **avoidance_priority** = `1.0` [🔗](class_navigationagent2d.md)

- |void| **set_avoidance_priority**(value\: [float](class_float.md))
- [float](class_float.md) **get_avoidance_priority**()

The agent does not adjust the velocity for other agents that would match the [avoidance_mask](class_navigationagent2d.md) but have a lower [avoidance_priority](class_navigationagent2d.md). This in turn makes the other agents with lower priority adjust their velocities even more to avoid collision with this agent.

----

[bool](class_bool.md) **debug_enabled** = `false` [🔗](class_navigationagent2d.md)

- |void| **set_debug_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_debug_enabled**()

If `true` shows debug visuals for this agent.

----

[Color](class_color.md) **debug_path_custom_color** = `Color(1, 1, 1, 1)` [🔗](class_navigationagent2d.md)

- |void| **set_debug_path_custom_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_debug_path_custom_color**()

If [debug_use_custom](class_navigationagent2d.md) is `true` uses this color for this agent instead of global color.

----

[float](class_float.md) **debug_path_custom_line_width** = `-1.0` [🔗](class_navigationagent2d.md)

- |void| **set_debug_path_custom_line_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_debug_path_custom_line_width**()

If [debug_use_custom](class_navigationagent2d.md) is `true` uses this line width for rendering paths for this agent instead of global line width.

----

[float](class_float.md) **debug_path_custom_point_size** = `4.0` [🔗](class_navigationagent2d.md)

- |void| **set_debug_path_custom_point_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_debug_path_custom_point_size**()

If [debug_use_custom](class_navigationagent2d.md) is `true` uses this rasterized point size for rendering path points for this agent instead of global point size.

----

[bool](class_bool.md) **debug_use_custom** = `false` [🔗](class_navigationagent2d.md)

- |void| **set_debug_use_custom**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_debug_use_custom**()

If `true` uses the defined [debug_path_custom_color](class_navigationagent2d.md) for this agent instead of global color.

----

[int](class_int.md) **max_neighbors** = `10` [🔗](class_navigationagent2d.md)

- |void| **set_max_neighbors**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_neighbors**()

The maximum number of neighbors for the agent to consider.

----

[float](class_float.md) **max_speed** = `100.0` [🔗](class_navigationagent2d.md)

- |void| **set_max_speed**(value\: [float](class_float.md))
- [float](class_float.md) **get_max_speed**()

The maximum speed that an agent can move.

----

[int](class_int.md) **navigation_layers** = `1` [🔗](class_navigationagent2d.md)

- |void| **set_navigation_layers**(value\: [int](class_int.md))
- [int](class_int.md) **get_navigation_layers**()

A bitfield determining which navigation layers of navigation regions this agent will use to calculate a path. Changing it during runtime will clear the current navigation path and generate a new one, according to the new navigation layers.

----

[float](class_float.md) **neighbor_distance** = `500.0` [🔗](class_navigationagent2d.md)

- |void| **set_neighbor_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_neighbor_distance**()

The distance to search for other agents.

----

[float](class_float.md) **path_desired_distance** = `20.0` [🔗](class_navigationagent2d.md)

- |void| **set_path_desired_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_desired_distance**()

The distance threshold before a path point is considered to be reached. This allows agents to not have to hit a path point on the path exactly, but only to reach its general area. If this value is set too high, the NavigationAgent will skip points on the path, which can lead to it leaving the navigation mesh. If this value is set too low, the NavigationAgent will be stuck in a repath loop because it will constantly overshoot the distance to the next point on each physics frame update.

----

[float](class_float.md) **path_max_distance** = `100.0` [🔗](class_navigationagent2d.md)

- |void| **set_path_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_max_distance**()

The maximum distance the agent is allowed away from the ideal path to the final position. This can happen due to trying to avoid collisions. When the maximum distance is exceeded, it recalculates the ideal path.

----

|bitfield|\[[PathMetadataFlags](class_navigationpathqueryparameters2d.md)\] **path_metadata_flags** = `7` [🔗](class_navigationagent2d.md)

- |void| **set_path_metadata_flags**(value\: |bitfield|\[[PathMetadataFlags](class_navigationpathqueryparameters2d.md)\])
- |bitfield|\[[PathMetadataFlags](class_navigationpathqueryparameters2d.md)\] **get_path_metadata_flags**()

Additional information to return with the navigation path.

----

[PathPostProcessing](class_navigationpathqueryparameters2d.md) **path_postprocessing** = `0` [🔗](class_navigationagent2d.md)

- |void| **set_path_postprocessing**(value\: [PathPostProcessing](class_navigationpathqueryparameters2d.md))
- [PathPostProcessing](class_navigationpathqueryparameters2d.md) **get_path_postprocessing**()

The path postprocessing applied to the raw path corridor found by the [pathfinding_algorithm](class_navigationagent2d.md).

----

[float](class_float.md) **path_return_max_length** = `0.0` [🔗](class_navigationagent2d.md)

- |void| **set_path_return_max_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_return_max_length**()

The maximum allowed length of the returned path in world units. A path will be clipped when going over this length.

----

[float](class_float.md) **path_return_max_radius** = `0.0` [🔗](class_navigationagent2d.md)

- |void| **set_path_return_max_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_return_max_radius**()

The maximum allowed radius in world units that the returned path can be from the path start. The path will be clipped when going over this radius. Compared to [path_return_max_length](class_navigationagent2d.md), this allows the agent to go that much further, if they need to walk around a corner.

**Note:** This will perform a sphere clip considering only the actual navigation mesh path points with the first path position being the sphere's center.

----

[float](class_float.md) **path_search_max_distance** = `0.0` [🔗](class_navigationagent2d.md)

- |void| **set_path_search_max_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_path_search_max_distance**()

The maximum distance a searched polygon can be away from the start polygon before the pathfinding cancels the search for a path to the (possibly unreachable or very far away) target position polygon. In this case the pathfinding resets and builds a path from the start polygon to the polygon that was found closest to the target position so far. A value of `0` or below counts as unlimited. In case of unlimited the pathfinding will search all polygons connected with the start polygon until either the target position polygon is found or all available polygon search options are exhausted.

----

[int](class_int.md) **path_search_max_polygons** = `4096` [🔗](class_navigationagent2d.md)

- |void| **set_path_search_max_polygons**(value\: [int](class_int.md))
- [int](class_int.md) **get_path_search_max_polygons**()

The maximum number of polygons that are searched before the pathfinding cancels the search for a path to the (possibly unreachable or very far away) target position polygon. In this case the pathfinding resets and builds a path from the start polygon to the polygon that was found closest to the target position so far. A value of `0` or below counts as unlimited. In case of unlimited the pathfinding will search all polygons connected with the start polygon until either the target position polygon is found or all available polygon search options are exhausted.

----

[PathfindingAlgorithm](class_navigationpathqueryparameters2d.md) **pathfinding_algorithm** = `0` [🔗](class_navigationagent2d.md)

- |void| **set_pathfinding_algorithm**(value\: [PathfindingAlgorithm](class_navigationpathqueryparameters2d.md))
- [PathfindingAlgorithm](class_navigationpathqueryparameters2d.md) **get_pathfinding_algorithm**()

The pathfinding algorithm used in the path query.

----

[float](class_float.md) **radius** = `10.0` [🔗](class_navigationagent2d.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The radius of the avoidance agent. This is the "body" of the avoidance agent and not the avoidance maneuver starting radius (which is controlled by [neighbor_distance](class_navigationagent2d.md)).

Does not affect normal pathfinding. To change an actor's pathfinding radius bake [NavigationPolygon](class_navigationpolygon.md) resources with a different [NavigationPolygon.agent_radius](class_navigationpolygon.md) property and use different navigation maps for each actor size.

----

[float](class_float.md) **simplify_epsilon** = `0.0` [🔗](class_navigationagent2d.md)

- |void| **set_simplify_epsilon**(value\: [float](class_float.md))
- [float](class_float.md) **get_simplify_epsilon**()

The path simplification amount in world units.

----

[bool](class_bool.md) **simplify_path** = `false` [🔗](class_navigationagent2d.md)

- |void| **set_simplify_path**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_simplify_path**()

If `true` a simplified version of the path will be returned with less critical path points removed. The simplification amount is controlled by [simplify_epsilon](class_navigationagent2d.md). The simplification uses a variant of Ramer-Douglas-Peucker algorithm for curve point decimation.

Path simplification can be helpful to mitigate various path following issues that can arise with certain agent types and script behaviors. E.g. "steering" agents or avoidance in "open fields".

----

[float](class_float.md) **target_desired_distance** = `10.0` [🔗](class_navigationagent2d.md)

- |void| **set_target_desired_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_target_desired_distance**()

The distance threshold before the target is considered to be reached. On reaching the target, [target_reached](class_navigationagent2d.md) is emitted and navigation ends (see [is_navigation_finished()](class_navigationagent2d.md) and [navigation_finished](class_navigationagent2d.md)).

You can make navigation end early by setting this property to a value greater than [path_desired_distance](class_navigationagent2d.md) (navigation will end before reaching the last waypoint).

You can also make navigation end closer to the target than each individual path position by setting this property to a value lower than [path_desired_distance](class_navigationagent2d.md) (navigation won't immediately end when reaching the last waypoint). However, if the value set is too low, the agent will be stuck in a repath loop because it will constantly overshoot the distance to the target on each physics frame update.

----

[Vector2](class_vector2.md) **target_position** = `Vector2(0, 0)` [🔗](class_navigationagent2d.md)

- |void| **set_target_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_target_position**()

If set, a new navigation path from the current agent position to the [target_position](class_navigationagent2d.md) is requested from the NavigationServer.

----

[float](class_float.md) **time_horizon_agents** = `1.0` [🔗](class_navigationagent2d.md)

- |void| **set_time_horizon_agents**(value\: [float](class_float.md))
- [float](class_float.md) **get_time_horizon_agents**()

The minimal amount of time for which this agent's velocities, that are computed with the collision avoidance algorithm, are safe with respect to other agents. The larger the number, the sooner the agent will respond to other agents, but less freedom in choosing its velocities. A too high value will slow down agent movement considerably. Must be positive.

----

[float](class_float.md) **time_horizon_obstacles** = `0.0` [🔗](class_navigationagent2d.md)

- |void| **set_time_horizon_obstacles**(value\: [float](class_float.md))
- [float](class_float.md) **get_time_horizon_obstacles**()

The minimal amount of time for which this agent's velocities, that are computed with the collision avoidance algorithm, are safe with respect to static avoidance obstacles. The larger the number, the sooner the agent will respond to static avoidance obstacles, but less freedom in choosing its velocities. A too high value will slow down agent movement considerably. Must be positive.

----

[Vector2](class_vector2.md) **velocity** = `Vector2(0, 0)` [🔗](class_navigationagent2d.md)

- |void| **set_velocity**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_velocity**()

Sets the new wanted velocity for the agent. The avoidance simulation will try to fulfill this velocity if possible but will modify it to avoid collision with other agents and obstacles. When an agent is teleported to a new position, use [set_velocity_forced()](class_navigationagent2d.md) as well to reset the internal simulation velocity.

----

## Method Descriptions

[float](class_float.md) **distance_to_target**() |const| [🔗](class_navigationagent2d.md)

Returns the distance to the target position, using the agent's global position. The user must set [target_position](class_navigationagent2d.md) in order for this to be accurate.

----

[bool](class_bool.md) **get_avoidance_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationagent2d.md)

Returns whether or not the specified layer of the [avoidance_layers](class_navigationagent2d.md) bitmask is enabled, given a `layer_number` between 1 and 32.

----

[bool](class_bool.md) **get_avoidance_mask_value**(mask_number\: [int](class_int.md)) |const| [🔗](class_navigationagent2d.md)

Returns whether or not the specified mask of the [avoidance_mask](class_navigationagent2d.md) bitmask is enabled, given a `mask_number` between 1 and 32.

----

[PackedVector2Array](class_packedvector2array.md) **get_current_navigation_path**() |const| [🔗](class_navigationagent2d.md)

Returns this agent's current path from start to finish in global coordinates. The path only updates when the target position is changed or the agent requires a repath. The path array is not intended to be used in direct path movement as the agent has its own internal path logic that would get corrupted by changing the path array manually. Use the intended [get_next_path_position()](class_navigationagent2d.md) once every physics frame to receive the next path point for the agent's movement as this function also updates the internal path logic.

----

[int](class_int.md) **get_current_navigation_path_index**() |const| [🔗](class_navigationagent2d.md)

Returns which index the agent is currently on in the navigation path's [PackedVector2Array](class_packedvector2array.md).

----

[NavigationPathQueryResult2D](class_navigationpathqueryresult2d.md) **get_current_navigation_result**() |const| [🔗](class_navigationagent2d.md)

Returns the path query result for the path the agent is currently following.

----

[Vector2](class_vector2.md) **get_final_position**() [🔗](class_navigationagent2d.md)

Returns the reachable final position of the current navigation path in global coordinates. This position can change if the agent needs to update the navigation path which makes the agent emit the [path_changed](class_navigationagent2d.md) signal.

----

[bool](class_bool.md) **get_navigation_layer_value**(layer_number\: [int](class_int.md)) |const| [🔗](class_navigationagent2d.md)

Returns whether or not the specified layer of the [navigation_layers](class_navigationagent2d.md) bitmask is enabled, given a `layer_number` between 1 and 32.

----

[RID](class_rid.md) **get_navigation_map**() |const| [🔗](class_navigationagent2d.md)

Returns the [RID](class_rid.md) of the navigation map for this NavigationAgent node. This function returns always the map set on the NavigationAgent node and not the map of the abstract agent on the NavigationServer. If the agent map is changed directly with the NavigationServer API the NavigationAgent node will not be aware of the map change. Use [set_navigation_map()](class_navigationagent2d.md) to change the navigation map for the NavigationAgent and also update the agent on the NavigationServer.

----

[Vector2](class_vector2.md) **get_next_path_position**() [🔗](class_navigationagent2d.md)

Returns the next position in global coordinates that can be moved to, making sure that there are no static objects in the way. If the agent does not have a navigation path, it will return the position of the agent's parent. The use of this function once every physics frame is required to update the internal path logic of the NavigationAgent.

----

[float](class_float.md) **get_path_length**() |const| [🔗](class_navigationagent2d.md)

Returns the length of the currently calculated path. The returned value is `0.0`, if the path is still calculating or no calculation has been requested yet.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_navigationagent2d.md)

Returns the [RID](class_rid.md) of this agent on the [NavigationServer2D](class_navigationserver2d.md).

----

[bool](class_bool.md) **is_navigation_finished**() [🔗](class_navigationagent2d.md)

Returns `true` if the agent's navigation has finished. If the target is reachable, navigation ends when the target is reached. If the target is unreachable, navigation ends when the last waypoint of the path is reached.

**Note:** While `true` prefer to stop calling update functions like [get_next_path_position()](class_navigationagent2d.md). This avoids jittering the standing agent due to calling repeated path updates.

----

[bool](class_bool.md) **is_target_reachable**() [🔗](class_navigationagent2d.md)

Returns `true` if [get_final_position()](class_navigationagent2d.md) is within [target_desired_distance](class_navigationagent2d.md) of the [target_position](class_navigationagent2d.md).

----

[bool](class_bool.md) **is_target_reached**() |const| [🔗](class_navigationagent2d.md)

Returns `true` if the agent reached the target, i.e. the agent moved within [target_desired_distance](class_navigationagent2d.md) of the [target_position](class_navigationagent2d.md). It may not always be possible to reach the target but it should always be possible to reach the final position. See [get_final_position()](class_navigationagent2d.md).

----

|void| **set_avoidance_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationagent2d.md)

Based on `value`, enables or disables the specified layer in the [avoidance_layers](class_navigationagent2d.md) bitmask, given a `layer_number` between 1 and 32.

----

|void| **set_avoidance_mask_value**(mask_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationagent2d.md)

Based on `value`, enables or disables the specified mask in the [avoidance_mask](class_navigationagent2d.md) bitmask, given a `mask_number` between 1 and 32.

----

|void| **set_navigation_layer_value**(layer_number\: [int](class_int.md), value\: [bool](class_bool.md)) [🔗](class_navigationagent2d.md)

Based on `value`, enables or disables the specified layer in the [navigation_layers](class_navigationagent2d.md) bitmask, given a `layer_number` between 1 and 32.

----

|void| **set_navigation_map**(navigation_map\: [RID](class_rid.md)) [🔗](class_navigationagent2d.md)

Sets the [RID](class_rid.md) of the navigation map this NavigationAgent node should use and also updates the `agent` on the NavigationServer.

----

|void| **set_velocity_forced**(velocity\: [Vector2](class_vector2.md)) [🔗](class_navigationagent2d.md)

Replaces the internal velocity in the collision avoidance simulation with `velocity`. When an agent is teleported to a new position this function should be used in the same frame. If called frequently this function can get agents stuck.
