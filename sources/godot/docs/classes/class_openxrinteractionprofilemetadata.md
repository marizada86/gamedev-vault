---
title: "OpenXRInteractionProfileMetadata"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_openxrinteractionprofilemetadata.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_openxrinteractionprofilemetadata.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_openxrinteractionprofilemetadata.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2a032a65a6a6b0bb8573e5141bc1d6073b9f81bb7fa79279d22a50fe4d57ae25
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# OpenXRInteractionProfileMetadata

**Inherits:** [Object](class_object.md)

Meta class registering supported devices in OpenXR.

## Description

This class allows OpenXR core and extensions to register metadata relating to supported interaction devices such as controllers, trackers, haptic devices, etc. It is primarily used by the action map editor and to sanitize any action map by removing extension-dependent entries when applicable.

## Methods

| \|void\| | [register_interaction_profile](class_openxrinteractionprofilemetadata.md)(display_name\: [String](class_string.md), openxr_path\: [String](class_string.md), openxr_extension_names\: [String](class_string.md)) |
| --- | --- |
| \|void\| | [register_io_path](class_openxrinteractionprofilemetadata.md)(interaction_profile\: [String](class_string.md), display_name\: [String](class_string.md), toplevel_path\: [String](class_string.md), openxr_path\: [String](class_string.md), openxr_extension_names\: [String](class_string.md), action_type\: [ActionType](class_openxraction.md)) |
| \|void\| | [register_path_rename](class_openxrinteractionprofilemetadata.md)(old_name\: [String](class_string.md), new_name\: [String](class_string.md)) |
| \|void\| | [register_profile_rename](class_openxrinteractionprofilemetadata.md)(old_name\: [String](class_string.md), new_name\: [String](class_string.md)) |
| \|void\| | [register_top_level_path](class_openxrinteractionprofilemetadata.md)(display_name\: [String](class_string.md), openxr_path\: [String](class_string.md), openxr_extension_names\: [String](class_string.md)) |

----

## Method Descriptions

|void| **register_interaction_profile**(display_name\: [String](class_string.md), openxr_path\: [String](class_string.md), openxr_extension_names\: [String](class_string.md)) [🔗](class_openxrinteractionprofilemetadata.md)

Registers an interaction profile using its OpenXR designation (e.g. `/interaction_profiles/khr/simple_controller` is the profile for OpenXR's simple controller profile).

`display_name` is the description shown to the user. `openxr_path` is the interaction profile path being registered. `openxr_extension_names` optionally restricts this profile to the given extension being enabled/available. If the extension is not available, the profile and all related entries used in an action map are filtered out.

----

|void| **register_io_path**(interaction_profile\: [String](class_string.md), display_name\: [String](class_string.md), toplevel_path\: [String](class_string.md), openxr_path\: [String](class_string.md), openxr_extension_names\: [String](class_string.md), action_type\: [ActionType](class_openxraction.md)) [🔗](class_openxrinteractionprofilemetadata.md)

Registers an input/output path for the given `interaction_profile`. The profile should previously have been registered using [register_interaction_profile()](class_openxrinteractionprofilemetadata.md). `display_name` is the description shown to the user. `toplevel_path` specifies the bind path this input/output can be bound to (e.g. `/user/hand/left` or `/user/hand/right`). `openxr_path` is the action input/output being registered (e.g. `/user/hand/left/input/aim/pose`). `openxr_extension_names` restricts this input/output to an enabled/available extension, this doesn't need to repeat the extension on the profile but relates to overlapping extension (e.g. `XR_EXT_palm_pose` that introduces `…/input/palm_ext/pose` input paths). `action_type` defines the type of input or output provided by OpenXR.

----

|void| **register_path_rename**(old_name\: [String](class_string.md), new_name\: [String](class_string.md)) [🔗](class_openxrinteractionprofilemetadata.md)

Allows for renaming old input/output paths to new paths in order to load and process older action maps.

----

|void| **register_profile_rename**(old_name\: [String](class_string.md), new_name\: [String](class_string.md)) [🔗](class_openxrinteractionprofilemetadata.md)

Allows for renaming old interaction profile paths to new paths in order to load and process older action maps.

----

|void| **register_top_level_path**(display_name\: [String](class_string.md), openxr_path\: [String](class_string.md), openxr_extension_names\: [String](class_string.md)) [🔗](class_openxrinteractionprofilemetadata.md)

Registers a top level path to which profiles can be bound. For instance `/user/hand/left` refers to the bind point for the player's left hand. Extensions can register additional top level paths, for instance a haptic vest extension might register `/user/body/vest`.

`display_name` is the name shown to the user. `openxr_path` is the top level path being registered. `openxr_extension_names` is optional and ensures the top level path is only used if the specified extension is available/enabled.

When a top level path ends up being bound by OpenXR, an [XRPositionalTracker](class_xrpositionaltracker.md) is instantiated to manage the state of the device.
