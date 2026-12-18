---
title: "XRPose"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrpose.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrpose.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrpose.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6d2404de66acb2f9625445288466a0384144c69c843564a2317dd90c8a484087
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRPose

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

This object contains all data related to a pose on a tracked object.

## Description

XR runtimes often identify multiple locations on devices such as controllers that are spatially tracked.

Orientation, location, linear velocity and angular velocity are all provided for each pose by the XR runtime. This object contains this state of a pose.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [Vector3](class_vector3.md) | [angular_velocity](class_xrpose.md) | `Vector3(0, 0, 0)` |
| --- | --- | --- |
| [bool](class_bool.md) | [has_tracking_data](class_xrpose.md) | `false` |
| [Vector3](class_vector3.md) | [linear_velocity](class_xrpose.md) | `Vector3(0, 0, 0)` |
| [StringName](class_stringname.md) | [name](class_xrpose.md) | `&""` |
| [TrackingConfidence](class_xrpose.md) | [tracking_confidence](class_xrpose.md) | `0` |
| [Transform3D](class_transform3d.md) | [transform](class_xrpose.md) | `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` |

## Methods

| [Transform3D](class_transform3d.md) | [get_adjusted_transform](class_xrpose.md)() \|const\| |
| --- | --- |

----

## Enumerations

enum **TrackingConfidence**: [🔗](class_xrpose.md)

[TrackingConfidence](class_xrpose.md) **XR_TRACKING_CONFIDENCE_NONE** = `0`

No tracking information is available for this pose.

[TrackingConfidence](class_xrpose.md) **XR_TRACKING_CONFIDENCE_LOW** = `1`

Tracking information may be inaccurate or estimated. For example, with inside out tracking this would indicate a controller may be (partially) obscured.

[TrackingConfidence](class_xrpose.md) **XR_TRACKING_CONFIDENCE_HIGH** = `2`

Tracking information is considered accurate and up to date.

----

## Property Descriptions

[Vector3](class_vector3.md) **angular_velocity** = `Vector3(0, 0, 0)` [🔗](class_xrpose.md)

- |void| **set_angular_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_angular_velocity**()

The angular velocity for this pose.

----

[bool](class_bool.md) **has_tracking_data** = `false` [🔗](class_xrpose.md)

- |void| **set_has_tracking_data**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_has_tracking_data**()

If `true` our tracking data is up to date. If `false` we're no longer receiving new tracking data and our state is whatever that last valid state was.

----

[Vector3](class_vector3.md) **linear_velocity** = `Vector3(0, 0, 0)` [🔗](class_xrpose.md)

- |void| **set_linear_velocity**(value\: [Vector3](class_vector3.md))
- [Vector3](class_vector3.md) **get_linear_velocity**()

The linear velocity of this pose.

----

[StringName](class_stringname.md) **name** = `&""` [🔗](class_xrpose.md)

- |void| **set_name**(value\: [StringName](class_stringname.md))
- [StringName](class_stringname.md) **get_name**()

The name of this pose. Usually, this name is derived from an action map set up by the user. Godot also suggests some pose names that [XRInterface](class_xrinterface.md) objects are expected to implement:

- `root` is the root location, often used for tracked objects that do not have further nodes.

- `aim` is the tip of a controller with its orientation pointing outwards, often used for raycasts.

- `grip` is the location where the user grips the controller.

- `skeleton` is the root location for a hand mesh, when using hand tracking and an animated skeleton is supplied by the XR runtime.

----

[TrackingConfidence](class_xrpose.md) **tracking_confidence** = `0` [🔗](class_xrpose.md)

- |void| **set_tracking_confidence**(value\: [TrackingConfidence](class_xrpose.md))
- [TrackingConfidence](class_xrpose.md) **get_tracking_confidence**()

The tracking confidence for this pose, provides insight on how accurate the spatial positioning of this record is.

----

[Transform3D](class_transform3d.md) **transform** = `Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0)` [🔗](class_xrpose.md)

- |void| **set_transform**(value\: [Transform3D](class_transform3d.md))
- [Transform3D](class_transform3d.md) **get_transform**()

The transform containing the original and transform as reported by the XR runtime.

----

## Method Descriptions

[Transform3D](class_transform3d.md) **get_adjusted_transform**() |const| [🔗](class_xrpose.md)

Returns the [transform](class_xrpose.md) with world scale and our reference frame applied. This is the transform used to position [XRNode3D](class_xrnode3d.md) objects.
