---
title: "OpenXRAnalogThresholdModifier"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxranalogthresholdmodifier.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxranalogthresholdmodifier.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxranalogthresholdmodifier.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 39a99894aae23ba9c8d7cf560f96ec214f77baecebfa00984698530d3d199d5b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRAnalogThresholdModifier

**Inherits:** [OpenXRActionBindingModifier](class_openxractionbindingmodifier.md) **<** [OpenXRBindingModifier](class_openxrbindingmodifier.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

The analog threshold binding modifier can modify a float input to a boolean input with specified thresholds.

## Description

The analog threshold binding modifier can modify a float input to a boolean input with specified thresholds.

See [XR_VALVE_analog_threshold](https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html#XR_VALVE_analog_threshold) for in-depth details.

## Properties

| [OpenXRHapticBase](class_openxrhapticbase.md) | [off_haptic](class_openxranalogthresholdmodifier.md) |  |
| --- | --- | --- |
| [float](class_float.md) | [off_threshold](class_openxranalogthresholdmodifier.md) | `0.4` |
| [OpenXRHapticBase](class_openxrhapticbase.md) | [on_haptic](class_openxranalogthresholdmodifier.md) |  |
| [float](class_float.md) | [on_threshold](class_openxranalogthresholdmodifier.md) | `0.6` |

----

## Property Descriptions

[OpenXRHapticBase](class_openxrhapticbase.md) **off_haptic** [🔗](class_openxranalogthresholdmodifier.md)

- |void| **set_off_haptic**(value\: [OpenXRHapticBase](class_openxrhapticbase.md))
- [OpenXRHapticBase](class_openxrhapticbase.md) **get_off_haptic**()

Haptic pulse to emit when the user releases the input.

----

[float](class_float.md) **off_threshold** = `0.4` [🔗](class_openxranalogthresholdmodifier.md)

- |void| **set_off_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_off_threshold**()

When our input value falls below this, our output becomes `false`.

----

[OpenXRHapticBase](class_openxrhapticbase.md) **on_haptic** [🔗](class_openxranalogthresholdmodifier.md)

- |void| **set_on_haptic**(value\: [OpenXRHapticBase](class_openxrhapticbase.md))
- [OpenXRHapticBase](class_openxrhapticbase.md) **get_on_haptic**()

Haptic pulse to emit when the user presses the input.

----

[float](class_float.md) **on_threshold** = `0.6` [🔗](class_openxranalogthresholdmodifier.md)

- |void| **set_on_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_on_threshold**()

When our input value is equal or larger than this value, our output becomes `true`. It stays `true` until it falls under the [off_threshold](class_openxranalogthresholdmodifier.md) value.
