---
title: "VisualShaderNodeColorOp"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernodecolorop.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernodecolorop.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernodecolorop.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7e631ee3835c0aae77a8239af76189729d16a85ece23a4d7a81ae387208bc7f5
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNodeColorOp

**Inherits:** [VisualShaderNode](class_visualshadernode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A [Color](class_color.md) operator to be used within the visual shader graph.

## Description

Applies [operator](class_visualshadernodecolorop.md) to two color inputs.

## Properties

| [Operator](class_visualshadernodecolorop.md) | [operator](class_visualshadernodecolorop.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **Operator**: [🔗](class_visualshadernodecolorop.md)

[Operator](class_visualshadernodecolorop.md) **OP_SCREEN** = `0`

Produce a screen effect with the following formula:

```
result = vec3(1.0) - (vec3(1.0) - a) * (vec3(1.0) - b);
```

[Operator](class_visualshadernodecolorop.md) **OP_DIFFERENCE** = `1`

Produce a difference effect with the following formula:

```
result = abs(a - b);
```

[Operator](class_visualshadernodecolorop.md) **OP_DARKEN** = `2`

Produce a darken effect with the following formula:

```
result = min(a, b);
```

[Operator](class_visualshadernodecolorop.md) **OP_LIGHTEN** = `3`

Produce a lighten effect with the following formula:

```
result = max(a, b);
```

[Operator](class_visualshadernodecolorop.md) **OP_OVERLAY** = `4`

Produce an overlay effect with the following formula:

```
for (int i = 0; i < 3; i++) {
    float base = a[i];
    float blend = b[i];
    if (base < 0.5) {
        result[i] = 2.0 * base * blend;
    } else {
        result[i] = 1.0 - 2.0 * (1.0 - blend) * (1.0 - base);
    }
}
```

[Operator](class_visualshadernodecolorop.md) **OP_DODGE** = `5`

Produce a dodge effect with the following formula:

```
result = a / (vec3(1.0) - b);
```

[Operator](class_visualshadernodecolorop.md) **OP_BURN** = `6`

Produce a burn effect with the following formula:

```
result = vec3(1.0) - (vec3(1.0) - a) / b;
```

[Operator](class_visualshadernodecolorop.md) **OP_SOFT_LIGHT** = `7`

Produce a soft light effect with the following formula:

```
for (int i = 0; i < 3; i++) {
    float base = a[i];
    float blend = b[i];
    if (base < 0.5) {
        result[i] = base * (blend + 0.5);
    } else {
        result[i] = 1.0 - (1.0 - base) * (1.0 - (blend - 0.5));
    }
}
```

[Operator](class_visualshadernodecolorop.md) **OP_HARD_LIGHT** = `8`

Produce a hard light effect with the following formula:

```
for (int i = 0; i < 3; i++) {
    float base = a[i];
    float blend = b[i];
    if (base < 0.5) {
        result[i] = base * (2.0 * blend);
    } else {
        result[i] = 1.0 - (1.0 - base) * (1.0 - 2.0 * (blend - 0.5));
    }
}
```

[Operator](class_visualshadernodecolorop.md) **OP_MAX** = `9`

Represents the size of the [Operator](class_visualshadernodecolorop.md) enum.

----

## Property Descriptions

[Operator](class_visualshadernodecolorop.md) **operator** = `0` [🔗](class_visualshadernodecolorop.md)

- |void| **set_operator**(value\: [Operator](class_visualshadernodecolorop.md))
- [Operator](class_visualshadernodecolorop.md) **get_operator**()

An operator to be applied to the inputs.
