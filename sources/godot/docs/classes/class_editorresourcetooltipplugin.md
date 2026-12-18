---
title: "EditorResourceTooltipPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorresourcetooltipplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorresourcetooltipplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorresourcetooltipplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c35d1f332af4e18bb7ea64ed7a580cf3a0ddda159bd8bfeeabb8f474ce0f1c97
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorResourceTooltipPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A plugin that advanced tooltip for its handled resource type.

## Description

Resource tooltip plugins are used by [FileSystemDock](class_filesystemdock.md) to generate customized tooltips for specific resources. E.g. tooltip for a [Texture2D](class_texture2d.md) displays a bigger preview and the texture's dimensions.

A plugin must be first registered with [FileSystemDock.add_resource_tooltip_plugin()](class_filesystemdock.md). When the user hovers a resource in filesystem dock which is handled by the plugin, [_make_tooltip_for_path()](class_editorresourcetooltipplugin.md) is called to create the tooltip. It works similarly to [Control._make_custom_tooltip()](class_control.md).

## Methods

| [bool](class_bool.md) | [_handles](class_editorresourcetooltipplugin.md)(type\: [String](class_string.md)) \|virtual\| \|const\| |
| --- | --- |
| [Control](class_control.md) | [_make_tooltip_for_path](class_editorresourcetooltipplugin.md)(path\: [String](class_string.md), metadata\: [Dictionary](class_dictionary.md), base\: [Control](class_control.md)) \|virtual\| \|const\| |
| \|void\| | [request_thumbnail](class_editorresourcetooltipplugin.md)(path\: [String](class_string.md), control\: [TextureRect](class_texturerect.md)) \|const\| |

----

## Method Descriptions

[bool](class_bool.md) **_handles**(type\: [String](class_string.md)) |virtual| |const| [🔗](class_editorresourcetooltipplugin.md)

Return `true` if the plugin is going to handle the given [Resource](class_resource.md) `type`.

----

[Control](class_control.md) **_make_tooltip_for_path**(path\: [String](class_string.md), metadata\: [Dictionary](class_dictionary.md), base\: [Control](class_control.md)) |virtual| |const| [🔗](class_editorresourcetooltipplugin.md)

Create and return a tooltip that will be displayed when the user hovers a resource under the given `path` in filesystem dock.

The `metadata` dictionary is provided by preview generator (see [EditorResourcePreviewGenerator._generate()](class_editorresourcepreviewgenerator.md)).

`base` is the base default tooltip, which is a [VBoxContainer](class_vboxcontainer.md) with a file name, type and size labels. If another plugin handled the same file type, `base` will be output from the previous plugin. For best result, make sure the base tooltip is part of the returned [Control](class_control.md).

**Note:** It's unadvised to use [ResourceLoader.load()](class_resourceloader.md), especially with heavy resources like models or textures, because it will make the editor unresponsive when creating the tooltip. You can use [request_thumbnail()](class_editorresourcetooltipplugin.md) if you want to display a preview in your tooltip.

**Note:** If you decide to discard the `base`, make sure to call [Node.queue_free()](class_node.md), because it's not freed automatically.

```
func _make_tooltip_for_path(path, metadata, base):
    var t_rect = TextureRect.new()
    request_thumbnail(path, t_rect)
    base.add_child(t_rect) # The TextureRect will appear at the bottom of the tooltip.
    return base
```

----

|void| **request_thumbnail**(path\: [String](class_string.md), control\: [TextureRect](class_texturerect.md)) |const| [🔗](class_editorresourcetooltipplugin.md)

Requests a thumbnail for the given [TextureRect](class_texturerect.md). The thumbnail is created asynchronously by [EditorResourcePreview](class_editorresourcepreview.md) and automatically set when available.
