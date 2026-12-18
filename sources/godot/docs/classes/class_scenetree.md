---
title: "SceneTree"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scenetree.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scenetree.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scenetree.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 294d93dab68736744e5f6f3a1c56d901af38e47c76c15956703e98b4ec17a227
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SceneTree

**Inherits:** [MainLoop](class_mainloop.md) **<** [Object](class_object.md)

Manages the game loop via a hierarchy of nodes.

## Description

As one of the most important classes, the **SceneTree** manages the hierarchy of nodes in a scene, as well as scenes themselves. Nodes can be added, fetched and removed. The whole scene tree (and thus the current scene) can be paused. Scenes can be loaded, switched and reloaded.

You can also use the **SceneTree** to organize your nodes into **groups**: every node can be added to as many groups as you want to create, e.g. an "enemy" group. You can then iterate these groups or even call methods and set properties on all the nodes belonging to any given group.

**SceneTree** is the default [MainLoop](class_mainloop.md) implementation used by the engine, and is thus in charge of the game loop.

## Tutorials

- [SceneTree](../tutorials/scripting/scene_tree.md)

- [Multiple resolutions](../tutorials/rendering/multiple_resolutions.md)

## Properties

| [bool](class_bool.md) | [auto_accept_quit](class_scenetree.md) | `true` |
| --- | --- | --- |
| [Node](class_node.md) | [current_scene](class_scenetree.md) |  |
| [bool](class_bool.md) | [debug_collisions_hint](class_scenetree.md) | `false` |
| [bool](class_bool.md) | [debug_navigation_hint](class_scenetree.md) | `false` |
| [bool](class_bool.md) | [debug_paths_hint](class_scenetree.md) | `false` |
| [Node](class_node.md) | [edited_scene_root](class_scenetree.md) |  |
| [bool](class_bool.md) | [multiplayer_poll](class_scenetree.md) | `true` |
| [bool](class_bool.md) | [paused](class_scenetree.md) | `false` |
| [bool](class_bool.md) | [physics_interpolation](class_scenetree.md) | `false` |
| [bool](class_bool.md) | [quit_on_go_back](class_scenetree.md) | `true` |
| [Window](class_window.md) | [root](class_scenetree.md) |  |

## Methods

