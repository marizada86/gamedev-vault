---
title: "RenderSceneBuffersExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderscenebuffersextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderscenebuffersextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderscenebuffersextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca1b50130af1d153aabd4ebb7555b1e12ea336d67c2eeb4cb6018a30c25d7efc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderSceneBuffersExtension

**Inherits:** [RenderSceneBuffers](class_renderscenebuffers.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

This class allows for a RenderSceneBuffer implementation to be made in GDExtension.

## Description

This class allows for a RenderSceneBuffer implementation to be made in GDExtension.

## Methods

| \|void\| | [_configure](class_renderscenebuffersextension.md)(config\: [RenderSceneBuffersConfiguration](class_renderscenebuffersconfiguration.md)) \|virtual\| |
| --- | --- |
| \|void\| | [_set_anisotropic_filtering_level](class_renderscenebuffersextension.md)(anisotropic_filtering_level\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_set_fsr_sharpness](class_renderscenebuffersextension.md)(fsr_sharpness\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_set_texture_mipmap_bias](class_renderscenebuffersextension.md)(texture_mipmap_bias\: [float](class_float.md)) \|virtual\| |
| \|void\| | [_set_use_debanding](class_renderscenebuffersextension.md)(use_debanding\: [bool](class_bool.md)) \|virtual\| |

----

## Method Descriptions

|void| **_configure**(config\: [RenderSceneBuffersConfiguration](class_renderscenebuffersconfiguration.md)) |virtual| [🔗](class_renderscenebuffersextension.md)

Implement this in GDExtension to handle the (re)sizing of a viewport.

----

|void| **_set_anisotropic_filtering_level**(anisotropic_filtering_level\: [int](class_int.md)) |virtual| [🔗](class_renderscenebuffersextension.md)

Implement this in GDExtension to change the anisotropic filtering level.

----

|void| **_set_fsr_sharpness**(fsr_sharpness\: [float](class_float.md)) |virtual| [🔗](class_renderscenebuffersextension.md)

Implement this in GDExtension to record a new FSR sharpness value.

----

|void| **_set_texture_mipmap_bias**(texture_mipmap_bias\: [float](class_float.md)) |virtual| [🔗](class_renderscenebuffersextension.md)

Implement this in GDExtension to change the texture mipmap bias.

----

|void| **_set_use_debanding**(use_debanding\: [bool](class_bool.md)) |virtual| [🔗](class_renderscenebuffersextension.md)

Implement this in GDExtension to react to the debanding flag changing.
