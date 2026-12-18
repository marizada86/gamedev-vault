---
title: "RootMotionView"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rootmotionview.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rootmotionview.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rootmotionview.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 45c455e6f51b14cfa3704ed3629d5b3b22918e1b2cbd4474621f699367cc8515
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RootMotionView

**Inherits:** [VisualInstance3D](class_visualinstance3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Editor-only helper for setting up root motion in [AnimationMixer](class_animationmixer.md).

## Description

*Root motion* refers to an animation technique where a mesh's skeleton is used to give impulse to a character. When working with 3D animations, a popular technique is for animators to use the root skeleton bone to give motion to the rest of the skeleton. This allows animating characters in a way where steps actually match the floor below. It also allows precise interaction with objects during cinematics. See also [AnimationMixer](class_animationmixer.md).

**Note:** **RootMotionView** is only visible in the editor. It will be hidden automatically in the running project.

## Tutorials

- [Using AnimationTree - Root motion](../tutorials/animation/animation_tree.html#root-motion)

## Properties

| [NodePath](class_nodepath.md) | [animation_path](class_rootmotionview.md) | `NodePath("")` |
| --- | --- | --- |
| [float](class_float.md) | [cell_size](class_rootmotionview.md) | `1.0` |
| [Color](class_color.md) | [color](class_rootmotionview.md) | `Color(0.5, 0.5, 1, 1)` |
| [float](class_float.md) | [radius](class_rootmotionview.md) | `10.0` |
| [bool](class_bool.md) | [zero_y](class_rootmotionview.md) | `true` |

----

## Property Descriptions

[NodePath](class_nodepath.md) **animation_path** = `NodePath("")` [🔗](class_rootmotionview.md)

- |void| **set_animation_path**(value\: [NodePath](class_nodepath.md))
- [NodePath](class_nodepath.md) **get_animation_path**()

Path to an [AnimationMixer](class_animationmixer.md) node to use as a basis for root motion.

----

[float](class_float.md) **cell_size** = `1.0` [🔗](class_rootmotionview.md)

- |void| **set_cell_size**(value\: [float](class_float.md))
- [float](class_float.md) **get_cell_size**()

The grid's cell size in 3D units.

----

[Color](class_color.md) **color** = `Color(0.5, 0.5, 1, 1)` [🔗](class_rootmotionview.md)

- |void| **set_color**(value\: [Color](class_color.md))
- [Color](class_color.md) **get_color**()

The grid's color.

----

[float](class_float.md) **radius** = `10.0` [🔗](class_rootmotionview.md)

- |void| **set_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_radius**()

The grid's radius in 3D units. The grid's opacity will fade gradually as the distance from the origin increases until this [radius](class_rootmotionview.md) is reached.

----

[bool](class_bool.md) **zero_y** = `true` [🔗](class_rootmotionview.md)

- |void| **set_zero_y**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_zero_y**()

If `true`, the grid's points will all be on the same Y coordinate (*local* Y = 0). If `false`, the points' original Y coordinate is preserved.
