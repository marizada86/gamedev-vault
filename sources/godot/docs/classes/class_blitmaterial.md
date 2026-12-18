---
title: "BlitMaterial"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_blitmaterial.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_blitmaterial.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_blitmaterial.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 17837925f01bc5a75e0a5d894a5a6d176ab15170937cb65dc9dead0ec4b70ca2
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# BlitMaterial

**Inherits:** [Material](class_material.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A material that processes blit calls to a DrawableTexture.

## Description

A material resource that can be used by DrawableTextures when processing blit calls to draw.

## Properties

| [BlendMode](class_blitmaterial.md) | [blend_mode](class_blitmaterial.md) | `0` |
| --- | --- | --- |

----

## Enumerations

enum **BlendMode**: [🔗](class_blitmaterial.md)

[BlendMode](class_blitmaterial.md) **BLEND_MODE_MIX** = `0`

Mix blending mode. Colors are assumed to be independent of the alpha (opacity) value.

[BlendMode](class_blitmaterial.md) **BLEND_MODE_ADD** = `1`

Additive blending mode.

[BlendMode](class_blitmaterial.md) **BLEND_MODE_SUB** = `2`

Subtractive blending mode.

[BlendMode](class_blitmaterial.md) **BLEND_MODE_MUL** = `3`

Multiplicative blending mode.

[BlendMode](class_blitmaterial.md) **BLEND_MODE_DISABLED** = `4`

No blending mode, direct color copy.

[BlendMode](class_blitmaterial.md) **BLEND_MODE_PREMULTIPLIED_ALPHA** = `5`

Mix blending mode. Colors are assumed to be premultiplied by the alpha (opacity) value.

----

## Property Descriptions

[BlendMode](class_blitmaterial.md) **blend_mode** = `0` [🔗](class_blitmaterial.md)

- |void| **set_blend_mode**(value\: [BlendMode](class_blitmaterial.md))
- [BlendMode](class_blitmaterial.md) **get_blend_mode**()

The manner in which the newly blitted texture is blended with the original DrawableTexture.
