---
title: "VisualShaderGroup"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadergroup.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadergroup.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadergroup.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8974979c8da93c9fa2c8b11758398aae0880a178e88f8e7cf6acb5885da6c664
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderGroup

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A reusable group of [VisualShaderNode](class_visualshadernode.md)s similar to a function in programming.

## Description

A **VisualShaderGroup** encapsulates a graph of [VisualShaderNode](class_visualshadernode.md)s into a reusable component. It defines its own input and output ports, which become the interface when the group is used as a [VisualShaderNodeGroup](class_visualshadernodegroup.md) node inside a [VisualShader](class_visualshader.md) or another **VisualShaderGroup**.

Since an actual shader function is created for each **VisualShaderGroup**, you can only use global built-in variables. Parameter and Varying related nodes are not allowed.

If the group contains nodes that are incompatible with the shader context it is used in (e.g. particle nodes in a spatial shader), the group's outputs will silently fall back to default values.

## Properties

| [String](class_string.md) | [group_name](class_visualshadergroup.md) | `"NodeGroup"` |
| --- | --- | --- |
| [int](class_int.md) | [input_port_count](class_visualshadergroup.md) | `0` |
| [String](class_string.md) | [input_port_{index}/name](class_visualshadergroup.md) | `""` |
| [int](class_int.md) | [input_port_{index}/type](class_visualshadergroup.md) | `0` |
| [int](class_int.md) | [output_port_count](class_visualshadergroup.md) | `0` |
| [String](class_string.md) | [output_port_{index}/name](class_visualshadergroup.md) | `""` |
| [int](class_int.md) | [output_port_{index}/type](class_visualshadergroup.md) | `0` |

## Methods

| \|void\| | [add_node](class_visualshadergroup.md)(node\: [VisualShaderNode](class_visualshadernode.md), position\: [Vector2](class_vector2.md), id\: [int](class_int.md)) |
| --- | --- |
| \|void\| | [attach_node_to_frame](class_visualshadergroup.md)(id\: [int](class_int.md), frame\: [int](class_int.md)) |
| [bool](class_bool.md) | [can_connect_nodes](class_visualshadergroup.md)(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) \|const\| |
| [Error](class_@globalscope.md) | [connect_nodes](class_visualshadergroup.md)(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |
| \|void\| | [connect_nodes_forced](class_visualshadergroup.md)(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |
| \|void\| | [detach_node_from_frame](class_visualshadergroup.md)(id\: [int](class_int.md)) |
| \|void\| | [disconnect_nodes](class_visualshadergroup.md)(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |
| [String](class_string.md) | [get_input_port_name](class_visualshadergroup.md)(id\: [int](class_int.md)) \|const\| |
| [PortType](class_visualshadernode.md) | [get_input_port_type](class_visualshadergroup.md)(id\: [int](class_int.md)) \|const\| |
| [VisualShaderNode](class_visualshadernode.md) | [get_node](class_visualshadergroup.md)(id\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_node_connections](class_visualshadergroup.md)() \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_node_list](class_visualshadergroup.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_node_position](class_visualshadergroup.md)(id\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_output_port_name](class_visualshadergroup.md)(id\: [int](class_int.md)) \|const\| |
| [PortType](class_visualshadernode.md) | [get_output_port_type](class_visualshadergroup.md)(id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_valid_node_id](class_visualshadergroup.md)() \|const\| |
| [String](class_string.md) | [insert_input_port](class_visualshadergroup.md)(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md), name\: [String](class_string.md)) |
| [String](class_string.md) | [insert_output_port](class_visualshadergroup.md)(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md), name\: [String](class_string.md)) |
| [bool](class_bool.md) | [is_node_connection](class_visualshadergroup.md)(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) \|const\| |
| \|void\| | [move_input_port](class_visualshadergroup.md)(from\: [int](class_int.md), to\: [int](class_int.md)) |
| \|void\| | [move_output_port](class_visualshadergroup.md)(from\: [int](class_int.md), to\: [int](class_int.md)) |
| \|void\| | [remove_input_port](class_visualshadergroup.md)(id\: [int](class_int.md)) |
| \|void\| | [remove_node](class_visualshadergroup.md)(id\: [int](class_int.md)) |
| \|void\| | [remove_output_port](class_visualshadergroup.md)(id\: [int](class_int.md)) |
| \|void\| | [replace_node](class_visualshadergroup.md)(id\: [int](class_int.md), new_class\: [StringName](class_stringname.md)) |
| \|void\| | [set_input_port_name](class_visualshadergroup.md)(id\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_input_port_type](class_visualshadergroup.md)(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md)) |
| \|void\| | [set_node_position](class_visualshadergroup.md)(id\: [int](class_int.md), position\: [Vector2](class_vector2.md)) |
| \|void\| | [set_output_port_name](class_visualshadergroup.md)(id\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_output_port_type](class_visualshadergroup.md)(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md)) |

----

## Property Descriptions

[String](class_string.md) **group_name** = `"NodeGroup"` [🔗](class_visualshadergroup.md)

- |void| **set_group_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_group_name**()

The display name of this group. This name is shown as the caption of the [VisualShaderNodeGroup](class_visualshadernodegroup.md) node in the editor.

----

[int](class_int.md) **input_port_count** = `0` [🔗](class_visualshadergroup.md)

- |void| **set_input_port_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_input_port_count**()

The number of input ports defined for this group. Shrinking the array removes the trailing ports along with any connections made to them.

