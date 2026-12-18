---
title: "OpenXRHapticVibration"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrhapticvibration.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrhapticvibration.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrhapticvibration.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 04989b3e882a67dfbe42aa1a3b2e9f17832e15c80d881e0f77dc1e22325b1f40
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRHapticVibration

**Inherits:** [OpenXRHapticBase](class_openxrhapticbase.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Vibration haptic feedback.

## Description

This haptic feedback resource makes it possible to define a vibration based haptic feedback pulse that can be triggered through actions in the OpenXR action map.

## Properties

| [float](class_float.md) | [amplitude](class_openxrhapticvibration.md) | `1.0` |
| --- | --- | --- |
| [int](class_int.md) | [duration](class_openxrhapticvibration.md) | `-1` |
| [float](class_float.md) | [frequency](class_openxrhapticvibration.md) | `0.0` |

----

## Property Descriptions

[float](class_float.md) **amplitude** = `1.0` [🔗](class_openxrhapticvibration.md)

- |void| **set_amplitude**(value\: [float](class_float.md))
- [float](class_float.md) **get_amplitude**()

The amplitude of the pulse between `0.0` and `1.0`.

----

[int](class_int.md) **duration** = `-1` [🔗](class_openxrhapticvibration.md)

- |void| **set_duration**(value\: [int](class_int.md))
- [int](class_int.md) **get_duration**()

The duration of the pulse in nanoseconds. Use `-1` for a minimum duration pulse for the current XR runtime.

----

[float](class_float.md) **frequency** = `0.0` [🔗](class_openxrhapticvibration.md)

- |void| **set_frequency**(value\: [float](class_float.md))
- [float](class_float.md) **get_frequency**()

The frequency of the pulse in Hz. `0.0` will let the XR runtime chose an optimal frequency for the device used.
