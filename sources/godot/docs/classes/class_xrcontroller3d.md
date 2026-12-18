---
title: "XRController3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrcontroller3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrcontroller3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrcontroller3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9ae259f3f12de66eeeb95fb3ee1fb1c4540f88569c71bb2c99f79dcd1db458a0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRController3D

**Inherits:** [XRNode3D](class_xrnode3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

A 3D node representing a spatially-tracked controller.

## Description

This is a helper 3D node that is linked to the tracking of controllers. It also offers several handy passthroughs to the state of buttons and such on the controllers.

Controllers are linked by their ID. You can create controller nodes before the controllers are available. If your game always uses two controllers (one for each hand), you can predefine the controllers with ID 1 and 2; they will become active as soon as the controllers are identified. If you expect additional controllers to be used, you should react to the signals and add XRController3D nodes to your scene.

The position of the controller node is automatically updated by the [XRServer](class_xrserver.md). This makes this node ideal to add child nodes to visualize the controller.

The current [XRInterface](class_xrinterface.md) defines the names of inputs. In the case of OpenXR, these are the names of actions in the current action set from the OpenXR action map.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Methods

| [float](class_float.md) | [get_float](class_xrcontroller3d.md)(name\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| [Variant](class_variant.md) | [get_input](class_xrcontroller3d.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [TrackerHand](class_xrpositionaltracker.md) | [get_tracker_hand](class_xrcontroller3d.md)() \|const\| |
| [Vector2](class_vector2.md) | [get_vector2](class_xrcontroller3d.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_button_pressed](class_xrcontroller3d.md)(name\: [StringName](class_stringname.md)) \|const\| |

----

## Signals

**button_pressed**(action_name\: [String](class_string.md)) [🔗](class_xrcontroller3d.md)

Emitted when a button on this controller is pressed.

----

**button_released**(action_name\: [String](class_string.md)) [🔗](class_xrcontroller3d.md)

Emitted when a button on this controller is released.

----

**input_float_changed**(action_name\: [String](class_string.md), value\: [float](class_float.md)) [🔗](class_xrcontroller3d.md)

Emitted when a trigger or similar input on this controller changes value.

----

**input_vector2_changed**(action_name\: [String](class_string.md), value\: [Vector2](class_vector2.md)) [🔗](class_xrcontroller3d.md)

Emitted when a thumbstick or thumbpad on this controller is moved.

----

**profile_changed**(role\: [String](class_string.md)) [🔗](class_xrcontroller3d.md)

Emitted when the interaction profile on this controller is changed.

----

## Method Descriptions

[float](class_float.md) **get_float**(name\: [StringName](class_stringname.md)) |const| [🔗](class_xrcontroller3d.md)

Returns a numeric value for the input with the given `name`. This is used for triggers and grip sensors.

**Note:** The current [XRInterface](class_xrinterface.md) defines the `name` for each input. In the case of OpenXR, these are the names of actions in the current action set.

----

[Variant](class_variant.md) **get_input**(name\: [StringName](class_stringname.md)) |const| [🔗](class_xrcontroller3d.md)

Returns a [Variant](class_variant.md) for the input with the given `name`. This works for any input type, the variant will be typed according to the actions configuration.

**Note:** The current [XRInterface](class_xrinterface.md) defines the `name` for each input. In the case of OpenXR, these are the names of actions in the current action set.

----

[TrackerHand](class_xrpositionaltracker.md) **get_tracker_hand**() |const| [🔗](class_xrcontroller3d.md)

Returns the hand holding this controller, if known.

----

[Vector2](class_vector2.md) **get_vector2**(name\: [StringName](class_stringname.md)) |const| [🔗](class_xrcontroller3d.md)

Returns a [Vector2](class_vector2.md) for the input with the given `name`. This is used for thumbsticks and thumbpads found on many controllers.

**Note:** The current [XRInterface](class_xrinterface.md) defines the `name` for each input. In the case of OpenXR, these are the names of actions in the current action set.

----

[bool](class_bool.md) **is_button_pressed**(name\: [StringName](class_stringname.md)) |const| [🔗](class_xrcontroller3d.md)

Returns `true` if the button with the given `name` is pressed.

**Note:** The current [XRInterface](class_xrinterface.md) defines the `name` for each input. In the case of OpenXR, these are the names of actions in the current action set.
