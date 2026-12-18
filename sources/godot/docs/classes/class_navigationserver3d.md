---
title: "NavigationServer3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_navigationserver3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_navigationserver3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_navigationserver3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ea4ec49430c62ed4148b276303bb52d8588a22f9c125eb5f0d73c5d746733319
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# NavigationServer3D

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Object](class_object.md)

A server interface for low-level 3D navigation access.

## Description

NavigationServer3D is the server that handles navigation maps, regions, and agents. It does not handle A* navigation from [AStar3D](class_astar3d.md).

Maps are divided into regions, which are composed of navigation meshes. Together, they define the navigable areas in the 3D world.

**Note:** Most **NavigationServer3D** changes take effect after the next physics frame and not immediately. This includes all changes made to maps, regions, or agents by navigation-related nodes in the scene tree or made through scripts.

For two regions to be connected to each other, they must share a similar edge. An edge is considered connected to another if both of its two vertices are at a distance less than `edge_connection_margin` to the respective other edge's vertex.

You may assign navigation layers to regions with [region_set_navigation_layers()](class_navigationserver3d.md), which then can be checked upon when requesting a path with [map_get_path()](class_navigationserver3d.md). This can be used to allow or deny certain areas for some objects.

To use the collision avoidance system, you may use agents. You can set an agent's target velocity, then the servers will emit a callback with a modified velocity.

**Note:** The collision avoidance system ignores regions. Using the modified velocity directly may move an agent outside of the traversable area. This is a limitation of the collision avoidance system, any more complex situation may require the use of the physics engine.

This server keeps tracks of any call and executes them during the sync phase. This means that you can request any change to the map, using any thread, without worrying.

## Tutorials

- [Using NavigationServer](../tutorials/navigation/navigation_using_navigationservers.md)

