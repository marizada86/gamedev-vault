---
title: "VisualShader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cea93bebe7719af11e0cc28b9a9a4c1546ff8ba272a7b5d8af77efd35f905554
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShader

**Inherits:** [Shader](class_shader.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A custom shader program with a visual editor.

## Description

This class provides a graph-like visual editor for creating a [Shader](class_shader.md). Although **VisualShader**s do not require coding, they share the same logic with script shaders. They use [VisualShaderNode](class_visualshadernode.md)s that can be connected to each other to control the flow of the shader. The visual shader graph is converted to a script shader behind the scenes.

## Tutorials

- [Using VisualShaders](../tutorials/shaders/visual_shaders.md)

## Properties

| [Vector2](class_vector2.md) | [graph_offset](class_visualshader.md) |
| --- | --- |

## Methods

| \|void\| | [add_node](class_visualshader.md)(type\: [Type](class_visualshader.md), node\: [VisualShaderNode](class_visualshadernode.md), position\: [Vector2](class_vector2.md), id\: [int](class_int.md)) |
| --- | --- |
| \|void\| | [add_varying](class_visualshader.md)(name\: [String](class_string.md), mode\: [VaryingMode](class_visualshader.md), type\: [VaryingType](class_visualshader.md)) |
| \|void\| | [attach_node_to_frame](class_visualshader.md)(type\: [Type](class_visualshader.md), id\: [int](class_int.md), frame\: [int](class_int.md)) |
| [bool](class_bool.md) | [can_connect_nodes](class_visualshader.md)(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) \|const\| |
| [Error](class_@globalscope.md) | [connect_nodes](class_visualshader.md)(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |
| \|void\| | [connect_nodes_forced](class_visualshader.md)(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |
| \|void\| | [detach_node_from_frame](class_visualshader.md)(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) |
| \|void\| | [disconnect_nodes](class_visualshader.md)(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |
| [VisualShaderNode](class_visualshadernode.md) | [get_node](class_visualshader.md)(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_node_connections](class_visualshader.md)(type\: [Type](class_visualshader.md)) \|const\| |
| [PackedInt32Array](class_packedint32array.md) | [get_node_list](class_visualshader.md)(type\: [Type](class_visualshader.md)) \|const\| |
| [Vector2](class_vector2.md) | [get_node_position](class_visualshader.md)(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_valid_node_id](class_visualshader.md)(type\: [Type](class_visualshader.md)) \|const\| |
| [bool](class_bool.md) | [has_varying](class_visualshader.md)(name\: [String](class_string.md)) \|const\| |
| [bool](class_bool.md) | [is_node_connection](class_visualshader.md)(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_node](class_visualshader.md)(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) |
| \|void\| | [remove_varying](class_visualshader.md)(name\: [String](class_string.md)) |
| \|void\| | [replace_node](class_visualshader.md)(type\: [Type](class_visualshader.md), id\: [int](class_int.md), new_class\: [StringName](class_stringname.md)) |
| \|void\| | [set_mode](class_visualshader.md)(mode\: [Mode](class_shader.md)) |
| \|void\| | [set_node_position](class_visualshader.md)(type\: [Type](class_visualshader.md), id\: [int](class_int.md), position\: [Vector2](class_vector2.md)) |

----

## Enumerations

enum **Type**: [🔗](class_visualshader.md)

[Type](class_visualshader.md) **TYPE_VERTEX** = `0`

A vertex shader, operating on vertices.

[Type](class_visualshader.md) **TYPE_FRAGMENT** = `1`

A fragment shader, operating on fragments (pixels).

[Type](class_visualshader.md) **TYPE_LIGHT** = `2`

A shader for light calculations.

[Type](class_visualshader.md) **TYPE_START** = `3`

A function for the "start" stage of particle shader.

[Type](class_visualshader.md) **TYPE_PROCESS** = `4`

A function for the "process" stage of particle shader.

[Type](class_visualshader.md) **TYPE_COLLIDE** = `5`

A function for the "collide" stage (particle collision handler) of particle shader.

[Type](class_visualshader.md) **TYPE_START_CUSTOM** = `6`

A function for the "start" stage of particle shader, with customized output.

[Type](class_visualshader.md) **TYPE_PROCESS_CUSTOM** = `7`

A function for the "process" stage of particle shader, with customized output.

[Type](class_visualshader.md) **TYPE_SKY** = `8`

A shader for 3D environment's sky.

[Type](class_visualshader.md) **TYPE_FOG** = `9`

A compute shader that runs for each froxel of the volumetric fog map.

[Type](class_visualshader.md) **TYPE_TEXTURE_BLIT** = `10`

A shader used to process blit calls to a DrawableTexture.

[Type](class_visualshader.md) **TYPE_MAX** = `11`

Represents the size of the [Type](class_visualshader.md) enum.

----

enum **VaryingMode**: [🔗](class_visualshader.md)

[VaryingMode](class_visualshader.md) **VARYING_MODE_VERTEX_TO_FRAG_LIGHT** = `0`

Varying is passed from `Vertex` function to `Fragment` and `Light` functions.

[VaryingMode](class_visualshader.md) **VARYING_MODE_FRAG_TO_LIGHT** = `1`

Varying is passed from `Fragment` function to `Light` function.

[VaryingMode](class_visualshader.md) **VARYING_MODE_MAX** = `2`

Represents the size of the [VaryingMode](class_visualshader.md) enum.

----

enum **VaryingType**: [🔗](class_visualshader.md)

[VaryingType](class_visualshader.md) **VARYING_TYPE_FLOAT** = `0`

Varying is of type [float](class_float.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_INT** = `1`

Varying is of type [int](class_int.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_UINT** = `2`

Varying is of type unsigned [int](class_int.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_VECTOR_2D** = `3`

Varying is of type [Vector2](class_vector2.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_VECTOR_3D** = `4`

Varying is of type [Vector3](class_vector3.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_VECTOR_4D** = `5`

Varying is of type [Vector4](class_vector4.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_BOOLEAN** = `6`

Varying is of type [bool](class_bool.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_TRANSFORM** = `7`

Varying is of type [Transform3D](class_transform3d.md).

[VaryingType](class_visualshader.md) **VARYING_TYPE_MAX** = `8`

Represents the size of the [VaryingType](class_visualshader.md) enum.

----

## Constants

**NODE_ID_INVALID** = `-1` [🔗](class_visualshader.md)

Indicates an invalid **VisualShader** node.

**NODE_ID_OUTPUT** = `0` [🔗](class_visualshader.md)

Indicates an output node of **VisualShader**.

----

## Property Descriptions

[Vector2](class_vector2.md) **graph_offset** [🔗](class_visualshader.md)

- |void| **set_graph_offset**(value\: [Vector2](class_vector2.md))
- [Vector2](class_vector2.md) **get_graph_offset**()

**Deprecated:** This property does nothing and always equals to zero.

Deprecated.

----

## Method Descriptions

|void| **add_node**(type\: [Type](class_visualshader.md), node\: [VisualShaderNode](class_visualshadernode.md), position\: [Vector2](class_vector2.md), id\: [int](class_int.md)) [🔗](class_visualshader.md)

Adds the specified `node` to the shader.

----

|void| **add_varying**(name\: [String](class_string.md), mode\: [VaryingMode](class_visualshader.md), type\: [VaryingType](class_visualshader.md)) [🔗](class_visualshader.md)

Adds a new varying value node to the shader.

----

|void| **attach_node_to_frame**(type\: [Type](class_visualshader.md), id\: [int](class_int.md), frame\: [int](class_int.md)) [🔗](class_visualshader.md)

Attaches the given node to the given frame.

----

[bool](class_bool.md) **can_connect_nodes**(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |const| [🔗](class_visualshader.md)

Returns `true` if the specified nodes and ports can be connected together.

----

[Error](class_@globalscope.md) **connect_nodes**(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) [🔗](class_visualshader.md)

Connects the specified nodes and ports.

----

|void| **connect_nodes_forced**(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) [🔗](class_visualshader.md)

Connects the specified nodes and ports, even if they can't be connected. Such connection is invalid and will not function properly.

----

|void| **detach_node_from_frame**(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) [🔗](class_visualshader.md)

Detaches the given node from the frame it is attached to.

----

|void| **disconnect_nodes**(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) [🔗](class_visualshader.md)

Connects the specified nodes and ports.

----

[VisualShaderNode](class_visualshadernode.md) **get_node**(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) |const| [🔗](class_visualshader.md)

Returns the shader node instance with specified `type` and `id`.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_node_connections**(type\: [Type](class_visualshader.md)) |const| [🔗](class_visualshader.md)

Returns the list of connected nodes with the specified type.

----

[PackedInt32Array](class_packedint32array.md) **get_node_list**(type\: [Type](class_visualshader.md)) |const| [🔗](class_visualshader.md)

Returns the list of all nodes in the shader with the specified type.

----

[Vector2](class_vector2.md) **get_node_position**(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) |const| [🔗](class_visualshader.md)

Returns the position of the specified node within the shader graph.

----

[int](class_int.md) **get_valid_node_id**(type\: [Type](class_visualshader.md)) |const| [🔗](class_visualshader.md)

Returns next valid node ID that can be added to the shader graph.

----

[bool](class_bool.md) **has_varying**(name\: [String](class_string.md)) |const| [🔗](class_visualshader.md)

Returns `true` if the shader has a varying with the given `name`.

----

[bool](class_bool.md) **is_node_connection**(type\: [Type](class_visualshader.md), from_node\: [int](class_int.md), from_port\: [int](class_int.md), to_node\: [int](class_int.md), to_port\: [int](class_int.md)) |const| [🔗](class_visualshader.md)

Returns `true` if the specified node and port connection exists.

----

|void| **remove_node**(type\: [Type](class_visualshader.md), id\: [int](class_int.md)) [🔗](class_visualshader.md)

Removes the specified node from the shader.

----

|void| **remove_varying**(name\: [String](class_string.md)) [🔗](class_visualshader.md)

Removes a varying value node with the given `name`. Prints an error if a node with this name is not found.

----

|void| **replace_node**(type\: [Type](class_visualshader.md), id\: [int](class_int.md), new_class\: [StringName](class_stringname.md)) [🔗](class_visualshader.md)

Replaces the specified node with a node of new class type.

----

|void| **set_mode**(mode\: [Mode](class_shader.md)) [🔗](class_visualshader.md)

Sets the mode of this shader.

----

|void| **set_node_position**(type\: [Type](class_visualshader.md), id\: [int](class_int.md), position\: [Vector2](class_vector2.md)) [🔗](class_visualshader.md)

Sets the position of the specified node.
