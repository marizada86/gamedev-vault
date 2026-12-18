---
title: "InstancePlaceholder"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_instanceplaceholder.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_instanceplaceholder.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_instanceplaceholder.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c6390526b7aa96d0a0ab7830ea9de357ac59fee62b774b4dc2b94b7512c1126c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InstancePlaceholder

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

Placeholder for the root [Node](class_node.md) of a [PackedScene](class_packedscene.md).

## Description

Turning on the option **Load As Placeholder** for an instantiated scene in the editor causes it to be replaced by an **InstancePlaceholder** when running the game, this will not replace the node in the editor. This makes it possible to delay actually loading the scene until calling [create_instance()](class_instanceplaceholder.md). This is useful to avoid loading large scenes all at once by loading parts of it selectively.

**Note:** Like [Node](class_node.md), **InstancePlaceholder** does not have a transform. This causes any child nodes to be positioned relatively to the [Viewport](class_viewport.md) origin, rather than their parent as displayed in the editor. Replacing the placeholder with a scene with a transform will transform children relatively to their parent again.

## Methods

| [Node](class_node.md) | [create_instance](class_instanceplaceholder.md)(replace\: [bool](class_bool.md) = false, custom_scene\: [PackedScene](class_packedscene.md) = null) |
| --- | --- |
| [String](class_string.md) | [get_instance_path](class_instanceplaceholder.md)() \|const\| |
| [Dictionary](class_dictionary.md) | [get_stored_values](class_instanceplaceholder.md)(with_order\: [bool](class_bool.md) = false) |

----

## Method Descriptions

[Node](class_node.md) **create_instance**(replace\: [bool](class_bool.md) = false, custom_scene\: [PackedScene](class_packedscene.md) = null) [🔗](class_instanceplaceholder.md)

Call this method to actually load in the node. The created node will be placed as a sibling *above* the **InstancePlaceholder** in the scene tree. The [Node](class_node.md)'s reference is also returned for convenience.

**Note:** [create_instance()](class_instanceplaceholder.md) is not thread-safe. Use [Object.call_deferred()](class_object.md) if calling from a thread.

----

[String](class_string.md) **get_instance_path**() |const| [🔗](class_instanceplaceholder.md)

Gets the path to the [PackedScene](class_packedscene.md) resource file that is loaded by default when calling [create_instance()](class_instanceplaceholder.md). Not thread-safe. Use [Object.call_deferred()](class_object.md) if calling from a thread.

----

[Dictionary](class_dictionary.md) **get_stored_values**(with_order\: [bool](class_bool.md) = false) [🔗](class_instanceplaceholder.md)

Returns the list of properties that will be applied to the node when [create_instance()](class_instanceplaceholder.md) is called.

If `with_order` is `true`, a key named `.order` (note the leading period) is added to the dictionary. This `.order` key is an [Array](class_array.md) of [String](class_string.md) property names specifying the order in which properties will be applied (with index 0 being the first).
