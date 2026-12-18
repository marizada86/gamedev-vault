---
title: "XRPositionalTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrpositionaltracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrpositionaltracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrpositionaltracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d40156a7dea26b3247a62584802a47b30e02db648df8f080868cc383eadf69ff
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRPositionalTracker

**Inherits:** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [OpenXRSpatialEntityTracker](class_openxrspatialentitytracker.md), [XRBodyTracker](class_xrbodytracker.md), [XRControllerTracker](class_xrcontrollertracker.md), [XRHandTracker](class_xrhandtracker.md)

A tracked object.

## Description

An instance of this object represents a device that is tracked, such as a controller or anchor point. HMDs aren't represented here as they are handled internally.

As controllers are turned on and the [XRInterface](class_xrinterface.md) detects them, instances of this object are automatically added to this list of active tracking objects accessible through the [XRServer](class_xrserver.md).

The [XRNode3D](class_xrnode3d.md) and [XRAnchor3D](class_xranchor3d.md) both consume objects of this type and should be used in your project. The positional trackers are just under-the-hood objects that make this all work. These are mostly exposed so that GDExtension-based interfaces can interact with them.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [TrackerHand](class_xrpositionaltracker.md) | [hand](class_xrpositionaltracker.md) | `0` |
| --- | --- | --- |
| [String](class_string.md) | [profile](class_xrpositionaltracker.md) | `""` |

## Methods

| [Variant](class_variant.md) | [get_input](class_xrpositionaltracker.md)(name\: [StringName](class_stringname.md)) \|const\| |
| --- | --- |
| [XRPose](class_xrpose.md) | [get_pose](class_xrpositionaltracker.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_pose](class_xrpositionaltracker.md)(name\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [invalidate_pose](class_xrpositionaltracker.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [set_input](class_xrpositionaltracker.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_pose](class_xrpositionaltracker.md)(name\: [StringName](class_stringname.md), transform\: [Transform3D](class_transform3d.md), linear_velocity\: [Vector3](class_vector3.md), angular_velocity\: [Vector3](class_vector3.md), tracking_confidence\: [TrackingConfidence](class_xrpose.md)) |

----

## Signals

**button_pressed**(action_name\: [String](class_string.md)) [🔗](class_xrpositionaltracker.md)

Emitted when a button on this tracker is pressed. Note that many XR runtimes allow other inputs to be mapped to buttons.

----

**button_released**(action_name\: [String](class_string.md)) [🔗](class_xrpositionaltracker.md)

Emitted when a button on this tracker is released.

----

**input_float_changed**(action_name\: [String](class_string.md), value\: [float](class_float.md)) [🔗](class_xrpositionaltracker.md)

Emitted when a trigger or similar input on this tracker changes value.

----

**input_vector2_changed**(action_name\: [String](class_string.md), vector\: [Vector2](class_vector2.md)) [🔗](class_xrpositionaltracker.md)

Emitted when a thumbstick or thumbpad on this tracker moves.

----

**pose_changed**(pose\: [XRPose](class_xrpose.md)) [🔗](class_xrpositionaltracker.md)

Emitted when the state of a pose tracked by this tracker changes.

----

**pose_lost_tracking**(pose\: [XRPose](class_xrpose.md)) [🔗](class_xrpositionaltracker.md)

Emitted when a pose tracked by this tracker stops getting updated tracking data.

----

**profile_changed**(role\: [String](class_string.md)) [🔗](class_xrpositionaltracker.md)

Emitted when the profile of our tracker changes.

----

## Enumerations

enum **TrackerHand**: [🔗](class_xrpositionaltracker.md)

[TrackerHand](class_xrpositionaltracker.md) **TRACKER_HAND_UNKNOWN** = `0`

The hand this tracker is held in is unknown or not applicable.

[TrackerHand](class_xrpositionaltracker.md) **TRACKER_HAND_LEFT** = `1`

This tracker is the left hand controller.

[TrackerHand](class_xrpositionaltracker.md) **TRACKER_HAND_RIGHT** = `2`

This tracker is the right hand controller.

[TrackerHand](class_xrpositionaltracker.md) **TRACKER_HAND_MAX** = `3`

Represents the size of the [TrackerHand](class_xrpositionaltracker.md) enum.

----

## Property Descriptions

[TrackerHand](class_xrpositionaltracker.md) **hand** = `0` [🔗](class_xrpositionaltracker.md)

- |void| **set_tracker_hand**(value\: [TrackerHand](class_xrpositionaltracker.md))
- [TrackerHand](class_xrpositionaltracker.md) **get_tracker_hand**()

Defines which hand this tracker relates to.

----

[String](class_string.md) **profile** = `""` [🔗](class_xrpositionaltracker.md)

- |void| **set_tracker_profile**(value\: [String](class_string.md))
- [String](class_string.md) **get_tracker_profile**()

The profile associated with this tracker, interface dependent but will indicate the type of controller being tracked.

----

## Method Descriptions

[Variant](class_variant.md) **get_input**(name\: [StringName](class_stringname.md)) |const| [🔗](class_xrpositionaltracker.md)

**Deprecated:** Use through [XRControllerTracker](class_xrcontrollertracker.md).

Returns an input for this tracker. It can return a boolean, float or [Vector2](class_vector2.md) value depending on whether the input is a button, trigger or thumbstick/thumbpad.

----

[XRPose](class_xrpose.md) **get_pose**(name\: [StringName](class_stringname.md)) |const| [🔗](class_xrpositionaltracker.md)

Returns the current [XRPose](class_xrpose.md) state object for the bound `name` pose.

----

[bool](class_bool.md) **has_pose**(name\: [StringName](class_stringname.md)) |const| [🔗](class_xrpositionaltracker.md)

Returns `true` if the tracker is available and is currently tracking the bound `name` pose.

----

|void| **invalidate_pose**(name\: [StringName](class_stringname.md)) [🔗](class_xrpositionaltracker.md)

Marks this pose as invalid, we don't clear the last reported state but it allows users to decide if trackers need to be hidden if we lose tracking or just remain at their last known position.

----

|void| **set_input**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_xrpositionaltracker.md)

**Deprecated:** Use through [XRControllerTracker](class_xrcontrollertracker.md).

Changes the value for the given input. This method is called by an [XRInterface](class_xrinterface.md) implementation and should not be used directly.

----

|void| **set_pose**(name\: [StringName](class_stringname.md), transform\: [Transform3D](class_transform3d.md), linear_velocity\: [Vector3](class_vector3.md), angular_velocity\: [Vector3](class_vector3.md), tracking_confidence\: [TrackingConfidence](class_xrpose.md)) [🔗](class_xrpositionaltracker.md)

Sets the transform, linear velocity, angular velocity and tracking confidence for the given pose. This method is called by an [XRInterface](class_xrinterface.md) implementation and should not be used directly.
