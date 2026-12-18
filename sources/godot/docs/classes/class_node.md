---
title: "Node"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_node.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_node.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_node.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1938ce03ea277b71737dcd9d6391803ec85dd175e6b8d91cb64659ea92e11c7d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Node

**Inherits:** [Object](class_object.md)

**Inherited By:** [AnimationMixer](class_animationmixer.md), [AudioStreamPlayer](class_audiostreamplayer.md), [CanvasItem](class_canvasitem.md), [CanvasLayer](class_canvaslayer.md), [EditorFileSystem](class_editorfilesystem.md), [EditorPlugin](class_editorplugin.md), [EditorResourcePreview](class_editorresourcepreview.md), [HTTPRequest](class_httprequest.md), [InstancePlaceholder](class_instanceplaceholder.md), [MissingNode](class_missingnode.md), [MultiplayerSpawner](class_multiplayerspawner.md), [MultiplayerSynchronizer](class_multiplayersynchronizer.md), [NavigationAgent2D](class_navigationagent2d.md), [NavigationAgent3D](class_navigationagent3d.md), [Node3D](class_node3d.md), [ResourcePreloader](class_resourcepreloader.md), [ShaderGlobalsOverride](class_shaderglobalsoverride.md), [StatusIndicator](class_statusindicator.md), [Timer](class_timer.md), [Viewport](class_viewport.md), [WorldEnvironment](class_worldenvironment.md)

Base class for all scene objects.

## Description

Nodes are Godot's building blocks. They can be assigned as the child of another node, resulting in a tree arrangement. A given node can contain any number of nodes as children with the requirement that all siblings (direct children of a node) should have unique names.

A tree of nodes is called a *scene*. Scenes can be saved to the disk and then instantiated into other scenes. This allows for very high flexibility in the architecture and data model of Godot projects.

**Scene tree:** The [SceneTree](class_scenetree.md) contains the active tree of nodes. When a node is added to the scene tree, it receives the [NOTIFICATION_ENTER_TREE](class_node.md) notification and its [_enter_tree()](class_node.md) callback is triggered. Child nodes are always added *after* their parent node, i.e. the [_enter_tree()](class_node.md) callback of a parent node will be triggered before its child's.

Once all nodes have been added in the scene tree, they receive the [NOTIFICATION_READY](class_node.md) notification and their respective [_ready()](class_node.md) callbacks are triggered. For groups of nodes, the [_ready()](class_node.md) callback is called in reverse order, starting with the children and moving up to the parent nodes.

This means that when adding a node to the scene tree, the following order will be used for the callbacks: [_enter_tree()](class_node.md) of the parent, [_enter_tree()](class_node.md) of the children, [_ready()](class_node.md) of the children and finally [_ready()](class_node.md) of the parent (recursively for the entire scene tree).

**Processing:** Nodes can override the "process" state, so that they receive a callback on each frame requesting them to process (do something). Normal processing (callback [_process()](class_node.md), toggled with [set_process()](class_node.md)) happens as fast as possible and is dependent on the frame rate, so the processing time *delta* (in seconds) is passed as an argument. Physics processing (callback [_physics_process()](class_node.md), toggled with [set_physics_process()](class_node.md)) happens a fixed number of times per second (60 by default) and is useful for code related to the physics engine.

Nodes can also process input events. When present, the [_input()](class_node.md) function will be called for each input that the program receives. In many cases, this can be overkill (unless used for simple projects), and the [_unhandled_input()](class_node.md) function might be preferred; it is called when the input event was not handled by anyone else (typically, GUI [Control](class_control.md) nodes), ensuring that the node only receives the events that were meant for it.

To keep track of the scene hierarchy (especially when instantiating scenes into other scenes), an "owner" can be set for the node with the [owner](class_node.md) property. This keeps track of who instantiated what. This is mostly useful when writing editors and tools, though.

Finally, when a node is freed with [Object.free()](class_object.md) or [queue_free()](class_node.md), it will also free all its children.

**Groups:** Nodes can be added to as many groups as you want to be easy to manage, you could create groups like "enemies" or "collectables" for example, depending on your game. See [add_to_group()](class_node.md), [is_in_group()](class_node.md) and [remove_from_group()](class_node.md). You can then retrieve all nodes in these groups, iterate them and even call methods on groups via the methods on [SceneTree](class_scenetree.md).

**Networking with nodes:** After connecting to a server (or making one, see [ENetMultiplayerPeer](class_enetmultiplayerpeer.md)), it is possible to use the built-in RPC (remote procedure call) system to communicate over the network. By calling [rpc()](class_node.md) with a method name, it will be called locally and in all connected peers (peers = clients and the server that accepts connections). To identify which node receives the RPC call, Godot will use its [NodePath](class_nodepath.md) (make sure node names are the same on all peers). Also, take a look at the high-level networking tutorial and corresponding demos.

**Note:** The `script` property is part of the [Object](class_object.md) class, not **Node**. It isn't exposed like most properties but does have a setter and getter (see [Object.set_script()](class_object.md) and [Object.get_script()](class_object.md)).

## Tutorials

- [Nodes and scenes](../getting_started/step_by_step/nodes_and_scenes.md)

- [All Demos](https://github.com/godotengine/godot-demo-projects/)

## Properties

| [AutoTranslateMode](class_node.md) | [auto_translate_mode](class_node.md) | `0` |
| --- | --- | --- |
| [String](class_string.md) | [editor_description](class_node.md) | `""` |
| [MultiplayerAPI](class_multiplayerapi.md) | [multiplayer](class_node.md) |  |
| [StringName](class_stringname.md) | [name](class_node.md) |  |
| [Node](class_node.md) | [owner](class_node.md) |  |
| [PhysicsInterpolationMode](class_node.md) | [physics_interpolation_mode](class_node.md) | `0` |
| [ProcessMode](class_node.md) | [process_mode](class_node.md) | `0` |
| [int](class_int.md) | [process_physics_priority](class_node.md) | `0` |
| [int](class_int.md) | [process_priority](class_node.md) | `0` |
| [ProcessThreadGroup](class_node.md) | [process_thread_group](class_node.md) | `0` |
| [int](class_int.md) | [process_thread_group_order](class_node.md) |  |
| \|bitfield\|\[[ProcessThreadMessages](class_node.md)\] | [process_thread_messages](class_node.md) |  |
| [String](class_string.md) | [scene_file_path](class_node.md) |  |
| [bool](class_bool.md) | [unique_name_in_owner](class_node.md) | `false` |

## Methods

| \|void\| | [_enter_tree](class_node.md)() \|virtual\| |
| --- | --- |
| \|void\| | [_exit_tree](class_node.md)() \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_accessibility_configuration_warnings](class_node.md)() \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_configuration_warnings](class_node.md)() \|virtual\| \|const\| |
| [RID](class_rid.md) | [_get_focused_accessibility_element](class_node.md)() \|virtual\| \|const\| |
| \|void\| | [_input](class_node.md)(event\: [InputEvent](class_inputevent.md)) \|virtual\| |
| \|void\| | [_physics_process](class_node.md)(delta\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_process](class_node.md)(delta\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_ready](class_node.md)() \|virtual\| |
| \|void\| | [_shortcut_input](class_node.md)(event\: [InputEvent](class_inputevent.md)) \|virtual\| |
| \|void\| | [_unhandled_input](class_node.md)(event\: [InputEvent](class_inputevent.md)) \|virtual\| |
| \|void\| | [_unhandled_key_input](class_node.md)(event\: [InputEvent](class_inputevent.md)) \|virtual\| |
| \|void\| | [add_child](class_node.md)(node\: [Node](class_node.md), force_readable_name\: [bool](class_bool.md) = false, internal\: [InternalMode](class_node.md) = 0) |
| \|void\| | [add_sibling](class_node.md)(sibling\: [Node](class_node.md), force_readable_name\: [bool](class_bool.md) = false) |
| \|void\| | [add_to_group](class_node.md)(group\: [StringName](class_stringname.md), persistent\: [bool](class_bool.md) = false) |
| [String](class_string.md) | [atr](class_node.md)(message\: [String](class_string.md), context\: [StringName](class_stringname.md) = "") \|const\| |
| [String](class_string.md) | [atr_n](class_node.md)(message\: [String](class_string.md), plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = "") \|const\| |
| [Variant](class_variant.md) | [call_deferred_thread_group](class_node.md)(method\: [StringName](class_stringname.md), ...) \|vararg\| |
| [Variant](class_variant.md) | [call_thread_safe](class_node.md)(method\: [StringName](class_stringname.md), ...) \|vararg\| |
| [bool](class_bool.md) | [can_auto_translate](class_node.md)() \|const\| |
| [bool](class_bool.md) | [can_process](class_node.md)() \|const\| |
| [Tween](class_tween.md) | [create_tween](class_node.md)() |
| [Node](class_node.md) | [duplicate](class_node.md)(flags\: [int](class_int.md) = 15) \|const\| |
| [Node](class_node.md) | [find_child](class_node.md)(pattern\: [String](class_string.md), recursive\: [bool](class_bool.md) = true, owned\: [bool](class_bool.md) = true) \|const\| |
| [Array](class_array.md)\[[Node](class_node.md)\] | [find_children](class_node.md)(pattern\: [String](class_string.md), type\: [String](class_string.md) = "", recursive\: [bool](class_bool.md) = true, owned\: [bool](class_bool.md) = true) \|const\| |
| [Node](class_node.md) | [find_parent](class_node.md)(pattern\: [String](class_string.md)) \|const\| |
| [RID](class_rid.md) | [get_accessibility_element](class_node.md)() \|const\| |
| [Node](class_node.md) | [get_child](class_node.md)(idx\: [int](class_int.md), include_internal\: [bool](class_bool.md) = false) \|const\| |
| [int](class_int.md) | [get_child_count](class_node.md)(include_internal\: [bool](class_bool.md) = false) \|const\| |
| [Array](class_array.md)\[[Node](class_node.md)\] | [get_children](class_node.md)(include_internal\: [bool](class_bool.md) = false) \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_groups](class_node.md)() \|const\| |
| [int](class_int.md) | [get_index](class_node.md)(include_internal\: [bool](class_bool.md) = false) \|const\| |
| [Window](class_window.md) | [get_last_exclusive_window](class_node.md)() \|const\| |
| [int](class_int.md) | [get_multiplayer_authority](class_node.md)() \|const\| |
| [Node](class_node.md) | [get_node](class_node.md)(path\: [NodePath](class_nodepath.md)) \|const\| |
| [Array](class_array.md) | [get_node_and_resource](class_node.md)(path\: [NodePath](class_nodepath.md)) |
| [Node](class_node.md) | [get_node_or_null](class_node.md)(path\: [NodePath](class_nodepath.md)) \|const\| |
| [Variant](class_variant.md) | [get_node_rpc_config](class_node.md)() \|const\| |
| [Array](class_array.md)\[[int](class_int.md)\] | [get_orphan_node_ids](class_node.md)() \|static\| |
| [Node](class_node.md) | [get_parent](class_node.md)() \|const\| |
| [NodePath](class_nodepath.md) | [get_path](class_node.md)() \|const\| |
| [NodePath](class_nodepath.md) | [get_path_to](class_node.md)(node\: [Node](class_node.md), use_unique_path\: [bool](class_bool.md) = false) \|const\| |
| [float](class_float.md) | [get_physics_process_delta_time](class_node.md)() \|const\| |
| [float](class_float.md) | [get_process_delta_time](class_node.md)() \|const\| |
| [bool](class_bool.md) | [get_scene_instance_load_placeholder](class_node.md)() \|const\| |
| [SceneTree](class_scenetree.md) | [get_tree](class_node.md)() \|const\| |
| [String](class_string.md) | [get_tree_string](class_node.md)() |
| [String](class_string.md) | [get_tree_string_pretty](class_node.md)() |
| [Viewport](class_viewport.md) | [get_viewport](class_node.md)() \|const\| |
| [Window](class_window.md) | [get_window](class_node.md)() \|const\| |
| [bool](class_bool.md) | [has_node](class_node.md)(path\: [NodePath](class_nodepath.md)) \|const\| |
| [bool](class_bool.md) | [has_node_and_resource](class_node.md)(path\: [NodePath](class_nodepath.md)) \|const\| |
| [bool](class_bool.md) | [is_ancestor_of](class_node.md)(node\: [Node](class_node.md)) \|const\| |
| [bool](class_bool.md) | [is_displayed_folded](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_editable_instance](class_node.md)(node\: [Node](class_node.md)) \|const\| |
| [bool](class_bool.md) | [is_greater_than](class_node.md)(node\: [Node](class_node.md)) \|const\| |
| [bool](class_bool.md) | [is_in_group](class_node.md)(group\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_inside_tree](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_multiplayer_authority](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_node_ready](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_part_of_edited_scene](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_physics_interpolated](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_physics_interpolated_and_enabled](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_physics_processing](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_physics_processing_internal](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_processing](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_processing_input](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_processing_internal](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_processing_shortcut_input](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_processing_unhandled_input](class_node.md)() \|const\| |
| [bool](class_bool.md) | [is_processing_unhandled_key_input](class_node.md)() \|const\| |
| \|void\| | [move_child](class_node.md)(child_node\: [Node](class_node.md), to_index\: [int](class_int.md)) |
| \|void\| | [notify_deferred_thread_group](class_node.md)(what\: [int](class_int.md)) |
| \|void\| | [notify_thread_safe](class_node.md)(what\: [int](class_int.md)) |
| \|void\| | [print_orphan_nodes](class_node.md)() \|static\| |
| \|void\| | [print_tree](class_node.md)() |
| \|void\| | [print_tree_pretty](class_node.md)() |
| \|void\| | [propagate_call](class_node.md)(method\: [StringName](class_stringname.md), args\: [Array](class_array.md) = [], parent_first\: [bool](class_bool.md) = false) |
| \|void\| | [propagate_notification](class_node.md)(what\: [int](class_int.md)) |
| \|void\| | [queue_accessibility_update](class_node.md)() |
| \|void\| | [queue_free](class_node.md)() |
| \|void\| | [remove_child](class_node.md)(node\: [Node](class_node.md)) |
| \|void\| | [remove_from_group](class_node.md)(group\: [StringName](class_stringname.md)) |
| \|void\| | [reparent](class_node.md)(new_parent\: [Node](class_node.md), keep_global_transform\: [bool](class_bool.md) = true) |
| \|void\| | [replace_by](class_node.md)(node\: [Node](class_node.md), keep_groups\: [bool](class_bool.md) = false) |
| \|void\| | [request_ready](class_node.md)() |
| \|void\| | [reset_physics_interpolation](class_node.md)() |
| [Error](class_@globalscope.md) | [rpc](class_node.md)(method\: [StringName](class_stringname.md), ...) \|vararg\| |
| \|void\| | [rpc_config](class_node.md)(method\: [StringName](class_stringname.md), config\: [Variant](class_variant.md)) |
| [Error](class_@globalscope.md) | [rpc_id](class_node.md)(peer_id\: [int](class_int.md), method\: [StringName](class_stringname.md), ...) \|vararg\| |
| \|void\| | [set_deferred_thread_group](class_node.md)(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_display_folded](class_node.md)(fold\: [bool](class_bool.md)) |
| \|void\| | [set_editable_instance](class_node.md)(node\: [Node](class_node.md), is_editable\: [bool](class_bool.md)) |
| \|void\| | [set_multiplayer_authority](class_node.md)(id\: [int](class_int.md), recursive\: [bool](class_bool.md) = true) |
| \|void\| | [set_physics_process](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_physics_process_internal](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_process](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_process_input](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_process_internal](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_process_shortcut_input](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_process_unhandled_input](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_process_unhandled_key_input](class_node.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_scene_instance_load_placeholder](class_node.md)(load_placeholder\: [bool](class_bool.md)) |
| \|void\| | [set_thread_safe](class_node.md)(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_translation_domain_inherited](class_node.md)() |
| \|void\| | [update_configuration_warnings](class_node.md)() |