----

[String](class_string.md) **input_port_{index}/name** = `""` [🔗](class_visualshadergroup.md)

The name of the input port at `index`. It's used as a parameter name in the generated shader function, so it's converted into a valid identifier and made unique within the group.

----

[int](class_int.md) **input_port_{index}/type** = `0` [🔗](class_visualshadergroup.md)

The [PortType](class_visualshadernode.md) of the input port at `index`.

----

[int](class_int.md) **output_port_count** = `0` [🔗](class_visualshadergroup.md)

- |void| **set_output_port_count**(value\: [int](class_int.md))
- [int](class_int.md) **get_output_port_count**()

The number of output ports defined for this group. Shrinking the array removes the trailing ports along with any connections made to them.

----

[String](class_string.md) **output_port_{index}/name** = `""` [🔗](class_visualshadergroup.md)

The name of the output port at `index`. It's used as a parameter name in the generated shader function, so it's converted into a valid identifier and made unique within the group.

----

[int](class_int.md) **output_port_{index}/type** = `0` [🔗](class_visualshadergroup.md)

The [PortType](class_visualshadernode.md) of the output port at `index`.

----

## Method Descriptions

|void| **add_node**(node\: [VisualShaderNode](class_visualshadernode.md), position\: [Vector2](class_vector2.md), id\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Adds the specified `node` to the group.

----

|void| **attach_node_to_frame**(id\: [int](class_int.md), frame\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Attaches the given node to the given frame.

----

[bool](class_bool.md) **can_connect_nodes**(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns `true` if the specified nodes and ports can be connected.

----

[Error](class_@globalscope.md) **connect_nodes**(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Connects the specified nodes and ports.

----

|void| **connect_nodes_forced**(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Connects the specified nodes and ports, even if they can't be connected.

----

|void| **detach_node_from_frame**(id\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Detaches the given node from the frame it is attached to.

----

|void| **disconnect_nodes**(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Disconnects the specified nodes and ports.

----

[String](class_string.md) **get_input_port_name**(id\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns the name of the input port at the given `id`.

----

[PortType](class_visualshadernode.md) **get_input_port_type**(id\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns the type of the input port at the given `id`.

----

[VisualShaderNode](class_visualshadernode.md) **get_node**(id\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns the shader node instance with the specified `id`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_node_connections**() |const| [🔗](class_visualshadergroup.md)

Returns the list of connected nodes.

----

[PackedInt32Array](class_packedint32array.md) **get_node_list**() |const| [🔗](class_visualshadergroup.md)

Returns the list of all nodes in the group.

----

[Vector2](class_vector2.md) **get_node_position**(id\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns the position of the specified node within the shader graph.

----

[String](class_string.md) **get_output_port_name**(id\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns the name of the output port at the given `id`.

----

[PortType](class_visualshadernode.md) **get_output_port_type**(id\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns the type of the output port at the given `id`.

----

[int](class_int.md) **get_valid_node_id**() |const| [🔗](class_visualshadergroup.md)

Returns the next valid node ID that can be added to the shader graph.

----

[String](class_string.md) **insert_input_port**(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md), name\: [String](class_string.md)) [🔗](class_visualshadergroup.md)

Inserts an input port at the given `id` with the specified `type` and `name`.

Returns the validated port name, which may differ from `name` if a port with the same name already exists. Port names must be unique across both input and output ports.

----

[String](class_string.md) **insert_output_port**(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md), name\: [String](class_string.md)) [🔗](class_visualshadergroup.md)

Inserts an output port at the given `id` with the specified `type` and `name`.

Returns the validated port name, which may differ from `name` if a port with the same name already exists. Port names must be unique across both input and output ports.

----

[bool](class_bool.md) **is_node_connection**(from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |const| [🔗](class_visualshadergroup.md)

Returns `true` if the specified node and port connection exists.

----

|void| **move_input_port**(from\: [int](class_int.md), to\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Moves the input port at index `from` to index `to`. Connections from input nodes inside the group will be updated accordingly.

----

|void| **move_output_port**(from\: [int](class_int.md), to\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Moves the output port at index `from` to index `to`. Connections to output nodes inside the group will be updated accordingly.

----

|void| **remove_input_port**(id\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Removes the input port at the given `id`.

----

|void| **remove_node**(id\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Removes the specified node from the group.

----

|void| **remove_output_port**(id\: [int](class_int.md)) [🔗](class_visualshadergroup.md)

Removes the output port at the given `id`.

----

|void| **replace_node**(id\: [int](class_int.md), new_class\: [StringName](class_stringname.md)) [🔗](class_visualshadergroup.md)

Replaces the specified node with a node of the new class type.

----

|void| **set_input_port_name**(id\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_visualshadergroup.md)

Sets the name of the input port at the given `id`.

----

|void| **set_input_port_type**(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md)) [🔗](class_visualshadergroup.md)

Sets the type of the input port at the given `id`.

----

|void| **set_node_position**(id\: [int](class_int.md), position\: [Vector2](class_vector2.md)) [🔗](class_visualshadergroup.md)

Sets the position of the specified node.

----

|void| **set_output_port_name**(id\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_visualshadergroup.md)

Sets the name of the output port at the given `id`.

----

|void| **set_output_port_type**(id\: [int](class_int.md), type\: [PortType](class_visualshadernode.md)) [🔗](class_visualshadergroup.md)

Sets the type of the output port at the given `id`.
