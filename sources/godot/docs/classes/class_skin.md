---
title: "Skin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3d09d3fe4b88bc9a24e5d1ce6f8a50d7df0cf032cdcbe8f43febdbe65c8ddf8a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Skin

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A list of inverse bind poses and corresponding bones.

## Description

**Skin** contains a list of bind pose matrices and a list of either bone names if bones are named, or bone indices if bones are not named. The bind pose matrix, also called offset matrix or inverse bind matrix, is a [Transform3D](class_transform3d.md) offset that is multiplied with a bone's transform to get from vertex space to bone space.

## Methods

| \|void\| | [add_bind](class_skin.md)(bone\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) |
| --- | --- |
| \|void\| | [add_named_bind](class_skin.md)(name\: [String](class_string.md), pose\: [Transform3D](class_transform3d.md)) |
| \|void\| | [clear_binds](class_skin.md)() |
| [int](class_int.md) | [get_bind_bone](class_skin.md)(bind_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_bind_count](class_skin.md)() \|const\| |
| [StringName](class_stringname.md) | [get_bind_name](class_skin.md)(bind_index\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_bind_pose](class_skin.md)(bind_index\: [int](class_int.md)) \|const\| |
| \|void\| | [set_bind_bone](class_skin.md)(bind_index\: [int](class_int.md), bone\: [int](class_int.md)) |
| \|void\| | [set_bind_count](class_skin.md)(bind_count\: [int](class_int.md)) |
| \|void\| | [set_bind_name](class_skin.md)(bind_index\: [int](class_int.md), name\: [StringName](class_stringname.md)) |
| \|void\| | [set_bind_pose](class_skin.md)(bind_index\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) |

----

## Method Descriptions

|void| **add_bind**(bone\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) [🔗](class_skin.md)

Adds a bind pose matrix of `pose` and associated bone index `bone` to the bind pose list and increases the bind count by 1.

----

|void| **add_named_bind**(name\: [String](class_string.md), pose\: [Transform3D](class_transform3d.md)) [🔗](class_skin.md)

Like [add_bind()](class_skin.md) but adds a bone `name` instead of a bone index.

----

|void| **clear_binds**() [🔗](class_skin.md)

Clears the bind pose list.

----

[int](class_int.md) **get_bind_bone**(bind_index\: [int](class_int.md)) |const| [🔗](class_skin.md)

Returns the bone index associated with bind pose `bind_index`.

----

[int](class_int.md) **get_bind_count**() |const| [🔗](class_skin.md)

Returns the length of the bind pose list.

----

[StringName](class_stringname.md) **get_bind_name**(bind_index\: [int](class_int.md)) |const| [🔗](class_skin.md)

Returns the bone name associated with bind pose `bind_index`.

----

[Transform3D](class_transform3d.md) **get_bind_pose**(bind_index\: [int](class_int.md)) |const| [🔗](class_skin.md)

Returns the bind pose matrix at `bind_index`.

----

|void| **set_bind_bone**(bind_index\: [int](class_int.md), bone\: [int](class_int.md)) [🔗](class_skin.md)

Sets the bone index of bind pose `bind_index` to the given index `bone`.

----

|void| **set_bind_count**(bind_count\: [int](class_int.md)) [🔗](class_skin.md)

Resizes the bind pose list to a length of `bind_count`.

----

|void| **set_bind_name**(bind_index\: [int](class_int.md), name\: [StringName](class_stringname.md)) [🔗](class_skin.md)

Sets the name of the bone in bind pose `bind_index` to `name`.

----

|void| **set_bind_pose**(bind_index\: [int](class_int.md), pose\: [Transform3D](class_transform3d.md)) [🔗](class_skin.md)

Sets the bind pose `bind_index` with the given offset matrix `pose`.
