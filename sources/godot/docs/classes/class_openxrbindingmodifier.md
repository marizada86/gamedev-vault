---
title: "OpenXRBindingModifier"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrbindingmodifier.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrbindingmodifier.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrbindingmodifier.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bcb71f7d98c7d71a33b0ce343f211a7d7a728427ba55c8c55792edeb84b13763
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRBindingModifier

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRActionBindingModifier](class_openxractionbindingmodifier.md), [OpenXRIPBindingModifier](class_openxripbindingmodifier.md)

Binding modifier base class.

## Description

Binding modifier base class. Subclasses implement various modifiers that alter how an OpenXR runtime processes inputs.

## Methods

| [String](class_string.md) | [_get_description](class_openxrbindingmodifier.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [PackedByteArray](class_packedbytearray.md) | [_get_ip_modification](class_openxrbindingmodifier.md)() \|virtual\| \|required\| |

----

## Method Descriptions

[String](class_string.md) **_get_description**() |virtual| |required| |const| [🔗](class_openxrbindingmodifier.md)

Return the description of this class that is used for the title bar of the binding modifier editor.

----

[PackedByteArray](class_packedbytearray.md) **_get_ip_modification**() |virtual| |required| [🔗](class_openxrbindingmodifier.md)

Returns the data that is sent to OpenXR when submitting the suggested interacting bindings this modifier is a part of.

**Note:** This must be data compatible with an `XrBindingModificationBaseHeaderKHR` structure.