----

## Signals

**child_entered_tree**(node\: [Node](class_node.md)) [🔗](class_node.md)

Emitted when the child `node` enters the [SceneTree](class_scenetree.md), usually because this node entered the tree (see [tree_entered](class_node.md)), or [add_child()](class_node.md) has been called.

This signal is emitted *after* the child node's own [NOTIFICATION_ENTER_TREE](class_node.md) and [tree_entered](class_node.md).

----

**child_exiting_tree**(node\: [Node](class_node.md)) [🔗](class_node.md)

Emitted when the child `node` is about to exit the [SceneTree](class_scenetree.md), usually because this node is exiting the tree (see [tree_exiting](class_node.md)), or because the child `node` is being removed or freed.

When this signal is received, the child `node` is still accessible inside the tree. This signal is emitted *after* the child node's own [tree_exiting](class_node.md) and [NOTIFICATION_EXIT_TREE](class_node.md).

----

**child_order_changed**() [🔗](class_node.md)

Emitted when the list of children is changed. This happens when child nodes are added, moved or removed.

----

**editor_description_changed**(node\: [Node](class_node.md)) [🔗](class_node.md)

Emitted when the node's editor description field changed.

----

**editor_state_changed**() [🔗](class_node.md)

Emitted when an attribute of the node that is relevant to the editor is changed. Only emitted in the editor.

----

**ready**() [🔗](class_node.md)

Emitted when the node is considered ready, after [_ready()](class_node.md) is called.

----

**renamed**() [🔗](class_node.md)

Emitted when the node's [name](class_node.md) is changed, if the node is inside the tree.

----

**replacing_by**(node\: [Node](class_node.md)) [🔗](class_node.md)

Emitted when this node is being replaced by the `node`, see [replace_by()](class_node.md).

This signal is emitted *after* `node` has been added as a child of the original parent node, but *before* all original child nodes have been reparented to `node`.

----

**tree_entered**() [🔗](class_node.md)

Emitted when the node enters the tree.

This signal is emitted *after* the related [NOTIFICATION_ENTER_TREE](class_node.md) notification.

----

**tree_exited**() [🔗](class_node.md)

Emitted after the node exits the tree and is no longer active.

This signal is emitted *after* the related [NOTIFICATION_EXIT_TREE](class_node.md) notification.

----

**tree_exiting**() [🔗](class_node.md)

Emitted when the node is just about to exit the tree. The node is still valid. As such, this is the right place for de-initialization (or a "destructor", if you will).

This signal is emitted *after* the node's [_exit_tree()](class_node.md), and *before* the related [NOTIFICATION_EXIT_TREE](class_node.md).

----

## Enumerations

enum **ProcessMode**: [🔗](class_node.md)

[ProcessMode](class_node.md) **PROCESS_MODE_INHERIT** = `0`

Inherits [process_mode](class_node.md) from the node's parent. This is the default for any newly created node.

[ProcessMode](class_node.md) **PROCESS_MODE_PAUSABLE** = `1`

Processes when [SceneTree.paused](class_scenetree.md) is `false`. This is the inverse of [PROCESS_MODE_WHEN_PAUSED](class_node.md), and the default for the root node.

[ProcessMode](class_node.md) **PROCESS_MODE_WHEN_PAUSED** = `2`

Processes **only** when [SceneTree.paused](class_scenetree.md) is `true`. This is the inverse of [PROCESS_MODE_PAUSABLE](class_node.md).

[ProcessMode](class_node.md) **PROCESS_MODE_ALWAYS** = `3`

Always processes. Keeps processing, ignoring [SceneTree.paused](class_scenetree.md). This is the inverse of [PROCESS_MODE_DISABLED](class_node.md).

[ProcessMode](class_node.md) **PROCESS_MODE_DISABLED** = `4`

Never processes. Completely disables processing, ignoring [SceneTree.paused](class_scenetree.md). This is the inverse of [PROCESS_MODE_ALWAYS](class_node.md).

----

enum **ProcessThreadGroup**: [🔗](class_node.md)

[ProcessThreadGroup](class_node.md) **PROCESS_THREAD_GROUP_INHERIT** = `0`

Process this node based on the thread group mode of the first parent (or grandparent) node that has a thread group mode that is not inherit. See [process_thread_group](class_node.md) for more information.

[ProcessThreadGroup](class_node.md) **PROCESS_THREAD_GROUP_MAIN_THREAD** = `1`

Process this node (and child nodes set to inherit) on the main thread. See [process_thread_group](class_node.md) for more information.

[ProcessThreadGroup](class_node.md) **PROCESS_THREAD_GROUP_SUB_THREAD** = `2`

Process this node (and child nodes set to inherit) on a sub-thread. See [process_thread_group](class_node.md) for more information.

----

flags **ProcessThreadMessages**: [🔗](class_node.md)

[ProcessThreadMessages](class_node.md) **FLAG_PROCESS_THREAD_MESSAGES** = `1`

Allows this node to process threaded messages created with [call_deferred_thread_group()](class_node.md) right before [_process()](class_node.md) is called.

[ProcessThreadMessages](class_node.md) **FLAG_PROCESS_THREAD_MESSAGES_PHYSICS** = `2`

Allows this node to process threaded messages created with [call_deferred_thread_group()](class_node.md) right before [_physics_process()](class_node.md) is called.

[ProcessThreadMessages](class_node.md) **FLAG_PROCESS_THREAD_MESSAGES_ALL** = `3`

Allows this node to process threaded messages created with [call_deferred_thread_group()](class_node.md) right before either [_process()](class_node.md) or [_physics_process()](class_node.md) are called.

----

enum **PhysicsInterpolationMode**: [🔗](class_node.md)

[PhysicsInterpolationMode](class_node.md) **PHYSICS_INTERPOLATION_MODE_INHERIT** = `0`

Inherits [physics_interpolation_mode](class_node.md) from the node's parent. This is the default for any newly created node.

[PhysicsInterpolationMode](class_node.md) **PHYSICS_INTERPOLATION_MODE_ON** = `1`

Enables physics interpolation for this node and for children set to [PHYSICS_INTERPOLATION_MODE_INHERIT](class_node.md). This is the default for the root node.

[PhysicsInterpolationMode](class_node.md) **PHYSICS_INTERPOLATION_MODE_OFF** = `2`

Disables physics interpolation for this node and for children set to [PHYSICS_INTERPOLATION_MODE_INHERIT](class_node.md).

----

enum **DuplicateFlags**: [🔗](class_node.md)

[DuplicateFlags](class_node.md) **DUPLICATE_SIGNALS** = `1`

Duplicate the node's signal connections that are connected with the [Object.CONNECT_PERSIST](class_object.md) flag.

[DuplicateFlags](class_node.md) **DUPLICATE_GROUPS** = `2`

Duplicate the node's groups.

[DuplicateFlags](class_node.md) **DUPLICATE_SCRIPTS** = `4`

Duplicate the node's script (also overriding the duplicated children's scripts, if combined with [DUPLICATE_USE_INSTANTIATION](class_node.md)).

[DuplicateFlags](class_node.md) **DUPLICATE_USE_INSTANTIATION** = `8`

Duplicate using [PackedScene.instantiate()](class_packedscene.md). If the node comes from a scene saved on disk, reuses [PackedScene.instantiate()](class_packedscene.md) as the base for the duplicated node and its children.

[DuplicateFlags](class_node.md) **DUPLICATE_INTERNAL_STATE** = `16`

Duplicate also non-serializable variables (i.e. without [@GlobalScope.PROPERTY_USAGE_STORAGE](class_@globalscope.md)).

[DuplicateFlags](class_node.md) **DUPLICATE_DEFAULT** = `15`

Duplicate using default flags. This constant is useful to add or remove a single flag.

```
# Duplicate non-exported variables.
var dupe = duplicate(DUPLICATE_DEFAULT | DUPLICATE_INTERNAL_STATE)
```

----

enum **InternalMode**: [🔗](class_node.md)

[InternalMode](class_node.md) **INTERNAL_MODE_DISABLED** = `0`

The node will not be internal.

[InternalMode](class_node.md) **INTERNAL_MODE_FRONT** = `1`

The node will be placed at the beginning of the parent's children, before any non-internal sibling.

[InternalMode](class_node.md) **INTERNAL_MODE_BACK** = `2`

The node will be placed at the end of the parent's children, after any non-internal sibling.

----

enum **AutoTranslateMode**: [🔗](class_node.md)

[AutoTranslateMode](class_node.md) **AUTO_TRANSLATE_MODE_INHERIT** = `0`

Inherits [auto_translate_mode](class_node.md) from the node's parent. This is the default for any newly created node.

[AutoTranslateMode](class_node.md) **AUTO_TRANSLATE_MODE_ALWAYS** = `1`

Always automatically translate. This is the inverse of [AUTO_TRANSLATE_MODE_DISABLED](class_node.md), and the default for the root node.

[AutoTranslateMode](class_node.md) **AUTO_TRANSLATE_MODE_DISABLED** = `2`

Never automatically translate. This is the inverse of [AUTO_TRANSLATE_MODE_ALWAYS](class_node.md).