- [3D Navigation Demo](https://store.godotengine.org/asset/godot-foundation/navigation-3d-demo/)

## Methods

| [RID](class_rid.md) | [agent_create](class_navigationserver3d.md)() |
| --- | --- |
| [bool](class_bool.md) | [agent_get_avoidance_enabled](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [agent_get_avoidance_layers](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [agent_get_avoidance_mask](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [agent_get_avoidance_priority](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [agent_get_height](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [agent_get_map](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [agent_get_max_neighbors](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [agent_get_max_speed](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [agent_get_neighbor_distance](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [agent_get_paused](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [agent_get_position](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [agent_get_radius](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [agent_get_time_horizon_agents](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [agent_get_time_horizon_obstacles](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [agent_get_use_3d_avoidance](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [agent_get_velocity](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [agent_has_avoidance_callback](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [agent_is_map_changed](class_navigationserver3d.md)(agent\: [RID](class_rid.md)) \|const\| |
| \|void\| | [agent_set_avoidance_callback](class_navigationserver3d.md)(agent\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |
| \|void\| | [agent_set_avoidance_enabled](class_navigationserver3d.md)(agent\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [agent_set_avoidance_layers](class_navigationserver3d.md)(agent\: [RID](class_rid.md), layers\: [int](class_int.md)) |
| \|void\| | [agent_set_avoidance_mask](class_navigationserver3d.md)(agent\: [RID](class_rid.md), mask\: [int](class_int.md)) |
| \|void\| | [agent_set_avoidance_priority](class_navigationserver3d.md)(agent\: [RID](class_rid.md), priority\: [float](class_float.md)) |
| \|void\| | [agent_set_height](class_navigationserver3d.md)(agent\: [RID](class_rid.md), height\: [float](class_float.md)) |
| \|void\| | [agent_set_map](class_navigationserver3d.md)(agent\: [RID](class_rid.md), map\: [RID](class_rid.md)) |
| \|void\| | [agent_set_max_neighbors](class_navigationserver3d.md)(agent\: [RID](class_rid.md), count\: [int](class_int.md)) |
| \|void\| | [agent_set_max_speed](class_navigationserver3d.md)(agent\: [RID](class_rid.md), max_speed\: [float](class_float.md)) |
| \|void\| | [agent_set_neighbor_distance](class_navigationserver3d.md)(agent\: [RID](class_rid.md), distance\: [float](class_float.md)) |
| \|void\| | [agent_set_paused](class_navigationserver3d.md)(agent\: [RID](class_rid.md), paused\: [bool](class_bool.md)) |
| \|void\| | [agent_set_position](class_navigationserver3d.md)(agent\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [agent_set_radius](class_navigationserver3d.md)(agent\: [RID](class_rid.md), radius\: [float](class_float.md)) |
| \|void\| | [agent_set_time_horizon_agents](class_navigationserver3d.md)(agent\: [RID](class_rid.md), time_horizon\: [float](class_float.md)) |
| \|void\| | [agent_set_time_horizon_obstacles](class_navigationserver3d.md)(agent\: [RID](class_rid.md), time_horizon\: [float](class_float.md)) |
| \|void\| | [agent_set_use_3d_avoidance](class_navigationserver3d.md)(agent\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [agent_set_velocity](class_navigationserver3d.md)(agent\: [RID](class_rid.md), velocity\: [Vector3](class_vector3.md)) |
| \|void\| | [agent_set_velocity_forced](class_navigationserver3d.md)(agent\: [RID](class_rid.md), velocity\: [Vector3](class_vector3.md)) |
| \|void\| | [bake_from_source_geometry_data](class_navigationserver3d.md)(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), source_geometry_data\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md), callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [bake_from_source_geometry_data_async](class_navigationserver3d.md)(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), source_geometry_data\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md), callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [free_rid](class_navigationserver3d.md)(rid\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [get_debug_enabled](class_navigationserver3d.md)() \|const\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [get_maps](class_navigationserver3d.md)() \|const\| |
| [int](class_int.md) | [get_process_info](class_navigationserver3d.md)(process_info\: [ProcessInfo](class_navigationserver3d.md)) \|const\| |
| [bool](class_bool.md) | [is_baking_navigation_mesh](class_navigationserver3d.md)(navigation_mesh\: [NavigationMesh](class_navigationmesh.md)) \|const\| |
| [RID](class_rid.md) | [link_create](class_navigationserver3d.md)() |
| [bool](class_bool.md) | [link_get_enabled](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [link_get_end_position](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [link_get_enter_cost](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [link_get_iteration_id](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [link_get_map](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [link_get_navigation_layers](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [link_get_owner_id](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [link_get_start_position](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [link_get_travel_cost](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [link_is_bidirectional](class_navigationserver3d.md)(link\: [RID](class_rid.md)) \|const\| |
| \|void\| | [link_set_bidirectional](class_navigationserver3d.md)(link\: [RID](class_rid.md), bidirectional\: [bool](class_bool.md)) |
| \|void\| | [link_set_enabled](class_navigationserver3d.md)(link\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [link_set_end_position](class_navigationserver3d.md)(link\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [link_set_enter_cost](class_navigationserver3d.md)(link\: [RID](class_rid.md), enter_cost\: [float](class_float.md)) |
| \|void\| | [link_set_map](class_navigationserver3d.md)(link\: [RID](class_rid.md), map\: [RID](class_rid.md)) |
| \|void\| | [link_set_navigation_layers](class_navigationserver3d.md)(link\: [RID](class_rid.md), navigation_layers\: [int](class_int.md)) |
| \|void\| | [link_set_owner_id](class_navigationserver3d.md)(link\: [RID](class_rid.md), owner_id\: [int](class_int.md)) |
| \|void\| | [link_set_start_position](class_navigationserver3d.md)(link\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [link_set_travel_cost](class_navigationserver3d.md)(link\: [RID](class_rid.md), travel_cost\: [float](class_float.md)) |
| [RID](class_rid.md) | [map_create](class_navigationserver3d.md)() |
| \|void\| | [map_force_update](class_navigationserver3d.md)(map\: [RID](class_rid.md)) |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [map_get_agents](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [map_get_cell_height](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [map_get_cell_size](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [map_get_closest_point](class_navigationserver3d.md)(map\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [map_get_closest_point_normal](class_navigationserver3d.md)(map\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) \|const\| |
| [RID](class_rid.md) | [map_get_closest_point_owner](class_navigationserver3d.md)(map\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [map_get_closest_point_to_segment](class_navigationserver3d.md)(map\: [RID](class_rid.md), start\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), use_collision\: [bool](class_bool.md) = false) \|const\| |
| [float](class_float.md) | [map_get_edge_connection_margin](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [map_get_iteration_id](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [map_get_link_connection_radius](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [map_get_links](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [map_get_merge_rasterizer_cell_scale](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [map_get_obstacles](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [map_get_path](class_navigationserver3d.md)(map\: [RID](class_rid.md), origin\: [Vector3](class_vector3.md), destination\: [Vector3](class_vector3.md), optimize\: [bool](class_bool.md), navigation_layers\: [int](class_int.md) = 1) |
| [Vector3](class_vector3.md) | [map_get_random_point](class_navigationserver3d.md)(map\: [RID](class_rid.md), navigation_layers\: [int](class_int.md), uniformly\: [bool](class_bool.md)) \|const\| |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [map_get_regions](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [map_get_up](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [map_get_use_async_iterations](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [map_get_use_edge_connections](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [map_is_active](class_navigationserver3d.md)(map\: [RID](class_rid.md)) \|const\| |
| \|void\| | [map_set_active](class_navigationserver3d.md)(map\: [RID](class_rid.md), active\: [bool](class_bool.md)) |
| \|void\| | [map_set_cell_height](class_navigationserver3d.md)(map\: [RID](class_rid.md), cell_height\: [float](class_float.md)) |
| \|void\| | [map_set_cell_size](class_navigationserver3d.md)(map\: [RID](class_rid.md), cell_size\: [float](class_float.md)) |
| \|void\| | [map_set_edge_connection_margin](class_navigationserver3d.md)(map\: [RID](class_rid.md), margin\: [float](class_float.md)) |
| \|void\| | [map_set_link_connection_radius](class_navigationserver3d.md)(map\: [RID](class_rid.md), radius\: [float](class_float.md)) |
| \|void\| | [map_set_merge_rasterizer_cell_scale](class_navigationserver3d.md)(map\: [RID](class_rid.md), scale\: [float](class_float.md)) |
| \|void\| | [map_set_up](class_navigationserver3d.md)(map\: [RID](class_rid.md), up\: [Vector3](class_vector3.md)) |
| \|void\| | [map_set_use_async_iterations](class_navigationserver3d.md)(map\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [map_set_use_edge_connections](class_navigationserver3d.md)(map\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| [RID](class_rid.md) | [obstacle_create](class_navigationserver3d.md)() |
| [bool](class_bool.md) | [obstacle_get_avoidance_enabled](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [obstacle_get_avoidance_layers](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [obstacle_get_height](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [obstacle_get_map](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [obstacle_get_paused](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [obstacle_get_position](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [obstacle_get_radius](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [obstacle_get_use_3d_avoidance](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [obstacle_get_velocity](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| [PackedVector3Array](class_packedvector3array.md) | [obstacle_get_vertices](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md)) \|const\| |
| \|void\| | [obstacle_set_avoidance_enabled](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [obstacle_set_avoidance_layers](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), layers\: [int](class_int.md)) |
| \|void\| | [obstacle_set_height](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), height\: [float](class_float.md)) |
| \|void\| | [obstacle_set_map](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), map\: [RID](class_rid.md)) |
| \|void\| | [obstacle_set_paused](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), paused\: [bool](class_bool.md)) |
| \|void\| | [obstacle_set_position](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) |
| \|void\| | [obstacle_set_radius](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), radius\: [float](class_float.md)) |
| \|void\| | [obstacle_set_use_3d_avoidance](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [obstacle_set_velocity](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), velocity\: [Vector3](class_vector3.md)) |
| \|void\| | [obstacle_set_vertices](class_navigationserver3d.md)(obstacle\: [RID](class_rid.md), vertices\: [PackedVector3Array](class_packedvector3array.md)) |
| \|void\| | [parse_source_geometry_data](class_navigationserver3d.md)(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), source_geometry_data\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md), root_node\: [Node](class_node.md), callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [query_path](class_navigationserver3d.md)(parameters\: [NavigationPathQueryParameters3D](class_navigationpathqueryparameters3d.md), result\: [NavigationPathQueryResult3D](class_navigationpathqueryresult3d.md), callback\: [Callable](class_callable.md) = Callable()) |
| \|void\| | [region_bake_navigation_mesh](class_navigationserver3d.md)(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), root_node\: [Node](class_node.md)) |
| [RID](class_rid.md) | [region_create](class_navigationserver3d.md)() |
| [AABB](class_aabb.md) | [region_get_bounds](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [region_get_closest_point](class_navigationserver3d.md)(region\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [region_get_closest_point_normal](class_navigationserver3d.md)(region\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) \|const\| |
| [Vector3](class_vector3.md) | [region_get_closest_point_to_segment](class_navigationserver3d.md)(region\: [RID](class_rid.md), start\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), use_collision\: [bool](class_bool.md) = false) \|const\| |
| [Vector3](class_vector3.md) | [region_get_connection_pathway_end](class_navigationserver3d.md)(region\: [RID](class_rid.md), connection\: [int](class_int.md)) \|const\| |
| [Vector3](class_vector3.md) | [region_get_connection_pathway_start](class_navigationserver3d.md)(region\: [RID](class_rid.md), connection\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [region_get_connections_count](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [region_get_enabled](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [region_get_enter_cost](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [region_get_iteration_id](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [RID](class_rid.md) | [region_get_map](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [region_get_navigation_layers](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [int](class_int.md) | [region_get_owner_id](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [Vector3](class_vector3.md) | [region_get_random_point](class_navigationserver3d.md)(region\: [RID](class_rid.md), navigation_layers\: [int](class_int.md), uniformly\: [bool](class_bool.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [region_get_transform](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [float](class_float.md) | [region_get_travel_cost](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [region_get_use_async_iterations](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [region_get_use_edge_connections](class_navigationserver3d.md)(region\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [region_owns_point](class_navigationserver3d.md)(region\: [RID](class_rid.md), point\: [Vector3](class_vector3.md)) \|const\| |
| \|void\| | [region_set_enabled](class_navigationserver3d.md)(region\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [region_set_enter_cost](class_navigationserver3d.md)(region\: [RID](class_rid.md), enter_cost\: [float](class_float.md)) |
| \|void\| | [region_set_map](class_navigationserver3d.md)(region\: [RID](class_rid.md), map\: [RID](class_rid.md)) |
| \|void\| | [region_set_navigation_layers](class_navigationserver3d.md)(region\: [RID](class_rid.md), navigation_layers\: [int](class_int.md)) |
| \|void\| | [region_set_navigation_mesh](class_navigationserver3d.md)(region\: [RID](class_rid.md), navigation_mesh\: [NavigationMesh](class_navigationmesh.md)) |
| \|void\| | [region_set_owner_id](class_navigationserver3d.md)(region\: [RID](class_rid.md), owner_id\: [int](class_int.md)) |
| \|void\| | [region_set_transform](class_navigationserver3d.md)(region\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) |
| \|void\| | [region_set_travel_cost](class_navigationserver3d.md)(region\: [RID](class_rid.md), travel_cost\: [float](class_float.md)) |
| \|void\| | [region_set_use_async_iterations](class_navigationserver3d.md)(region\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [region_set_use_edge_connections](class_navigationserver3d.md)(region\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) |
| \|void\| | [set_active](class_navigationserver3d.md)(active\: [bool](class_bool.md)) |
| \|void\| | [set_debug_enabled](class_navigationserver3d.md)(enabled\: [bool](class_bool.md)) |
| [PackedVector3Array](class_packedvector3array.md) | [simplify_path](class_navigationserver3d.md)(path\: [PackedVector3Array](class_packedvector3array.md), epsilon\: [float](class_float.md)) |
| [RID](class_rid.md) | [source_geometry_parser_create](class_navigationserver3d.md)() |
| \|void\| | [source_geometry_parser_set_callback](class_navigationserver3d.md)(parser\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) |

----

## Signals

**avoidance_debug_changed**() [🔗](class_navigationserver3d.md)

Emitted when avoidance debug settings are changed. Only available in debug builds.

----

**map_changed**(map\: [RID](class_rid.md)) [🔗](class_navigationserver3d.md)

Emitted when a navigation map is updated, when a region moves or is modified.

----

**navigation_debug_changed**() [🔗](class_navigationserver3d.md)

Emitted when navigation debug settings are changed. Only available in debug builds.

----

## Enumerations

enum **ProcessInfo**: [🔗](class_navigationserver3d.md)

[ProcessInfo](class_navigationserver3d.md) **INFO_ACTIVE_MAPS** = `0`

Constant to get the number of active navigation maps.

[ProcessInfo](class_navigationserver3d.md) **INFO_REGION_COUNT** = `1`

Constant to get the number of active navigation regions.

[ProcessInfo](class_navigationserver3d.md) **INFO_AGENT_COUNT** = `2`

Constant to get the number of active navigation agents processing avoidance.

[ProcessInfo](class_navigationserver3d.md) **INFO_LINK_COUNT** = `3`

Constant to get the number of active navigation links.

[ProcessInfo](class_navigationserver3d.md) **INFO_POLYGON_COUNT** = `4`

Constant to get the number of navigation mesh polygons.

[ProcessInfo](class_navigationserver3d.md) **INFO_EDGE_COUNT** = `5`

Constant to get the number of navigation mesh polygon edges.

[ProcessInfo](class_navigationserver3d.md) **INFO_EDGE_MERGE_COUNT** = `6`

Constant to get the number of navigation mesh polygon edges that were merged due to edge key overlap.

[ProcessInfo](class_navigationserver3d.md) **INFO_EDGE_CONNECTION_COUNT** = `7`

Constant to get the number of navigation mesh polygon edges that are considered connected by edge proximity.

[ProcessInfo](class_navigationserver3d.md) **INFO_EDGE_FREE_COUNT** = `8`

Constant to get the number of navigation mesh polygon edges that could not be merged but may be still connected by edge proximity or with links.

[ProcessInfo](class_navigationserver3d.md) **INFO_OBSTACLE_COUNT** = `9`

Constant to get the number of active navigation obstacles.

----

## Method Descriptions

[RID](class_rid.md) **agent_create**() [🔗](class_navigationserver3d.md)

Creates the agent.

----

[bool](class_bool.md) **agent_get_avoidance_enabled**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the provided `agent` has avoidance enabled.

----

[int](class_int.md) **agent_get_avoidance_layers**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `avoidance_layers` bitmask of the specified `agent`.

----

[int](class_int.md) **agent_get_avoidance_mask**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `avoidance_mask` bitmask of the specified `agent`.

----

[float](class_float.md) **agent_get_avoidance_priority**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `avoidance_priority` of the specified `agent`.

----

[float](class_float.md) **agent_get_height**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `height` of the specified `agent`.

----

[RID](class_rid.md) **agent_get_map**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation map [RID](class_rid.md) the requested `agent` is currently assigned to.

----

[int](class_int.md) **agent_get_max_neighbors**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the maximum number of other agents the specified `agent` takes into account in the navigation.

----

[float](class_float.md) **agent_get_max_speed**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the maximum speed of the specified `agent`.

----

[float](class_float.md) **agent_get_neighbor_distance**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the maximum distance to other agents the specified `agent` takes into account in the navigation.

----

[bool](class_bool.md) **agent_get_paused**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the specified `agent` is paused.

----

[Vector3](class_vector3.md) **agent_get_position**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the position of the specified `agent` in world space.

----

[float](class_float.md) **agent_get_radius**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the radius of the specified `agent`.

----

[float](class_float.md) **agent_get_time_horizon_agents**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the minimal amount of time for which the specified `agent`'s velocities that are computed by the simulation are safe with respect to other agents.

----

[float](class_float.md) **agent_get_time_horizon_obstacles**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the minimal amount of time for which the specified `agent`'s velocities that are computed by the simulation are safe with respect to static avoidance obstacles.

----

[bool](class_bool.md) **agent_get_use_3d_avoidance**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the provided `agent` uses avoidance in 3D space Vector3(x,y,z) instead of horizontal 2D Vector2(x,y) / Vector3(x,0.0,z).

----

[Vector3](class_vector3.md) **agent_get_velocity**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the velocity of the specified `agent`.

----

[bool](class_bool.md) **agent_has_avoidance_callback**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Return `true` if the specified `agent` has an avoidance callback.

----

[bool](class_bool.md) **agent_is_map_changed**(agent\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the map got changed the previous frame.

----

|void| **agent_set_avoidance_callback**(agent\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) [🔗](class_navigationserver3d.md)

Sets the callback [Callable](class_callable.md) that gets called after each avoidance processing step for the `agent`. The calculated `safe_velocity` will be dispatched with a signal to the object just before the physics calculations.

**Note:** Created callbacks are always processed independently of the SceneTree state as long as the agent is on a navigation map and not freed. To disable the dispatch of a callback from an agent use [agent_set_avoidance_callback()](class_navigationserver3d.md) again with an empty [Callable](class_callable.md).

----

|void| **agent_set_avoidance_enabled**(agent\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `enabled` is `true`, the provided `agent` calculates avoidance.

----

|void| **agent_set_avoidance_layers**(agent\: [RID](class_rid.md), layers\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Set the agent's `avoidance_layers` bitmask.

----

|void| **agent_set_avoidance_mask**(agent\: [RID](class_rid.md), mask\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Set the agent's `avoidance_mask` bitmask.

----

|void| **agent_set_avoidance_priority**(agent\: [RID](class_rid.md), priority\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Set the agent's `avoidance_priority` with a `priority` between 0.0 (lowest priority) to 1.0 (highest priority).

The specified `agent` does not adjust the velocity for other agents that would match the `avoidance_mask` but have a lower `avoidance_priority`. This in turn makes the other agents with lower priority adjust their velocities even more to avoid collision with this agent.

----

|void| **agent_set_height**(agent\: [RID](class_rid.md), height\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Updates the provided `agent` `height`.

----

|void| **agent_set_map**(agent\: [RID](class_rid.md), map\: [RID](class_rid.md)) [🔗](class_navigationserver3d.md)

Puts the agent in the map.

----

|void| **agent_set_max_neighbors**(agent\: [RID](class_rid.md), count\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Sets the maximum number of other agents the agent takes into account in the navigation. The larger this number, the longer the running time of the simulation. If the number is too low, the simulation will not be safe.

----

|void| **agent_set_max_speed**(agent\: [RID](class_rid.md), max_speed\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the maximum speed of the agent. Must be positive.

----

|void| **agent_set_neighbor_distance**(agent\: [RID](class_rid.md), distance\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the maximum distance to other agents this agent takes into account in the navigation. The larger this number, the longer the running time of the simulation. If the number is too low, the simulation will not be safe.

----

|void| **agent_set_paused**(agent\: [RID](class_rid.md), paused\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `paused` is `true` the specified `agent` will not be processed. For example, it will not calculate avoidance velocities or receive avoidance callbacks.

----

|void| **agent_set_position**(agent\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Sets the position of the agent in world space.

----

|void| **agent_set_radius**(agent\: [RID](class_rid.md), radius\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the radius of the agent.

----

|void| **agent_set_time_horizon_agents**(agent\: [RID](class_rid.md), time_horizon\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

The minimal amount of time for which the agent's velocities that are computed by the simulation are safe with respect to other agents. The larger this number, the sooner this agent will respond to the presence of other agents, but the less freedom this agent has in choosing its velocities. A too high value will slow down agent movement considerably. Must be positive.

----

|void| **agent_set_time_horizon_obstacles**(agent\: [RID](class_rid.md), time_horizon\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

The minimal amount of time for which the agent's velocities that are computed by the simulation are safe with respect to static avoidance obstacles. The larger this number, the sooner this agent will respond to the presence of static avoidance obstacles, but the less freedom this agent has in choosing its velocities. A too high value will slow down agent movement considerably. Must be positive.

----

|void| **agent_set_use_3d_avoidance**(agent\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

Sets if the agent uses the 2D avoidance or the 3D avoidance while avoidance is enabled.

If `true` the agent calculates avoidance velocities in 3D for the XYZ axes, e.g. for games that take place in the air, underwater, or space. The 3D agent only avoids other 3D avoidance agents. The 3D agent only reacts to radius based avoidance obstacles. The 3D agent ignores any vertices based obstacles. The 3D agent only avoids other 3D agents.

If `false` the agent calculates avoidance velocities in 2D along the xz-axes ignoring the y-axis. The 2D agent only avoids other 2D avoidance agents. The 2D agent reacts to radius avoidance obstacles. The 2D agent reacts to vertex based avoidance obstacles. The 2D agent only avoids other 2D agents. 2D agents will ignore other 2D agents or obstacles that are below their current position or above their current position including the agent's height in 2D avoidance.

----

|void| **agent_set_velocity**(agent\: [RID](class_rid.md), velocity\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Sets `velocity` as the new wanted velocity for the specified `agent`. The avoidance simulation will try to achieve this velocity if possible, but will adjust it to avoid colliding with other agents and obstacles. When an agent is teleported to a new position far away, use [agent_set_velocity_forced()](class_navigationserver3d.md) instead to reset the internal velocity state.

----

|void| **agent_set_velocity_forced**(agent\: [RID](class_rid.md), velocity\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Replaces the internal velocity in the collision avoidance simulation with `velocity` for the specified `agent`. When an agent is teleported to a new position this function should be used in the same frame. If called frequently this function can get agents stuck.

----

|void| **bake_from_source_geometry_data**(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), source_geometry_data\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md), callback\: [Callable](class_callable.md) = Callable()) [🔗](class_navigationserver3d.md)

Bakes the provided `navigation_mesh` with the data from the provided `source_geometry_data`. After the process is finished the optional `callback` will be called.

----

|void| **bake_from_source_geometry_data_async**(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), source_geometry_data\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md), callback\: [Callable](class_callable.md) = Callable()) [🔗](class_navigationserver3d.md)

Bakes the provided `navigation_mesh` with the data from the provided `source_geometry_data` as an async task running on a background thread. After the process is finished the optional `callback` will be called.

----

|void| **free_rid**(rid\: [RID](class_rid.md)) [🔗](class_navigationserver3d.md)

Destroys the given RID.

----

[bool](class_bool.md) **get_debug_enabled**() |const| [🔗](class_navigationserver3d.md)

Returns `true` when the NavigationServer has debug enabled.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **get_maps**() |const| [🔗](class_navigationserver3d.md)

Returns all created navigation map [RID](class_rid.md)s on the NavigationServer. This returns both 2D and 3D created navigation maps as there is technically no distinction between them.

----

[int](class_int.md) **get_process_info**(process_info\: [ProcessInfo](class_navigationserver3d.md)) |const| [🔗](class_navigationserver3d.md)

Returns information about the current state of the NavigationServer.

----

[bool](class_bool.md) **is_baking_navigation_mesh**(navigation_mesh\: [NavigationMesh](class_navigationmesh.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` when the provided navigation mesh is being baked on a background thread.

----

[RID](class_rid.md) **link_create**() [🔗](class_navigationserver3d.md)

Create a new link between two positions on a map.

----

[bool](class_bool.md) **link_get_enabled**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the specified `link` is enabled.

----

[Vector3](class_vector3.md) **link_get_end_position**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the ending position of this `link`.

----

[float](class_float.md) **link_get_enter_cost**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the enter cost of this `link`.

----

[int](class_int.md) **link_get_iteration_id**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the current iteration ID of the navigation link. Every time the navigation link changes and synchronizes, the iteration ID increases. An iteration ID of `0` means the navigation link has never synchronized.

**Note:** The iteration ID will wrap around to `1` after reaching its range limit.

----

[RID](class_rid.md) **link_get_map**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation map [RID](class_rid.md) the requested `link` is currently assigned to.

----

[int](class_int.md) **link_get_navigation_layers**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation layers for this `link`.

----

[int](class_int.md) **link_get_owner_id**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `ObjectID` of the object which manages this link.

----

[Vector3](class_vector3.md) **link_get_start_position**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the starting position of this `link`.

----

[float](class_float.md) **link_get_travel_cost**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the travel cost of this `link`.

----

[bool](class_bool.md) **link_is_bidirectional**(link\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns whether this `link` can be travelled in both directions.

----

|void| **link_set_bidirectional**(link\: [RID](class_rid.md), bidirectional\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

Sets whether this `link` can be travelled in both directions.

----

|void| **link_set_enabled**(link\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `enabled` is `true`, the specified `link` will contribute to its current navigation map.

----

|void| **link_set_end_position**(link\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Sets the exit position for the `link`.

----

|void| **link_set_enter_cost**(link\: [RID](class_rid.md), enter_cost\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the `enter_cost` for this `link`.

----

|void| **link_set_map**(link\: [RID](class_rid.md), map\: [RID](class_rid.md)) [🔗](class_navigationserver3d.md)

Sets the navigation map [RID](class_rid.md) for the link.

----

|void| **link_set_navigation_layers**(link\: [RID](class_rid.md), navigation_layers\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Sets the given `link`'s navigation layers to `navigation_layers`. This allows selecting links from a path request (when using [map_get_path()](class_navigationserver3d.md)).

----

|void| **link_set_owner_id**(link\: [RID](class_rid.md), owner_id\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Set the `ObjectID` of the object which manages this link.

----

|void| **link_set_start_position**(link\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Sets the entry position for this `link`.

----

|void| **link_set_travel_cost**(link\: [RID](class_rid.md), travel_cost\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the `travel_cost` for this `link`.

----

[RID](class_rid.md) **map_create**() [🔗](class_navigationserver3d.md)

Create a new map.

----

|void| **map_force_update**(map\: [RID](class_rid.md)) [🔗](class_navigationserver3d.md)

**Deprecated:** This method is no longer supported, as it is incompatible with asynchronous updates. It can only be used in a single-threaded context, at your own risk.

This function immediately forces synchronization of the specified navigation `map` [RID](class_rid.md). By default navigation maps are only synchronized at the end of each physics frame. This function can be used to immediately (re)calculate all the navigation meshes and region connections of the navigation map. This makes it possible to query a navigation path for a changed map immediately and in the same frame (multiple times if needed).

Due to technical restrictions the current NavigationServer command queue will be flushed. This means all already queued update commands for this physics frame will be executed, even those intended for other maps, regions, and agents not part of the specified map. The expensive computation of the navigation meshes and region connections of a map will only be done for the specified map. Other maps will receive the normal synchronization at the end of the physics frame. Should the specified map receive changes after the forced update it will update again as well when the other maps receive their update.

Avoidance processing and dispatch of the `safe_velocity` signals is unaffected by this function and continues to happen for all maps and agents at the end of the physics frame.

**Note:** With great power comes great responsibility. This function should only be used by users that really know what they are doing and have a good reason for it. Forcing an immediate update of a navigation map requires locking the NavigationServer and flushing the entire NavigationServer command queue. Not only can this severely impact the performance of a game but it can also introduce bugs if used inappropriately without much foresight.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **map_get_agents**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns all navigation agent [RID](class_rid.md)s that are currently assigned to the requested navigation `map`.

----

[float](class_float.md) **map_get_cell_height**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the map cell height used to rasterize the navigation mesh vertices on the Y axis.

----

[float](class_float.md) **map_get_cell_size**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the map cell size used to rasterize the navigation mesh vertices on the XZ plane.

----

[Vector3](class_vector3.md) **map_get_closest_point**(map\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation mesh surface point closest to the provided `to_point` on the navigation `map`.

----

[Vector3](class_vector3.md) **map_get_closest_point_normal**(map\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation mesh surface normal closest to the provided `to_point` on the navigation `map`.

----

[RID](class_rid.md) **map_get_closest_point_owner**(map\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_navigationserver3d.md)

Returns the owner region RID for the navigation mesh surface point closest to the provided `to_point` on the navigation `map`.

----

[Vector3](class_vector3.md) **map_get_closest_point_to_segment**(map\: [RID](class_rid.md), start\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), use_collision\: [bool](class_bool.md) = false) |const| [🔗](class_navigationserver3d.md)

Returns the navigation mesh surface point closest to the provided `start` and `end` segment on the navigation `map`.

If `use_collision` is `true`, a closest point test is only done when the segment intersects with the navigation mesh surface.

----

[float](class_float.md) **map_get_edge_connection_margin**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the edge connection margin of the map. This distance is the minimum vertex distance needed to connect two edges from different regions.

----

[int](class_int.md) **map_get_iteration_id**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the current iteration id of the navigation map. Every time the navigation map changes and synchronizes the iteration id increases. An iteration id of 0 means the navigation map has never synchronized.

**Note:** The iteration id will wrap back to 1 after reaching its range limit.

----

[float](class_float.md) **map_get_link_connection_radius**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the link connection radius of the map. This distance is the maximum range any link will search for navigation mesh polygons to connect to.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **map_get_links**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns all navigation link [RID](class_rid.md)s that are currently assigned to the requested navigation `map`.

----

[float](class_float.md) **map_get_merge_rasterizer_cell_scale**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the map's internal merge rasterizer cell scale.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **map_get_obstacles**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns all navigation obstacle [RID](class_rid.md)s that are currently assigned to the requested navigation `map`.

----

[PackedVector3Array](class_packedvector3array.md) **map_get_path**(map\: [RID](class_rid.md), origin\: [Vector3](class_vector3.md), destination\: [Vector3](class_vector3.md), optimize\: [bool](class_bool.md), navigation_layers\: [int](class_int.md) = 1) [🔗](class_navigationserver3d.md)

Returns the navigation path to reach the destination from the origin. `navigation_layers` is a bitmask of all region navigation layers that are allowed to be in the path.

----

[Vector3](class_vector3.md) **map_get_random_point**(map\: [RID](class_rid.md), navigation_layers\: [int](class_int.md), uniformly\: [bool](class_bool.md)) |const| [🔗](class_navigationserver3d.md)

Returns a random position picked from all map region polygons with matching `navigation_layers`.

If `uniformly` is `true`, all map regions, polygons, and faces are weighted by their surface area (slower).

If `uniformly` is `false`, just a random region and a random polygon are picked (faster).

----

[Array](class_array.md)\[[RID](class_rid.md)\] **map_get_regions**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns all navigation region [RID](class_rid.md)s that are currently assigned to the requested navigation `map`.

----

[Vector3](class_vector3.md) **map_get_up**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the map's up direction.

----

[bool](class_bool.md) **map_get_use_async_iterations**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the `map` synchronization uses an async process that runs on a background thread.

----

[bool](class_bool.md) **map_get_use_edge_connections**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the navigation `map` allows navigation regions to use edge connections to connect with other navigation regions within proximity of the navigation map edge connection margin.

----

[bool](class_bool.md) **map_is_active**(map\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the map is active.

----

|void| **map_set_active**(map\: [RID](class_rid.md), active\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

Sets the map active.

----

|void| **map_set_cell_height**(map\: [RID](class_rid.md), cell_height\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the map cell height used to rasterize the navigation mesh vertices on the Y axis. Must match with the cell height of the used navigation meshes.

----

|void| **map_set_cell_size**(map\: [RID](class_rid.md), cell_size\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the map cell size used to rasterize the navigation mesh vertices on the XZ plane. Must match with the cell size of the used navigation meshes.

----

|void| **map_set_edge_connection_margin**(map\: [RID](class_rid.md), margin\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Set the map edge connection margin used to weld the compatible region edges.

----

|void| **map_set_link_connection_radius**(map\: [RID](class_rid.md), radius\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Set the map's link connection radius used to connect links to navigation polygons.

----

|void| **map_set_merge_rasterizer_cell_scale**(map\: [RID](class_rid.md), scale\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Set the map's internal merge rasterizer cell scale used to control merging sensitivity.

----

|void| **map_set_up**(map\: [RID](class_rid.md), up\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Sets the map up direction.

----

|void| **map_set_use_async_iterations**(map\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `enabled` is `true` the `map` synchronization uses an async process that runs on a background thread.

----

|void| **map_set_use_edge_connections**(map\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

Set the navigation `map` edge connection use. If `enabled` is `true`, the navigation map allows navigation regions to use edge connections to connect with other navigation regions within proximity of the navigation map edge connection margin.

----

[RID](class_rid.md) **obstacle_create**() [🔗](class_navigationserver3d.md)

Creates a new obstacle.

----

[bool](class_bool.md) **obstacle_get_avoidance_enabled**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the provided `obstacle` has avoidance enabled.

----

[int](class_int.md) **obstacle_get_avoidance_layers**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `avoidance_layers` bitmask of the specified `obstacle`.

----

[float](class_float.md) **obstacle_get_height**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `height` of the specified `obstacle`.

----

[RID](class_rid.md) **obstacle_get_map**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation map [RID](class_rid.md) the requested `obstacle` is currently assigned to.

----

[bool](class_bool.md) **obstacle_get_paused**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the specified `obstacle` is paused.

----

[Vector3](class_vector3.md) **obstacle_get_position**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the position of the specified `obstacle` in world space.

----

[float](class_float.md) **obstacle_get_radius**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the radius of the specified dynamic `obstacle`.

----

[bool](class_bool.md) **obstacle_get_use_3d_avoidance**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the provided `obstacle` uses avoidance in 3D space Vector3(x,y,z) instead of horizontal 2D Vector2(x,y) / Vector3(x,0.0,z).

----

[Vector3](class_vector3.md) **obstacle_get_velocity**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the velocity of the specified dynamic `obstacle`.

----

[PackedVector3Array](class_packedvector3array.md) **obstacle_get_vertices**(obstacle\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the outline vertices for the specified `obstacle`.

----

|void| **obstacle_set_avoidance_enabled**(obstacle\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `enabled` is `true`, the provided `obstacle` affects avoidance using agents.

----

|void| **obstacle_set_avoidance_layers**(obstacle\: [RID](class_rid.md), layers\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Sets the given `obstacle`'s avoidance layers to `layers`.

----

|void| **obstacle_set_height**(obstacle\: [RID](class_rid.md), height\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the `height` for the `obstacle`. In 3D agents will ignore obstacles that are above or below them while using 2D avoidance.

----

|void| **obstacle_set_map**(obstacle\: [RID](class_rid.md), map\: [RID](class_rid.md)) [🔗](class_navigationserver3d.md)

Assigns the `obstacle` to a navigation map.

----

|void| **obstacle_set_paused**(obstacle\: [RID](class_rid.md), paused\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `paused` is `true` the specified `obstacle` will not be processed. For example, it will no longer affect avoidance velocities.

----

|void| **obstacle_set_position**(obstacle\: [RID](class_rid.md), position\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Updates the `position` in world space for the `obstacle`.

----

|void| **obstacle_set_radius**(obstacle\: [RID](class_rid.md), radius\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the radius of the dynamic obstacle.

----

|void| **obstacle_set_use_3d_avoidance**(obstacle\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

Sets if the `obstacle` uses the 2D avoidance or the 3D avoidance while avoidance is enabled.

----

|void| **obstacle_set_velocity**(obstacle\: [RID](class_rid.md), velocity\: [Vector3](class_vector3.md)) [🔗](class_navigationserver3d.md)

Sets `velocity` of the dynamic `obstacle`. Allows other agents to better predict the movement of the dynamic obstacle. Only works in combination with the radius of the obstacle.

----

|void| **obstacle_set_vertices**(obstacle\: [RID](class_rid.md), vertices\: [PackedVector3Array](class_packedvector3array.md)) [🔗](class_navigationserver3d.md)

Sets the outline vertices for the obstacle. If the vertices are winded in clockwise order agents will be pushed in by the obstacle, else they will be pushed out.

----

|void| **parse_source_geometry_data**(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), source_geometry_data\: [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md), root_node\: [Node](class_node.md), callback\: [Callable](class_callable.md) = Callable()) [🔗](class_navigationserver3d.md)

Parses the [SceneTree](class_scenetree.md) for source geometry according to the properties of `navigation_mesh`. Updates the provided `source_geometry_data` resource with the resulting data. The resource can then be used to bake a navigation mesh with [bake_from_source_geometry_data()](class_navigationserver3d.md). After the process is finished the optional `callback` will be called.

**Note:** This function needs to run on the main thread or with a deferred call as the SceneTree is not thread-safe.

**Performance:** While convenient, reading data arrays from [Mesh](class_mesh.md) resources can affect the frame rate negatively. The data needs to be received from the GPU, stalling the [RenderingServer](class_renderingserver.md) in the process. For performance prefer the use of e.g. collision shapes or creating the data arrays entirely in code.

----

|void| **query_path**(parameters\: [NavigationPathQueryParameters3D](class_navigationpathqueryparameters3d.md), result\: [NavigationPathQueryResult3D](class_navigationpathqueryresult3d.md), callback\: [Callable](class_callable.md) = Callable()) [🔗](class_navigationserver3d.md)

Queries a path in a given navigation map. Start and target position and other parameters are defined through [NavigationPathQueryParameters3D](class_navigationpathqueryparameters3d.md). Updates the provided [NavigationPathQueryResult3D](class_navigationpathqueryresult3d.md) result object with the path among other results requested by the query. After the process is finished the optional `callback` will be called.

----

|void| **region_bake_navigation_mesh**(navigation_mesh\: [NavigationMesh](class_navigationmesh.md), root_node\: [Node](class_node.md)) [🔗](class_navigationserver3d.md)

**Deprecated:** This method is deprecated due to core threading changes. To upgrade existing code, first create a [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md) resource. Use this resource with [parse_source_geometry_data()](class_navigationserver3d.md) to parse the [SceneTree](class_scenetree.md) for nodes that should contribute to the navigation mesh baking. The [SceneTree](class_scenetree.md) parsing needs to happen on the main thread. After the parsing is finished use the resource with [bake_from_source_geometry_data()](class_navigationserver3d.md) to bake a navigation mesh.

Bakes the `navigation_mesh` with bake source geometry collected starting from the `root_node`.

----

[RID](class_rid.md) **region_create**() [🔗](class_navigationserver3d.md)

Creates a new region.

----

[AABB](class_aabb.md) **region_get_bounds**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the axis-aligned bounding box for the `region`'s transformed navigation mesh.

----

[Vector3](class_vector3.md) **region_get_closest_point**(region\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation mesh surface point closest to the provided `to_point` on the navigation `region`.

----

[Vector3](class_vector3.md) **region_get_closest_point_normal**(region\: [RID](class_rid.md), to_point\: [Vector3](class_vector3.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation mesh surface normal closest to the provided `to_point` on the navigation `region`.

----

[Vector3](class_vector3.md) **region_get_closest_point_to_segment**(region\: [RID](class_rid.md), start\: [Vector3](class_vector3.md), end\: [Vector3](class_vector3.md), use_collision\: [bool](class_bool.md) = false) |const| [🔗](class_navigationserver3d.md)

Returns the navigation mesh surface point closest to the provided `start` and `end` segment on the navigation `region`.

If `use_collision` is `true`, a closest point test is only done when the segment intersects with the navigation mesh surface.

----

[Vector3](class_vector3.md) **region_get_connection_pathway_end**(region\: [RID](class_rid.md), connection\: [int](class_int.md)) |const| [🔗](class_navigationserver3d.md)

Returns the ending point of a connection door. `connection` is an index between 0 and the return value of [region_get_connections_count()](class_navigationserver3d.md).

----

[Vector3](class_vector3.md) **region_get_connection_pathway_start**(region\: [RID](class_rid.md), connection\: [int](class_int.md)) |const| [🔗](class_navigationserver3d.md)

Returns the starting point of a connection door. `connection` is an index between 0 and the return value of [region_get_connections_count()](class_navigationserver3d.md).

----

[int](class_int.md) **region_get_connections_count**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns how many connections this `region` has with other regions in the map.

----

[bool](class_bool.md) **region_get_enabled**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the specified `region` is enabled.

----

[float](class_float.md) **region_get_enter_cost**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the enter cost of this `region`.

----

[int](class_int.md) **region_get_iteration_id**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the current iteration ID of the navigation region. Every time the navigation region changes and synchronizes, the iteration ID increases. An iteration ID of `0` means the navigation region has never synchronized.

**Note:** The iteration ID will wrap around to `1` after reaching its range limit.

----

[RID](class_rid.md) **region_get_map**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the navigation map [RID](class_rid.md) the requested `region` is currently assigned to.

----

[int](class_int.md) **region_get_navigation_layers**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the region's navigation layers.

----

[int](class_int.md) **region_get_owner_id**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the `ObjectID` of the object which manages this region.

----

[Vector3](class_vector3.md) **region_get_random_point**(region\: [RID](class_rid.md), navigation_layers\: [int](class_int.md), uniformly\: [bool](class_bool.md)) |const| [🔗](class_navigationserver3d.md)

Returns a random position picked from all region polygons with matching `navigation_layers`.

If `uniformly` is `true`, all region polygons and faces are weighted by their surface area (slower).

If `uniformly` is `false`, just a random polygon and face is picked (faster).

----

[Transform3D](class_transform3d.md) **region_get_transform**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the global transformation of this `region`.

----

[float](class_float.md) **region_get_travel_cost**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns the travel cost of this `region`.

----

[bool](class_bool.md) **region_get_use_async_iterations**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the `region` uses an async synchronization process that runs on a background thread.

----

[bool](class_bool.md) **region_get_use_edge_connections**(region\: [RID](class_rid.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the navigation `region` is set to use edge connections to connect with other navigation regions within proximity of the navigation map edge connection margin.

----

[bool](class_bool.md) **region_owns_point**(region\: [RID](class_rid.md), point\: [Vector3](class_vector3.md)) |const| [🔗](class_navigationserver3d.md)

Returns `true` if the provided `point` in world space is currently owned by the provided navigation `region`. Owned in this context means that one of the region's navigation mesh polygon faces has a possible position at the closest distance to this point compared to all other navigation meshes from other navigation regions that are also registered on the navigation map of the provided region.

If multiple navigation meshes have positions at equal distance the navigation region whose polygons are processed first wins the ownership. Polygons are processed in the same order that navigation regions were registered on the NavigationServer.

**Note:** If navigation meshes from different navigation regions overlap (which should be avoided in general) the result might not be what is expected.

----

|void| **region_set_enabled**(region\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `enabled` is `true`, the specified `region` will contribute to its current navigation map.

----

|void| **region_set_enter_cost**(region\: [RID](class_rid.md), enter_cost\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the `enter_cost` for this `region`.

----

|void| **region_set_map**(region\: [RID](class_rid.md), map\: [RID](class_rid.md)) [🔗](class_navigationserver3d.md)

Sets the map for the region.

----

|void| **region_set_navigation_layers**(region\: [RID](class_rid.md), navigation_layers\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Set the region's navigation layers. This allows selecting regions from a path request (when using [map_get_path()](class_navigationserver3d.md)).

----

|void| **region_set_navigation_mesh**(region\: [RID](class_rid.md), navigation_mesh\: [NavigationMesh](class_navigationmesh.md)) [🔗](class_navigationserver3d.md)

Sets the navigation mesh for the region.

----

|void| **region_set_owner_id**(region\: [RID](class_rid.md), owner_id\: [int](class_int.md)) [🔗](class_navigationserver3d.md)

Set the `ObjectID` of the object which manages this region.

----

|void| **region_set_transform**(region\: [RID](class_rid.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_navigationserver3d.md)

Sets the global transformation for the region.

----

|void| **region_set_travel_cost**(region\: [RID](class_rid.md), travel_cost\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Sets the `travel_cost` for this `region`.

----

|void| **region_set_use_async_iterations**(region\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `enabled` is `true` the `region` uses an async synchronization process that runs on a background thread.

----

|void| **region_set_use_edge_connections**(region\: [RID](class_rid.md), enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `enabled` is `true`, the navigation `region` will use edge connections to connect with other navigation regions within proximity of the navigation map edge connection margin.

----

|void| **set_active**(active\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

Control activation of this server.

----

|void| **set_debug_enabled**(enabled\: [bool](class_bool.md)) [🔗](class_navigationserver3d.md)

If `true` enables debug mode on the NavigationServer.

----

[PackedVector3Array](class_packedvector3array.md) **simplify_path**(path\: [PackedVector3Array](class_packedvector3array.md), epsilon\: [float](class_float.md)) [🔗](class_navigationserver3d.md)

Returns a simplified version of `path` with less critical path points removed. The simplification amount is in world units and controlled by `epsilon`. The simplification uses a variant of Ramer-Douglas-Peucker algorithm for curve point decimation.

Path simplification can be helpful to mitigate various path following issues that can arise with certain agent types and script behaviors. E.g. "steering" agents or avoidance in "open fields".

----

[RID](class_rid.md) **source_geometry_parser_create**() [🔗](class_navigationserver3d.md)

Creates a new source geometry parser. If a [Callable](class_callable.md) is set for the parser with [source_geometry_parser_set_callback()](class_navigationserver3d.md) the callback will be called for every single node that gets parsed whenever [parse_source_geometry_data()](class_navigationserver3d.md) is used.

----

|void| **source_geometry_parser_set_callback**(parser\: [RID](class_rid.md), callback\: [Callable](class_callable.md)) [🔗](class_navigationserver3d.md)

Sets the `callback` [Callable](class_callable.md) for the specific source geometry `parser`. The [Callable](class_callable.md) will receive a call with the following parameters:

- `navigation_mesh` - The [NavigationMesh](class_navigationmesh.md) reference used to define the parse settings. Do NOT edit or add directly to the navigation mesh.

- `source_geometry_data` - The [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md) reference. Add custom source geometry for navigation mesh baking to this object.

- `node` - The [Node](class_node.md) that is parsed.
