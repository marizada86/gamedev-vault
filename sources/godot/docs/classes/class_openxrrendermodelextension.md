---
title: "OpenXRRenderModelExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrrendermodelextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrrendermodelextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrrendermodelextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 720e6c0553844ccdfc24101bdbdae311cba81344651a0e8ee5c7d12d786e4bff
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRRenderModelExtension

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

This class implements the OpenXR Render Model Extension.

## Description

This class implements the OpenXR Render Model Extension, if enabled it will maintain a list of active render models and provides an interface to the render model data.

## Methods

| [bool](class_bool.md) | [is_active](class_openxrrendermodelextension.md)() \|const\| |
| --- | --- |
| [RID](class_rid.md) | [render_model_create](class_openxrrendermodelextension.md)(render_model_id\: [int](class_int.md)) |
| \|void\| | [render_model_destroy](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md)) |
| [Array](class_array.md)\[[RID](class_rid.md)\] | [render_model_get_all](class_openxrrendermodelextension.md)() |
| [int](class_int.md) | [render_model_get_animatable_node_count](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md)) \|const\| |
| [String](class_string.md) | [render_model_get_animatable_node_name](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [render_model_get_animatable_node_transform](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [TrackingConfidence](class_xrpose.md) | [render_model_get_confidence](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [render_model_get_root_transform](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md)) \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [render_model_get_subaction_paths](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md)) |
| [String](class_string.md) | [render_model_get_top_level_path](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md)) \|const\| |
| [bool](class_bool.md) | [render_model_is_animatable_node_visible](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md), index\: [int](class_int.md)) \|const\| |
| [Node3D](class_node3d.md) | [render_model_new_scene_instance](class_openxrrendermodelextension.md)(render_model\: [RID](class_rid.md)) \|const\| |

----

## Signals

**render_model_added**(render_model\: [RID](class_rid.md)) [🔗](class_openxrrendermodelextension.md)

Emitted when a new render model is added.

----

**render_model_removed**(render_model\: [RID](class_rid.md)) [🔗](class_openxrrendermodelextension.md)

Emitted when a render model is removed.

----

**render_model_top_level_path_changed**(render_model\: [RID](class_rid.md)) [🔗](class_openxrrendermodelextension.md)

Emitted when the top level path associated with a render model changed.

----

## Method Descriptions

[bool](class_bool.md) **is_active**() |const| [🔗](class_openxrrendermodelextension.md)

Returns `true` if OpenXR's render model extension is supported and enabled.

**Note:** This only returns a valid value after OpenXR has been initialized.

----

[RID](class_rid.md) **render_model_create**(render_model_id\: [int](class_int.md)) [🔗](class_openxrrendermodelextension.md)

Creates a render model object within OpenXR using a render model id.

**Note:** This function is exposed for dependent OpenXR extensions that provide render model ids to be used with the render model extension.

----

|void| **render_model_destroy**(render_model\: [RID](class_rid.md)) [🔗](class_openxrrendermodelextension.md)

Destroys a render model object within OpenXR that was previously created with [render_model_create()](class_openxrrendermodelextension.md).

**Note:** This function is exposed for dependent OpenXR extensions that provide render model ids to be used with the render model extension.

----

[Array](class_array.md)\[[RID](class_rid.md)\] **render_model_get_all**() [🔗](class_openxrrendermodelextension.md)

Returns an array of all currently active render models registered with this extension.

----

[int](class_int.md) **render_model_get_animatable_node_count**(render_model\: [RID](class_rid.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns the number of animatable nodes this render model has.

----

[String](class_string.md) **render_model_get_animatable_node_name**(render_model\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns the name of the given animatable node.

----

[Transform3D](class_transform3d.md) **render_model_get_animatable_node_transform**(render_model\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns the current local transform for an animatable node. This is updated every frame.

----

[TrackingConfidence](class_xrpose.md) **render_model_get_confidence**(render_model\: [RID](class_rid.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns the tracking confidence of the tracking data for the render model.

----

[Transform3D](class_transform3d.md) **render_model_get_root_transform**(render_model\: [RID](class_rid.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns the root transform of a render model. This is the tracked position relative to our [XROrigin3D](class_xrorigin3d.md) node.

----

[PackedStringArray](class_packedstringarray.md) **render_model_get_subaction_paths**(render_model\: [RID](class_rid.md)) [🔗](class_openxrrendermodelextension.md)

Returns a list of active subaction paths for this `render_model`.

**Note:** If different devices are bound to your actions than available in suggested interaction bindings, this information shows paths related to the interaction bindings being mimicked by that device.

----

[String](class_string.md) **render_model_get_top_level_path**(render_model\: [RID](class_rid.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns the top level path associated with this `render_model`. If provided this identifies whether the render model is associated with the player's hands or other body part.

----

[bool](class_bool.md) **render_model_is_animatable_node_visible**(render_model\: [RID](class_rid.md), index\: [int](class_int.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns `true` if this animatable node should be visible.

----

[Node3D](class_node3d.md) **render_model_new_scene_instance**(render_model\: [RID](class_rid.md)) |const| [🔗](class_openxrrendermodelextension.md)

Returns an instance of a subscene that contains all [MeshInstance3D](class_meshinstance3d.md) nodes that allow you to visualize the render model.