String parsing for translation template generation will be skipped for this node and children that are set to [AUTO_TRANSLATE_MODE_INHERIT](class_node.md).

----

## Constants

**NOTIFICATION_ENTER_TREE** = `10` [🔗](class_node.md)

Notification received when the node enters a [SceneTree](class_scenetree.md). See [_enter_tree()](class_node.md).

This notification is received *before* the related [tree_entered](class_node.md) signal.

**NOTIFICATION_EXIT_TREE** = `11` [🔗](class_node.md)

Notification received when the node is about to exit a [SceneTree](class_scenetree.md). See [_exit_tree()](class_node.md).

This notification is received *after* the related [tree_exiting](class_node.md) signal.

This notification is sent in reversed order.

**NOTIFICATION_MOVED_IN_PARENT** = `12` [🔗](class_node.md)

**Deprecated:** This notification is no longer sent by the engine. Use [NOTIFICATION_CHILD_ORDER_CHANGED](class_node.md) instead.

**NOTIFICATION_READY** = `13` [🔗](class_node.md)

Notification received when the node is ready. See [_ready()](class_node.md).

**NOTIFICATION_PAUSED** = `14` [🔗](class_node.md)

Notification received when the node is paused. See [process_mode](class_node.md).

**NOTIFICATION_UNPAUSED** = `15` [🔗](class_node.md)

Notification received when the node is unpaused. See [process_mode](class_node.md).

**NOTIFICATION_PHYSICS_PROCESS** = `16` [🔗](class_node.md)

Notification received from the tree every physics frame when [is_physics_processing()](class_node.md) returns `true`. See [_physics_process()](class_node.md).

**NOTIFICATION_PROCESS** = `17` [🔗](class_node.md)

Notification received from the tree every rendered frame when [is_processing()](class_node.md) returns `true`. See [_process()](class_node.md).

**NOTIFICATION_PARENTED** = `18` [🔗](class_node.md)

Notification received when the node is set as a child of another node (see [add_child()](class_node.md) and [add_sibling()](class_node.md)).

**Note:** This does *not* mean that the node entered the [SceneTree](class_scenetree.md).

**NOTIFICATION_UNPARENTED** = `19` [🔗](class_node.md)

Notification received when the parent node calls [remove_child()](class_node.md) on this node.

**Note:** This does *not* mean that the node exited the [SceneTree](class_scenetree.md).

**NOTIFICATION_SCENE_INSTANTIATED** = `20` [🔗](class_node.md)

Notification received *only* by the newly instantiated scene root node, when [PackedScene.instantiate()](class_packedscene.md) is completed.

**NOTIFICATION_DRAG_BEGIN** = `21` [🔗](class_node.md)

Notification received when a drag operation begins. All nodes receive this notification, not only the dragged one.

Can be triggered either by dragging a [Control](class_control.md) that provides drag data (see [Control._get_drag_data()](class_control.md)) or using [Control.force_drag()](class_control.md).

Use [Viewport.gui_get_drag_data()](class_viewport.md) to get the dragged data.

**NOTIFICATION_DRAG_END** = `22` [🔗](class_node.md)

Notification received when a drag operation ends.

Use [Viewport.gui_is_drag_successful()](class_viewport.md) to check if the drag succeeded.

**NOTIFICATION_PATH_RENAMED** = `23` [🔗](class_node.md)

Notification received when the node's [name](class_node.md) or one of its ancestors' [name](class_node.md) is changed. This notification is *not* received when the node is removed from the [SceneTree](class_scenetree.md).

**NOTIFICATION_CHILD_ORDER_CHANGED** = `24` [🔗](class_node.md)

Notification received when the list of children is changed. This happens when child nodes are added, moved or removed.

**NOTIFICATION_INTERNAL_PROCESS** = `25` [🔗](class_node.md)

Notification received from the tree every rendered frame when [is_processing_internal()](class_node.md) returns `true`.

**NOTIFICATION_INTERNAL_PHYSICS_PROCESS** = `26` [🔗](class_node.md)

Notification received from the tree every physics frame when [is_physics_processing_internal()](class_node.md) returns `true`.

**NOTIFICATION_POST_ENTER_TREE** = `27` [🔗](class_node.md)

Notification received when the node enters the tree, just before [NOTIFICATION_READY](class_node.md) may be received. Unlike the latter, it is sent every time the node enters tree, not just once.

**NOTIFICATION_DISABLED** = `28` [🔗](class_node.md)

Notification received when the node is disabled. See [PROCESS_MODE_DISABLED](class_node.md).

**NOTIFICATION_ENABLED** = `29` [🔗](class_node.md)

Notification received when the node is enabled again after being disabled. See [PROCESS_MODE_DISABLED](class_node.md).

**NOTIFICATION_RESET_PHYSICS_INTERPOLATION** = `2001` [🔗](class_node.md)

Notification received when [reset_physics_interpolation()](class_node.md) is called on the node or its ancestors.

**NOTIFICATION_EDITOR_PRE_SAVE** = `9001` [🔗](class_node.md)

Notification received right before the scene with the node is saved in the editor. This notification is only sent in the Godot editor and will not occur in exported projects.

**NOTIFICATION_EDITOR_POST_SAVE** = `9002` [🔗](class_node.md)

Notification received right after the scene with the node is saved in the editor. This notification is only sent in the Godot editor and will not occur in exported projects.

**NOTIFICATION_WM_MOUSE_ENTER** = `1002` [🔗](class_node.md)

Notification received when the mouse enters the window.

Implemented for embedded windows and on desktop and web platforms.

**NOTIFICATION_WM_MOUSE_EXIT** = `1003` [🔗](class_node.md)

Notification received when the mouse leaves the window.

Implemented for embedded windows and on desktop and web platforms.

**NOTIFICATION_WM_WINDOW_FOCUS_IN** = `1004` [🔗](class_node.md)

Notification received from the OS when the node's [Window](class_window.md) ancestor is focused. This may be a change of focus between two windows of the same engine instance, or from the OS desktop or a third-party application to a window of the game (in which case [NOTIFICATION_APPLICATION_FOCUS_IN](class_node.md) is also received).

A [Window](class_window.md) node receives this notification when it is focused.

**NOTIFICATION_WM_WINDOW_FOCUS_OUT** = `1005` [🔗](class_node.md)

Notification received from the OS when the node's [Window](class_window.md) ancestor is defocused. This may be a change of focus between two windows of the same engine instance, or from a window of the game to the OS desktop or a third-party application (in which case [NOTIFICATION_APPLICATION_FOCUS_OUT](class_node.md) is also received).

A [Window](class_window.md) node receives this notification when it is defocused.

**NOTIFICATION_WM_CLOSE_REQUEST** = `1006` [🔗](class_node.md)

Notification received from the OS when a close request is sent (e.g. closing the window with a "Close" button or `Alt + F4`).

Implemented on desktop platforms.

**NOTIFICATION_WM_GO_BACK_REQUEST** = `1007` [🔗](class_node.md)

Notification received from the OS when a go back request is sent (e.g. pressing the "Back" button on Android).

Implemented only on Android.

**NOTIFICATION_WM_SIZE_CHANGED** = `1008` [🔗](class_node.md)

Notification received when the window is resized.

**Note:** Only the resized [Window](class_window.md) node receives this notification, and it's not propagated to the child nodes.

**NOTIFICATION_WM_DPI_CHANGE** = `1009` [🔗](class_node.md)

Notification received from the OS when the screen's dots per inch (DPI) scale is changed. Only implemented on macOS.

**NOTIFICATION_VP_MOUSE_ENTER** = `1010` [🔗](class_node.md)

Notification received when the mouse cursor enters the [Viewport](class_viewport.md)'s visible area, that is not occluded behind other [Control](class_control.md)s or [Window](class_window.md)s, provided its [Viewport.gui_disable_input](class_viewport.md) is `false` and regardless if it's currently focused or not.

**NOTIFICATION_VP_MOUSE_EXIT** = `1011` [🔗](class_node.md)

Notification received when the mouse cursor leaves the [Viewport](class_viewport.md)'s visible area, that is not occluded behind other [Control](class_control.md)s or [Window](class_window.md)s, provided its [Viewport.gui_disable_input](class_viewport.md) is `false` and regardless if it's currently focused or not.

**NOTIFICATION_WM_POSITION_CHANGED** = `1012` [🔗](class_node.md)

Notification received when the window is moved.

**NOTIFICATION_WM_OUTPUT_MAX_LINEAR_VALUE_CHANGED** = `1013` [🔗](class_node.md)

Notification received when the output max linear value returned by [Window.get_output_max_linear_value()](class_window.md) has changed.

This occurs when HDR output is enabled or disabled and when any HDR output luminance values of the window have changed, such as when the player adjusts their screen brightness setting or moves the window to a different screen.

**NOTIFICATION_OS_MEMORY_WARNING** = `2009` [🔗](class_node.md)

Notification received from the OS when the application is exceeding its allocated memory.

Implemented only on iOS.

**NOTIFICATION_TRANSLATION_CHANGED** = `2010` [🔗](class_node.md)

Notification received when translations may have changed. Can be triggered by the user changing the locale, changing [auto_translate_mode](class_node.md) or when the node enters the scene tree. Can be used to respond to language changes, for example to change the UI strings on the fly. Useful when working with the built-in translation support, like [Object.tr()](class_object.md).

**Note:** This notification is received alongside [NOTIFICATION_ENTER_TREE](class_node.md), so if you are instantiating a scene, the child nodes will not be initialized yet. You can use it to setup translations for this node, child nodes created from script, or if you want to access child nodes added in the editor, make sure the node is ready using [is_node_ready()](class_node.md).

```
func _notification(what):
    if what == NOTIFICATION_TRANSLATION_CHANGED:
        if not is_node_ready():
            await ready # Wait until ready signal.
        $Label.text = atr("%d Bananas") % banana_counter
```

**NOTIFICATION_WM_ABOUT** = `2011` [🔗](class_node.md)

Notification received from the OS when a request for "About" information is sent.

Implemented only on macOS.

**NOTIFICATION_CRASH** = `2012` [🔗](class_node.md)

Notification received from Godot's crash handler when the engine is about to crash.

Implemented on desktop platforms, if the crash handler is enabled.

**NOTIFICATION_OS_IME_UPDATE** = `2013` [🔗](class_node.md)

Notification received from the OS when an update of the Input Method Engine occurs (e.g. change of IME cursor position or composition string).

Implemented on desktop and web platforms.

**NOTIFICATION_APPLICATION_RESUMED** = `2014` [🔗](class_node.md)

Notification received from the OS when the application is resumed.

Specific to the Android and iOS platforms.

**NOTIFICATION_APPLICATION_PAUSED** = `2015` [🔗](class_node.md)

Notification received from the OS when the application is paused.

Specific to the Android and iOS platforms.

**Note:** On iOS, you only have approximately 5 seconds to finish a task started by this signal. If you go over this allotment, iOS will kill the app instead of pausing it.

**NOTIFICATION_APPLICATION_FOCUS_IN** = `2016` [🔗](class_node.md)

Notification received from the OS when the application is focused, i.e. when changing the focus from the OS desktop or a thirdparty application to any open window of the Godot instance.

Implemented on desktop and mobile platforms.

**NOTIFICATION_APPLICATION_FOCUS_OUT** = `2017` [🔗](class_node.md)

Notification received from the OS when the application is defocused, i.e. when changing the focus from any open window of the Godot instance to the OS desktop or a thirdparty application.

Implemented on desktop and mobile platforms.

**NOTIFICATION_TEXT_SERVER_CHANGED** = `2018` [🔗](class_node.md)

Notification received when the [TextServer](class_textserver.md) is changed.

**NOTIFICATION_APPLICATION_PIP_MODE_ENTERED** = `2019` [🔗](class_node.md)

Notification received when the application enters picture-in-picture mode.

**NOTIFICATION_APPLICATION_PIP_MODE_EXITED** = `2020` [🔗](class_node.md)

Notification received when the application exits picture-in-picture mode.

**NOTIFICATION_ACCESSIBILITY_UPDATE** = `3000` [🔗](class_node.md)

Notification received when an accessibility information update is required.

**NOTIFICATION_ACCESSIBILITY_INVALIDATE** = `3001` [🔗](class_node.md)

Notification received when accessibility elements are invalidated. All node accessibility elements are automatically deleted after receiving this message, therefore all existing references to such elements should be discarded.

----

## Property Descriptions

[AutoTranslateMode](class_node.md) **auto_translate_mode** = `0` [🔗](class_node.md)

