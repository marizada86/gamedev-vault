---
title: "SkeletonIK3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skeletonik3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skeletonik3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skeletonik3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: df5373bb07488400fe15105f093be45fc6f0f5c8d38174fc7baf1416984446ce
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkeletonIK3D

**Deprecated:** This class may be changed or removed in future versions.

**Inherits:** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A node used to rotate all bones of a [Skeleton3D](class_skeleton3d.md) bone chain a way that places the end bone at a desired 3D position.

## Description

SkeletonIK3D is used to rotate all bones of a [Skeleton3D](class_skeleton3d.md) bone chain a way that places the end bone at a desired 3D position. A typical scenario for IK in games is to place a character's feet on the ground or a character's hands on a currently held object. SkeletonIK uses FabrikInverseKinematic internally to solve the bone chain and applies the results to the [Skeleton3D](class_skeleton3d.md) `bones_global_pose_override` property for all affected bones in the chain. If fully applied, this overwrites any bone transform from [Animation](class_animation.md)s or bone custom poses set by users. The applied amount can be controlled with the [SkeletonModifier3D.influence](class_skeletonmodifier3d.md) property.

```
# Apply IK effect automatically on every new frame (not the current)
skeleton_ik_node.start()

# Apply IK effect only on the current frame
skeleton_ik_node.start(true)

# Stop IK effect and reset bones_global_pose_override on Skeleton
skeleton_ik_node.stop()

# Apply full IK effect
skeleton_ik_node.set_influence(1.0)

# Apply half IK effect
skeleton_ik_node.set_influence(0.5)

# Apply zero IK effect (a value at or below 0.01 also removes bones_global_pose_override on Skeleton)
skeleton_ik_node.set_influence(0.0)
```

## Properties

| [float](class_float.md) | [interpolation](class_skeletonik3d.md) |  |
| --- | --- | --- |
| [Vector3](class_vector3.md) | [magnet](class_skeletonik3d.md) | `Vector3(0, 0, 0)` |
| [int](class_int.md) | [max_iterations](class_skeletonik3d.md) | `10` |
| [float](class_float.md) | [min_distance](class_skeletonik3d.md) | `0.01` |
| [bool](class_bool.md) | [override_tip_basis](class_skeletonik3d.md) | `true` |
| [StringName](class_stringname.md) | [root_bone](class_skeletonik3d.md) | `&""` |
| [Transform3D](class_transform3d.md) | [target](class_skeletonik3d.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |
| [NodePath](class_nodepath.md) | [target_node](class_skeletonik3d.md) | `NodePath("")` |
| [StringName](class_stringname.md) | [tip_bone](class_skeletonik3d.md) | `&""` |
| [bool](class_bool.md) | [use_magnet](class_skeletonik3d.md) | `false` |

## Methods

| [Skeleton3D](class_skeleton3d.md) | [get_parent_skeleton](class_skeletonik3d.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_running](class_skeletonik3d.md)() |
| \|void\| | [start](class_skeletonik3d.md)(one_time\: [bool](class_bool.md) = false) |
| \|void\| | [stop](class_skeletonik3d.md)() |

----

## Property Descriptions

[float](class_float.md) **interpolation** [🔗](class_skeletonik3d.md)

- |void| **set_interpolation**(value\: [float](class_float.md))
- [float](class_float.md) **get_interpolation**()

**Deprecated:** Use [SkeletonModifier3D.influence](class_skeletonmodifier3d.md) instead.

Interpolation value for how much the IK results are applied to the current skeleton bone chain. A value of `1.0` will overwrite all skeleton bone transforms completely while a value of `0.0` will visually disable the SkeletonIK.

----

[Vector3](class_vector3.md) **magnet** = `Vector3(0, 0, 0)` [🔗](class_skeletonik3d.md)

- |void| **set_magnet_position**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_magnet_position**()

Secondary target position (first is [target](class_skeletonik3d.md) property or [target_node](class_skeletonik3d.md)) for the IK chain. Use magnet position (pole target) to control the bending of the IK chain. Only works if the bone chain has more than 2 bones. The middle chain bone position will be linearly interpolated with the magnet position.

----

[int](class_int.md) **max_iterations** = `10` [🔗](class_skeletonik3d.md)

- |void| **set_max_iterations**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_iterations**()

Number of iteration loops used by the IK solver to produce more accurate (and elegant) bone chain results.

----

[float](class_float.md) **min_distance** = `0.01` [🔗](class_skeletonik3d.md)

- |void| **set_min_distance**(value\: [float](class_float.md))
- [float](class_float.md) **get_min_distance**()

The minimum distance between bone and goal target. If the distance is below this value, the IK solver stops further iterations.

----

[bool](class_bool.md) **override_tip_basis** = `true` [🔗](class_skeletonik3d.md)

- |void| **set_override_tip_basis**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_override_tip_basis**()

If `true` overwrites the rotation of the tip bone with the rotation of the [target](class_skeletonik3d.md) (or [target_node](class_skeletonik3d.md) if defined).

----

[StringName](class_stringname.md) **root_bone** = `&""` [🔗](class_skeletonik3d.md)

- |void| **set_root_bone**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_root_bone**()

The name of the current root bone, the first bone in the IK chain.

----

[Transform3D](class_transform3d.md) **target** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_skeletonik3d.md)