| \|void\| | [call_group](class_scenetree.md)(group\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), ...) \|vararg\| |
| --- | --- |
| \|void\| | [call_group_flags](class_scenetree.md)(flags\: [int](class_int.md), group\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), ...) \|vararg\| |
| [Error](class_@globalscope.md) | [change_scene_to_file](class_scenetree.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [change_scene_to_node](class_scenetree.md)(node\: [Node](class_node.md)) |
| [Error](class_@globalscope.md) | [change_scene_to_packed](class_scenetree.md)(packed_scene\: [PackedScene](class_packedscene.md)) |
| [SceneTreeTimer](class_scenetreetimer.md) | [create_timer](class_scenetree.md)(time_sec\: [float](class_float.md), process_always\: [bool](class_bool.md) = true, process_in_physics\: [bool](class_bool.md) = false, ignore_time_scale\: [bool](class_bool.md) = false) |
| [Tween](class_tween.md) | [create_tween](class_scenetree.md)() |
| [Node](class_node.md) | [get_first_node_in_group](class_scenetree.md)(group\: [StringName](class_stringname.md)) |
| [int](class_int.md) | [get_frame](class_scenetree.md)() \|const\| |
| [MultiplayerAPI](class_multiplayerapi.md) | [get_multiplayer](class_scenetree.md)(for_path\: [NodePath](class_nodepath.md) = NodePath("")) \|const\| |
| [int](class_int.md) | [get_node_count](class_scenetree.md)() \|const\| |
| [int](class_int.md) | [get_node_count_in_group](class_scenetree.md)(group\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[Node](class_node.md)\] | [get_nodes_in_group](class_scenetree.md)(group\: [StringName](class_stringname.md)) |
| [Array](class_array.md)\[[Tween](class_tween.md)\] | [get_processed_tweens](class_scenetree.md)() |
| [bool](class_bool.md) | [has_group](class_scenetree.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_accessibility_enabled](class_scenetree.md)() \|const\| |
| [bool](class_bool.md) | [is_accessibility_supported](class_scenetree.md)() \|const\| |
| \|void\| | [notify_group](class_scenetree.md)(group\: [StringName](class_stringname.md), notification\: [int](class_int.md)) |
| \|void\| | [notify_group_flags](class_scenetree.md)(call_flags\: [int](class_int.md), group\: [StringName](class_stringname.md), notification\: [int](class_int.md)) |
| \|void\| | [queue_delete](class_scenetree.md)(obj\: [Object](class_object.md)) |
| \|void\| | [quit](class_scenetree.md)(exit_code\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [reload_current_scene](class_scenetree.md)() |
| \|void\| | [set_group](class_scenetree.md)(group\: [StringName](class_stringname.md), property\: [String](class_string.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_group_flags](class_scenetree.md)(call_flags\: [int](class_int.md), group\: [StringName](class_stringname.md), property\: [String](class_string.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_multiplayer](class_scenetree.md)(multiplayer\: [MultiplayerAPI](class_multiplayerapi.md), root_path\: [NodePath](class_nodepath.md) = NodePath("")) |
| \|void\| | [unload_current_scene](class_scenetree.md)() |

----

## Signals

**node_added**(node\: [Node](class_node.md)) [🔗](class_scenetree.md)

Emitted when the `node` enters this tree.

----

**node_configuration_warning_changed**(node\: [Node](class_node.md)) [🔗](class_scenetree.md)

Emitted when the `node`'s [Node.update_configuration_warnings()](class_node.md) is called. Only emitted in the editor.

----

**node_removed**(node\: [Node](class_node.md)) [🔗](class_scenetree.md)

Emitted when the `node` exits this tree.

----

**node_renamed**(node\: [Node](class_node.md)) [🔗](class_scenetree.md)

Emitted when the `node`'s [Node.name](class_node.md) is changed.

----

**physics_frame**() [🔗](class_scenetree.md)

Emitted immediately before [Node._physics_process()](class_node.md) is called on every node in this tree.

----

**process_frame**() [🔗](class_scenetree.md)

Emitted immediately before [Node._process()](class_node.md) is called on every node in this tree.

----

**scene_changed**() [🔗](class_scenetree.md)

Emitted after the new scene is added to scene tree and initialized. Can be used to reliably access [current_scene](class_scenetree.md) when changing scenes.

```
# This code should be inside an autoload.
get_tree().change_scene_to_file(other_scene_path)
await get_tree().scene_changed
print(get_tree().current_scene) # Prints the new scene.
```

----

**tree_changed**() [🔗](class_scenetree.md)

Emitted any time the tree's hierarchy changes (nodes being moved, renamed, etc.).

----

**tree_process_mode_changed**() [🔗](class_scenetree.md)

Emitted when the [Node.process_mode](class_node.md) of any node inside the tree is changed. Only emitted in the editor, to update the visibility of disabled nodes.

----

## Enumerations

enum **GroupCallFlags**: [🔗](class_scenetree.md)

[GroupCallFlags](class_scenetree.md) **GROUP_CALL_DEFAULT** = `0`

Call nodes within a group with no special behavior (default).

[GroupCallFlags](class_scenetree.md) **GROUP_CALL_REVERSE** = `1`

Call nodes within a group in reverse tree hierarchy order (all nested children are called before their respective parent nodes).

[GroupCallFlags](class_scenetree.md) **GROUP_CALL_DEFERRED** = `2`

Call nodes within a group at the end of the current frame (can be either process or physics frame), similar to [Object.call_deferred()](class_object.md).

[GroupCallFlags](class_scenetree.md) **GROUP_CALL_UNIQUE** = `4`

Call nodes within a group only once, even if the call is executed many times in the same frame. Must be combined with [GROUP_CALL_DEFERRED](class_scenetree.md) to work.

**Note:** Different arguments are not taken into account. Therefore, when the same call is executed with different arguments, only the first call will be performed.

----

## Property Descriptions

[bool](class_bool.md) **auto_accept_quit** = `true` [🔗](class_scenetree.md)

- |void| **set_auto_accept_quit**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_auto_accept_quit**()

If `true`, the application automatically accepts quitting requests.

For mobile platforms, see [quit_on_go_back](class_scenetree.md).

----

[Node](class_node.md) **current_scene** [🔗](class_scenetree.md)

- |void| **set_current_scene**(value\: [Node](class_node.md))
- [Node](class_node.md) **get_current_scene**()

The root node of the currently loaded main scene, usually as a direct child of [root](class_scenetree.md). See also [change_scene_to_file()](class_scenetree.md), [change_scene_to_packed()](class_scenetree.md), and [reload_current_scene()](class_scenetree.md).

**Warning:** Setting this property directly may not work as expected, as it does *not* add or remove any nodes from this tree.

----

[bool](class_bool.md) **debug_collisions_hint** = `false` [🔗](class_scenetree.md)

- |void| **set_debug_collisions_hint**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_debugging_collisions_hint**()

If `true`, collision shapes will be visible when running the game from the editor for debugging purposes.

----

[bool](class_bool.md) **debug_navigation_hint** = `false` [🔗](class_scenetree.md)

- |void| **set_debug_navigation_hint**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_debugging_navigation_hint**()

If `true`, navigation polygons will be visible when running the game from the editor for debugging purposes.

**Note:** This property is not designed to be changed at run-time. Changing the value of [debug_navigation_hint](class_scenetree.md) while the project is running will not have the desired effect.

----

[bool](class_bool.md) **debug_paths_hint** = `false` [🔗](class_scenetree.md)

- |void| **set_debug_paths_hint**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_debugging_paths_hint**()

If `true`, curves from [Path2D](class_path2d.md) and [Path3D](class_path3d.md) nodes will be visible when running the game from the editor for debugging purposes.

**Note:** This property is not designed to be changed at run-time. Changing the value of [debug_paths_hint](class_scenetree.md) while the project is running will not have the desired effect.

----

[Node](class_node.md) **edited_scene_root** [🔗](class_scenetree.md)

- |void| **set_edited_scene_root**(value\: [Node](class_node.md))
- [Node](class_node.md) **get_edited_scene_root**()

The root of the scene currently being edited in the editor. This is usually a direct child of [root](class_scenetree.md).

**Note:** This property does nothing in release builds.

----

[bool](class_bool.md) **multiplayer_poll** = `true` [🔗](class_scenetree.md)

- |void| **set_multiplayer_poll_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_multiplayer_poll_enabled**()

If `true` (default value), enables automatic polling of the [MultiplayerAPI](class_multiplayerapi.md) for this SceneTree during [process_frame](class_scenetree.md).

If `false`, you need to manually call [MultiplayerAPI.poll()](class_multiplayerapi.md) to process network packets and deliver RPCs. This allows running RPCs in a different loop (e.g. physics, thread, specific time step) and for manual [Mutex](class_mutex.md) protection when accessing the [MultiplayerAPI](class_multiplayerapi.md) from threads.

----

[bool](class_bool.md) **paused** = `false` [🔗](class_scenetree.md)

- |void| **set_pause**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_paused**()

If `true`, the scene tree is considered paused. This causes the following behavior:

- 2D and 3D physics will be stopped, as well as collision detection and related signals.

- Depending on each node's [Node.process_mode](class_node.md), their [Node._process()](class_node.md), [Node._physics_process()](class_node.md) and [Node._input()](class_node.md) callback methods may not called anymore.

----

[bool](class_bool.md) **physics_interpolation** = `false` [🔗](class_scenetree.md)

- |void| **set_physics_interpolation_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_physics_interpolation_enabled**()

If `true`, the renderer will interpolate the transforms of objects (both physics and non-physics) between the last two transforms, so that smooth motion is seen even when physics ticks do not coincide with rendered frames.

The default value of this property is controlled by [ProjectSettings.physics/common/physics_interpolation](class_projectsettings.md).

**Note:** Although this is a global setting, finer control of individual branches of the **SceneTree** is possible using [Node.physics_interpolation_mode](class_node.md).

----

[bool](class_bool.md) **quit_on_go_back** = `true` [🔗](class_scenetree.md)

- |void| **set_quit_on_go_back**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_quit_on_go_back**()

If `true`, the application quits automatically when navigating back (e.g. using the system "Back" button on Android).

To handle 'Go Back' button when this option is disabled, use [DisplayServer.WINDOW_EVENT_GO_BACK_REQUEST](class_displayserver.md).

----

[Window](class_window.md) **root** [🔗](class_scenetree.md)

- [Window](class_window.md) **get_root**()

The tree's root [Window](class_window.md). This is top-most [Node](class_node.md) of the scene tree, and is always present. An absolute [NodePath](class_nodepath.md) always starts from this node. Children of the root node may include the loaded [current_scene](class_scenetree.md), as well as any [AutoLoad](../tutorials/scripting/singletons_autoload.md) configured in the Project Settings.

**Warning:** Do not delete this node. This will result in unstable behavior, followed by a crash.

----

## Method Descriptions

|void| **call_group**(group\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_scenetree.md)

Calls `method` on each node inside this tree added to the given `group`. You can pass arguments to `method` by specifying them at the end of this method call. Nodes that cannot call `method` (either because the method doesn't exist or the arguments do not match) are ignored. See also [set_group()](class_scenetree.md) and [notify_group()](class_scenetree.md).

**Note:** This method acts immediately on all selected nodes at once, which may cause stuttering in some performance-intensive situations.

**Note:** In C#, `method` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `MethodName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

|void| **call_group_flags**(flags\: [int](class_int.md), group\: [StringName](class_stringname.md), method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_scenetree.md)

Calls the given `method` on each node inside this tree added to the given `group`. Use `flags` to customize this method's behavior (see [GroupCallFlags](class_scenetree.md)). Additional arguments for `method` can be passed at the end of this method. Nodes that cannot call `method` (either because the method doesn't exist or the arguments do not match) are ignored.

```
# Calls "hide" to all nodes of the "enemies" group, at the end of the frame and in reverse tree order.
get_tree().call_group_flags(
        SceneTree.GROUP_CALL_DEFERRED | SceneTree.GROUP_CALL_REVERSE,
        "enemies", "hide")
```

**Note:** In C#, `method` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `MethodName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[Error](class_@globalscope.md) **change_scene_to_file**(path\: [String](class_string.md)) [🔗](class_scenetree.md)

Changes the running scene to the one at the given `path`, after loading it into a [PackedScene](class_packedscene.md) and creating a new instance.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, [@GlobalScope.ERR_CANT_OPEN](class_@globalscope.md) if the `path` cannot be loaded into a [PackedScene](class_packedscene.md), or [@GlobalScope.ERR_CANT_CREATE](class_@globalscope.md) if that scene cannot be instantiated.

**Note:** See [change_scene_to_node()](class_scenetree.md) for details on the order of operations.

----

[Error](class_@globalscope.md) **change_scene_to_node**(node\: [Node](class_node.md)) [🔗](class_scenetree.md)

Changes the running scene to the provided [Node](class_node.md). Useful when you want to set up the new scene before changing.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the `node` is `null`, or [@GlobalScope.ERR_UNCONFIGURED](class_@globalscope.md) if the `node` is already inside the scene tree.

**Note:** Operations happen in the following order when [change_scene_to_node()](class_scenetree.md) is called:

1. The current scene node is immediately removed from the tree. From that point, [Node.get_tree()](class_node.md) called on the current (outgoing) scene will return `null`. [current_scene](class_scenetree.md) will be `null` too, because the new scene is not available yet.

2. At the end of the frame, the formerly current scene, already removed from the tree, will be deleted (freed from memory) and then the new scene node will be added to the tree. [Node.get_tree()](class_node.md) and [current_scene](class_scenetree.md) will be back to working as usual.

This ensures that both scenes aren't running at the same time, while still freeing the previous scene in a safe way similar to [Node.queue_free()](class_node.md).

If you want to reliably access the new scene, await the [scene_changed](class_scenetree.md) signal.

**Warning:** After using this method, the **SceneTree** will take ownership of the node and will free it automatically when changing scene again. Any references you had to that node will become invalid.

----

[Error](class_@globalscope.md) **change_scene_to_packed**(packed_scene\: [PackedScene](class_packedscene.md)) [🔗](class_scenetree.md)

Changes the running scene to a new instance of the given [PackedScene](class_packedscene.md) (which must be valid).

Returns [@GlobalScope.OK](class_@globalscope.md) on success, [@GlobalScope.ERR_CANT_CREATE](class_@globalscope.md) if the scene cannot be instantiated, or [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the scene is invalid.

**Note:** See [change_scene_to_node()](class_scenetree.md) for details on the order of operations.

----

[SceneTreeTimer](class_scenetreetimer.md) **create_timer**(time_sec\: [float](class_float.md), process_always\: [bool](class_bool.md) = true, process_in_physics\: [bool](class_bool.md) = false, ignore_time_scale\: [bool](class_bool.md) = false) [🔗](class_scenetree.md)

Returns a new [SceneTreeTimer](class_scenetreetimer.md). After `time_sec` in seconds have passed, the timer will emit [SceneTreeTimer.timeout](class_scenetreetimer.md) and will be automatically freed.

If `process_always` is `false`, the timer will be paused when setting [paused](class_scenetree.md) to `true`.

If `process_in_physics` is `true`, the timer will update at the end of the physics frame, instead of the process frame.

If `ignore_time_scale` is `true`, the timer will ignore [Engine.time_scale](class_engine.md) and update with the real, elapsed time.

This method is commonly used to create a one-shot delay timer, as in the following example:

```gdscript
func some_function():
    print("start")
    await get_tree().create_timer(1.0).timeout
    print("end")
```

```csharp
public async Task SomeFunction()
{
    GD.Print("start");
    await ToSignal(GetTree().CreateTimer(1.0f), SceneTreeTimer.SignalName.Timeout);
    GD.Print("end");
}
```

**Note:** The timer is always updated *after* all of the nodes in the tree. A node's [Node._process()](class_node.md) method would be called before the timer updates (or [Node._physics_process()](class_node.md) if `process_in_physics` is set to `true`).

----

[Tween](class_tween.md) **create_tween**() [🔗](class_scenetree.md)

Creates and returns a new [Tween](class_tween.md) processed in this tree. The Tween will start automatically on the next process frame or physics frame (depending on its [TweenProcessMode](class_tween.md)).

**Note:** A [Tween](class_tween.md) created using this method is not bound to any [Node](class_node.md). It may keep working until there is nothing left to animate. If you want the [Tween](class_tween.md) to be automatically killed when the [Node](class_node.md) is freed, use [Node.create_tween()](class_node.md) or [Tween.bind_node()](class_tween.md).

----

[Node](class_node.md) **get_first_node_in_group**(group\: [StringName](class_stringname.md)) [🔗](class_scenetree.md)

Returns the first [Node](class_node.md) found inside the tree, that has been added to the given `group`, in scene hierarchy order. Returns `null` if no match is found. See also [get_nodes_in_group()](class_scenetree.md).

----

[int](class_int.md) **get_frame**() |const| [🔗](class_scenetree.md)

Returns how many physics process steps have been processed, since the application started. This is *not* a measurement of elapsed time. See also [physics_frame](class_scenetree.md). For the number of frames rendered, see [Engine.get_process_frames()](class_engine.md).

----

[MultiplayerAPI](class_multiplayerapi.md) **get_multiplayer**(for_path\: [NodePath](class_nodepath.md) = NodePath("")) |const| [🔗](class_scenetree.md)

Searches for the [MultiplayerAPI](class_multiplayerapi.md) configured for the given path, if one does not exist it searches the parent paths until one is found. If the path is empty, or none is found, the default one is returned. See [set_multiplayer()](class_scenetree.md).

----

[int](class_int.md) **get_node_count**() |const| [🔗](class_scenetree.md)

Returns the number of nodes inside this tree.

----

[int](class_int.md) **get_node_count_in_group**(group\: [StringName](class_stringname.md)) |const| [🔗](class_scenetree.md)

Returns the number of nodes assigned to the given group.

----

[Array](class_array.md)\[[Node](class_node.md)\] **get_nodes_in_group**(group\: [StringName](class_stringname.md)) [🔗](class_scenetree.md)

Returns an [Array](class_array.md) containing all nodes inside this tree, that have been added to the given `group`, in scene hierarchy order.

----

[Array](class_array.md)\[[Tween](class_tween.md)\] **get_processed_tweens**() [🔗](class_scenetree.md)

Returns an [Array](class_array.md) of currently existing [Tween](class_tween.md)s in the tree, including paused tweens.

----

[bool](class_bool.md) **has_group**(name\: [StringName](class_stringname.md)) |const| [🔗](class_scenetree.md)

Returns `true` if a node added to the given group `name` exists in the tree.

----

[bool](class_bool.md) **is_accessibility_enabled**() |const| [🔗](class_scenetree.md)

Returns `true` if accessibility features are enabled, and accessibility information updates are actively processed.

----

[bool](class_bool.md) **is_accessibility_supported**() |const| [🔗](class_scenetree.md)

Returns `true` if accessibility features are supported by the OS and enabled in project settings.

----

|void| **notify_group**(group\: [StringName](class_stringname.md), notification\: [int](class_int.md)) [🔗](class_scenetree.md)

Calls [Object.notification()](class_object.md) with the given `notification` to all nodes inside this tree added to the `group`. See also [Godot notifications](../tutorials/best_practices/godot_notifications.md) and [call_group()](class_scenetree.md) and [set_group()](class_scenetree.md).

**Note:** This method acts immediately on all selected nodes at once, which may cause stuttering in some performance-intensive situations.

----

|void| **notify_group_flags**(call_flags\: [int](class_int.md), group\: [StringName](class_stringname.md), notification\: [int](class_int.md)) [🔗](class_scenetree.md)

Calls [Object.notification()](class_object.md) with the given `notification` to all nodes inside this tree added to the `group`. Use `call_flags` to customize this method's behavior (see [GroupCallFlags](class_scenetree.md)).

----

|void| **queue_delete**(obj\: [Object](class_object.md)) [🔗](class_scenetree.md)

Queues the given `obj` to be deleted, calling its [Object.free()](class_object.md) at the end of the current frame. This method is similar to [Node.queue_free()](class_node.md).

----

|void| **quit**(exit_code\: [int](class_int.md) = 0) [🔗](class_scenetree.md)

Quits the application at the end of the current iteration, with the given `exit_code`.

By convention, an exit code of `0` indicates success, whereas any other exit code indicates an error. For portability reasons, it should be between `0` and `125` (inclusive).

**Note:** On iOS this method doesn't work. Instead, as recommended by the [iOS Human Interface Guidelines](https://developer.apple.com/library/archive/qa/qa1561/_index.html), the user is expected to close apps via the Home button.

----

[Error](class_@globalscope.md) **reload_current_scene**() [🔗](class_scenetree.md)

Reloads the currently active scene, replacing [current_scene](class_scenetree.md) with a new instance of its original [PackedScene](class_packedscene.md).

Returns [@GlobalScope.OK](class_@globalscope.md) on success, [@GlobalScope.ERR_UNCONFIGURED](class_@globalscope.md) if no [current_scene](class_scenetree.md) is defined, [@GlobalScope.ERR_CANT_OPEN](class_@globalscope.md) if [current_scene](class_scenetree.md) cannot be loaded into a [PackedScene](class_packedscene.md), or [@GlobalScope.ERR_CANT_CREATE](class_@globalscope.md) if the scene cannot be instantiated.

----

|void| **set_group**(group\: [StringName](class_stringname.md), property\: [String](class_string.md), value\: [Variant](class_variant.md)) [🔗](class_scenetree.md)

Sets the given `property` to `value` on all nodes inside this tree added to the given `group`. Nodes that do not have the `property` are ignored. See also [call_group()](class_scenetree.md) and [notify_group()](class_scenetree.md).

**Note:** This method acts immediately on all selected nodes at once, which may cause stuttering in some performance-intensive situations.

**Note:** In C#, `property` must be in snake_case when referring to built-in Godot properties. Prefer using the names exposed in the `PropertyName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

|void| **set_group_flags**(call_flags\: [int](class_int.md), group\: [StringName](class_stringname.md), property\: [String](class_string.md), value\: [Variant](class_variant.md)) [🔗](class_scenetree.md)

Sets the given `property` to `value` on all nodes inside this tree added to the given `group`. Nodes that do not have the `property` are ignored. Use `call_flags` to customize this method's behavior (see [GroupCallFlags](class_scenetree.md)).

**Note:** In C#, `property` must be in snake_case when referring to built-in Godot properties. Prefer using the names exposed in the `PropertyName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

|void| **set_multiplayer**(multiplayer\: [MultiplayerAPI](class_multiplayerapi.md), root_path\: [NodePath](class_nodepath.md) = NodePath("")) [🔗](class_scenetree.md)

Sets a custom [MultiplayerAPI](class_multiplayerapi.md) with the given `root_path` (controlling also the relative subpaths), or override the default one if `root_path` is empty.

**Note:** No [MultiplayerAPI](class_multiplayerapi.md) must be configured for the subpath containing `root_path`, nested custom multiplayers are not allowed. I.e. if one is configured for `"/root/Foo"` setting one for `"/root/Foo/Bar"` will cause an error.

**Note:** [set_multiplayer()](class_scenetree.md) should be called *before* the child nodes are ready at the given `root_path`. If multiplayer nodes like [MultiplayerSpawner](class_multiplayerspawner.md) or [MultiplayerSynchronizer](class_multiplayersynchronizer.md) are added to the tree before the custom multiplayer API is set, they will not work.

----

|void| **unload_current_scene**() [🔗](class_scenetree.md)

If a current scene is loaded, calling this method will unload it.