- |void| **set_auto_translate_mode**(value\: [AutoTranslateMode](class_node.md))
- [AutoTranslateMode](class_node.md) **get_auto_translate_mode**()

Defines if any text should automatically change to its translated version depending on the current locale (for nodes such as [Label](class_label.md), [RichTextLabel](class_richtextlabel.md), [Window](class_window.md), etc.). Also decides if the node's strings should be parsed for translation template generation.

**Note:** For the root node, auto translate mode can also be set via [ProjectSettings.internationalization/rendering/root_node_auto_translate](class_projectsettings.md).

----

[String](class_string.md) **editor_description** = `""` [🔗](class_node.md)

- |void| **set_editor_description**(value\: [String](class_string.md))
- [String](class_string.md) **get_editor_description**()

An optional description to the node. It will be displayed as a tooltip when hovering over the node in the editor's Scene dock.

----

[MultiplayerAPI](class_multiplayerapi.md) **multiplayer** [🔗](class_node.md)

- [MultiplayerAPI](class_multiplayerapi.md) **get_multiplayer**()

The [MultiplayerAPI](class_multiplayerapi.md) instance associated with this node. See [SceneTree.get_multiplayer()](class_scenetree.md).

**Note:** Renaming the node, or moving it in the tree, will not move the [MultiplayerAPI](class_multiplayerapi.md) to the new path, you will have to update this manually.

----

[StringName](class_stringname.md) **name** [🔗](class_node.md)

- |void| **set_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_name**()

The name of the node. This name must be unique among the siblings (other child nodes from the same parent). When set to an existing sibling's name, the node is automatically renamed.

**Note:** When changing the name, the following characters will be replaced with an underscore: (`.` `:` `@` `/` `"` `%`). In particular, the `@` character is reserved for auto-generated names. See also [String.validate_node_name()](class_string.md).

----

[Node](class_node.md) **owner** [🔗](class_node.md)

- |void| **set_owner**(value\: [Node](class_node.md))
- [Node](class_node.md) **get_owner**()

The owner of this node. The owner must be an ancestor of this node. When packing the owner node in a [PackedScene](class_packedscene.md), all the nodes it owns are also saved with it. See also [unique_name_in_owner](class_node.md).

**Note:** In the editor, nodes not owned by the scene root are usually not displayed in the Scene dock, and will **not** be saved. To prevent this, remember to set the owner after calling [add_child()](class_node.md).

