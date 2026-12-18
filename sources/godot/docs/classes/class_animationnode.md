---
title: "AnimationNode"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnode.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0dc4cc4638f11b92c3c7682c6b8ac03d6843ce3461bcc475efa3f58d5bad9d73
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNode

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AnimationNodeExtension](class_animationnodeextension.md), [AnimationNodeOutput](class_animationnodeoutput.md), [AnimationNodeSync](class_animationnodesync.md), [AnimationNodeTimeScale](class_animationnodetimescale.md), [AnimationNodeTimeSeek](class_animationnodetimeseek.md), [AnimationRootNode](class_animationrootnode.md)

Base class for [AnimationTree](class_animationtree.md) nodes. Not related to scene nodes.

## Description

Base resource for [AnimationTree](class_animationtree.md) nodes. In general, it's not used directly, but you can create custom ones with custom blending formulas.

Inherit this when creating animation nodes mainly for use in [AnimationNodeBlendTree](class_animationnodeblendtree.md), otherwise [AnimationRootNode](class_animationrootnode.md) should be used instead.

You can access the time information as read-only parameter which is processed and stored in the previous frame for all nodes except [AnimationNodeOutput](class_animationnodeoutput.md).

**Note:** If multiple inputs exist in the **AnimationNode**, which time information takes precedence depends on the type of **AnimationNode**.

```
var current_length = $AnimationTree["parameters/AnimationNodeName/current_length"]
var current_position = $AnimationTree["parameters/AnimationNodeName/current_position"]
var current_delta = $AnimationTree["parameters/AnimationNodeName/current_delta"]
```

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [bool](class_bool.md) | [filter_enabled](class_animationnode.md) |
| --- | --- |

## Methods

