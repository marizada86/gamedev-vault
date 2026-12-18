---
title: "OpenXRFrameSynthesisExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrframesynthesisextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrframesynthesisextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrframesynthesisextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 38e74948800a5291c8d61d32ae32b5b635d04e70b1b084279b4718494e48c689
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRFrameSynthesisExtension

**Inherits:** [OpenXRExtensionWrapper](class_openxrextensionwrapper.md) **<** [Object](class_object.md)

The OpenXR Frame synthesis extension allows for advanced reprojection at low(er) framerates.

## Description

This class implements the [OpenXR Frame synthesis extension](https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html#XR_EXT_frame_synthesis). When enabled in the project settings and supported by the XR runtime in use, frame synthesis uses advanced reprojection techniques to inject additional frames so that your XR experience hits the full frame rate of the device.

## Properties

| [bool](class_bool.md) | [enabled](class_openxrframesynthesisextension.md) | `false` |
| --- | --- | --- |
| [bool](class_bool.md) | [relax_frame_interval](class_openxrframesynthesisextension.md) | `false` |

## Methods

| [bool](class_bool.md) | [is_available](class_openxrframesynthesisextension.md)() \|const\| |
| --- | --- |
| \|void\| | [skip_next_frame](class_openxrframesynthesisextension.md)() |

----

## Property Descriptions

[bool](class_bool.md) **enabled** = `false` [🔗](class_openxrframesynthesisextension.md)

- |void| **set_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_enabled**()

Enable frame synthesis. When `true` motion vector and depth data is provided to the XR runtime.

----

[bool](class_bool.md) **relax_frame_interval** = `false` [🔗](class_openxrframesynthesisextension.md)

- |void| **set_relax_frame_interval**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_relax_frame_interval**()

If `true` this informs the XR runtime we will be providing frames at a greatly reduced rate. Enable this when you expect your application to run at low framerates and wish to inject multiple reprojected frames.

----

## Method Descriptions

[bool](class_bool.md) **is_available**() |const| [🔗](class_openxrframesynthesisextension.md)

Returns `true` if frame synthesis is enabled in the project settings and the current XR runtime supports frame synthesis. The value returned will only be valid once OpenXR has been initialized.

----

|void| **skip_next_frame**() [🔗](class_openxrframesynthesisextension.md)

Queues the next frame to be skipped when supplying motion vector and depth data. Call this after teleporting your player or a similar action has moved the player to prevent incorrect reprojection results due to this movement.
