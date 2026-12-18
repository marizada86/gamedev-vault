---
title: "Node2D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_node2d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_node2d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_node2d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ba5a57e0888a6b9d40618028b8e6e7f70e87dea34a28f1cf291087696dcb7794
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Node2D

**Inherits:** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [AnimatedSprite2D](class_animatedsprite2d.md), [AudioListener2D](class_audiolistener2d.md), [AudioStreamPlayer2D](class_audiostreamplayer2d.md), [BackBufferCopy](class_backbuffercopy.md), [Bone2D](class_bone2d.md), [Camera2D](class_camera2d.md), [CanvasGroup](class_canvasgroup.md), [CanvasModulate](class_canvasmodulate.md), [CollisionObject2D](class_collisionobject2d.md), [CollisionPolygon2D](class_collisionpolygon2d.md), [CollisionShape2D](class_collisionshape2d.md), [CPUParticles2D](class_cpuparticles2d.md), [GPUParticles2D](class_gpuparticles2d.md), [Joint2D](class_joint2d.md), [Light2D](class_light2d.md), [LightOccluder2D](class_lightoccluder2d.md), [Line2D](class_line2d.md), [Marker2D](class_marker2d.md), [MeshInstance2D](class_meshinstance2d.md), [MultiMeshInstance2D](class_multimeshinstance2d.md), [NavigationLink2D](class_navigationlink2d.md), [NavigationObstacle2D](class_navigationobstacle2d.md), [NavigationRegion2D](class_navigationregion2d.md), [Parallax2D](class_parallax2d.md), [ParallaxLayer](class_parallaxlayer.md), [Path2D](class_path2d.md), [PathFollow2D](class_pathfollow2d.md), [Polygon2D](class_polygon2d.md), [RayCast2D](class_raycast2d.md), [RemoteTransform2D](class_remotetransform2d.md), [ShapeCast2D](class_shapecast2d.md), [Skeleton2D](class_skeleton2d.md), [Sprite2D](class_sprite2d.md), [TileMap](class_tilemap.md), [TileMapLayer](class_tilemaplayer.md), [TouchScreenButton](class_touchscreenbutton.md), [VisibleOnScreenNotifier2D](class_visibleonscreennotifier2d.md)

A 2D game object, inherited by all 2D-related nodes. Has a position, rotation, scale, and skew.

## Description

A 2D game object, with a transform (position, rotation, and scale). All 2D nodes, including physics objects and sprites, inherit from Node2D. Use Node2D as a parent node to move, scale and rotate children in a 2D project. Also gives control of the node's render order.

**Note:** Since both **Node2D** and [Control](class_control.md) inherit from [CanvasItem](class_canvasitem.md), they share several concepts from the class such as the [CanvasItem.z_index](class_canvasitem.md) and [CanvasItem.visible](class_canvasitem.md) properties.

## Tutorials

- [Custom drawing in 2D](../tutorials/2d/custom_drawing_in_2d.md)

