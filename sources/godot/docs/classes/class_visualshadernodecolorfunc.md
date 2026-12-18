---
title: "VisualShaderNodeColorFunc"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecolorfunc.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecolorfunc.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecolorfunc.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c65cac10f12dc2361c91b157ce19a86c756096df25220954717b09248a7e441e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeColorFunc

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Color](class_color.md) function to be used within the visual shader graph.

## Description

Accept a [Color](class_color.md) to the input port and transform it according to [function](class_visualshadernodecolorfunc.md).

## Properties

| [Function](class_visualshadernodecolorfunc.md) | [function](class_visualshadernodecolorfunc.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Function**: [🔗](class_visualshadernodecolorfunc.md)

[Function](class_visualshadernodecolorfunc.md) **FUNC_GRAYSCALE** = `0`

Converts the color to grayscale using the following formula:

```
vec3 c = input;
float max1 = max(c.r, c.g);
float max2 = max(max1, c.b);
float max3 = max(max1, max2);
return vec3(max3, max3, max3);
```

[Function](class_visualshadernodecolorfunc.md) **FUNC_HSV2RGB** = `1`

Converts HSV vector to RGB equivalent.

[Function](class_visualshadernodecolorfunc.md) **FUNC_RGB2HSV** = `2`

Converts RGB vector to HSV equivalent.

[Function](class_visualshadernodecolorfunc.md) **FUNC_SEPIA** = `3`

Applies sepia tone effect using the following formula:

```
vec3 c = input;
float r = (c.r * 0.393) + (c.g * 0.769) + (c.b * 0.189);
float g = (c.r * 0.349) + (c.g * 0.686) + (c.b * 0.168);
float b = (c.r * 0.272) + (c.g * 0.534) + (c.b * 0.131);
return vec3(r, g, b);
```

[Function](class_visualshadernodecolorfunc.md) **FUNC_LINEAR_TO_SRGB** = `4`

Converts color from linear encoding to nonlinear sRGB encoding using the following formula:

```
const vec3 a = vec3(0.055f);
return mix((vec3(1.0f) + a) * pow(c.rgb, vec3(1.0f / 2.4f)) - a, 12.92f * c.rgb, lessThan(c.rgb, vec3(0.0031308f)));
```

The Compatibility renderer uses a simpler formula that may produce undefined behavior with negative input values:

```
vec3 c = input;
return max(vec3(1.055) * pow(c, vec3(0.416666667)) - vec3(0.055), vec3(0.0));
```

[Function](class_visualshadernodecolorfunc.md) **FUNC_SRGB_TO_LINEAR** = `5`

Converts color from nonlinear sRGB encoding to linear encoding using the following formula:

```
vec3 c = input;
return mix(pow((c.rgb + vec3(0.055)) * (1.0 / (1.0 + 0.055)), vec3(2.4)), c.rgb * (1.0 / 12.92), lessThan(c.rgb, vec3(0.04045)));
```

The Compatibility renderer uses a simpler formula that behaves poorly with negative input values:

```
vec3 c = input;
return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878);
```

[Function](class_visualshadernodecolorfunc.md) **FUNC_MAX** = `6`

Represents the size of the [Function](class_visualshadernodecolorfunc.md) enum.

----

## Property Descriptions

[Function](class_visualshadernodecolorfunc.md) **function** = `0` [🔗](class_visualshadernodecolorfunc.md)

- |void| **set_function**(value\: [Function](class_visualshadernodecolorfunc.md))
- [Function](class_visualshadernodecolorfunc.md) **get_function**()

A function to be applied to the input color.
