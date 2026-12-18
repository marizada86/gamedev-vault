---
title: "VisualShaderNodeGroupBase"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodegroupbase.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodegroupbase.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodegroupbase.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8ec2cde8a31d3bbed7512922da43969008d6340216175b3673c6b84f9d2c14b4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeGroupBase

**Inherits:** [VisualShaderNodeResizableBase](class_visualshadernoderesizablebase.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeExpression](class_visualshadernodeexpression.md)

Base class for a family of nodes with variable number of input and output ports within the visual shader graph.

## Description

Currently, has no direct usage, use the derived classes instead.

## Methods

| \|void\| | [add_input_port](class_visualshadernodegroupbase.md)(id\: [int](class_int.md), type\: [int](class_int.md), name\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [add_output_port](class_visualshadernodegroupbase.md)(id\: [int](class_int.md), type\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [clear_input_ports](class_visualshadernodegroupbase.md)() |
| \|void\| | [clear_output_ports](class_visualshadernodegroupbase.md)() |
| [int](class_int.md) | [get_free_input_port_id](class_visualshadernodegroupbase.md)() \|const\| |
| [int](class_int.md) | [get_free_output_port_id](class_visualshadernodegroupbase.md)() \|const\| |
| [int](class_int.md) | [get_input_port_count](class_visualshadernodegroupbase.md)() \|const\| |
| [String](class_string.md) | [get_inputs](class_visualshadernodegroupbase.md)() \|const\| |
| [int](class_int.md) | [get_output_port_count](class_visualshadernodegroupbase.md)() \|const\| |
| [String](class_string.md) | [get_outputs](class_visualshadernodegroupbase.md)() \|const\| |
| [bool](class_bool.md) | [has_input_port](class_visualshadernodegroupbase.md)(id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_output_port](class_visualshadernodegroupbase.md)(id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [is_valid_port_name](class_visualshadernodegroupbase.md)(name\: [String](class_string.md)) \|const\| |
| \|void\| | [remove_input_port](class_visualshadernodegroupbase.md)(id\: [int](class_int.md)) |
| \|void\| | [remove_output_port](class_visualshadernodegroupbase.md)(id\: [int](class_int.md)) |
| \|void\| | [set_input_port_name](class_visualshadernodegroupbase.md)(id\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_input_port_type](class_visualshadernodegroupbase.md)(id\: [int](class_int.md), type\: [int](class_int.md)) |
| \|void\| | [set_inputs](class_visualshadernodegroupbase.md)(inputs\: [String](class_string.md)) |
| \|void\| | [set_output_port_name](class_visualshadernodegroupbase.md)(id\: [int](class_int.md), name\: [String](class_string.md)) |
| \|void\| | [set_output_port_type](class_visualshadernodegroupbase.md)(id\: [int](class_int.md), type\: [int](class_int.md)) |
| \|void\| | [set_outputs](class_visualshadernodegroupbase.md)(outputs\: [String](class_string.md)) |

----

## Method Descriptions

|void| **add_input_port**(id\: [int](class_int.md), type\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_visualshadernodegroupbase.md)

Adds an input port with the specified `type` (see [PortType](class_visualshadernode.md)) and `name`.

----

|void| **add_output_port**(id\: [int](class_int.md), type\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_visualshadernodegroupbase.md)

Adds an output port with the specified `type` (see [PortType](class_visualshadernode.md)) and `name`.

----

|void| **clear_input_ports**() [🔗](class_visualshadernodegroupbase.md)

Removes all previously specified input ports.

----

|void| **clear_output_ports**() [🔗](class_visualshadernodegroupbase.md)

Removes all previously specified output ports.

----

[int](class_int.md) **get_free_input_port_id**() |const| [🔗](class_visualshadernodegroupbase.md)

Returns a free input port ID which can be used in [add_input_port()](class_visualshadernodegroupbase.md).

----

[int](class_int.md) **get_free_output_port_id**() |const| [🔗](class_visualshadernodegroupbase.md)

Returns a free output port ID which can be used in [add_output_port()](class_visualshadernodegroupbase.md).

----

[int](class_int.md) **get_input_port_count**() |const| [🔗](class_visualshadernodegroupbase.md)

Returns the number of input ports in use. Alternative for [get_free_input_port_id()](class_visualshadernodegroupbase.md).

----

[String](class_string.md) **get_inputs**() |const| [🔗](class_visualshadernodegroupbase.md)

Returns a [String](class_string.md) description of the input ports as a colon-separated list using the format `id,type,name;` (see [add_input_port()](class_visualshadernodegroupbase.md)).

----

[int](class_int.md) **get_output_port_count**() |const| [🔗](class_visualshadernodegroupbase.md)

Returns the number of output ports in use. Alternative for [get_free_output_port_id()](class_visualshadernodegroupbase.md).

----

[String](class_string.md) **get_outputs**() |const| [🔗](class_visualshadernodegroupbase.md)

Returns a [String](class_string.md) description of the output ports as a colon-separated list using the format `id,type,name;` (see [add_output_port()](class_visualshadernodegroupbase.md)).

----

[bool](class_bool.md) **has_input_port**(id\: [int](class_int.md)) |const| [🔗](class_visualshadernodegroupbase.md)

Returns `true` if the specified input port exists.

----

[bool](class_bool.md) **has_output_port**(id\: [int](class_int.md)) |const| [🔗](class_visualshadernodegroupbase.md)

Returns `true` if the specified output port exists.

----

[bool](class_bool.md) **is_valid_port_name**(name\: [String](class_string.md)) |const| [🔗](class_visualshadernodegroupbase.md)

Returns `true` if the specified port name does not override an existed port name and is valid within the shader.

----

|void| **remove_input_port**(id\: [int](class_int.md)) [🔗](class_visualshadernodegroupbase.md)

Removes the specified input port.

----

|void| **remove_output_port**(id\: [int](class_int.md)) [🔗](class_visualshadernodegroupbase.md)

Removes the specified output port.

----

|void| **set_input_port_name**(id\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_visualshadernodegroupbase.md)

Renames the specified input port.

----

|void| **set_input_port_type**(id\: [int](class_int.md), type\: [int](class_int.md)) [🔗](class_visualshadernodegroupbase.md)

Sets the specified input port's type (see [PortType](class_visualshadernode.md)).

----

|void| **set_inputs**(inputs\: [String](class_string.md)) [🔗](class_visualshadernodegroupbase.md)

Defines all input ports using a [String](class_string.md) formatted as a colon-separated list: `id,type,name;` (see [add_input_port()](class_visualshadernodegroupbase.md)).

----

|void| **set_output_port_name**(id\: [int](class_int.md), name\: [String](class_string.md)) [🔗](class_visualshadernodegroupbase.md)

Renames the specified output port.

----

|void| **set_output_port_type**(id\: [int](class_int.md), type\: [int](class_int.md)) [🔗](class_visualshadernodegroupbase.md)

Sets the specified output port's type (see [PortType](class_visualshadernode.md)).

----

|void| **set_outputs**(outputs\: [String](class_string.md)) [🔗](class_visualshadernodegroupbase.md)

Defines all output ports using a [String](class_string.md) formatted as a colon-separated list: `id,type,name;` (see [add_output_port()](class_visualshadernodegroupbase.md)).