- |void| **set_target_transform**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_target_transform**()

The first target of the IK chain where the tip bone is placed and, if [override_tip_basis](class_skeletonik3d.md) is `true`, how the tip bone is rotated. If [target_node](class_skeletonik3d.md) points to a valid node, that node's transform is used instead and this property is ignored.

----

[NodePath](class_nodepath.md) **target_node** = `NodePath("")` [🔗](class_skeletonik3d.md)

- |void| **set_target_node**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_target_node**()

Target node [NodePath](class_nodepath.md) for the IK chain. If available, the node's current [Transform3D](class_transform3d.md) is used instead of the [target](class_skeletonik3d.md) property.

----

[StringName](class_stringname.md) **tip_bone** = `&""` [🔗](class_skeletonik3d.md)

- |void| **set_tip_bone**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_tip_bone**()

The name of the current tip bone, the last bone in the IK chain placed at the [target](class_skeletonik3d.md) transform (or [target_node](class_skeletonik3d.md) if defined).

----

[bool](class_bool.md) **use_magnet** = `false` [🔗](class_skeletonik3d.md)

- |void| **set_use_magnet**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_using_magnet**()

If `true`, instructs the IK solver to consider the secondary magnet target (pole target) when calculating the bone chain. Use the magnet position (pole target) to control the bending of the IK chain.

----

## Method Descriptions

[Skeleton3D](class_skeleton3d.md) **get_parent_skeleton**() |const| [🔗](class_skeletonik3d.md)

Returns the parent [Skeleton3D](class_skeleton3d.md) node that was present when SkeletonIK entered the scene tree. Returns `null` if the parent node was not a [Skeleton3D](class_skeleton3d.md) node when SkeletonIK3D entered the scene tree.

----

[bool](class_bool.md) **is_running**() [🔗](class_skeletonik3d.md)

Returns `true` if SkeletonIK is applying IK effects on continues frames to the [Skeleton3D](class_skeleton3d.md) bones. Returns `false` if SkeletonIK is stopped or [start()](class_skeletonik3d.md) was used with the `one_time` parameter set to `true`.

----

|void| **start**(one_time\: [bool](class_bool.md) = false) [🔗](class_skeletonik3d.md)

Starts applying IK effects on each frame to the [Skeleton3D](class_skeleton3d.md) bones but will only take effect starting on the next frame. If `one_time` is `true`, this will take effect immediately but also reset on the next frame.

----

|void| **stop**() [🔗](class_skeletonik3d.md)

Stops applying IK effects on each frame to the [Skeleton3D](class_skeleton3d.md) bones and also calls [Skeleton3D.clear_bones_global_pose_override()](class_skeleton3d.md) to remove existing overrides on all bones.
