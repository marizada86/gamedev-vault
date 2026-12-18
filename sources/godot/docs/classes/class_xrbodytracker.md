---
title: "XRBodyTracker"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_xrbodytracker.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_xrbodytracker.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_xrbodytracker.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9a16bef990579cbdb57544ad3da35bd3329f64f85064c3c56330d712088d752a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XRBodyTracker

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [XRPositionalTracker](class_xrpositionaltracker.md) **<** [XRTracker](class_xrtracker.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A tracked body in XR.

## Description

A body tracking system will create an instance of this object and add it to the [XRServer](class_xrserver.md). This tracking system will then obtain skeleton data, convert it to the Godot Humanoid skeleton and store this data on the **XRBodyTracker** object.

Use [XRBodyModifier3D](class_xrbodymodifier3d.md) to animate a body mesh using body tracking data.

## Tutorials

- [XR documentation index](../tutorials/xr/index.md)

## Properties

| \|bitfield\|\[[BodyFlags](class_xrbodytracker.md)\] | [body_flags](class_xrbodytracker.md) | `0` |
| --- | --- | --- |
| [bool](class_bool.md) | [has_tracking_data](class_xrbodytracker.md) | `false` |
| [TrackerType](class_xrserver.md) | type | `32` (overrides [XRTracker](class_xrtracker.md)) |

## Methods

| \|bitfield\|\[[JointFlags](class_xrbodytracker.md)\] | [get_joint_flags](class_xrbodytracker.md)(joint\: [Joint](class_xrbodytracker.md)) \|const\| |
| --- | --- |
| [Transform3D](class_transform3d.md) | [get_joint_transform](class_xrbodytracker.md)(joint\: [Joint](class_xrbodytracker.md)) \|const\| |
| \|void\| | [set_joint_flags](class_xrbodytracker.md)(joint\: [Joint](class_xrbodytracker.md), flags\: \|bitfield\|\[[JointFlags](class_xrbodytracker.md)\]) |
| \|void\| | [set_joint_transform](class_xrbodytracker.md)(joint\: [Joint](class_xrbodytracker.md), transform\: [Transform3D](class_transform3d.md)) |

----

## Enumerations

flags **BodyFlags**: [🔗](class_xrbodytracker.md)

[BodyFlags](class_xrbodytracker.md) **BODY_FLAG_UPPER_BODY_SUPPORTED** = `1`

Upper body tracking supported.

[BodyFlags](class_xrbodytracker.md) **BODY_FLAG_LOWER_BODY_SUPPORTED** = `2`

Lower body tracking supported.

[BodyFlags](class_xrbodytracker.md) **BODY_FLAG_HANDS_SUPPORTED** = `4`

Hand tracking supported.

----

enum **Joint**: [🔗](class_xrbodytracker.md)

[Joint](class_xrbodytracker.md) **JOINT_ROOT** = `0`

Root joint.

[Joint](class_xrbodytracker.md) **JOINT_HIPS** = `1`

Hips joint.

[Joint](class_xrbodytracker.md) **JOINT_SPINE** = `2`

Spine joint.

[Joint](class_xrbodytracker.md) **JOINT_CHEST** = `3`

Chest joint.

[Joint](class_xrbodytracker.md) **JOINT_UPPER_CHEST** = `4`

Upper chest joint.

[Joint](class_xrbodytracker.md) **JOINT_NECK** = `5`

Neck joint.

[Joint](class_xrbodytracker.md) **JOINT_HEAD** = `6`

Head joint.

[Joint](class_xrbodytracker.md) **JOINT_HEAD_TIP** = `7`

Head tip joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_SHOULDER** = `8`

Left shoulder joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_UPPER_ARM** = `9`

Left upper arm joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_LOWER_ARM** = `10`

Left lower arm joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_SHOULDER** = `11`

Right shoulder joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_UPPER_ARM** = `12`

Right upper arm joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_LOWER_ARM** = `13`

Right lower arm joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_UPPER_LEG** = `14`

Left upper leg joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_LOWER_LEG** = `15`

Left lower leg joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_FOOT** = `16`

Left foot joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_TOES** = `17`

Left toes joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_UPPER_LEG** = `18`

Right upper leg joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_LOWER_LEG** = `19`

Right lower leg joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_FOOT** = `20`

Right foot joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_TOES** = `21`

Right toes joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_HAND** = `22`

Left hand joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_PALM** = `23`

Left palm joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_WRIST** = `24`

Left wrist joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_THUMB_METACARPAL** = `25`

Left thumb metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_THUMB_PHALANX_PROXIMAL** = `26`

Left thumb phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_THUMB_PHALANX_DISTAL** = `27`

Left thumb phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_THUMB_TIP** = `28`

Left thumb tip joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_INDEX_FINGER_METACARPAL** = `29`

Left index finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_INDEX_FINGER_PHALANX_PROXIMAL** = `30`

Left index finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_INDEX_FINGER_PHALANX_INTERMEDIATE** = `31`

Left index finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_INDEX_FINGER_PHALANX_DISTAL** = `32`

Left index finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_INDEX_FINGER_TIP** = `33`

Left index finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_MIDDLE_FINGER_METACARPAL** = `34`

Left middle finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_MIDDLE_FINGER_PHALANX_PROXIMAL** = `35`

Left middle finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_MIDDLE_FINGER_PHALANX_INTERMEDIATE** = `36`

Left middle finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_MIDDLE_FINGER_PHALANX_DISTAL** = `37`

Left middle finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_MIDDLE_FINGER_TIP** = `38`

Left middle finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_RING_FINGER_METACARPAL** = `39`

Left ring finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_RING_FINGER_PHALANX_PROXIMAL** = `40`

Left ring finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_RING_FINGER_PHALANX_INTERMEDIATE** = `41`

Left ring finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_RING_FINGER_PHALANX_DISTAL** = `42`

Left ring finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_RING_FINGER_TIP** = `43`

Left ring finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_PINKY_FINGER_METACARPAL** = `44`

Left pinky finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_PINKY_FINGER_PHALANX_PROXIMAL** = `45`

Left pinky finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_PINKY_FINGER_PHALANX_INTERMEDIATE** = `46`

Left pinky finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_PINKY_FINGER_PHALANX_DISTAL** = `47`

Left pinky finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_PINKY_FINGER_TIP** = `48`

Left pinky finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_HAND** = `49`

Right hand joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_PALM** = `50`

Right palm joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_WRIST** = `51`

Right wrist joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_THUMB_METACARPAL** = `52`

Right thumb metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_THUMB_PHALANX_PROXIMAL** = `53`

Right thumb phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_THUMB_PHALANX_DISTAL** = `54`

Right thumb phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_THUMB_TIP** = `55`

Right thumb tip joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_INDEX_FINGER_METACARPAL** = `56`

Right index finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_INDEX_FINGER_PHALANX_PROXIMAL** = `57`

Right index finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_INDEX_FINGER_PHALANX_INTERMEDIATE** = `58`

Right index finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_INDEX_FINGER_PHALANX_DISTAL** = `59`

Right index finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_INDEX_FINGER_TIP** = `60`

Right index finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_MIDDLE_FINGER_METACARPAL** = `61`

Right middle finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_MIDDLE_FINGER_PHALANX_PROXIMAL** = `62`

Right middle finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_MIDDLE_FINGER_PHALANX_INTERMEDIATE** = `63`

Right middle finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_MIDDLE_FINGER_PHALANX_DISTAL** = `64`

Right middle finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_MIDDLE_FINGER_TIP** = `65`

Right middle finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_RING_FINGER_METACARPAL** = `66`

Right ring finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_RING_FINGER_PHALANX_PROXIMAL** = `67`

Right ring finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_RING_FINGER_PHALANX_INTERMEDIATE** = `68`

Right ring finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_RING_FINGER_PHALANX_DISTAL** = `69`

Right ring finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_RING_FINGER_TIP** = `70`

Right ring finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_PINKY_FINGER_METACARPAL** = `71`

Right pinky finger metacarpal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_PINKY_FINGER_PHALANX_PROXIMAL** = `72`

Right pinky finger phalanx proximal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_PINKY_FINGER_PHALANX_INTERMEDIATE** = `73`

Right pinky finger phalanx intermediate joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_PINKY_FINGER_PHALANX_DISTAL** = `74`

Right pinky finger phalanx distal joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_PINKY_FINGER_TIP** = `75`

Right pinky finger tip joint.

[Joint](class_xrbodytracker.md) **JOINT_LOWER_CHEST** = `76`

Lower chest joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_SCAPULA** = `77`

Left scapula joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_WRIST_TWIST** = `78`

Left wrist twist joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_SCAPULA** = `79`

Right scapula joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_WRIST_TWIST** = `80`

Right wrist twist joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_FOOT_TWIST** = `81`

Left foot twist joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_HEEL** = `82`

Left heel joint.

[Joint](class_xrbodytracker.md) **JOINT_LEFT_MIDDLE_FOOT** = `83`

Left middle foot joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_FOOT_TWIST** = `84`

Right foot twist joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_HEEL** = `85`

Right heel joint.

[Joint](class_xrbodytracker.md) **JOINT_RIGHT_MIDDLE_FOOT** = `86`

Right middle foot joint.

[Joint](class_xrbodytracker.md) **JOINT_MAX** = `87`

Represents the size of the [Joint](class_xrbodytracker.md) enum.

----

flags **JointFlags**: [🔗](class_xrbodytracker.md)

[JointFlags](class_xrbodytracker.md) **JOINT_FLAG_ORIENTATION_VALID** = `1`

The joint's orientation data is valid.

[JointFlags](class_xrbodytracker.md) **JOINT_FLAG_ORIENTATION_TRACKED** = `2`

The joint's orientation is actively tracked. May not be set if tracking has been temporarily lost.

[JointFlags](class_xrbodytracker.md) **JOINT_FLAG_POSITION_VALID** = `4`

The joint's position data is valid.

[JointFlags](class_xrbodytracker.md) **JOINT_FLAG_POSITION_TRACKED** = `8`

The joint's position is actively tracked. May not be set if tracking has been temporarily lost.

----

## Property Descriptions

|bitfield|\[[BodyFlags](class_xrbodytracker.md)\] **body_flags** = `0` [🔗](class_xrbodytracker.md)

- |void| **set_body_flags**(value\: |bitfield|\[[BodyFlags](class_xrbodytracker.md)\])
- |bitfield|\[[BodyFlags](class_xrbodytracker.md)\] **get_body_flags**()

The type of body tracking data captured.

----

[bool](class_bool.md) **has_tracking_data** = `false` [🔗](class_xrbodytracker.md)

- |void| **set_has_tracking_data**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **get_has_tracking_data**()

If `true`, the body tracking data is valid.

----

## Method Descriptions

|bitfield|\[[JointFlags](class_xrbodytracker.md)\] **get_joint_flags**(joint\: [Joint](class_xrbodytracker.md)) |const| [🔗](class_xrbodytracker.md)

Returns flags about the validity of the tracking data for the given body joint.

----

[Transform3D](class_transform3d.md) **get_joint_transform**(joint\: [Joint](class_xrbodytracker.md)) |const| [🔗](class_xrbodytracker.md)

Returns the transform for the given body joint.

----

|void| **set_joint_flags**(joint\: [Joint](class_xrbodytracker.md), flags\: |bitfield|\[[JointFlags](class_xrbodytracker.md)\]) [🔗](class_xrbodytracker.md)

Sets flags about the validity of the tracking data for the given body joint.

----

|void| **set_joint_transform**(joint\: [Joint](class_xrbodytracker.md), transform\: [Transform3D](class_transform3d.md)) [🔗](class_xrbodytracker.md)

Sets the transform for the given body joint.
