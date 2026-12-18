---
title: "XRHandTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrhandtracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrhandtracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrhandtracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 810454874163a33223c1fd91cd585dce0e0e893581c36be34d065dd528d32783
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRHandTracker

**Inherits:** [XRPositionalTracker](class_xrpositionaltracker.md) **<** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A tracked hand in XR.

## Description

A hand tracking system will create an instance of this object and add it to the [XRServer](class_xrserver.md). This tracking system will then obtain skeleton data, convert it to the Godot Humanoid hand skeleton and store this data on the **XRHandTracker** object.

Use [XRHandModifier3D](class_xrhandmodifier3d.md) to animate a hand mesh using hand tracking data.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| [TrackerHand](class_xrpositionaltracker.md) | hand | `1` (overrides [XRPositionalTracker](class_xrpositionaltracker.md)) |
| --- | --- | --- |
| [HandTrackingSource](class_xrhandtracker.md) | [hand_tracking_source](class_xrhandtracker.md) | `0` |
| [bool](class_bool.md) | [has_tracking_data](class_xrhandtracker.md) | `false` |
| [TrackerType](class_xrserver.md) | type | `16` (overrides [XRTracker](class_xrtracker.md)) |

## Methods

| [Vector3](class_vector3.md) | [get_hand_joint_angular_velocity](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md)) \|const\| |
| --- | --- |
| \|bitfield\|\[[HandJointFlags](class_xrhandtracker.md)\] | [get_hand_joint_flags](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md)) \|const\| |
| [Vector3](class_vector3.md) | [get_hand_joint_linear_velocity](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md)) \|const\| |
| [float](class_float.md) | [get_hand_joint_radius](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md)) \|const\| |
| [Transform3D](class_transform3d.md) | [get_hand_joint_transform](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md)) \|const\| |
| \|void\| | [set_hand_joint_angular_velocity](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md), angular_velocity\: [Vector3](class_vector3.md)) |
| \|void\| | [set_hand_joint_flags](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md), flags\: \|bitfield\|\[[HandJointFlags](class_xrhandtracker.md)\]) |
| \|void\| | [set_hand_joint_linear_velocity](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md), linear_velocity\: [Vector3](class_vector3.md)) |
| \|void\| | [set_hand_joint_radius](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md), radius\: [float](class_float.md)) |
| \|void\| | [set_hand_joint_transform](class_xrhandtracker.md)(joint\: [HandJoint](class_xrhandtracker.md), transform\: [Transform3D](class_transform3d.md)) |

----

## Enumerations

enum **HandTrackingSource**: [🔗](class_xrhandtracker.md)

[HandTrackingSource](class_xrhandtracker.md) **HAND_TRACKING_SOURCE_UNKNOWN** = `0`

The source of hand tracking data is unknown.

[HandTrackingSource](class_xrhandtracker.md) **HAND_TRACKING_SOURCE_UNOBSTRUCTED** = `1`

The source of hand tracking data is unobstructed, meaning that an accurate method of hand tracking is used. These include optical hand tracking, data gloves, etc.

[HandTrackingSource](class_xrhandtracker.md) **HAND_TRACKING_SOURCE_CONTROLLER** = `2`

The source of hand tracking data is a controller, meaning that joint positions are inferred from controller inputs.

[HandTrackingSource](class_xrhandtracker.md) **HAND_TRACKING_SOURCE_NOT_TRACKED** = `3`

No hand tracking data is tracked, this either means the hand is obscured, the controller is turned off, or tracking is not supported for the current input type.

[HandTrackingSource](class_xrhandtracker.md) **HAND_TRACKING_SOURCE_MAX** = `4`

Represents the size of the [HandTrackingSource](class_xrhandtracker.md) enum.

----

enum **HandJoint**: [🔗](class_xrhandtracker.md)

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_PALM** = `0`

Palm joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_WRIST** = `1`

Wrist joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_THUMB_METACARPAL** = `2`

Thumb metacarpal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_THUMB_PHALANX_PROXIMAL** = `3`

Thumb phalanx proximal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_THUMB_PHALANX_DISTAL** = `4`

Thumb phalanx distal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_THUMB_TIP** = `5`

Thumb tip joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_INDEX_FINGER_METACARPAL** = `6`

Index finger metacarpal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_INDEX_FINGER_PHALANX_PROXIMAL** = `7`

Index finger phalanx proximal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_INDEX_FINGER_PHALANX_INTERMEDIATE** = `8`

Index finger phalanx intermediate joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_INDEX_FINGER_PHALANX_DISTAL** = `9`

Index finger phalanx distal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_INDEX_FINGER_TIP** = `10`

Index finger tip joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_MIDDLE_FINGER_METACARPAL** = `11`

Middle finger metacarpal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_MIDDLE_FINGER_PHALANX_PROXIMAL** = `12`

Middle finger phalanx proximal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_MIDDLE_FINGER_PHALANX_INTERMEDIATE** = `13`

Middle finger phalanx intermediate joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_MIDDLE_FINGER_PHALANX_DISTAL** = `14`

Middle finger phalanx distal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_MIDDLE_FINGER_TIP** = `15`

Middle finger tip joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_RING_FINGER_METACARPAL** = `16`

Ring finger metacarpal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_RING_FINGER_PHALANX_PROXIMAL** = `17`

