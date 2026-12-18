---
title: "RenderSceneBuffers"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderscenebuffers.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderscenebuffers.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderscenebuffers.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f3b09011d369c02a65f85947ddb63cc2c186e1413a96b804bc494f3e621431d3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderSceneBuffers

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [RenderSceneBuffersExtension](class_renderscenebuffersextension.md), [RenderSceneBuffersRD](class_renderscenebuffersrd.md)

Abstract scene buffers object, created for each viewport for which 3D rendering is done.

## Description

Abstract scene buffers object, created for each viewport for which 3D rendering is done. It manages any additional buffers used during rendering and will discard buffers when the viewport is resized. See also [RenderSceneBuffersRD](class_renderscenebuffersrd.md).

**Note:** This is an internal rendering server object. Do not instantiate this class from a script.

## Methods

| \|void\| | [configure](class_renderscenebuffers.md)(config\: [RenderSceneBuffersConfiguration](class_renderscenebuffersconfiguration.md)) |
| --- | --- |

----

## Method Descriptions

|void| **configure**(config\: [RenderSceneBuffersConfiguration](class_renderscenebuffersconfiguration.md)) [🔗](class_renderscenebuffers.md)

This method is called by the rendering server when the associated viewport's configuration is changed. It will discard the old buffers and recreate the internal buffers used.
