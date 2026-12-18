---
title: "MobileVRInterface"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_mobilevrinterface.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_mobilevrinterface.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_mobilevrinterface.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 12c6132f437286299f30e75331f4fa90e7d855262b6546261998892bf9c6f6bf
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# MobileVRInterface

**Inherits:** [XRInterface](class_xrinterface.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Generic mobile VR implementation.

## Description

This is a generic mobile VR implementation where you need to provide details about the phone and HMD used. It does not rely on any existing framework. This is the most basic interface we have. For the best effect, you need a mobile phone with a gyroscope and accelerometer.

Note that even though there is no positional tracking, the camera will assume the headset is at a height of 1.85 meters. You can change this by setting [eye_height](class_mobilevrinterface.md).

You can initialize this interface as follows:

```
var interface = XRServer.find_interface("Native mobile")
if interface and interface.initialize():
    get_viewport().use_xr = true
```

**Note:** For Android, [ProjectSettings.input_devices/sensors/enable_accelerometer](class_projectsettings.md), [ProjectSettings.input_devices/sensors/enable_gravity](class_projectsettings.md), [ProjectSettings.input_devices/sensors/enable_gyroscope](class_projectsettings.md) and [ProjectSettings.input_devices/sensors/enable_magnetometer](class_projectsettings.md) must be enabled.

## Properties

| [float](class_float.md) | [display_to_lens](class_mobilevrinterface.md) | `4.0` |
| --- | --- | --- |
| [float](class_float.md) | [display_width](class_mobilevrinterface.md) | `14.5` |
| [float](class_float.md) | [eye_height](class_mobilevrinterface.md) | `1.85` |
| [float](class_float.md) | [iod](class_mobilevrinterface.md) | `6.0` |
| [float](class_float.md) | [k1](class_mobilevrinterface.md) | `0.215` |
| [float](class_float.md) | [k2](class_mobilevrinterface.md) | `0.215` |
| [Rect2](class_rect2.md) | [offset_rect](class_mobilevrinterface.md) | `Rect2(0, 0, 1, 1)` |
| [float](class_float.md) | [oversample](class_mobilevrinterface.md) | `1.5` |
| [float](class_float.md) | [vrs_min_radius](class_mobilevrinterface.md) | `20.0` |
| [float](class_float.md) | [vrs_strength](class_mobilevrinterface.md) | `1.0` |
| [PlayAreaMode](class_xrinterface.md) | xr_play_area_mode | `1` (overrides [XRInterface](class_xrinterface.md)) |

----

## Property Descriptions

[float](class_float.md) **display_to_lens** = `4.0` [🔗](class_mobilevrinterface.md)

- |void| **set_display_to_lens**(value\: [float](class_float.md))
- [float](class_float.md) **get_display_to_lens**()

The distance between the display and the lenses inside of the device in centimeters.

----

[float](class_float.md) **display_width** = `14.5` [🔗](class_mobilevrinterface.md)

- |void| **set_display_width**(value\: [float](class_float.md))
- [float](class_float.md) **get_display_width**()

The width of the display in centimeters.

----

[float](class_float.md) **eye_height** = `1.85` [🔗](class_mobilevrinterface.md)

- |void| **set_eye_height**(value\: [float](class_float.md))
- [float](class_float.md) **get_eye_height**()

The height at which the camera is placed in relation to the ground (i.e. [XROrigin3D](class_xrorigin3d.md) node).

----

[float](class_float.md) **iod** = `6.0` [🔗](class_mobilevrinterface.md)

- |void| **set_iod**(value\: [float](class_float.md))
- [float](class_float.md) **get_iod**()

The interocular distance, also known as the interpupillary distance. The distance between the pupils of the left and right eye.

----

[float](class_float.md) **k1** = `0.215` [🔗](class_mobilevrinterface.md)

- |void| **set_k1**(value\: [float](class_float.md))
- [float](class_float.md) **get_k1**()

The k1 lens factor is one of the two constants that define the strength of the lens used and directly influences the lens distortion effect.

----

[float](class_float.md) **k2** = `0.215` [🔗](class_mobilevrinterface.md)

- |void| **set_k2**(value\: [float](class_float.md))
- [float](class_float.md) **get_k2**()

The k2 lens factor, see k1.

----

[Rect2](class_rect2.md) **offset_rect** = `Rect2(0, 0, 1, 1)` [🔗](class_mobilevrinterface.md)

- |void| **set_offset_rect**(value\: [Rect2](class_rect2.md))
- [Rect2](class_rect2.md) **get_offset_rect**()

Set the offset rect relative to the area being rendered. A length of 1 represents the whole rendering area on that axis.

----

[float](class_float.md) **oversample** = `1.5` [🔗](class_mobilevrinterface.md)

- |void| **set_oversample**(value\: [float](class_float.md))
- [float](class_float.md) **get_oversample**()

The oversample setting. Because of the lens distortion we have to render our buffers at a higher resolution then the screen can natively handle. A value between 1.5 and 2.0 often provides good results but at the cost of performance.

----

[float](class_float.md) **vrs_min_radius** = `20.0` [🔗](class_mobilevrinterface.md)

- |void| **set_vrs_min_radius**(value\: [float](class_float.md))
- [float](class_float.md) **get_vrs_min_radius**()

The minimum radius around the focal point where full quality is guaranteed if VRS is used as a percentage of screen size.

**Note:** Mobile and Forward+ renderers only. Requires [Viewport.vrs_mode](class_viewport.md) to be set to [Viewport.VRS_XR](class_viewport.md).

----

[float](class_float.md) **vrs_strength** = `1.0` [🔗](class_mobilevrinterface.md)

- |void| **set_vrs_strength**(value\: [float](class_float.md))
- [float](class_float.md) **get_vrs_strength**()

The strength used to calculate the VRS density map. The greater this value, the more noticeable VRS is. This improves performance at the cost of quality.

**Note:** Mobile and Forward+ renderers only. Requires [Viewport.vrs_mode](class_viewport.md) to be set to [Viewport.VRS_XR](class_viewport.md).
