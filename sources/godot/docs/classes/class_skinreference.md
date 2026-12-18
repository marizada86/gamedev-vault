---
title: "SkinReference"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_skinreference.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_skinreference.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_skinreference.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 25361bc3ed03f2789e6ebeb8d0223c6c1ff2c376eb02ee28dfd6f5b64960012c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SkinReference

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A reference-counted holder object for a skeleton RID used in the [RenderingServer](class_renderingserver.md).

## Description

An internal object containing a mapping from a [Skin](class_skin.md) used within the context of a particular [MeshInstance3D](class_meshinstance3d.md) to refer to the skeleton's [RID](class_rid.md) in the RenderingServer.

See also [MeshInstance3D.get_skin_reference()](class_meshinstance3d.md) and [RenderingServer.instance_attach_skeleton()](class_renderingserver.md).

Note that despite the similar naming, the skeleton RID used in the [RenderingServer](class_renderingserver.md) does not have a direct one-to-one correspondence to a [Skeleton3D](class_skeleton3d.md) node.

In particular, a [Skeleton3D](class_skeleton3d.md) node with no [MeshInstance3D](class_meshinstance3d.md) children may be unknown to the [RenderingServer](class_renderingserver.md).

On the other hand, a [Skeleton3D](class_skeleton3d.md) with multiple [MeshInstance3D](class_meshinstance3d.md) nodes which each have different [MeshInstance3D.skin](class_meshinstance3d.md) objects may have multiple SkinReference instances (and hence, multiple skeleton [RID](class_rid.md)s).

## Methods

| [RID](class_rid.md) | [get_skeleton](class_skinreference.md)() \|const\| |
| --- | --- |
| [Skin](class_skin.md) | [get_skin](class_skinreference.md)() \|const\| |

----

## Method Descriptions

[RID](class_rid.md) **get_skeleton**() |const| [🔗](class_skinreference.md)

Returns the [RID](class_rid.md) owned by this SkinReference, as returned by [RenderingServer.skeleton_create()](class_renderingserver.md).

----

[Skin](class_skin.md) **get_skin**() |const| [🔗](class_skinreference.md)

Returns the [Skin](class_skin.md) connected to this SkinReference. In the case of [MeshInstance3D](class_meshinstance3d.md) with no [MeshInstance3D.skin](class_meshinstance3d.md) assigned, this will reference an internal default [Skin](class_skin.md) owned by that [MeshInstance3D](class_meshinstance3d.md).

Note that a single [Skin](class_skin.md) may have more than one **SkinReference** in the case that it is shared by meshes across multiple [Skeleton3D](class_skeleton3d.md) nodes.
