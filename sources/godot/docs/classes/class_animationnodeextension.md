---
title: "AnimationNodeExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 73e02444378b923ab1b830cebd0b971b4a4e327ff0f472b48b51bcfca6da3f08
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeExtension

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Base class for extending [AnimationRootNode](class_animationrootnode.md)s from GDScript, C#, or C++.

## Description

**AnimationNodeExtension** exposes the APIs of [AnimationRootNode](class_animationrootnode.md) to allow users to extend it from GDScript, C#, or C++. This class is not meant to be used directly, but to be extended by other classes. It is used to create custom nodes for the [AnimationTree](class_animationtree.md) system.

## Methods

| [PackedFloat32Array](class_packedfloat32array.md) | [_process_animation_node](class_animationnodeextension.md)(playback_info\: [PackedFloat64Array](class_packedfloat64array.md), test_only\: [bool](class_bool.md)) \|virtual\| \|required\| |
| --- | --- |
| [float](class_float.md) | [get_remaining_time](class_animationnodeextension.md)(node_info\: [PackedFloat32Array](class_packedfloat32array.md), break_loop\: [bool](class_bool.md)) \|static\| |
| [bool](class_bool.md) | [is_looping](class_animationnodeextension.md)(node_info\: [PackedFloat32Array](class_packedfloat32array.md)) \|static\| |

----

## Method Descriptions

[PackedFloat32Array](class_packedfloat32array.md) **_process_animation_node**(playback_info\: [PackedFloat64Array](class_packedfloat64array.md), test_only\: [bool](class_bool.md)) |virtual| |required| [🔗](class_animationnodeextension.md)

A version of the [AnimationNode._process()](class_animationnode.md) method that is meant to be overridden by custom nodes. It returns a [PackedFloat32Array](class_packedfloat32array.md) with the processed animation data.

The [PackedFloat64Array](class_packedfloat64array.md) parameter contains the playback information, containing the following values encoded as floating point numbers (in order): playback time and delta, start and end times, whether a seek was requested (encoded as a float greater than `0`), whether the seek request was externally requested (encoded as a float greater than `0`), the current [LoopedFlag](class_animation.md) (encoded as a float), and the current blend weight.

The function must return a [PackedFloat32Array](class_packedfloat32array.md) of the node's time info, containing the following values (in order): animation length, time position, delta, [LoopMode](class_animation.md) (encoded as a float), whether the animation is about to end (encoded as a float greater than `0`) and whether the animation is infinite (encoded as a float greater than `0`). All values must be included in the returned array.

----

[float](class_float.md) **get_remaining_time**(node_info\: [PackedFloat32Array](class_packedfloat32array.md), break_loop\: [bool](class_bool.md)) |static| [🔗](class_animationnodeextension.md)

Returns the animation's remaining time for the given node info. For looping animations, it will only return the remaining time if `break_loop` is `true`, a large integer value will be returned otherwise.

----

[bool](class_bool.md) **is_looping**(node_info\: [PackedFloat32Array](class_packedfloat32array.md)) |static| [🔗](class_animationnodeextension.md)

Returns `true` if the animation for the given `node_info` is looping.
