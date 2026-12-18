---
title: "Compositor"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_compositor.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_compositor.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_compositor.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3b1161268cb1b7504486285a835efbd36b7ee9697d479864063b9b4c4963f8bd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Compositor

**Experimental:** More customization of the rendering pipeline will be added in the future.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Stores attributes used to customize how a Viewport is rendered.

## Description

The compositor resource stores attributes used to customize how a [Viewport](class_viewport.md) is rendered.

## Tutorials

- [The Compositor](../tutorials/rendering/compositor.md)

## Properties

| [Array](class_array.md)\[[CompositorEffect](class_compositoreffect.md)\] | [compositor_effects](class_compositor.md) | `[]` |
| --- | --- | --- |

----

## Property Descriptions

[Array](class_array.md)\[[CompositorEffect](class_compositoreffect.md)\] **compositor_effects** = `[]` [🔗](class_compositor.md)

- |void| **set_compositor_effects**(value\: [Array](class_array.md)\[[CompositorEffect](class_compositoreffect.md)\])
- [Array](class_array.md)\[[CompositorEffect](class_compositoreffect.md)\] **get_compositor_effects**()

The custom [CompositorEffect](class_compositoreffect.md)s that are applied during rendering of viewports using this compositor.