| [String](class_string.md) | [_get_caption](class_animationnode.md)() \|virtual\| \|const\| |
| --- | --- |
| [AnimationNode](class_animationnode.md) | [_get_child_by_name](class_animationnode.md)(name\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_child_nodes](class_animationnode.md)() \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_get_parameter_default_value](class_animationnode.md)(parameter\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [Array](class_array.md) | [_get_parameter_list](class_animationnode.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_has_filter](class_animationnode.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_parameter_read_only](class_animationnode.md)(parameter\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [float](class_float.md) | [_process](class_animationnode.md)(time\: [float](class_float.md), seek\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), test_only\: [bool](class_bool.md)) \|virtual\| |
| [bool](class_bool.md) | [add_input](class_animationnode.md)(name\: [String](class_string.md)) |
| \|void\| | [blend_animation](class_animationnode.md)(animation\: [StringName](class_stringname.md), time\: [float](class_float.md), delta\: [float](class_float.md), seeked\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), blend\: [float](class_float.md), looped_flag\: [LoopedFlag](class_animation.md) = 0) |
| [float](class_float.md) | [blend_input](class_animationnode.md)(input_index\: [int](class_int.md), time\: [float](class_float.md), seek\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), blend\: [float](class_float.md), filter\: [FilterAction](class_animationnode.md) = 0, sync\: [bool](class_bool.md) = true, test_only\: [bool](class_bool.md) = false) |
| [float](class_float.md) | [blend_node](class_animationnode.md)(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md), time\: [float](class_float.md), seek\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), blend\: [float](class_float.md), filter\: [FilterAction](class_animationnode.md) = 0, sync\: [bool](class_bool.md) = true, test_only\: [bool](class_bool.md) = false) |
| [int](class_int.md) | [find_input](class_animationnode.md)(name\: [String](class_string.md)) \|const\| |
| [int](class_int.md) | [get_input_count](class_animationnode.md)() \|const\| |
| [String](class_string.md) | [get_input_name](class_animationnode.md)(input\: [int](class_int.md)) \|const\| |
| [Variant](class_variant.md) | [get_parameter](class_animationnode.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [int](class_int.md) | [get_processing_animation_tree_instance_id](class_animationnode.md)() \|const\| |
| [bool](class_bool.md) | [is_path_filtered](class_animationnode.md)(path\: [NodePath](class_nodepath.md)) \|const\| |
| [bool](class_bool.md) | [is_process_testing](class_animationnode.md)() \|const\| |
| \|void\| | [remove_input](class_animationnode.md)(index\: [int](class_int.md)) |
| \|void\| | [set_filter_path](class_animationnode.md)(path\: [NodePath](class_nodepath.md), enable\: [bool](class_bool.md)) |
| [bool](class_bool.md) | [set_input_name](class_animationnode.md)(input\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_parameter](class_animationnode.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |

----

## Signals

**animation_node_removed**(object_id\: [int](class_int.md), node_name\: [String](class_string.md)) [🔗](class_animationnode.md)

Emitted by nodes that inherit from this class and that have an internal tree when one of their animation nodes removes. The animation nodes that emit this signal are [AnimationNodeBlendSpace1D](class_animationnodeblendspace1d.md), [AnimationNodeBlendSpace2D](class_animationnodeblendspace2d.md), [AnimationNodeStateMachine](class_animationnodestatemachine.md), and [AnimationNodeBlendTree](class_animationnodeblendtree.md).

----

**animation_node_renamed**(object_id\: [int](class_int.md), old_name\: [String](class_string.md), new_name\: [String](class_string.md)) [🔗](class_animationnode.md)

Emitted by nodes that inherit from this class and that have an internal tree when one of their animation node names changes. The animation nodes that emit this signal are [AnimationNodeBlendSpace1D](class_animationnodeblendspace1d.md), [AnimationNodeBlendSpace2D](class_animationnodeblendspace2d.md), [AnimationNodeStateMachine](class_animationnodestatemachine.md), and [AnimationNodeBlendTree](class_animationnodeblendtree.md).

----

**node_updated**(object_id\: [int](class_int.md)) [🔗](class_animationnode.md)

**Experimental:** This signal may be changed or removed in future versions.

Emitted by [AnimationNodeAnimation](class_animationnodeanimation.md) when its [AnimationNodeAnimation.animation](class_animationnodeanimation.md) resource is changed, or by [AnimationNodeBlendTree](class_animationnodeblendtree.md) when its connections change.

----

**tree_changed**() [🔗](class_animationnode.md)

Emitted by nodes that inherit from this class and that have an internal tree when one of their animation nodes changes. The animation nodes that emit this signal are [AnimationNodeBlendSpace1D](class_animationnodeblendspace1d.md), [AnimationNodeBlendSpace2D](class_animationnodeblendspace2d.md), [AnimationNodeStateMachine](class_animationnodestatemachine.md), [AnimationNodeBlendTree](class_animationnodeblendtree.md) and [AnimationNodeTransition](class_animationnodetransition.md).

----

## Enumerations

enum **FilterAction**: [🔗](class_animationnode.md)

[FilterAction](class_animationnode.md) **FILTER_IGNORE** = `0`

Do not use filtering.

[FilterAction](class_animationnode.md) **FILTER_PASS** = `1`

Paths matching the filter will be allowed to pass.

[FilterAction](class_animationnode.md) **FILTER_STOP** = `2`

Paths matching the filter will be discarded.

[FilterAction](class_animationnode.md) **FILTER_BLEND** = `3`

Paths matching the filter will be blended (by the blend value).

----

## Property Descriptions

[bool](class_bool.md) **filter_enabled** [🔗](class_animationnode.md)

- |void| **set_filter_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_filter_enabled**()

If `true`, filtering is enabled.

----

## Method Descriptions

[String](class_string.md) **_get_caption**() |virtual| |const| [🔗](class_animationnode.md)

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to override the text caption for this animation node.

----

[AnimationNode](class_animationnode.md) **_get_child_by_name**(name\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_animationnode.md)

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to return a child animation node by its `name`.

----

[Dictionary](class_dictionary.md) **_get_child_nodes**() |virtual| |const| [🔗](class_animationnode.md)

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to return all child animation nodes in order as a `name: node` dictionary.

----

[Variant](class_variant.md) **_get_parameter_default_value**(parameter\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_animationnode.md)

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to return the default value of a `parameter`. Parameters are custom local memory used for your animation nodes, given a resource can be reused in multiple trees.

----

[Array](class_array.md) **_get_parameter_list**() |virtual| |const| [🔗](class_animationnode.md)

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to return a list of the properties on this animation node. Parameters are custom local memory used for your animation nodes, given a resource can be reused in multiple trees. Format is similar to [Object.get_property_list()](class_object.md).

----

[bool](class_bool.md) **_has_filter**() |virtual| |const| [🔗](class_animationnode.md)

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to return whether the blend tree editor should display filter editing on this animation node.

----

[bool](class_bool.md) **_is_parameter_read_only**(parameter\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_animationnode.md)

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to return whether the `parameter` is read-only. Parameters are custom local memory used for your animation nodes, given a resource can be reused in multiple trees.

----

[float](class_float.md) **_process**(time\: [float](class_float.md), seek\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), test_only\: [bool](class_bool.md)) |virtual| [🔗](class_animationnode.md)

**Deprecated:** Currently this is mostly useless as there is a lack of many APIs to extend AnimationNode by GDScript. It is planned that a more flexible API using structures will be provided in the future.

When inheriting from [AnimationRootNode](class_animationrootnode.md), implement this virtual method to run some code when this animation node is processed. The `time` parameter is a relative delta, unless `seek` is `true`, in which case it is absolute.

Here, call the [blend_input()](class_animationnode.md), [blend_node()](class_animationnode.md) or [blend_animation()](class_animationnode.md) functions. You can also use [get_parameter()](class_animationnode.md) and [set_parameter()](class_animationnode.md) to modify local memory.

This function should return the delta.

----

[bool](class_bool.md) **add_input**(name\: [String](class_string.md)) [🔗](class_animationnode.md)

Adds an input to the animation node. This is only useful for animation nodes created for use in an [AnimationNodeBlendTree](class_animationnodeblendtree.md). If the addition fails, returns `false`.

----

|void| **blend_animation**(animation\: [StringName](class_stringname.md), time\: [float](class_float.md), delta\: [float](class_float.md), seeked\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), blend\: [float](class_float.md), looped_flag\: [LoopedFlag](class_animation.md) = 0) [🔗](class_animationnode.md)

