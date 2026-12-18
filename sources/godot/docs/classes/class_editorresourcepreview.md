---
title: "EditorResourcePreview"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorresourcepreview.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorresourcepreview.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorresourcepreview.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8d5530ab88fc61560bd6d14b0cbb465881d0da544c586c188b3fb5f716b48eda
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorResourcePreview

**Inherits:** [Node](class_node.md) **<** [Object](class_object.md)

A node used to generate previews of resources or files.

## Description

This node is used to generate previews for resources or files.

**Note:** This class shouldn't be instantiated directly. Instead, access the singleton using [EditorInterface.get_resource_previewer()](class_editorinterface.md).

## Methods

| \|void\| | [add_preview_generator](class_editorresourcepreview.md)(generator\: [EditorResourcePreviewGenerator](class_editorresourcepreviewgenerator.md)) |
| --- | --- |
| \|void\| | [check_for_invalidation](class_editorresourcepreview.md)(path\: [String](class_string.md)) |
| \|void\| | [queue_edited_resource_preview](class_editorresourcepreview.md)(resource\: [Resource](class_resource.md), receiver\: [Object](class_object.md), receiver_func\: [StringName](class_stringname.md), userdata\: [Variant](class_variant.md)) |
| \|void\| | [queue_resource_preview](class_editorresourcepreview.md)(path\: [String](class_string.md), receiver\: [Object](class_object.md), receiver_func\: [StringName](class_stringname.md), userdata\: [Variant](class_variant.md)) |
| \|void\| | [remove_preview_generator](class_editorresourcepreview.md)(generator\: [EditorResourcePreviewGenerator](class_editorresourcepreviewgenerator.md)) |

----

## Signals

**preview_invalidated**(path\: [String](class_string.md)) [🔗](class_editorresourcepreview.md)

Emitted if a preview was invalidated (changed). `path` corresponds to the path of the preview.

----

## Method Descriptions

|void| **add_preview_generator**(generator\: [EditorResourcePreviewGenerator](class_editorresourcepreviewgenerator.md)) [🔗](class_editorresourcepreview.md)

Create an own, custom preview generator.

----

|void| **check_for_invalidation**(path\: [String](class_string.md)) [🔗](class_editorresourcepreview.md)

Check if the resource changed, if so, it will be invalidated and the corresponding signal emitted.

----

|void| **queue_edited_resource_preview**(resource\: [Resource](class_resource.md), receiver\: [Object](class_object.md), receiver_func\: [StringName](class_stringname.md), userdata\: [Variant](class_variant.md)) [🔗](class_editorresourcepreview.md)

Queue the `resource` being edited for preview. Once the preview is ready, the `receiver`'s `receiver_func` will be called. The `receiver_func` must take the following four arguments: [String](class_string.md) path, [Texture2D](class_texture2d.md) preview, [Texture2D](class_texture2d.md) thumbnail_preview, [Variant](class_variant.md) userdata. `userdata` can be anything, and will be returned when `receiver_func` is called.

**Note:** If it was not possible to create the preview the `receiver_func` will still be called, but the preview will be `null`.

----

|void| **queue_resource_preview**(path\: [String](class_string.md), receiver\: [Object](class_object.md), receiver_func\: [StringName](class_stringname.md), userdata\: [Variant](class_variant.md)) [🔗](class_editorresourcepreview.md)

Queue a resource file located at `path` for preview. Once the preview is ready, the `receiver`'s `receiver_func` will be called. The `receiver_func` must take the following four arguments: [String](class_string.md) path, [Texture2D](class_texture2d.md) preview, [Texture2D](class_texture2d.md) thumbnail_preview, [Variant](class_variant.md) userdata. `userdata` can be anything, and will be returned when `receiver_func` is called.

**Note:** If it was not possible to create the preview the `receiver_func` will still be called, but the preview will be `null`.

----

|void| **remove_preview_generator**(generator\: [EditorResourcePreviewGenerator](class_editorresourcepreviewgenerator.md)) [🔗](class_editorresourcepreview.md)

Removes a custom preview generator.
