---
title: "OpenXRDpadBindingModifier"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrdpadbindingmodifier.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrdpadbindingmodifier.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrdpadbindingmodifier.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c3fe191959801543eefa346cffd89b2ec622fcd5c7042006769f50097f8e4e5b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRDpadBindingModifier

**Inherits:** [OpenXRIPBindingModifier](class_openxripbindingmodifier.md) **<** [OpenXRBindingModifier](class_openxrbindingmodifier.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

The DPad binding modifier converts an axis input to a dpad output.

## Description

The DPad binding modifier converts an axis input to a dpad output, emulating a DPad. New input paths for each dpad direction will be added to the interaction profile. When bound to actions the DPad emulation will be activated. You should **not** combine dpad inputs with normal inputs in the same action set for the same control, this will result in an error being returned when suggested bindings are submitted to OpenXR.

See [XR_EXT_dpad_binding](https://registry.khronos.org/OpenXR/specs/1.1/html/xrspec.html#XR_EXT_dpad_binding) for in-depth details.

**Note:** If the DPad binding modifier extension is enabled, all dpad binding paths will be available in the action map. Adding the modifier to an interaction profile allows you to further customize the behavior.

## Properties

| [OpenXRActionSet](class_openxractionset.md) | [action_set](class_openxrdpadbindingmodifier.md) |  |
| --- | --- | --- |
| [float](class_float.md) | [center_region](class_openxrdpadbindingmodifier.md) | `0.1` |
| [String](class_string.md) | [input_path](class_openxrdpadbindingmodifier.md) | `""` |
| [bool](class_bool.md) | [is_sticky](class_openxrdpadbindingmodifier.md) | `false` |
| [OpenXRHapticBase](class_openxrhapticbase.md) | [off_haptic](class_openxrdpadbindingmodifier.md) |  |
| [OpenXRHapticBase](class_openxrhapticbase.md) | [on_haptic](class_openxrdpadbindingmodifier.md) |  |
| [float](class_float.md) | [threshold](class_openxrdpadbindingmodifier.md) | `0.6` |
| [float](class_float.md) | [threshold_released](class_openxrdpadbindingmodifier.md) | `0.4` |
| [float](class_float.md) | [wedge_angle](class_openxrdpadbindingmodifier.md) | `1.5707964` |

----

## Property Descriptions

[OpenXRActionSet](class_openxractionset.md) **action_set** [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_action_set**(value\: [OpenXRActionSet](class_openxractionset.md))
- [OpenXRActionSet](class_openxractionset.md) **get_action_set**()

Action set for which this dpad binding modifier is active.

----

[float](class_float.md) **center_region** = `0.1` [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_center_region**(value\: [float](class_float.md))
- [float](class_float.md) **get_center_region**()

Center region in which our center position of our dpad return `true`.

----

[String](class_string.md) **input_path** = `""` [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_input_path**(value\: [String](class_string.md))
- [String](class_string.md) **get_input_path**()

Input path for this dpad binding modifier.

----

[bool](class_bool.md) **is_sticky** = `false` [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_is_sticky**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_is_sticky**()

If `false`, when the joystick enters a new dpad zone this becomes `true`.

If `true`, when the joystick remains in active dpad zone, this remains `true` even if we overlap with another zone.

----

[OpenXRHapticBase](class_openxrhapticbase.md) **off_haptic** [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_off_haptic**(value\: [OpenXRHapticBase](class_openxrhapticbase.md))
- [OpenXRHapticBase](class_openxrhapticbase.md) **get_off_haptic**()

Haptic pulse to emit when the user releases the input.

----

[OpenXRHapticBase](class_openxrhapticbase.md) **on_haptic** [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_on_haptic**(value\: [OpenXRHapticBase](class_openxrhapticbase.md))
- [OpenXRHapticBase](class_openxrhapticbase.md) **get_on_haptic**()

Haptic pulse to emit when the user presses the input.

----

[float](class_float.md) **threshold** = `0.6` [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_threshold**(value\: [float](class_float.md))
- [float](class_float.md) **get_threshold**()

When our input value is equal or larger than this value, our dpad in that direction becomes `true`. It stays `true` until it falls under the [threshold_released](class_openxrdpadbindingmodifier.md) value.

----

[float](class_float.md) **threshold_released** = `0.4` [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_threshold_released**(value\: [float](class_float.md))
- [float](class_float.md) **get_threshold_released**()

When our input value falls below this, our output becomes `false`.

----

[float](class_float.md) **wedge_angle** = `1.5707964` [🔗](class_openxrdpadbindingmodifier.md)

- |void| **set_wedge_angle**(value\: [float](class_float.md))
- [float](class_float.md) **get_wedge_angle**()

The angle of each wedge that identifies the 4 directions of the emulated dpad.
