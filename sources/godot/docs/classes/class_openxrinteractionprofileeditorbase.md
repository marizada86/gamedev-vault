---
title: "OpenXRInteractionProfileEditorBase"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrinteractionprofileeditorbase.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrinteractionprofileeditorbase.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrinteractionprofileeditorbase.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 660ca5786cbb2538b348639d388b71d043707f5c1ec34b2dc49f55fe7a7de925
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRInteractionProfileEditorBase

**Inherits:** [HBoxContainer](class_hboxcontainer.md) **<** [BoxContainer](class_boxcontainer.md) **<** [Container](class_container.md) **<** [Control](class_control.md) **<** [CanvasItem](class_canvasitem.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRInteractionProfileEditor](class_openxrinteractionprofileeditor.md)

Base class for editing interaction profiles.

## Description

This is a base class for interaction profile editors used by the OpenXR action map editor. It can be used to create bespoke editors for specific interaction profiles.

## Methods

| \|void\| | [setup](class_openxrinteractionprofileeditorbase.md)(action_map\: [OpenXRActionMap](class_openxractionmap.md), interaction_profile\: [OpenXRInteractionProfile](class_openxrinteractionprofile.md)) |
| --- | --- |

----

## Method Descriptions

|void| **setup**(action_map\: [OpenXRActionMap](class_openxractionmap.md), interaction_profile\: [OpenXRInteractionProfile](class_openxrinteractionprofile.md)) [🔗](class_openxrinteractionprofileeditorbase.md)

Setup this editor for the provided `action_map` and `interaction_profile`.