Ring finger phalanx proximal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_RING_FINGER_PHALANX_INTERMEDIATE** = `18`

Ring finger phalanx intermediate joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_RING_FINGER_PHALANX_DISTAL** = `19`

Ring finger phalanx distal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_RING_FINGER_TIP** = `20`

Ring finger tip joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_PINKY_FINGER_METACARPAL** = `21`

Pinky finger metacarpal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_PINKY_FINGER_PHALANX_PROXIMAL** = `22`

Pinky finger phalanx proximal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_PINKY_FINGER_PHALANX_INTERMEDIATE** = `23`

Pinky finger phalanx intermediate joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_PINKY_FINGER_PHALANX_DISTAL** = `24`

Pinky finger phalanx distal joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_PINKY_FINGER_TIP** = `25`

Pinky finger tip joint.

[HandJoint](class_xrhandtracker.md) **HAND_JOINT_MAX** = `26`

Represents the size of the [HandJoint](class_xrhandtracker.md) enum.

----

flags **HandJointFlags**: [🔗](class_xrhandtracker.md)

[HandJointFlags](class_xrhandtracker.md) **HAND_JOINT_FLAG_ORIENTATION_VALID** = `1`

The hand joint's orientation data is valid.

[HandJointFlags](class_xrhandtracker.md) **HAND_JOINT_FLAG_ORIENTATION_TRACKED** = `2`

The hand joint's orientation is actively tracked. May not be set if tracking has been temporarily lost.

[HandJointFlags](class_xrhandtracker.md) **HAND_JOINT_FLAG_POSITION_VALID** = `4`

The hand joint's position data is valid.

[HandJointFlags](class_xrhandtracker.md) **HAND_JOINT_FLAG_POSITION_TRACKED** = `8`

The hand joint's position is actively tracked. May not be set if tracking has been temporarily lost.

[HandJointFlags](class_xrhandtracker.md) **HAND_JOINT_FLAG_LINEAR_VELOCITY_VALID** = `16`

The hand joint's linear velocity data is valid.

[HandJointFlags](class_xrhandtracker.md) **HAND_JOINT_FLAG_ANGULAR_VELOCITY_VALID** = `32`

The hand joint's angular velocity data is valid.

----

## Property Descriptions

[HandTrackingSource](class_xrhandtracker.md) **hand_tracking_source** = `0` [🔗](class_xrhandtracker.md)

- |void| **set_hand_tracking_source**(value\: [HandTrackingSource](class_xrhandtracker.md))
- [HandTrackingSource](class_xrhandtracker.md) **get_hand_tracking_source**()

The source of the hand tracking data.

----

[bool](class_bool.md) **has_tracking_data** = `false` [🔗](class_xrhandtracker.md)

- |void| **set_has_tracking_data**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_has_tracking_data**()

If `true`, the hand tracking data is valid.

----

## Method Descriptions

[Vector3](class_vector3.md) **get_hand_joint_angular_velocity**(joint\: [HandJoint](class_xrhandtracker.md)) |const| [🔗](class_xrhandtracker.md)

Returns the angular velocity for the given hand joint.

----

|bitfield|\[[HandJointFlags](class_xrhandtracker.md)\] **get_hand_joint_flags**(joint\: [HandJoint](class_xrhandtracker.md)) |const| [🔗](class_xrhandtracker.md)

Returns flags about the validity of the tracking data for the given hand joint.

----

[Vector3](class_vector3.md) **get_hand_joint_linear_velocity**(joint\: [HandJoint](class_xrhandtracker.md)) |const| [🔗](class_xrhandtracker.md)

Returns the linear velocity for the given hand joint.

----

[float](class_float.md) **get_hand_joint_radius**(joint\: [HandJoint](class_xrhandtracker.md)) |const| [🔗](class_xrhandtracker.md)

Returns the radius of the given hand joint.

----

[Transform3D](class_transform3d.md) **get_hand_joint_transform**(joint\: [HandJoint](class_xrhandtracker.md)) |const| [🔗](class_xrhandtracker.md)

Returns the transform for the given hand joint.

----

|void| **set_hand_joint_angular_velocity**(joint\: [HandJoint](class_xrhandtracker.md), angular_velocity\: [Vector3](class_vector3.md)) [🔗](class_xrhandtracker.md)

Sets the angular velocity for the given hand joint.

----

|void| **set_hand_joint_flags**(joint\: [HandJoint](class_xrhandtracker.md), flags\: |bitfield|\[[HandJointFlags](class_xrhandtracker.md)\]) [🔗](class_xrhandtracker.md)

Sets flags about the validity of the tracking data for the given hand joint.

----

|void| **set_hand_joint_linear_velocity**(joint\: [HandJoint](class_xrhandtracker.md), linear_velocity\: [Vector3](class_vector3.md)) [🔗](class_xrhandtracker.md)

Sets the linear velocity for the given hand joint.

----

|void| **set_hand_joint_radius**(joint\: [HandJoint](class_xrhandtracker.md), radius\: [float](class_float.md)) [🔗](class_xrhandtracker.md)

Sets the radius of the given hand joint.

----

|void| **set_hand_joint_transform**(joint\: [HandJoint](class_xrhandtracker.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_xrhandtracker.md)

Sets the transform for the given hand joint.
