---
title: "VisualShaderNodeFloatParameter"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodefloatparameter.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodefloatparameter.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodefloatparameter.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3896b0e7062dc9945ecf600394ef86accf237955723dcc3db3f98b48c9824a27
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeFloatParameter

**Inherits:** [VisualShaderNodeParameter](class_visualshadernodeparameter.md) **<** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A scalar float parameter to be used within the visual shader graph.

## Description

Translated to `uniform float` in the shader language.

## Properties

| [float](class_float.md) | [default_value](class_visualshadernodefloatparameter.md) | `0.0` |
| --- | --- | --- |
| [bool](class_bool.md) | [default_value_enabled](class_visualshadernodefloatparameter.md) | `false` |
| [Hint](class_visualshadernodefloatparameter.md) | [hint](class_visualshadernodefloatparameter.md) | `0` |
| [float](class_float.md) | [max](class_visualshadernodefloatparameter.md) | `1.0` |
| [float](class_float.md) | [min](class_visualshadernodefloatparameter.md) | `0.0` |
| [float](class_float.md) | [step](class_visualshadernodefloatparameter.md) | `0.1` |

----

## Enumerations

enum **Hint**: [🔗](class_visualshadernodefloatparameter.md)

[Hint](class_visualshadernodefloatparameter.md) **HINT_NONE** = `0`

No hint used.

[Hint](class_visualshadernodefloatparameter.md) **HINT_RANGE** = `1`

A range hint for scalar value, which limits possible input values between [min](class_visualshadernodefloatparameter.md) and [max](class_visualshadernodefloatparameter.md). Translated to `hint_range(min, max)` in shader code.

[Hint](class_visualshadernodefloatparameter.md) **HINT_RANGE_STEP** = `2`

A range hint for scalar value with step, which limits possible input values between [min](class_visualshadernodefloatparameter.md) and [max](class_visualshadernodefloatparameter.md), with a step (increment) of [step](class_visualshadernodefloatparameter.md)). Translated to `hint_range(min, max, step)` in shader code.

[Hint](class_visualshadernodefloatparameter.md) **HINT_MAX** = `3`

Represents the size of the [Hint](class_visualshadernodefloatparameter.md) enum.

----

## Property Descriptions

[float](class_float.md) **default_value** = `0.0` [🔗](class_visualshadernodefloatparameter.md)

- |void| **set_default_value**(value\: [float](class_float.md))
- [float](class_float.md) **get_default_value**()

A default value to be assigned within the shader.

----

[bool](class_bool.md) **default_value_enabled** = `false` [🔗](class_visualshadernodefloatparameter.md)

- |void| **set_default_value_enabled**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_default_value_enabled**()

Enables usage of the [default_value](class_visualshadernodefloatparameter.md).

----

[Hint](class_visualshadernodefloatparameter.md) **hint** = `0` [🔗](class_visualshadernodefloatparameter.md)

- |void| **set_hint**(value\: [Hint](class_visualshadernodefloatparameter.md))
- [Hint](class_visualshadernodefloatparameter.md) **get_hint**()

A hint applied to the uniform, which controls the values it can take when set through the Inspector.

----

[float](class_float.md) **max** = `1.0` [🔗](class_visualshadernodefloatparameter.md)

- |void| **set_max**(value\: [float](class_float.md))
- [float](class_float.md) **get_max**()

Minimum value for range hints. Used if [hint](class_visualshadernodefloatparameter.md) is set to [HINT_RANGE](class_visualshadernodefloatparameter.md) or [HINT_RANGE_STEP](class_visualshadernodefloatparameter.md).

----

[float](class_float.md) **min** = `0.0` [🔗](class_visualshadernodefloatparameter.md)

- |void| **set_min**(value\: [float](class_float.md))
- [float](class_float.md) **get_min**()

Maximum value for range hints. Used if [hint](class_visualshadernodefloatparameter.md) is set to [HINT_RANGE](class_visualshadernodefloatparameter.md) or [HINT_RANGE_STEP](class_visualshadernodefloatparameter.md).

----

[float](class_float.md) **step** = `0.1` [🔗](class_visualshadernodefloatparameter.md)

- |void| **set_step**(value\: [float](class_float.md))
- [float](class_float.md) **get_step**()

Step (increment) value for the range hint with step. Used if [hint](class_visualshadernodefloatparameter.md) is set to [HINT_RANGE_STEP](class_visualshadernodefloatparameter.md).