- [All 2D Demos](https://github.com/godotengine/godot-demo-projects/tree/master/2d)

## Properties

| [Vector2](class_vector2.md) | [global_position](class_node2d.md) |  |
| --- | --- | --- |
| [float](class_float.md) | [global_rotation](class_node2d.md) |  |
| [float](class_float.md) | [global_rotation_degrees](class_node2d.md) |  |
| [Vector2](class_vector2.md) | [global_scale](class_node2d.md) |  |
| [float](class_float.md) | [global_skew](class_node2d.md) |  |
| [Transform2D](class_transform2d.md) | [global_transform](class_node2d.md) |  |
| [Vector2](class_vector2.md) | [position](class_node2d.md) | `Vector2(0, 0)` |
| [float](class_float.md) | [rotation](class_node2d.md) | `0.0` |
| [float](class_float.md) | [rotation_degrees](class_node2d.md) |  |
| [Vector2](class_vector2.md) | [scale](class_node2d.md) | `Vector2(1, 1)` |
| [float](class_float.md) | [skew](class_node2d.md) | `0.0` |
| [Transform2D](class_transform2d.md) | [transform](class_node2d.md) |  |

## Methods

| \|void\| | [apply_scale](class_node2d.md)(ratio\: [Vector2](class_vector2.md)) |
| --- | --- |
| [float](class_float.md) | [get_angle_to](class_node2d.md)(point\: [Vector2](class_vector2.md)) \|const\| |
| [Transform2D](class_transform2d.md) | [get_relative_transform_to_parent](class_node2d.md)(parent\: [Node](class_node.md)) \|const\| |
| \|void\| | [global_translate](class_node2d.md)(offset\: [Vector2](class_vector2.md)) |
| \|void\| | [look_at](class_node2d.md)(point\: [Vector2](class_vector2.md)) |
| \|void\| | [move_local_x](class_node2d.md)(delta\: [float](class_float.md), scaled\: [bool](class_bool.md) = false) |
| \|void\| | [move_local_y](class_node2d.md)(delta\: [float](class_float.md), scaled\: [bool](class_bool.md) = false) |
| \|void\| | [rotate](class_node2d.md)(radians\: [float](class_float.md)) |
| [Vector2](class_vector2.md) | [to_global](class_node2d.md)(local_point\: [Vector2](class_vector2.md)) \|const\| |
| [Vector2](class_vector2.md) | [to_local](class_node2d.md)(global_point\: [Vector2](class_vector2.md)) \|const\| |
| \|void\| | [translate](class_node2d.md)(offset\: [Vector2](class_vector2.md)) |

----

## Property Descriptions

[Vector2](class_vector2.md) **global_position** [🔗](class_node2d.md)

- |void| **set_global_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_global_position**()

Global position. See also [position](class_node2d.md).

----

[float](class_float.md) **global_rotation** [🔗](class_node2d.md)

- |void| **set_global_rotation**(value\: [float](class_float.md))
- [float](class_float.md) **get_global_rotation**()

Global rotation in radians. See also [rotation](class_node2d.md).

----

[float](class_float.md) **global_rotation_degrees** [🔗](class_node2d.md)

- |void| **set_global_rotation_degrees**(value\: [float](class_float.md))
- [float](class_float.md) **get_global_rotation_degrees**()

Helper property to access [global_rotation](class_node2d.md) in degrees instead of radians. See also [rotation_degrees](class_node2d.md).

----

[Vector2](class_vector2.md) **global_scale** [🔗](class_node2d.md)

- |void| **set_global_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_global_scale**()

Global scale. See also [scale](class_node2d.md).

----

[float](class_float.md) **global_skew** [🔗](class_node2d.md)

- |void| **set_global_skew**(value\: [float](class_float.md))
- [float](class_float.md) **get_global_skew**()

Global skew in radians. See also [skew](class_node2d.md).

----

[Transform2D](class_transform2d.md) **global_transform** [🔗](class_node2d.md)

- |void| **set_global_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_global_transform**()

Global [Transform2D](class_transform2d.md). See also [transform](class_node2d.md).

----

[Vector2](class_vector2.md) **position** = `Vector2(0, 0)` [🔗](class_node2d.md)

- |void| **set_position**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_position**()

Position, relative to the node's parent. See also [global_position](class_node2d.md).

----

[float](class_float.md) **rotation** = `0.0` [🔗](class_node2d.md)

- |void| **set_rotation**(value\: [float](class_float.md))
- [float](class_float.md) **get_rotation**()

Rotation in radians, relative to the node's parent. See also [global_rotation](class_node2d.md).

**Note:** This property is edited in the inspector in degrees. If you want to use degrees in a script, use [rotation_degrees](class_node2d.md).

----

[float](class_float.md) **rotation_degrees** [🔗](class_node2d.md)

- |void| **set_rotation_degrees**(value\: [float](class_float.md))
- [float](class_float.md) **get_rotation_degrees**()

Helper property to access [rotation](class_node2d.md) in degrees instead of radians. See also [global_rotation_degrees](class_node2d.md).

----

[Vector2](class_vector2.md) **scale** = `Vector2(1, 1)` [🔗](class_node2d.md)

- |void| **set_scale**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_scale**()

The node's scale, relative to the node's parent. Unscaled value: `(1, 1)`. See also [global_scale](class_node2d.md).

**Note:** Negative X scales in 2D are not decomposable from the transformation matrix. Due to the way scale is represented with transformation matrices in Godot, negative scales on the X axis will be changed to negative scales on the Y axis and a rotation of 180 degrees when decomposed.

----

[float](class_float.md) **skew** = `0.0` [🔗](class_node2d.md)

- |void| **set_skew**(value\: [float](class_float.md))
- [float](class_float.md) **get_skew**()

If set to a non-zero value, slants the node in one direction or another. This can be used for pseudo-3D effects. See also [global_skew](class_node2d.md).

**Note:** Skew is performed on the X axis only, and *between* rotation and scaling.

**Note:** This property is edited in the inspector in degrees. If you want to use degrees in a script, use `skew = deg_to_rad(value_in_degrees)`.

----

[Transform2D](class_transform2d.md) **transform** [🔗](class_node2d.md)

- |void| **set_transform**(value\: [Transform2D](class_transform2d.md))
- [Transform2D](class_transform2d.md) **get_transform**()

The node's [Transform2D](class_transform2d.md), relative to the node's parent. See also [global_transform](class_node2d.md).

----

## Method Descriptions

|void| **apply_scale**(ratio\: [Vector2](class_vector2.md)) [🔗](class_node2d.md)

Multiplies the current scale by the `ratio` vector.

----

[float](class_float.md) **get_angle_to**(point\: [Vector2](class_vector2.md)) |const| [🔗](class_node2d.md)

Returns the angle between the node and the `point` in radians. See also [look_at()](class_node2d.md).

[Illustration of the returned angle.](https://raw.githubusercontent.com/godotengine/godot-docs/master/img/node2d_get_angle_to.png)

----

[Transform2D](class_transform2d.md) **get_relative_transform_to_parent**(parent\: [Node](class_node.md)) |const| [🔗](class_node2d.md)

Returns the [Transform2D](class_transform2d.md) relative to this node's parent.

----

|void| **global_translate**(offset\: [Vector2](class_vector2.md)) [🔗](class_node2d.md)

Adds the `offset` vector to the node's global position.

----

|void| **look_at**(point\: [Vector2](class_vector2.md)) [🔗](class_node2d.md)

Rotates the node so that its local +X axis points towards the `point`, which is expected to use global coordinates. This method is a combination of both [rotate()](class_node2d.md) and [get_angle_to()](class_node2d.md).

`point` should not be the same as the node's position, otherwise the node always looks to the right.

----

|void| **move_local_x**(delta\: [float](class_float.md), scaled\: [bool](class_bool.md) = false) [🔗](class_node2d.md)

Applies a local translation on the node's X axis with the amount specified in `delta`. If `scaled` is `false`, normalizes the movement to occur independently of the node's [scale](class_node2d.md).

----

|void| **move_local_y**(delta\: [float](class_float.md), scaled\: [bool](class_bool.md) = false) [🔗](class_node2d.md)

Applies a local translation on the node's Y axis with the amount specified in `delta`. If `scaled` is `false`, normalizes the movement to occur independently of the node's [scale](class_node2d.md).

----

|void| **rotate**(radians\: [float](class_float.md)) [🔗](class_node2d.md)

Applies a rotation to the node, in radians, starting from its current rotation. This is equivalent to `rotation += radians`.

----

[Vector2](class_vector2.md) **to_global**(local_point\: [Vector2](class_vector2.md)) |const| [🔗](class_node2d.md)

Transforms the provided local position into a position in global coordinate space. The input is expected to be local relative to the **Node2D** it is called on. e.g. Applying this method to the positions of child nodes will correctly transform their positions into the global coordinate space, but applying it to a node's own position will give an incorrect result, as it will incorporate the node's own transformation into its global position.

----

[Vector2](class_vector2.md) **to_local**(global_point\: [Vector2](class_vector2.md)) |const| [🔗](class_node2d.md)

Transforms the provided global position into a position in local coordinate space. The output will be local relative to the **Node2D** it is called on. e.g. It is appropriate for determining the positions of child nodes, but it is not appropriate for determining its own position relative to its parent.

----

|void| **translate**(offset\: [Vector2](class_vector2.md)) [🔗](class_node2d.md)

Translates the node by the given `offset` in local coordinates. This is equivalent to `position += offset`.
