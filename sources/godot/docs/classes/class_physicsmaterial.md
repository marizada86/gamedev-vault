---
title: "PhysicsMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_physicsmaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_physicsmaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_physicsmaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9a5ffe3d929674b72e3df71427065d201d0b33f031058fcb7e32b33cf7dc1212
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PhysicsMaterial

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Holds physics-related properties of a surface, namely its roughness and bounciness.

## Description

Holds physics-related properties of a surface, namely its roughness and bounciness. This class is used to apply these properties to a physics body.

## Properties

| [bool](class_bool.md) | [absorbent](class_physicsmaterial.md) | `false` |
| --- | --- | --- |
| [float](class_float.md) | [bounce](class_physicsmaterial.md) | `0.0` |
| [float](class_float.md) | [friction](class_physicsmaterial.md) | `1.0` |
| [bool](class_bool.md) | [rough](class_physicsmaterial.md) | `false` |

----

## Property Descriptions

[bool](class_bool.md) **absorbent** = `false` [🔗](class_physicsmaterial.md)

- |void| **set_absorbent**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_absorbent**()

If `true`, subtracts the bounciness from the colliding object's bounciness instead of adding it.

----

[float](class_float.md) **bounce** = `0.0` [🔗](class_physicsmaterial.md)

- |void| **set_bounce**(value\: [float](class_float.md))
- [float](class_float.md) **get_bounce**()

The body's bounciness. Values range from `0` (no bounce) to `1` (full bounciness).

**Note:** Even with [bounce](class_physicsmaterial.md) set to `1.0`, some energy will be lost over time due to linear and angular damping. To have a physics body that preserves all its energy over time, set [bounce](class_physicsmaterial.md) to `1.0`, the body's linear damp mode to **Replace** (if applicable), its linear damp to `0.0`, its angular damp mode to **Replace** (if applicable), and its angular damp to `0.0`.

----

[float](class_float.md) **friction** = `1.0` [🔗](class_physicsmaterial.md)

- |void| **set_friction**(value\: [float](class_float.md))
- [float](class_float.md) **get_friction**()

The body's friction. Values range from `0` (frictionless) to `1` (maximum friction).

----

[bool](class_bool.md) **rough** = `false` [🔗](class_physicsmaterial.md)

- |void| **set_rough**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_rough**()

If `true`, the physics engine will use the friction of the object marked as "rough" when two objects collide. If `false`, the physics engine will use the lowest friction of all colliding objects instead. If `true` for both colliding objects, the physics engine will use the highest friction.
