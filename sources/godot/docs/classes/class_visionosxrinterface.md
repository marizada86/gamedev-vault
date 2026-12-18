---
title: "VisionOSXRInterface"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visionosxrinterface.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visionosxrinterface.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visionosxrinterface.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 53a44fc7f6cc8b36203da2d908625b66719475bc39b6891db0960f93ea145cce
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisionOSXRInterface

**Inherits:** [XRInterface](class_xrinterface.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

visionOS XR implementation for rendering in immersive mode, hand tracking, and controller tracking.

## Description

This is a visionOS XR implementation. It has three modules:

- the CompositorServices module, to render with Godot in immersive mode

- the hand tracking module, using Apple's ARKit

- the spatial controller module, using Apple's ARKit and GCController.

Those modules can be enabled/disabled independently. The rendering module uses the CompositorServices framework to render an Immersive scene. It supports the full and mixed immersion modes. To use this module, you must set the [EditorExportPlatformVisionOS.application/app_role](class_editorexportplatformvisionos.md) export setting to `Immersive`. You can choose the immersion style using the [EditorExportPlatformVisionOS.application/immersion_style](class_editorexportplatformvisionos.md) export setting. You must use the Metal rendering driver, and only the Mobile renderer is supported for now. You can initialize this interface in the [Node._ready()](class_node.md) method of any of your nodes as follows:

```
func _ready() -> void:
    var interface = XRServer.find_interface("visionOS")
    if interface and interface.initialize():
        var viewport : Viewport = get_viewport()
        viewport.use_xr = true
        viewport.vrs_mode = Viewport.VRS_XR
        viewport.use_hdr_2d = true
```

Do not initialize the XR interface in the [Node._process()](class_node.md) method, as this will initialize it at some unspecified point in the middle of the frame rendering, possibly causing incorrect visionOS API usage.

Enable the hand tracking module with the [ProjectSettings.xr/visionos/enable_hand_tracking](class_projectsettings.md) project setting. It will populate the `"/user/hand_tracker/left"` and `"/user/hand_tracker/right"` XRHandTrackers.

Enable the spatial controller module using the [ProjectSettings.xr/visionos/enable_controller_tracking](class_projectsettings.md) project setting. It will populate the `"left_hand"` and `"right_hand"` reserved XRController trackers.

## Properties

| [ImmersionStyle](class_visionosxrinterface.md) | [immersion_style](class_visionosxrinterface.md) | `0` |
| --- | --- | --- |
| [Visibility](class_visionosxrinterface.md) | [persistent_system_overlays](class_visionosxrinterface.md) | `0` |
| [Visibility](class_visionosxrinterface.md) | [upper_limb_visibility](class_visionosxrinterface.md) | `0` |
| [PlayAreaMode](class_xrinterface.md) | xr_play_area_mode | `3` (overrides [XRInterface](class_xrinterface.md)) |

----

## Enumerations

enum **ImmersionStyle**: [🔗](class_visionosxrinterface.md)

[ImmersionStyle](class_visionosxrinterface.md) **IMMERSION_STYLE_FULL** = `0`

The rendered content replaces the passthrough view of the real environment.

[ImmersionStyle](class_visionosxrinterface.md) **IMMERSION_STYLE_MIXED** = `1`

The rendered content is displayed along with the passthrough view of the real environment.

[ImmersionStyle](class_visionosxrinterface.md) **IMMERSION_STYLE_PROGRESSIVE** = `2`

The rendered content is displayed in a portal whose immersion level the user controls with the Digital Crown.

----

enum **Visibility**: [🔗](class_visionosxrinterface.md)

[Visibility](class_visionosxrinterface.md) **VISIBILITY_AUTOMATIC** = `0`

The system decides whether the element is visible.

[Visibility](class_visionosxrinterface.md) **VISIBILITY_VISIBLE** = `1`

The element is visible.

[Visibility](class_visionosxrinterface.md) **VISIBILITY_HIDDEN** = `2`

The element is hidden.

----

## Property Descriptions

[ImmersionStyle](class_visionosxrinterface.md) **immersion_style** = `0` [🔗](class_visionosxrinterface.md)

- |void| **set_immersion_style**(value\: [ImmersionStyle](class_visionosxrinterface.md))
- [ImmersionStyle](class_visionosxrinterface.md) **get_immersion_style**()

Immersion style of the immersive scene. Its initial value comes from the [EditorExportPlatformVisionOS.application/immersion_style](class_editorexportplatformvisionos.md) export setting.

----

[Visibility](class_visionosxrinterface.md) **persistent_system_overlays** = `0` [🔗](class_visionosxrinterface.md)

- |void| **set_persistent_system_overlays**(value\: [Visibility](class_visionosxrinterface.md))
- [Visibility](class_visionosxrinterface.md) **get_persistent_system_overlays**()

Visibility of the system overlays, such as the Home indicator. Its initial value comes from the [ProjectSettings.xr/visionos/persistent_system_overlays](class_projectsettings.md) project setting. See [persistentSystemOverlays(_:)](https://developer.apple.com/documentation/swiftui/view/persistentsystemoverlays(_:)).

----

[Visibility](class_visionosxrinterface.md) **upper_limb_visibility** = `0` [🔗](class_visionosxrinterface.md)

- |void| **set_upper_limb_visibility**(value\: [Visibility](class_visionosxrinterface.md))
- [Visibility](class_visionosxrinterface.md) **get_upper_limb_visibility**()

Visibility of the user's upper limbs. Its initial value comes from the [ProjectSettings.xr/visionos/upper_limb_visibility](class_projectsettings.md) project setting. See [upperLimbVisibility(_:)](https://developer.apple.com/documentation/swiftui/scene/upperlimbvisibility(_:)).
