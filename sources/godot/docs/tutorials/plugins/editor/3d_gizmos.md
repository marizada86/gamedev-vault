---
title: "3D gizmo plugins"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/plugins/editor/3d_gizmos.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/plugins/editor/3d_gizmos.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/plugins/editor/3d_gizmos.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 53a5400b068d21810d2d24377a34b72c87a4d81d69b3b61913099dae8e5f7e5b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# 3D gizmo plugins

## Introduction

3D gizmo plugins are used by the editor and custom plugins to define the
gizmos attached to any kind of Node3D node.

This tutorial shows the two main approaches to defining your own custom
gizmos. The first option works well for simple gizmos and creates less clutter in
your plugin structure, and the second one will let you store some per-gizmo data.

> **Note**
> This tutorial assumes you already know how to make generic plugins. If
>
> in doubt, refer to the [Making plugins](making_plugins.md) page.

## The EditorNode3DGizmoPlugin

Regardless of the approach we choose, we will need to create a new
[EditorNode3DGizmoPlugin](../../../classes/class_editornode3dgizmoplugin.md). This will allow
us to set a name for the new gizmo type and define other behaviors such as whether
the gizmo can be hidden or not.

This would be a basic setup:

```
# my_custom_gizmo_plugin.gd
extends EditorNode3DGizmoPlugin

func _get_gizmo_name():
    return "CustomNode"
```

```
# MyCustomEditorPlugin.gd
@tool
extends EditorPlugin

const MyCustomGizmoPlugin = preload("res://addons/my-addon/my_custom_gizmo_plugin.gd")

var gizmo_plugin = MyCustomGizmoPlugin.new()

func _enter_tree():
    add_node_3d_gizmo_plugin(gizmo_plugin)

func _exit_tree():
    remove_node_3d_gizmo_plugin(gizmo_plugin)
```

For simple gizmos, inheriting [EditorNode3DGizmoPlugin](../../../classes/class_editornode3dgizmoplugin.md)
is enough. If you want to store some per-gizmo data, you should go with the second approach.

## Simple approach

The first step is to, in our custom gizmo plugin, override the [_has_gizmo()](../../../classes/class_editornode3dgizmoplugin.md)
method so that it returns `true` when the node parameter is of our target type.

```
# ...

func _has_gizmo(node):
    return node is MyCustomNode3D

# ...
```

Then we can override methods like [_redraw()](../../../classes/class_editornode3dgizmoplugin.md)
or all the handle related ones.

```
# ...

func _init():
    create_material("main", Color(1, 0, 0))
    create_handle_material("handles")

func _redraw(gizmo):
    gizmo.clear()

    var node3d = gizmo.get_node_3d()

    var lines = PackedVector3Array()

    lines.push_back(Vector3(0, 1, 0))
    lines.push_back(Vector3(0, node3d.my_custom_value, 0))

    var handles = PackedVector3Array()

    handles.push_back(Vector3(0, 1, 0))
    handles.push_back(Vector3(0, node3d.my_custom_value, 0))

    gizmo.add_lines(lines, get_material("main", gizmo), false)
    gizmo.add_handles(handles, get_material("handles", gizmo), [])

# ...
```

Note that we created a material in the `_init` method, and retrieved it in the `_redraw`
method using [get_material()](../../../classes/class_editornode3dgizmoplugin.md). This
method retrieves one of the material's variants depending on the state of the gizmo
(selected and/or editable).

So the final plugin would look somewhat like this:

```
extends EditorNode3DGizmoPlugin

const MyCustomNode3D = preload("res://addons/my-addon/my_custom_node_3d.gd")

func _init():
    create_material("main", Color(1,0,0))
    create_handle_material("handles")

func _has_gizmo(node):
    return node is MyCustomNode3D

func _redraw(gizmo):
    gizmo.clear()

    var node3d = gizmo.get_node_3d()

    var lines = PackedVector3Array()

    lines.push_back(Vector3(0, 1, 0))
    lines.push_back(Vector3(0, node3d.my_custom_value, 0))

    var handles = PackedVector3Array()

    handles.push_back(Vector3(0, 1, 0))
    handles.push_back(Vector3(0, node3d.my_custom_value, 0))

    gizmo.add_lines(lines, get_material("main", gizmo), false)
    gizmo.add_handles(handles, get_material("handles", gizmo), [])

# You should implement the rest of handle-related callbacks
# (_get_handle_name(), _get_handle_value(), _commit_handle(), ...).
```

Note that we just added some handles in the `_redraw` method, but we still need to implement
the rest of handle-related callbacks in [EditorNode3DGizmoPlugin](../../../classes/class_editornode3dgizmoplugin.md)
to get properly working handles.

## Alternative approach

In some cases we want to provide our own implementation of [EditorNode3DGizmo](../../../classes/class_editornode3dgizmo.md),
maybe because we want to have some state stored in each gizmo or because we are porting
an old gizmo plugin and we don't want to go through the rewriting process.

In these cases all we need to do is, in our new gizmo plugin, override
[_create_gizmo()](../../../classes/class_editornode3dgizmoplugin.md), so it returns our custom gizmo implementation
for the Node3D nodes we want to target.

```
# my_custom_gizmo_plugin.gd
extends EditorNode3DGizmoPlugin

const MyCustomNode3D = preload("res://addons/my-addon/my_custom_node_3d.gd")
const MyCustomGizmo = preload("res://addons/my-addon/my_custom_gizmo.gd")

func _init():
    create_material("main", Color(1, 0, 0))
    create_handle_material("handles")

func _create_gizmo(node):
    if node is MyCustomNode3D:
        return MyCustomGizmo.new()
    else:
        return null
```

This way all the gizmo logic and drawing methods can be implemented in a new class extending
[EditorNode3DGizmo](../../../classes/class_editornode3dgizmo.md), like so:

```
# my_custom_gizmo.gd
extends EditorNode3DGizmo

# You can store data in the gizmo itself (more useful when working with handles).
var gizmo_size = 3.0

func _redraw():
    clear()

    var node3d = get_node_3d()

    var lines = PackedVector3Array()

    lines.push_back(Vector3(0, 1, 0))
    lines.push_back(Vector3(gizmo_size, node3d.my_custom_value, 0))

    var handles = PackedVector3Array()

    handles.push_back(Vector3(0, 1, 0))
    handles.push_back(Vector3(gizmo_size, node3d.my_custom_value, 0))

    var material = get_plugin().get_material("main", self)
    add_lines(lines, material, false)

    var handles_material = get_plugin().get_material("handles", self)
    add_handles(handles, handles_material, [])

# You should implement the rest of handle-related callbacks
# (_get_handle_name(), _get_handle_value(), _commit_handle(), ...).
```

Note that we just added some handles in the `_redraw` method, but we still need to implement
the rest of handle-related callbacks in [EditorNode3DGizmo](../../../classes/class_editornode3dgizmo.md)
to get properly working handles.
