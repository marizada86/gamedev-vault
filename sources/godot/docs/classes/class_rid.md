---
title: "RID"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_rid.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_rid.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_rid.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 55ddb18485bde0a65f70bb4e16217b1152da1e20b22214b609b413c0fee22918
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RID

A handle for a [Resource](class_resource.md)'s unique identifier.

## Description

The RID [Variant](class_variant.md) type is used to access a low-level resource by its unique ID. RIDs are opaque, which means they do not grant access to the resource by themselves. They are used by the low-level server classes, such as [DisplayServer](class_displayserver.md), [RenderingServer](class_renderingserver.md), [TextServer](class_textserver.md), etc.

A low-level resource may correspond to a high-level [Resource](class_resource.md), such as [Texture](class_texture.md) or [Mesh](class_mesh.md).

**Note:** RIDs are only useful during the current session. It won't correspond to a similar resource if sent over a network, or loaded from a file at a later time.

**Note:** In a boolean context, an RID will evaluate to `false` if it has the invalid ID `0`. Otherwise, an RID will always evaluate to `true`. This is equivalent to calling [is_valid()](class_rid.md).

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Constructors

| [RID](class_rid.md) | [RID](class_rid.md)() |
| --- | --- |
| [RID](class_rid.md) | [RID](class_rid.md)(from\: [RID](class_rid.md)) |

## Methods

| [int](class_int.md) | [get_id](class_rid.md)() \|const\| |
| --- | --- |
| [bool](class_bool.md) | [is_valid](class_rid.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_rid.md)(right\: [RID](class_rid.md)) |
| --- | --- |
| [bool](class_bool.md) | `operator \`(right\: [RID](class_rid.md)) |
| [bool](class_bool.md) | `operator \`(right\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [operator ==](class_rid.md)(right\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [operator >](class_rid.md)(right\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [operator >=](class_rid.md)(right\: [RID](class_rid.md)) |

----

## Constructor Descriptions

[RID](class_rid.md) **RID**() [🔗](class_rid.md)

Constructs an empty **RID** with the invalid ID `0`.

----

[RID](class_rid.md) **RID**(from\: [RID](class_rid.md))

Constructs an **RID** as a copy of the given **RID**.

----

## Method Descriptions

[int](class_int.md) **get_id**() |const| [🔗](class_rid.md)

Returns the ID of the referenced low-level resource.

----

[bool](class_bool.md) **is_valid**() |const| [🔗](class_rid.md)

Returns `true` if the **RID** is not `0`.

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [RID](class_rid.md)) [🔗](class_rid.md)

Returns `true` if the **RID**s are not equal.

----

[bool](class_bool.md) **operator <**(right\: [RID](class_rid.md)) [🔗](class_rid.md)

Returns `true` if the **RID**'s ID is less than `right`'s ID.

----

[bool](class_bool.md) **operator <=**(right\: [RID](class_rid.md)) [🔗](class_rid.md)

Returns `true` if the **RID**'s ID is less than or equal to `right`'s ID.

----

[bool](class_bool.md) **operator ==**(right\: [RID](class_rid.md)) [🔗](class_rid.md)

Returns `true` if both **RID**s are equal, which means they both refer to the same low-level resource.

----

[bool](class_bool.md) **operator >**(right\: [RID](class_rid.md)) [🔗](class_rid.md)

Returns `true` if the **RID**'s ID is greater than `right`'s ID.

----

[bool](class_bool.md) **operator >=**(right\: [RID](class_rid.md)) [🔗](class_rid.md)

Returns `true` if the **RID**'s ID is greater than or equal to `right`'s ID.