Blends an animation by `blend` amount (name must be valid in the linked [AnimationPlayer](class_animationplayer.md)). A `time` and `delta` may be passed, as well as whether `seeked` happened.

A `looped_flag` is used by internal processing immediately after the loop.

----

[float](class_float.md) **blend_input**(input_index\: [int](class_int.md), time\: [float](class_float.md), seek\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), blend\: [float](class_float.md), filter\: [FilterAction](class_animationnode.md) = 0, sync\: [bool](class_bool.md) = true, test_only\: [bool](class_bool.md) = false) [🔗](class_animationnode.md)

Blends an input. This is only useful for animation nodes created for an [AnimationNodeBlendTree](class_animationnodeblendtree.md). The `time` parameter is a relative delta, unless `seek` is `true`, in which case it is absolute. A filter mode may be optionally passed.

----

[float](class_float.md) **blend_node**(name\: [StringName](class_stringname.md), node\: [AnimationNode](class_animationnode.md), time\: [float](class_float.md), seek\: [bool](class_bool.md), is_external_seeking\: [bool](class_bool.md), blend\: [float](class_float.md), filter\: [FilterAction](class_animationnode.md) = 0, sync\: [bool](class_bool.md) = true, test_only\: [bool](class_bool.md) = false) [🔗](class_animationnode.md)

Blend another animation node (in case this animation node contains child animation nodes). This function is only useful if you inherit from [AnimationRootNode](class_animationrootnode.md) instead, otherwise editors will not display your animation node for addition.

----

[int](class_int.md) **find_input**(name\: [String](class_string.md)) |const| [🔗](class_animationnode.md)

Returns the input index which corresponds to `name`. If not found, returns `-1`.

----

[int](class_int.md) **get_input_count**() |const| [🔗](class_animationnode.md)

Amount of inputs in this animation node, only useful for animation nodes that go into [AnimationNodeBlendTree](class_animationnodeblendtree.md).

----

[String](class_string.md) **get_input_name**(input\: [int](class_int.md)) |const| [🔗](class_animationnode.md)

Gets the name of an input by index.

----

[Variant](class_variant.md) **get_parameter**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationnode.md)

Gets the value of a parameter. Parameters are custom local memory used for your animation nodes, given a resource can be reused in multiple trees.

----

[int](class_int.md) **get_processing_animation_tree_instance_id**() |const| [🔗](class_animationnode.md)

Returns the object id of the [AnimationTree](class_animationtree.md) that owns this node.

**Note:** This method should only be called from within the [AnimationNodeExtension._process_animation_node()](class_animationnodeextension.md) method, and will return an invalid id otherwise.

----

[bool](class_bool.md) **is_path_filtered**(path\: [NodePath](class_nodepath.md)) |const| [🔗](class_animationnode.md)

Returns `true` if the given path is filtered.

----

[bool](class_bool.md) **is_process_testing**() |const| [🔗](class_animationnode.md)

Returns `true` if this animation node is being processed in test-only mode.

----

|void| **remove_input**(index\: [int](class_int.md)) [🔗](class_animationnode.md)

Removes an input, call this only when inactive.

----

|void| **set_filter_path**(path\: [NodePath](class_nodepath.md), enable\: [bool](class_bool.md)) [🔗](class_animationnode.md)

Adds or removes a path for the filter.

----

[bool](class_bool.md) **set_input_name**(input\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_animationnode.md)

Sets the name of the input at the given `input` index. If the setting fails, returns `false`.

----

|void| **set_parameter**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_animationnode.md)

Sets a custom parameter. These are used as local memory, because resources can be reused across the tree or scenes.