**Note:** The owner needs to be the current scene root. See [Instancing scenes](../tutorials/plugins/running_code_in_the_editor.html#instancing-scenes) in the documentation for more information.

----

[PhysicsInterpolationMode](class_node.md) **physics_interpolation_mode** = `0` [🔗](class_node.md)

- |void| **set_physics_interpolation_mode**(value\: [PhysicsInterpolationMode](class_node.md))
- [PhysicsInterpolationMode](class_node.md) **get_physics_interpolation_mode**()

The physics interpolation mode to use for this node. Only effective if [ProjectSettings.physics/common/physics_interpolation](class_projectsettings.md) or [SceneTree.physics_interpolation](class_scenetree.md) is `true`.

By default, nodes inherit the physics interpolation mode from their parent. This property can enable or disable physics interpolation individually for each node, regardless of their parents' physics interpolation mode.

**Note:** Some node types like [VehicleWheel3D](class_vehiclewheel3d.md) have physics interpolation disabled by default, as they rely on their own custom solution.

**Note:** When teleporting a node to a distant position, it's recommended to temporarily disable interpolation with [reset_physics_interpolation()](class_node.md) *after* moving the node. This avoids creating a visual streak between the old and new positions.

----

[ProcessMode](class_node.md) **process_mode** = `0` [🔗](class_node.md)

- |void| **set_process_mode**(value\: [ProcessMode](class_node.md))
- [ProcessMode](class_node.md) **get_process_mode**()

The node's processing behavior. To check if the node can process in its current mode, use [can_process()](class_node.md).

----

[int](class_int.md) **process_physics_priority** = `0` [🔗](class_node.md)

- |void| **set_physics_process_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_physics_process_priority**()

Similar to [process_priority](class_node.md) but for [NOTIFICATION_PHYSICS_PROCESS](class_node.md), [_physics_process()](class_node.md), or [NOTIFICATION_INTERNAL_PHYSICS_PROCESS](class_node.md).

----

[int](class_int.md) **process_priority** = `0` [🔗](class_node.md)

- |void| **set_process_priority**(value\: [int](class_int.md))
- [int](class_int.md) **get_process_priority**()

The node's execution order of the process callbacks ([_process()](class_node.md), [NOTIFICATION_PROCESS](class_node.md), and [NOTIFICATION_INTERNAL_PROCESS](class_node.md)). Nodes whose priority value is *lower* call their process callbacks first, regardless of tree order.

----

[ProcessThreadGroup](class_node.md) **process_thread_group** = `0` [🔗](class_node.md)

- |void| **set_process_thread_group**(value\: [ProcessThreadGroup](class_node.md))
- [ProcessThreadGroup](class_node.md) **get_process_thread_group**()

Set the process thread group for this node (basically, whether it receives [NOTIFICATION_PROCESS](class_node.md), [NOTIFICATION_PHYSICS_PROCESS](class_node.md), [_process()](class_node.md) or [_physics_process()](class_node.md) (and the internal versions) on the main thread or in a sub-thread.

By default, the thread group is [PROCESS_THREAD_GROUP_INHERIT](class_node.md), which means that this node belongs to the same thread group as the parent node. The thread groups means that nodes in a specific thread group will process together, separate to other thread groups (depending on [process_thread_group_order](class_node.md)). If the value is set is [PROCESS_THREAD_GROUP_SUB_THREAD](class_node.md), this thread group will occur on a sub thread (not the main thread), otherwise if set to [PROCESS_THREAD_GROUP_MAIN_THREAD](class_node.md) it will process on the main thread. If there is not a parent or grandparent node set to something other than inherit, the node will belong to the *default thread group*. This default group will process on the main thread and its group order is 0.

During processing in a sub-thread, accessing most functions in nodes outside the thread group is forbidden (and it will result in an error in debug mode). Use [Object.call_deferred()](class_object.md), [call_thread_safe()](class_node.md), [call_deferred_thread_group()](class_node.md) and the likes in order to communicate from the thread groups to the main thread (or to other thread groups).

To better understand process thread groups, the idea is that any node set to any other value than [PROCESS_THREAD_GROUP_INHERIT](class_node.md) will include any child (and grandchild) nodes set to inherit into its process thread group. This means that the processing of all the nodes in the group will happen together, at the same time as the node including them.

----

[int](class_int.md) **process_thread_group_order** [🔗](class_node.md)

- |void| **set_process_thread_group_order**(value\: [int](class_int.md))
- [int](class_int.md) **get_process_thread_group_order**()

Change the process thread group order. Groups with a lesser order will process before groups with a greater order. This is useful when a large amount of nodes process in sub thread and, afterwards, another group wants to collect their result in the main thread, as an example.

----

|bitfield|\[[ProcessThreadMessages](class_node.md)\] **process_thread_messages** [🔗](class_node.md)

- |void| **set_process_thread_messages**(value\: |bitfield|\[[ProcessThreadMessages](class_node.md)\])
- |bitfield|\[[ProcessThreadMessages](class_node.md)\] **get_process_thread_messages**()

Set whether the current thread group will process messages (calls to [call_deferred_thread_group()](class_node.md) on threads), and whether it wants to receive them during regular process or physics process callbacks.

----

[String](class_string.md) **scene_file_path** [🔗](class_node.md)

- |void| **set_scene_file_path**(value\: [String](class_string.md))
- [String](class_string.md) **get_scene_file_path**()

The original scene's file path, if the node has been instantiated from a [PackedScene](class_packedscene.md) file. Only scene root nodes contains this.

----

[bool](class_bool.md) **unique_name_in_owner** = `false` [🔗](class_node.md)

- |void| **set_unique_name_in_owner**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_unique_name_in_owner**()

If `true`, the node can be accessed from any node sharing the same [owner](class_node.md) or from the [owner](class_node.md) itself, with special `%Name` syntax in [get_node()](class_node.md).

**Note:** If another node with the same [owner](class_node.md) shares the same [name](class_node.md) as this node, the other node will no longer be accessible as unique.

----

## Method Descriptions

|void| **_enter_tree**() |virtual| [🔗](class_node.md)

Called when the node enters the [SceneTree](class_scenetree.md) (e.g. upon instantiating, scene changing, or after calling [add_child()](class_node.md) in a script). If the node has children, its [_enter_tree()](class_node.md) callback will be called first, and then that of the children.

Corresponds to the [NOTIFICATION_ENTER_TREE](class_node.md) notification in [Object._notification()](class_object.md).

----

|void| **_exit_tree**() |virtual| [🔗](class_node.md)

Called when the node is about to leave the [SceneTree](class_scenetree.md) (e.g. upon freeing, scene changing, or after calling [remove_child()](class_node.md) in a script). If the node has children, its [_exit_tree()](class_node.md) callback will be called last, after all its children have left the tree.

Corresponds to the [NOTIFICATION_EXIT_TREE](class_node.md) notification in [Object._notification()](class_object.md) and signal [tree_exiting](class_node.md). To get notified when the node has already left the active tree, connect to the [tree_exited](class_node.md).

----

[PackedStringArray](class_packedstringarray.md) **_get_accessibility_configuration_warnings**() |virtual| |const| [🔗](class_node.md)

The elements in the array returned from this method are displayed as warnings in the Scene dock if the script that overrides it is a `tool` script, and accessibility warnings are enabled in the editor settings.

Returning an empty array produces no warnings.

----

[PackedStringArray](class_packedstringarray.md) **_get_configuration_warnings**() |virtual| |const| [🔗](class_node.md)

The elements in the array returned from this method are displayed as warnings in the Scene dock if the script that overrides it is a `tool` script.

Returning an empty array produces no warnings.

Call [update_configuration_warnings()](class_node.md) when the warnings need to be updated for this node.

```
@export var energy = 0:
    set(value):
        energy = value
        update_configuration_warnings()

func _get_configuration_warnings():
    if energy < 0:
        return ["Energy must be 0 or greater."]
    else:
        return []
```

----

[RID](class_rid.md) **_get_focused_accessibility_element**() |virtual| |const| [🔗](class_node.md)

Called during accessibility information updates to determine the currently focused sub-element, should return a sub-element RID or the value returned by [get_accessibility_element()](class_node.md).

----

|void| **_input**(event\: [InputEvent](class_inputevent.md)) |virtual| [🔗](class_node.md)

Called when there is an input event. The input event propagates up through the node tree until a node consumes it.

It is only called if input processing is enabled, which is done automatically if this method is overridden, and can be toggled with [set_process_input()](class_node.md).

To consume the input event and stop it propagating further to other nodes, [Viewport.set_input_as_handled()](class_viewport.md) can be called.

For gameplay input, [_unhandled_input()](class_node.md) and [_unhandled_key_input()](class_node.md) are usually a better fit as they allow the GUI to intercept the events first.

**Note:** This method is only called if the node is present in the scene tree (i.e. if it's not an orphan).

----

|void| **_physics_process**(delta\: [float](class_float.md)) |virtual| [🔗](class_node.md)

Called once on each physics tick, and allows Nodes to synchronize their logic with physics ticks. `delta` is the logical time between physics ticks in seconds and is equal to [Engine.time_scale](class_engine.md) / [Engine.physics_ticks_per_second](class_engine.md).

It is only called if physics processing is enabled for this Node, which is done automatically if this method is overridden, and can be toggled with [set_physics_process()](class_node.md).

Processing happens in order of [process_physics_priority](class_node.md), lower priority values are called first. Nodes with the same priority are processed in tree order, or top to bottom as seen in the editor (also known as pre-order traversal).

Corresponds to the [NOTIFICATION_PHYSICS_PROCESS](class_node.md) notification in [Object._notification()](class_object.md).

**Note:** This method is only called if the node is present in the scene tree (i.e. if it's not an orphan).

**Note:** Accumulated `delta` may diverge from real world seconds.

----

|void| **_process**(delta\: [float](class_float.md)) |virtual| [🔗](class_node.md)

Called on each idle frame, prior to rendering, and after physics ticks have been processed. `delta` is the time between frames in seconds.

It is only called if processing is enabled for this Node, which is done automatically if this method is overridden, and can be toggled with [set_process()](class_node.md).

Processing happens in order of [process_priority](class_node.md), lower priority values are called first. Nodes with the same priority are processed in tree order, or top to bottom as seen in the editor (also known as pre-order traversal).

Corresponds to the [NOTIFICATION_PROCESS](class_node.md) notification in [Object._notification()](class_object.md).

**Note:** This method is only called if the node is present in the scene tree (i.e. if it's not an orphan).

**Note:** When the engine is struggling and the frame rate is lowered, `delta` will increase. When `delta` is increased, it's capped at a maximum of [Engine.time_scale](class_engine.md) * [Engine.max_physics_steps_per_frame](class_engine.md) / [Engine.physics_ticks_per_second](class_engine.md). As a result, accumulated `delta` may not represent real world time.

**Note:** When `--fixed-fps` is enabled or the engine is running in Movie Maker mode (see [MovieWriter](class_moviewriter.md)), process `delta` will always be the same for every frame, regardless of how much time the frame took to render.

**Note:** Frame delta may be post-processed by [OS.delta_smoothing](class_os.md) if this is enabled for the project.

----

|void| **_ready**() |virtual| [🔗](class_node.md)

Called when the node is "ready", i.e. when both the node and its children have entered the scene tree. If the node has children, their [_ready()](class_node.md) callbacks get triggered first, and the parent node will receive the ready notification afterwards.

Corresponds to the [NOTIFICATION_READY](class_node.md) notification in [Object._notification()](class_object.md). See also the `@onready` annotation for variables.

Usually used for initialization. For even earlier initialization, [Object._init()](class_object.md) may be used. See also [_enter_tree()](class_node.md).

**Note:** This method may be called only once for each node. After removing a node from the scene tree and adding it again, [_ready()](class_node.md) will **not** be called a second time. This can be bypassed by requesting another call with [request_ready()](class_node.md), which may be called anywhere before adding the node again.

----

|void| **_shortcut_input**(event\: [InputEvent](class_inputevent.md)) |virtual| [🔗](class_node.md)

Called when an [InputEventKey](class_inputeventkey.md), [InputEventShortcut](class_inputeventshortcut.md), or [InputEventJoypadButton](class_inputeventjoypadbutton.md) hasn't been consumed by [_input()](class_node.md) or any GUI [Control](class_control.md) item. It is called before [_unhandled_key_input()](class_node.md) and [_unhandled_input()](class_node.md). The input event propagates up through the node tree until a node consumes it.

It is only called if shortcut processing is enabled, which is done automatically if this method is overridden, and can be toggled with [set_process_shortcut_input()](class_node.md).

To consume the input event and stop it propagating further to other nodes, [Viewport.set_input_as_handled()](class_viewport.md) can be called.

This method can be used to handle shortcuts. For generic GUI events, use [_input()](class_node.md) instead. Gameplay events should usually be handled with either [_unhandled_input()](class_node.md) or [_unhandled_key_input()](class_node.md).

**Note:** This method is only called if the node is present in the scene tree (i.e. if it's not orphan).

----

|void| **_unhandled_input**(event\: [InputEvent](class_inputevent.md)) |virtual| [🔗](class_node.md)

Called when an [InputEvent](class_inputevent.md) hasn't been consumed by [_input()](class_node.md) or any GUI [Control](class_control.md) item. It is called after [_shortcut_input()](class_node.md) and after [_unhandled_key_input()](class_node.md). The input event propagates up through the node tree until a node consumes it.

It is only called if unhandled input processing is enabled, which is done automatically if this method is overridden, and can be toggled with [set_process_unhandled_input()](class_node.md).

To consume the input event and stop it propagating further to other nodes, [Viewport.set_input_as_handled()](class_viewport.md) can be called.

For gameplay input, this method is usually a better fit than [_input()](class_node.md), as GUI events need a higher priority. For keyboard shortcuts, consider using [_shortcut_input()](class_node.md) instead, as it is called before this method. Finally, to handle keyboard events, consider using [_unhandled_key_input()](class_node.md) for performance reasons.

**Note:** This method is only called if the node is present in the scene tree (i.e. if it's not an orphan).

----

|void| **_unhandled_key_input**(event\: [InputEvent](class_inputevent.md)) |virtual| [🔗](class_node.md)

Called when an [InputEventKey](class_inputeventkey.md) hasn't been consumed by [_input()](class_node.md) or any GUI [Control](class_control.md) item. It is called after [_shortcut_input()](class_node.md) but before [_unhandled_input()](class_node.md). The input event propagates up through the node tree until a node consumes it.

It is only called if unhandled key input processing is enabled, which is done automatically if this method is overridden, and can be toggled with [set_process_unhandled_key_input()](class_node.md).

To consume the input event and stop it propagating further to other nodes, [Viewport.set_input_as_handled()](class_viewport.md) can be called.

This method can be used to handle Unicode character input with `Alt`, `Alt + Ctrl`, and `Alt + Shift` modifiers, after shortcuts were handled.

For gameplay input, this and [_unhandled_input()](class_node.md) are usually a better fit than [_input()](class_node.md), as GUI events should be handled first. This method also performs better than [_unhandled_input()](class_node.md), since unrelated events such as [InputEventMouseMotion](class_inputeventmousemotion.md) are automatically filtered. For shortcuts, consider using [_shortcut_input()](class_node.md) instead.

**Note:** This method is only called if the node is present in the scene tree (i.e. if it's not an orphan).

----

|void| **add_child**(node\: [Node](class_node.md), force_readable_name\: [bool](class_bool.md) = false, internal\: [InternalMode](class_node.md) = 0) [🔗](class_node.md)

Adds a child `node`. Nodes can have any number of children, but every child must have a unique name. Child nodes are automatically deleted when the parent node is deleted, so an entire scene can be removed by deleting its topmost node.

If `force_readable_name` is `true`, improves the readability of the added `node`. If not named, the `node` is renamed to its type, and if it shares [name](class_node.md) with a sibling, a number is suffixed more appropriately. This operation is very slow. As such, it is recommended leaving this to `false`, which assigns a dummy name featuring `@` in both situations.

If `internal` is different than [INTERNAL_MODE_DISABLED](class_node.md), the child will be added as internal node. These nodes are ignored by methods like [get_children()](class_node.md), unless their parameter `include_internal` is `true`. It also prevents these nodes being duplicated with their parent. The intended usage is to hide the internal nodes from the user, so the user won't accidentally delete or modify them. Used by some GUI nodes, e.g. [ColorPicker](class_colorpicker.md).

**Note:** If `node` already has a parent, this method will fail. Use [remove_child()](class_node.md) first to remove `node` from its current parent. For example:

```gdscript
var child_node = get_child(0)
if child_node.get_parent():
    child_node.get_parent().remove_child(child_node)
add_child(child_node)
```

```csharp
Node childNode = GetChild(0);
if (childNode.GetParent() != null)
{
    childNode.GetParent().RemoveChild(childNode);
}
AddChild(childNode);
```

If you need the child node to be added below a specific node in the list of children, use [add_sibling()](class_node.md) instead of this method.

**Note:** If you want a child to be persisted to a [PackedScene](class_packedscene.md), you must set [owner](class_node.md) in addition to calling [add_child()](class_node.md). This is typically relevant for [tool scripts](../tutorials/plugins/running_code_in_the_editor.md) and [editor plugins](../tutorials/plugins/editor/index.md). If [add_child()](class_node.md) is called without setting [owner](class_node.md), the newly added **Node** will not be visible in the scene tree, though it will be visible in the 2D/3D view.

----

|void| **add_sibling**(sibling\: [Node](class_node.md), force_readable_name\: [bool](class_bool.md) = false) [🔗](class_node.md)

Adds a `sibling` node to this node's parent, and moves the added sibling right below this node.

If `force_readable_name` is `true`, improves the readability of the added `sibling`. If not named, the `sibling` is renamed to its type, and if it shares [name](class_node.md) with a sibling, a number is suffixed more appropriately. This operation is very slow. As such, it is recommended leaving this to `false`, which assigns a dummy name featuring `@` in both situations.

Use [add_child()](class_node.md) instead of this method if you don't need the child node to be added below a specific node in the list of children.

**Note:** If this node is internal, the added sibling will be internal too (see [add_child()](class_node.md)'s `internal` parameter).

----

|void| **add_to_group**(group\: [StringName](class_stringname.md), persistent\: [bool](class_bool.md) = false) [🔗](class_node.md)

Adds the node to the `group`. Groups can be helpful to organize a subset of nodes, for example `"enemies"` or `"collectables"`. See notes in the description, and the group methods in [SceneTree](class_scenetree.md).

If `persistent` is `true`, the group will be stored when saved inside a [PackedScene](class_packedscene.md). All groups created and displayed in the Groups dock are persistent.

**Note:** To improve performance, the order of group names is *not* guaranteed and may vary between project runs. Therefore, do not rely on the group order.

**Note:** [SceneTree](class_scenetree.md)'s group methods will *not* work on this node if not inside the tree (see [is_inside_tree()](class_node.md)).

----

[String](class_string.md) **atr**(message\: [String](class_string.md), context\: [StringName](class_stringname.md) = "") |const| [🔗](class_node.md)

Translates a `message`, using the translation catalogs configured in the Project Settings. Further `context` can be specified to help with the translation. Note that most [Control](class_control.md) nodes automatically translate their strings, so this method is mostly useful for formatted strings or custom drawn text.

This method works the same as [Object.tr()](class_object.md), with the addition of respecting the [auto_translate_mode](class_node.md) state.

If [Object.can_translate_messages()](class_object.md) is `false`, or no translation is available, this method returns the `message` without changes. See [Object.set_message_translation()](class_object.md).

For detailed examples, see [Internationalizing games](../tutorials/i18n/internationalizing_games.md).

----

[String](class_string.md) **atr_n**(message\: [String](class_string.md), plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = "") |const| [🔗](class_node.md)

Translates a `message` or `plural_message`, using the translation catalogs configured in the Project Settings. Further `context` can be specified to help with the translation.

This method works the same as [Object.tr_n()](class_object.md), with the addition of respecting the [auto_translate_mode](class_node.md) state.

If [Object.can_translate_messages()](class_object.md) is `false`, or no translation is available, this method returns `message` or `plural_message`, without changes. See [Object.set_message_translation()](class_object.md).

The `n` is the number, or amount, of the message's subject. It is used by the translation system to fetch the correct plural form for the current language.

For detailed examples, see [Localization using gettext](../tutorials/i18n/localization_using_gettext.md).

**Note:** Negative and [float](class_float.md) numbers may not properly apply to some countable subjects. It's recommended to handle these cases with [atr()](class_node.md).

----

[Variant](class_variant.md) **call_deferred_thread_group**(method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_node.md)

This function is similar to [Object.call_deferred()](class_object.md) except that the call will take place when the node thread group is processed. If the node thread group processes in sub-threads, then the call will be done on that thread, right before [NOTIFICATION_PROCESS](class_node.md) or [NOTIFICATION_PHYSICS_PROCESS](class_node.md), the [_process()](class_node.md) or [_physics_process()](class_node.md) or their internal versions are called.

----

[Variant](class_variant.md) **call_thread_safe**(method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_node.md)

This function ensures that the calling of this function will succeed, no matter whether it's being done from a thread or not. If called from a thread that is not allowed to call the function, the call will become deferred. Otherwise, the call will go through directly.

----

[bool](class_bool.md) **can_auto_translate**() |const| [🔗](class_node.md)

Returns `true` if this node can automatically translate messages depending on the current locale. See [auto_translate_mode](class_node.md), [atr()](class_node.md), and [atr_n()](class_node.md).

----

[bool](class_bool.md) **can_process**() |const| [🔗](class_node.md)

Returns `true` if the node can receive processing notifications and input callbacks ([NOTIFICATION_PROCESS](class_node.md), [_input()](class_node.md), etc.) from the [SceneTree](class_scenetree.md) and [Viewport](class_viewport.md). The returned value depends on [process_mode](class_node.md):

- If set to [PROCESS_MODE_PAUSABLE](class_node.md), returns `true` when the game is processing, i.e. [SceneTree.paused](class_scenetree.md) is `false`;

- If set to [PROCESS_MODE_WHEN_PAUSED](class_node.md), returns `true` when the game is paused, i.e. [SceneTree.paused](class_scenetree.md) is `true`;

- If set to [PROCESS_MODE_ALWAYS](class_node.md), always returns `true`;

- If set to [PROCESS_MODE_DISABLED](class_node.md), always returns `false`;

- If set to [PROCESS_MODE_INHERIT](class_node.md), use the parent node's [process_mode](class_node.md) to determine the result.

If the node is not inside the tree, returns `false` no matter the value of [process_mode](class_node.md).

----

[Tween](class_tween.md) **create_tween**() [🔗](class_node.md)

Creates a new [Tween](class_tween.md) and binds it to this node.

This is the equivalent of doing:

```gdscript
get_tree().create_tween().bind_node(self)
```

```csharp
GetTree().CreateTween().BindNode(this);
```

The Tween will start automatically on the next process frame or physics frame (depending on [TweenProcessMode](class_tween.md)). See [Tween.bind_node()](class_tween.md) for more info on Tweens bound to nodes.

**Note:** The method can still be used when the node is not inside [SceneTree](class_scenetree.md). It can fail in an unlikely case of using a custom [MainLoop](class_mainloop.md).

----

[Node](class_node.md) **duplicate**(flags\: [int](class_int.md) = 15) |const| [🔗](class_node.md)

Duplicates the node, returning a new node with all of its properties, signals, groups, and children copied from the original, recursively. The behavior can be tweaked through the `flags` (see [DuplicateFlags](class_node.md)). Internal nodes are not duplicated.

**Note:** For nodes with a [Script](class_script.md) attached, if [Object._init()](class_object.md) has been defined with required parameters, the duplicated node will not have a [Script](class_script.md).

**Note:** By default, this method will duplicate only properties marked for serialization (i.e. using [@GlobalScope.PROPERTY_USAGE_STORAGE](class_@globalscope.md), or in GDScript, [@GDScript.@export](class_@gdscript.md)). If you want to duplicate all properties, use [DUPLICATE_INTERNAL_STATE](class_node.md).

----

[Node](class_node.md) **find_child**(pattern\: [String](class_string.md), recursive\: [bool](class_bool.md) = true, owned\: [bool](class_bool.md) = true) |const| [🔗](class_node.md)

Finds the first descendant of this node whose [name](class_node.md) matches `pattern`, returning `null` if no match is found. The matching is done against node names, *not* their paths, through [String.match()](class_string.md). As such, it is case-sensitive, `"*"` matches zero or more characters, and `"?"` matches any single character.

If `recursive` is `false`, only this node's direct children are checked. Nodes are checked in tree order, so this node's first direct child is checked first, then its own direct children, etc., before moving to the second direct child, and so on. Internal children are also included in the search (see `internal` parameter in [add_child()](class_node.md)).

If `owned` is `true`, only descendants with a valid [owner](class_node.md) node are checked.

**Note:** This method can be very slow. Consider storing a reference to the found node in a variable. Alternatively, use [get_node()](class_node.md) with unique names (see [unique_name_in_owner](class_node.md)).

**Note:** To find all descendant nodes matching a pattern or a class type, see [find_children()](class_node.md).

----

[Array](class_array.md)\[[Node](class_node.md)\] **find_children**(pattern\: [String](class_string.md), type\: [String](class_string.md) = "", recursive\: [bool](class_bool.md) = true, owned\: [bool](class_bool.md) = true) |const| [🔗](class_node.md)

Finds all descendants of this node whose names match `pattern`, returning an empty [Array](class_array.md) if no match is found. The matching is done against node names, *not* their paths, through [String.match()](class_string.md). As such, it is case-sensitive, `"*"` matches zero or more characters, and `"?"` matches any single character.

If `type` is not empty, only descendants inheriting from `type` are included (see [Object.is_class()](class_object.md)).

If `recursive` is `false`, only this node's direct children are checked. Nodes are checked in tree order, so this node's first direct child is checked first, then its own direct children, etc., before moving to the second direct child, and so on. Internal children are also included in the search (see `internal` parameter in [add_child()](class_node.md)).

If `owned` is `true`, only descendants with a valid [owner](class_node.md) node are checked.

**Note:** This method can be very slow. Consider storing references to the found nodes in a variable.

**Note:** To find a single descendant node matching a pattern, see [find_child()](class_node.md).

----

[Node](class_node.md) **find_parent**(pattern\: [String](class_string.md)) |const| [🔗](class_node.md)

Finds the first ancestor of this node whose [name](class_node.md) matches `pattern`, returning `null` if no match is found. The matching is done through [String.match()](class_string.md). As such, it is case-sensitive, `"*"` matches zero or more characters, and `"?"` matches any single character. See also [find_child()](class_node.md) and [find_children()](class_node.md).

**Note:** As this method walks upwards in the scene tree, it can be slow in large, deeply nested nodes. Consider storing a reference to the found node in a variable. Alternatively, use [get_node()](class_node.md) with unique names (see [unique_name_in_owner](class_node.md)).

----

[RID](class_rid.md) **get_accessibility_element**() |const| [🔗](class_node.md)

Returns main accessibility element RID.

**Note:** This method should be called only during accessibility information updates ([NOTIFICATION_ACCESSIBILITY_UPDATE](class_node.md)).

----

[Node](class_node.md) **get_child**(idx\: [int](class_int.md), include_internal\: [bool](class_bool.md) = false) |const| [🔗](class_node.md)

Fetches a child node by its index. Each child node has an index relative to its siblings (see [get_index()](class_node.md)). The first child is at index 0. Negative values can also be used to start from the end of the list. This method can be used in combination with [get_child_count()](class_node.md) to iterate over this node's children. If no child exists at the given index, this method returns `null` and an error is generated.

If `include_internal` is `false`, internal children are ignored (see [add_child()](class_node.md)'s `internal` parameter).

```
# Assuming the following are children of this node, in order:
# First, Middle, Last.

var a = get_child(0).name  # a is "First"
var b = get_child(1).name  # b is "Middle"
var b = get_child(2).name  # b is "Last"
var c = get_child(-1).name # c is "Last"
```

**Note:** To fetch a node by [NodePath](class_nodepath.md), use [get_node()](class_node.md).

----

[int](class_int.md) **get_child_count**(include_internal\: [bool](class_bool.md) = false) |const| [🔗](class_node.md)

Returns the number of children of this node.

If `include_internal` is `false`, internal children are not counted (see [add_child()](class_node.md)'s `internal` parameter).

----

[Array](class_array.md)\[[Node](class_node.md)\] **get_children**(include_internal\: [bool](class_bool.md) = false) |const| [🔗](class_node.md)

Returns all children of this node inside an [Array](class_array.md).

If `include_internal` is `false`, excludes internal children from the returned array (see [add_child()](class_node.md)'s `internal` parameter).

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_groups**() |const| [🔗](class_node.md)

Returns an [Array](class_array.md) of group names that the node has been added to.

**Note:** To improve performance, the order of group names is *not* guaranteed and may vary between project runs. Therefore, do not rely on the group order.

**Note:** This method may also return some group names starting with an underscore (`_`). These are internally used by the engine. To avoid conflicts, do not use custom groups starting with underscores. To exclude internal groups, see the following code snippet:

```gdscript
# Stores the node's non-internal groups only (as an array of StringNames).
var non_internal_groups = []
for group in get_groups():
    if not str(group).begins_with("_"):
        non_internal_groups.push_back(group)
```

```csharp
// Stores the node's non-internal groups only (as a List of StringNames).
List<string> nonInternalGroups = new List<string>();
foreach (string group in GetGroups())
{
    if (!group.BeginsWith("_"))
        nonInternalGroups.Add(group);
}
```

----

[int](class_int.md) **get_index**(include_internal\: [bool](class_bool.md) = false) |const| [🔗](class_node.md)

Returns this node's order among its siblings. The first node's index is `0`. See also [get_child()](class_node.md).

If `include_internal` is `false`, returns the index ignoring internal children. The first, non-internal child will have an index of `0` (see [add_child()](class_node.md)'s `internal` parameter).

----

[Window](class_window.md) **get_last_exclusive_window**() |const| [🔗](class_node.md)

Returns the [Window](class_window.md) that contains this node, or the last exclusive child in a chain of windows starting with the one that contains this node.

----

[int](class_int.md) **get_multiplayer_authority**() |const| [🔗](class_node.md)

Returns the peer ID of the multiplayer authority for this node. See [set_multiplayer_authority()](class_node.md).

----

[Node](class_node.md) **get_node**(path\: [NodePath](class_nodepath.md)) |const| [🔗](class_node.md)

Fetches a node. The [NodePath](class_nodepath.md) can either be a relative path (from this node), or an absolute path (from the [SceneTree.root](class_scenetree.md)) to a node. If `path` does not point to a valid node, generates an error and returns `null`. Attempts to access methods on the return value will result in an *"Attempt to call <method> on a null instance."* error.

**Note:** Fetching by absolute path only works when the node is inside the scene tree (see [is_inside_tree()](class_node.md)).

**Example:** Assume this method is called from the Character node, inside the following tree:

```text
┖╴root
   ┠╴Character (you are here!)
   ┃  ┠╴Sword
   ┃  ┖╴Backpack
   ┃     ┖╴Dagger
   ┠╴MyGame
   ┖╴Swamp
      ┠╴Alligator
      ┠╴Mosquito
      ┖╴Goblin
```

The following calls will return a valid node:

```gdscript
get_node("Sword")
get_node("Backpack/Dagger")
get_node("../Swamp/Alligator")
get_node("/root/MyGame")
```

```csharp
GetNode("Sword");
GetNode("Backpack/Dagger");
GetNode("../Swamp/Alligator");
GetNode("/root/MyGame");
```

----

[Array](class_array.md) **get_node_and_resource**(path\: [NodePath](class_nodepath.md)) [🔗](class_node.md)

Fetches a node and its most nested resource as specified by the [NodePath](class_nodepath.md)'s subname. Returns an [Array](class_array.md) of size `3` where:

- Element `0` is the **Node**, or `null` if not found;

- Element `1` is the subname's last nested [Resource](class_resource.md), or `null` if not found;

- Element `2` is the remaining [NodePath](class_nodepath.md), referring to an existing, non-[Resource](class_resource.md) property (see [Object.get_indexed()](class_object.md)).

**Example:** Assume that the child's [Sprite2D.texture](class_sprite2d.md) has been assigned an [AtlasTexture](class_atlastexture.md):

```gdscript
var a = get_node_and_resource("Area2D/Sprite2D")
print(a[0].name) # Prints Sprite2D
print(a[1])      # Prints <null>
print(a[2])      # Prints ^""

var b = get_node_and_resource("Area2D/Sprite2D:texture:atlas")
print(b[0].name)        # Prints Sprite2D
print(b[1].get_class()) # Prints AtlasTexture
print(b[2])             # Prints ^""

var c = get_node_and_resource("Area2D/Sprite2D:texture:atlas:region")
print(c[0].name)        # Prints Sprite2D
print(c[1].get_class()) # Prints AtlasTexture
print(c[2])             # Prints ^":region"
```

```csharp
var a = GetNodeAndResource(NodePath("Area2D/Sprite2D"));
GD.Print(a[0].Name); // Prints Sprite2D
GD.Print(a[1]);      // Prints <null>
GD.Print(a[2]);      // Prints ^"

var b = GetNodeAndResource(NodePath("Area2D/Sprite2D:texture:atlas"));
GD.Print(b[0].name);        // Prints Sprite2D
GD.Print(b[1].get_class()); // Prints AtlasTexture
GD.Print(b[2]);             // Prints ^""

var c = GetNodeAndResource(NodePath("Area2D/Sprite2D:texture:atlas:region"));
GD.Print(c[0].name);        // Prints Sprite2D
GD.Print(c[1].get_class()); // Prints AtlasTexture
GD.Print(c[2]);             // Prints ^":region"
```

----

[Node](class_node.md) **get_node_or_null**(path\: [NodePath](class_nodepath.md)) |const| [🔗](class_node.md)

Fetches a node by [NodePath](class_nodepath.md). Similar to [get_node()](class_node.md), but does not generate an error if `path` does not point to a valid node.

----

[Variant](class_variant.md) **get_node_rpc_config**() |const| [🔗](class_node.md)

Returns a [Dictionary](class_dictionary.md) mapping method names to their RPC configuration defined for this node using [rpc_config()](class_node.md).

**Note:** This method only returns the RPC configuration assigned via [rpc_config()](class_node.md). See [Script.get_rpc_config()](class_script.md) to retrieve the RPCs defined by the [Script](class_script.md).

----

[Array](class_array.md)\[[int](class_int.md)\] **get_orphan_node_ids**() |static| [🔗](class_node.md)

Returns object IDs of all orphan nodes (nodes outside the [SceneTree](class_scenetree.md)). Used for debugging.

**Note:** [get_orphan_node_ids()](class_node.md) only works in debug builds. When called in a project exported in release mode, [get_orphan_node_ids()](class_node.md) will return an empty array.

----

[Node](class_node.md) **get_parent**() |const| [🔗](class_node.md)

Returns this node's parent node, or `null` if the node doesn't have a parent.

----

[NodePath](class_nodepath.md) **get_path**() |const| [🔗](class_node.md)

Returns the node's absolute path, relative to the [SceneTree.root](class_scenetree.md). If the node is not inside the scene tree, this method fails and returns an empty [NodePath](class_nodepath.md).

----

[NodePath](class_nodepath.md) **get_path_to**(node\: [Node](class_node.md), use_unique_path\: [bool](class_bool.md) = false) |const| [🔗](class_node.md)

Returns the relative [NodePath](class_nodepath.md) from this node to the specified `node`. Both nodes must be in the same [SceneTree](class_scenetree.md) or scene hierarchy, otherwise this method fails and returns an empty [NodePath](class_nodepath.md).

If `use_unique_path` is `true`, returns the shortest path accounting for this node's unique name (see [unique_name_in_owner](class_node.md)).

**Note:** If you get a relative path which starts from a unique node, the path may be longer than a normal relative path, due to the addition of the unique node's name.

----

[float](class_float.md) **get_physics_process_delta_time**() |const| [🔗](class_node.md)

Returns the time elapsed (in seconds) since the last physics callback. This value is identical to [_physics_process()](class_node.md)'s `delta` parameter, and is often consistent at run-time, unless [Engine.physics_ticks_per_second](class_engine.md) is changed. See also [NOTIFICATION_PHYSICS_PROCESS](class_node.md).

**Note:** The returned value will be larger than expected if running at a framerate lower than [Engine.physics_ticks_per_second](class_engine.md) / [Engine.max_physics_steps_per_frame](class_engine.md) FPS. This is done to avoid "spiral of death" scenarios where performance would plummet due to an ever-increasing number of physics steps per frame. This behavior affects both [_process()](class_node.md) and [_physics_process()](class_node.md). As a result, avoid using `delta` for time measurements in real-world seconds. Use the [Time](class_time.md) singleton's methods for this purpose instead, such as [Time.get_ticks_usec()](class_time.md).

----

[float](class_float.md) **get_process_delta_time**() |const| [🔗](class_node.md)

Returns the time elapsed (in seconds) since the last process callback. This value is identical to [_process()](class_node.md)'s `delta` parameter, and may vary from frame to frame. See also [NOTIFICATION_PROCESS](class_node.md).

**Note:** The returned value will be larger than expected if running at a framerate lower than [Engine.physics_ticks_per_second](class_engine.md) / [Engine.max_physics_steps_per_frame](class_engine.md) FPS. This is done to avoid "spiral of death" scenarios where performance would plummet due to an ever-increasing number of physics steps per frame. This behavior affects both [_process()](class_node.md) and [_physics_process()](class_node.md). As a result, avoid using `delta` for time measurements in real-world seconds. Use the [Time](class_time.md) singleton's methods for this purpose instead, such as [Time.get_ticks_usec()](class_time.md).

----

[bool](class_bool.md) **get_scene_instance_load_placeholder**() |const| [🔗](class_node.md)

Returns `true` if this node is an instance load placeholder. See [InstancePlaceholder](class_instanceplaceholder.md) and [set_scene_instance_load_placeholder()](class_node.md).

----

[SceneTree](class_scenetree.md) **get_tree**() |const| [🔗](class_node.md)

Returns the [SceneTree](class_scenetree.md) that contains this node. If this node is not inside the tree, generates an error and returns `null`. See also [is_inside_tree()](class_node.md).

----

[String](class_string.md) **get_tree_string**() [🔗](class_node.md)

Returns the tree as a [String](class_string.md). Used mainly for debugging purposes. This version displays the path relative to the current node, and is good for copy/pasting into the [get_node()](class_node.md) function. It also can be used in game UI/UX.

May print, for example:

```text
TheGame
TheGame/Menu
TheGame/Menu/Label
TheGame/Menu/Camera2D
TheGame/SplashScreen
TheGame/SplashScreen/Camera2D
```

----

[String](class_string.md) **get_tree_string_pretty**() [🔗](class_node.md)

Similar to [get_tree_string()](class_node.md), this returns the tree as a [String](class_string.md). This version displays a more graphical representation similar to what is displayed in the Scene Dock. It is useful for inspecting larger trees.

May print, for example:

```text
┖╴TheGame
   ┠╴Menu
   ┃  ┠╴Label
   ┃  ┖╴Camera2D
   ┖╴SplashScreen
      ┖╴Camera2D
```

----

[Viewport](class_viewport.md) **get_viewport**() |const| [🔗](class_node.md)

Returns the node's closest [Viewport](class_viewport.md) ancestor, if the node is inside the tree. Otherwise, returns `null`.

----

[Window](class_window.md) **get_window**() |const| [🔗](class_node.md)

Returns the [Window](class_window.md) that contains this node. If the node is in the main window, this is equivalent to getting the root node (`get_tree().get_root()`).

----

[bool](class_bool.md) **has_node**(path\: [NodePath](class_nodepath.md)) |const| [🔗](class_node.md)

Returns `true` if the `path` points to a valid node. See also [get_node()](class_node.md).

----

[bool](class_bool.md) **has_node_and_resource**(path\: [NodePath](class_nodepath.md)) |const| [🔗](class_node.md)

Returns `true` if `path` points to a valid node and its subnames point to a valid [Resource](class_resource.md), e.g. `Area2D/CollisionShape2D:shape`. Properties that are not [Resource](class_resource.md) types (such as nodes or other [Variant](class_variant.md) types) are not considered. See also [get_node_and_resource()](class_node.md).

----

[bool](class_bool.md) **is_ancestor_of**(node\: [Node](class_node.md)) |const| [🔗](class_node.md)

Returns `true` if the given `node` is a direct or indirect child of this node.

----

[bool](class_bool.md) **is_displayed_folded**() |const| [🔗](class_node.md)

Returns `true` if the node is folded (collapsed) in the Scene dock. This method is intended to be used in editor plugins and tools. See also [set_display_folded()](class_node.md).

----

[bool](class_bool.md) **is_editable_instance**(node\: [Node](class_node.md)) |const| [🔗](class_node.md)

Returns `true` if `node` has editable children enabled relative to this node. This method is intended to be used in editor plugins and tools. See also [set_editable_instance()](class_node.md).

----

[bool](class_bool.md) **is_greater_than**(node\: [Node](class_node.md)) |const| [🔗](class_node.md)

Returns `true` if the given `node` occurs later in the scene hierarchy than this node. A node occurring later is usually processed last.

----

[bool](class_bool.md) **is_in_group**(group\: [StringName](class_stringname.md)) |const| [🔗](class_node.md)

Returns `true` if this node has been added to the given `group`. See [add_to_group()](class_node.md) and [remove_from_group()](class_node.md). See also notes in the description, and the [SceneTree](class_scenetree.md)'s group methods.

----

[bool](class_bool.md) **is_inside_tree**() |const| [🔗](class_node.md)

Returns `true` if this node is currently inside a [SceneTree](class_scenetree.md). See also [get_tree()](class_node.md).

----

[bool](class_bool.md) **is_multiplayer_authority**() |const| [🔗](class_node.md)

Returns `true` if the local system is the multiplayer authority of this node.

----

[bool](class_bool.md) **is_node_ready**() |const| [🔗](class_node.md)

Returns `true` if the node is ready, i.e. it's inside scene tree and all its children are initialized.

[request_ready()](class_node.md) resets it back to `false`.

----

[bool](class_bool.md) **is_part_of_edited_scene**() |const| [🔗](class_node.md)

Returns `true` if the node is part of the scene currently opened in the editor.

----

[bool](class_bool.md) **is_physics_interpolated**() |const| [🔗](class_node.md)

Returns `true` if physics interpolation is enabled for this node (see [physics_interpolation_mode](class_node.md)).

**Note:** Interpolation will only be active if both the flag is set **and** physics interpolation is enabled within the [SceneTree](class_scenetree.md). This can be tested using [is_physics_interpolated_and_enabled()](class_node.md).

----

[bool](class_bool.md) **is_physics_interpolated_and_enabled**() |const| [🔗](class_node.md)

Returns `true` if physics interpolation is enabled (see [physics_interpolation_mode](class_node.md)) **and** enabled in the [SceneTree](class_scenetree.md).

This is a convenience version of [is_physics_interpolated()](class_node.md) that also checks whether physics interpolation is enabled globally.

See [SceneTree.physics_interpolation](class_scenetree.md) and [ProjectSettings.physics/common/physics_interpolation](class_projectsettings.md).

----

[bool](class_bool.md) **is_physics_processing**() |const| [🔗](class_node.md)

Returns `true` if physics processing is enabled (see [set_physics_process()](class_node.md)).

----

[bool](class_bool.md) **is_physics_processing_internal**() |const| [🔗](class_node.md)

Returns `true` if internal physics processing is enabled (see [set_physics_process_internal()](class_node.md)).

----

[bool](class_bool.md) **is_processing**() |const| [🔗](class_node.md)

Returns `true` if processing is enabled (see [set_process()](class_node.md)).

----

[bool](class_bool.md) **is_processing_input**() |const| [🔗](class_node.md)

Returns `true` if the node is processing input (see [set_process_input()](class_node.md)).

----

[bool](class_bool.md) **is_processing_internal**() |const| [🔗](class_node.md)

Returns `true` if internal processing is enabled (see [set_process_internal()](class_node.md)).

----

[bool](class_bool.md) **is_processing_shortcut_input**() |const| [🔗](class_node.md)

Returns `true` if the node is processing shortcuts (see [set_process_shortcut_input()](class_node.md)).

----

[bool](class_bool.md) **is_processing_unhandled_input**() |const| [🔗](class_node.md)

Returns `true` if the node is processing unhandled input (see [set_process_unhandled_input()](class_node.md)).

----

[bool](class_bool.md) **is_processing_unhandled_key_input**() |const| [🔗](class_node.md)

Returns `true` if the node is processing unhandled key input (see [set_process_unhandled_key_input()](class_node.md)).

----

|void| **move_child**(child_node\: [Node](class_node.md), to_index\: [int](class_int.md)) [🔗](class_node.md)

Moves `child_node` to the given index. A node's index is the order among its siblings. If `to_index` is negative, the index is counted from the end of the list. See also [get_child()](class_node.md) and [get_index()](class_node.md).

**Note:** The processing order of several engine callbacks ([_ready()](class_node.md), [_process()](class_node.md), etc.) and notifications sent through [propagate_notification()](class_node.md) is affected by tree order. [CanvasItem](class_canvasitem.md) nodes are also rendered in tree order. See also [process_priority](class_node.md).

----

|void| **notify_deferred_thread_group**(what\: [int](class_int.md)) [🔗](class_node.md)

Similar to [call_deferred_thread_group()](class_node.md), but for notifications.

----

|void| **notify_thread_safe**(what\: [int](class_int.md)) [🔗](class_node.md)

Similar to [call_thread_safe()](class_node.md), but for notifications.

----

|void| **print_orphan_nodes**() |static| [🔗](class_node.md)

Prints all orphan nodes (nodes outside the [SceneTree](class_scenetree.md)). Useful for debugging.

**Note:** This method only works in debug builds. It does nothing in a project exported in release mode.

----

|void| **print_tree**() [🔗](class_node.md)

Prints the node and its children to the console, recursively. The node does not have to be inside the tree. This method outputs [NodePath](class_nodepath.md)s relative to this node, and is good for copy/pasting into [get_node()](class_node.md). See also [print_tree_pretty()](class_node.md).

May print, for example:

```text
.
Menu
Menu/Label
Menu/Camera2D
SplashScreen
SplashScreen/Camera2D
```

----

|void| **print_tree_pretty**() [🔗](class_node.md)

Prints the node and its children to the console, recursively. The node does not have to be inside the tree. Similar to [print_tree()](class_node.md), but the graphical representation looks like what is displayed in the editor's Scene dock. It is useful for inspecting larger trees.

May print, for example:

```text
┖╴TheGame
   ┠╴Menu
   ┃  ┠╴Label
   ┃  ┖╴Camera2D
   ┖╴SplashScreen
      ┖╴Camera2D
```

----

|void| **propagate_call**(method\: [StringName](class_stringname.md), args\: [Array](class_array.md) = [], parent_first\: [bool](class_bool.md) = false) [🔗](class_node.md)

Calls the given `method` name, passing `args` as arguments, on this node and all of its children, recursively.

If `parent_first` is `true`, the method is called on this node first, then on all of its children. If `false`, the children's methods are called first.

----

|void| **propagate_notification**(what\: [int](class_int.md)) [🔗](class_node.md)

Calls [Object.notification()](class_object.md) with `what` on this node and all of its children, recursively.

----

|void| **queue_accessibility_update**() [🔗](class_node.md)

Queues an accessibility information update for this node.

----

|void| **queue_free**() [🔗](class_node.md)

Queues this node to be deleted at the end of the current frame. When deleted, all of its children are deleted as well, and all references to the node and its children become invalid.

Unlike with [Object.free()](class_object.md), the node is not deleted instantly, and it can still be accessed before deletion. It is also safe to call [queue_free()](class_node.md) multiple times. Use [Object.is_queued_for_deletion()](class_object.md) to check if the node will be deleted at the end of the frame.

**Note:** The node will only be freed after all other deferred calls are finished. Using this method is not always the same as calling [Object.free()](class_object.md) through [Object.call_deferred()](class_object.md).

----

|void| **remove_child**(node\: [Node](class_node.md)) [🔗](class_node.md)

Removes a child `node`. The `node`, along with its children, are **not** deleted. To delete a node, see [queue_free()](class_node.md).

**Note:** When this node is inside the tree, this method sets the [owner](class_node.md) of the removed `node` (or its descendants) to `null`, if their [owner](class_node.md) is no longer an ancestor (see [is_ancestor_of()](class_node.md)).

----

|void| **remove_from_group**(group\: [StringName](class_stringname.md)) [🔗](class_node.md)

Removes the node from the given `group`. Does nothing if the node is not in the `group`. See also notes in the description, and the [SceneTree](class_scenetree.md)'s group methods.

----

|void| **reparent**(new_parent\: [Node](class_node.md), keep_global_transform\: [bool](class_bool.md) = true) [🔗](class_node.md)

Changes the parent of this **Node** to the `new_parent`. The node needs to already have a parent. The node's [owner](class_node.md) is preserved if its owner is still reachable from the new location (i.e., the node is still a descendant of the new parent after the operation).

If `keep_global_transform` is `true`, the node's global transform will be preserved if supported. [Node2D](class_node2d.md), [Node3D](class_node3d.md) and [Control](class_control.md) support this argument (but [Control](class_control.md) keeps only position).

**Warning:** If [ProjectSettings.physics/common/physics_interpolation](class_projectsettings.md) is enabled and reparenting causes a large change in global transform, the object may appear to move from its old position to its new one over the next physics tick. To avoid this, call [reset_physics_interpolation()](class_node.md) after reparenting.

----

|void| **replace_by**(node\: [Node](class_node.md), keep_groups\: [bool](class_bool.md) = false) [🔗](class_node.md)

Replaces this node by the given `node`. All children of this node are moved to `node`.

If `keep_groups` is `true`, the `node` is added to the same groups that the replaced node is in (see [add_to_group()](class_node.md)).

**Warning:** The replaced node is removed from the tree, but it is **not** deleted. To prevent memory leaks, store a reference to the node in a variable, or use [Object.free()](class_object.md).

----

|void| **request_ready**() [🔗](class_node.md)

Requests [_ready()](class_node.md) to be called again the next time the node enters the tree. Does **not** immediately call [_ready()](class_node.md).

**Note:** This method only affects the current node. If the node's children also need to request ready, this method needs to be called for each one of them. When the node and its children enter the tree again, the order of [_ready()](class_node.md) callbacks will be the same as normal.

----

|void| **reset_physics_interpolation**() [🔗](class_node.md)

When physics interpolation is active, moving a node to a radically different transform (such as placement within a level) can result in a visible glitch as the object is rendered moving from the old to new position over the physics tick.

That glitch can be prevented by calling this method, which temporarily disables interpolation until the physics tick is complete.

The notification [NOTIFICATION_RESET_PHYSICS_INTERPOLATION](class_node.md) will be received by the node and all children recursively.

**Note:** This function should be called **after** moving the node, rather than before.

----

[Error](class_@globalscope.md) **rpc**(method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_node.md)

Sends a remote procedure call request for the given `method` to peers on the network (and locally), sending additional arguments to the method called by the RPC. The call request will only be received by nodes with the same [NodePath](class_nodepath.md), including the exact same [name](class_node.md). Behavior depends on the RPC configuration for the given `method` (see [rpc_config()](class_node.md) and [@GDScript.@rpc](class_@gdscript.md)). By default, methods are not exposed to RPCs.

May return [@GlobalScope.OK](class_@globalscope.md) if the call is successful, [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the arguments passed in the `method` do not match, [@GlobalScope.ERR_UNCONFIGURED](class_@globalscope.md) if the node's [multiplayer](class_node.md) cannot be fetched (such as when the node is not inside the tree), [@GlobalScope.ERR_CONNECTION_ERROR](class_@globalscope.md) if [multiplayer](class_node.md)'s connection is not available.

**Note:** You can only safely use RPCs on clients after you received the [MultiplayerAPI.connected_to_server](class_multiplayerapi.md) signal from the [MultiplayerAPI](class_multiplayerapi.md). You also need to keep track of the connection state, either by the [MultiplayerAPI](class_multiplayerapi.md) signals like [MultiplayerAPI.server_disconnected](class_multiplayerapi.md) or by checking (`get_multiplayer().peer.get_connection_status() == CONNECTION_CONNECTED`).

----

|void| **rpc_config**(method\: [StringName](class_stringname.md), config\: [Variant](class_variant.md)) [🔗](class_node.md)

Changes the RPC configuration for the given `method`. `config` should either be `null` to disable the feature (as by default), or a [Dictionary](class_dictionary.md) containing the following entries:

- `rpc_mode`: see [RPCMode](class_multiplayerapi.md);

- `transfer_mode`: see [TransferMode](class_multiplayerpeer.md);

- `call_local`: if `true`, the method will also be called locally;

- `channel`: an [int](class_int.md) representing the channel to send the RPC on.

**Note:** In GDScript, this method corresponds to the [@GDScript.@rpc](class_@gdscript.md) annotation, with various parameters passed (`@rpc(any)`, `@rpc(authority)`...). See also the [high-level multiplayer](../tutorials/networking/high_level_multiplayer.md) tutorial.

----

[Error](class_@globalscope.md) **rpc_id**(peer_id\: [int](class_int.md), method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_node.md)

Sends a [rpc()](class_node.md) to a specific peer identified by `peer_id` (see [MultiplayerPeer.set_target_peer()](class_multiplayerpeer.md)).

May return [@GlobalScope.OK](class_@globalscope.md) if the call is successful, [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the arguments passed in the `method` do not match, [@GlobalScope.ERR_UNCONFIGURED](class_@globalscope.md) if the node's [multiplayer](class_node.md) cannot be fetched (such as when the node is not inside the tree), [@GlobalScope.ERR_CONNECTION_ERROR](class_@globalscope.md) if [multiplayer](class_node.md)'s connection is not available.

----

|void| **set_deferred_thread_group**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_node.md)

Similar to [call_deferred_thread_group()](class_node.md), but for setting properties.

----

|void| **set_display_folded**(fold\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, the node appears folded in the Scene dock. As a result, all of its children are hidden. This method is intended to be used in editor plugins and tools, but it also works in release builds. See also [is_displayed_folded()](class_node.md).

----

|void| **set_editable_instance**(node\: [Node](class_node.md), is_editable\: [bool](class_bool.md)) [🔗](class_node.md)

Set to `true` to allow all nodes owned by `node` to be available, and editable, in the Scene dock, even if their [owner](class_node.md) is not the scene root. This method is intended to be used in editor plugins and tools, but it also works in release builds. See also [is_editable_instance()](class_node.md).

----

|void| **set_multiplayer_authority**(id\: [int](class_int.md), recursive\: [bool](class_bool.md) = true) [🔗](class_node.md)

Sets the node's multiplayer authority to the peer with the given peer `id`. The multiplayer authority is the peer that has authority over the node on the network. Defaults to peer ID 1 (the server). Useful in conjunction with [rpc_config()](class_node.md) and the [MultiplayerAPI](class_multiplayerapi.md).

If `recursive` is `true`, the given peer is recursively set as the authority for all children of this node.

**Warning:** This does **not** automatically replicate the new authority to other peers. It is the developer's responsibility to do so. You may replicate the new authority's information using [MultiplayerSpawner.spawn_function](class_multiplayerspawner.md), an RPC, or a [MultiplayerSynchronizer](class_multiplayersynchronizer.md). Furthermore, the parent's authority does **not** propagate to newly added children.

----

|void| **set_physics_process**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables physics (fixed framerate) processing. When a node is being processed, it will receive a [NOTIFICATION_PHYSICS_PROCESS](class_node.md) at a fixed (usually 60 FPS, see [Engine.physics_ticks_per_second](class_engine.md) to change) interval (and the [_physics_process()](class_node.md) callback will be called if it exists).

**Note:** If [_physics_process()](class_node.md) is overridden, this will be automatically enabled before [_ready()](class_node.md) is called.

----

|void| **set_physics_process_internal**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables internal physics for this node. Internal physics processing happens in isolation from the normal [_physics_process()](class_node.md) calls and is used by some nodes internally to guarantee proper functioning even if the node is paused or physics processing is disabled for scripting ([set_physics_process()](class_node.md)).

**Warning:** Built-in nodes rely on internal processing for their internal logic. Disabling it is unsafe and may lead to unexpected behavior. Use this method if you know what you are doing.

----

|void| **set_process**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables processing. When a node is being processed, it will receive a [NOTIFICATION_PROCESS](class_node.md) on every drawn frame (and the [_process()](class_node.md) callback will be called if it exists).

**Note:** If [_process()](class_node.md) is overridden, this will be automatically enabled before [_ready()](class_node.md) is called.

**Note:** This method only affects the [_process()](class_node.md) callback, i.e. it has no effect on other callbacks like [_physics_process()](class_node.md). If you want to disable all processing for the node, set [process_mode](class_node.md) to [PROCESS_MODE_DISABLED](class_node.md).

----

|void| **set_process_input**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables input processing.

**Note:** If [_input()](class_node.md) is overridden, this will be automatically enabled before [_ready()](class_node.md) is called. Input processing is also already enabled for GUI controls, such as [Button](class_button.md) and [TextEdit](class_textedit.md).

----

|void| **set_process_internal**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables internal processing for this node. Internal processing happens in isolation from the normal [_process()](class_node.md) calls and is used by some nodes internally to guarantee proper functioning even if the node is paused or processing is disabled for scripting ([set_process()](class_node.md)).

**Warning:** Built-in nodes rely on internal processing for their internal logic. Disabling it is unsafe and may lead to unexpected behavior. Use this method if you know what you are doing.

----

|void| **set_process_shortcut_input**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables shortcut processing for this node.

**Note:** If [_shortcut_input()](class_node.md) is overridden, this will be automatically enabled before [_ready()](class_node.md) is called.

----

|void| **set_process_unhandled_input**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables unhandled input processing. It enables the node to receive all input that was not previously handled (usually by a [Control](class_control.md)).

**Note:** If [_unhandled_input()](class_node.md) is overridden, this will be automatically enabled before [_ready()](class_node.md) is called. Unhandled input processing is also already enabled for GUI controls, such as [Button](class_button.md) and [TextEdit](class_textedit.md).

----

|void| **set_process_unhandled_key_input**(enable\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, enables unhandled key input processing.

**Note:** If [_unhandled_key_input()](class_node.md) is overridden, this will be automatically enabled before [_ready()](class_node.md) is called.

----

|void| **set_scene_instance_load_placeholder**(load_placeholder\: [bool](class_bool.md)) [🔗](class_node.md)

If set to `true`, the node becomes an [InstancePlaceholder](class_instanceplaceholder.md) when packed and instantiated from a [PackedScene](class_packedscene.md). See also [get_scene_instance_load_placeholder()](class_node.md).

----

|void| **set_thread_safe**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_node.md)

Similar to [call_thread_safe()](class_node.md), but for setting properties.

----

|void| **set_translation_domain_inherited**() [🔗](class_node.md)

Makes this node inherit the translation domain from its parent node. If this node has no parent, the main translation domain will be used.

This is the default behavior for all nodes. Calling [Object.set_translation_domain()](class_object.md) disables this behavior.

----

|void| **update_configuration_warnings**() [🔗](class_node.md)

Refreshes the warnings displayed for this node in the Scene dock. Use [_get_configuration_warnings()](class_node.md) to customize the warning messages to display.
