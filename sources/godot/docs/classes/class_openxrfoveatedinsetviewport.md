---
title: "OpenXRFoveatedInsetViewport"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrfoveatedinsetviewport.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrfoveatedinsetviewport.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrfoveatedinsetviewport.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 70bd41a5e1233bf818750ec76b67953f35a1a94fe9e49a6aee44703a862f3d80
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRFoveatedInsetViewport

**Inherits:** [SubViewport](class_subviewport.md) **<** [Viewport](class_viewport.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

This viewport is used for rendering our foveated inset.

## Description

This viewport is used for rendering our foveated inset. When foveated inset rendering is supported OpenXR will create and configure this viewport correctly and use its output. The viewport will be available after OpenXR reaches the "begun" state. You can access it by calling `get_tree().get_root().get_node("OpenXRFoveatedInsetViewport")` at this time.

## Properties

| [int](class_int.md) | process_priority | `99999` (overrides [Node](class_node.md)) |
| --- | --- | --- |
| [UpdateMode](class_subviewport.md) | render_target_update_mode | `0` (overrides [SubViewport](class_subviewport.md)) |

## Methods

| [XRCamera3D](class_xrcamera3d.md) | [get_xr_camera3d](class_openxrfoveatedinsetviewport.md)() \|const\| |
| --- | --- |
| [XROrigin3D](class_xrorigin3d.md) | [get_xr_origin3d](class_openxrfoveatedinsetviewport.md)() \|const\| |

----

## Method Descriptions

[XRCamera3D](class_xrcamera3d.md) **get_xr_camera3d**() |const| [🔗](class_openxrfoveatedinsetviewport.md)

Returns the [XRCamera3D](class_xrcamera3d.md) node used for rendering the foveated inset.

----

[XROrigin3D](class_xrorigin3d.md) **get_xr_origin3d**() |const| [🔗](class_openxrfoveatedinsetviewport.md)

Returns the [XROrigin3D](class_xrorigin3d.md) node used for tracking the foveated inset. Our built-in logic handles positioning this node. It will copy the position and orientation of the [XROrigin3D](class_xrorigin3d.md) node marked as current.
