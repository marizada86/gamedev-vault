---
title: "DigitsRigDescription"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DigitsRigDescription.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DigitsRigDescription.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DigitsRigDescription
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 89283bd15e6e211a166de2ad7aa4b63a0d435162a5bf1a1982b5a44abc4363e9
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DigitsRigDescription

Maps the 15 phalanx joints of one hand (5 fingers, 3 joints each) and exposes
forward- and inverse-kinematics helpers for controlling finger poses at
runtime.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance

## Description

Enables interoperability of animations across hand rigs and drives the hand
finger solver. Each `DigitsRigDescription` maps the 15 phalanx joints of one
hand (5 fingers with 3 joints each) to engine instances, stores their T-pose
adjustments, and exposes forward- and inverse-kinematics helpers for
controlling finger poses at runtime.

## Properties

### DigitsRigDescription.Index1

The instance mapped to the proximal (first) phalanx of the index finger.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) instance
mapped to the proximal (first) phalanx of the index finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Index1TposeAdjustment

CFrame applied to `Index1` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Index1` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Index2

The instance mapped to the medial (second) phalanx of the index finger.

The `Instance` mapped to the medial (second) phalanx of the index finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Index2TposeAdjustment

CFrame applied to `Index2` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Index2` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Index3

The instance mapped to the distal (third) phalanx of the index finger.

The `Instance` mapped to the distal (third) phalanx of the index finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Index3TposeAdjustment

CFrame applied to `Index3` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Index3` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.IndexRange

Motion range vector for the index finger used by the finger solver.

A `Vector3` describing the motion range of the index finger, used by the
finger solver.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.IndexSize

Size of the index finger used by the finger solver to preserve contacts.

Size of the index finger, used by the finger solver to preserve contacts.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Middle1

The instance mapped to the proximal (first) phalanx of the middle finger.

The `Instance` mapped to the proximal (first) phalanx of the middle
finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Middle1TposeAdjustment

CFrame applied to Middle1 to normalize the joint into its canonical T-pose
orientation before retargeting or solving.

`CoordinateFrame` applied to `Middle1` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Middle2

The instance mapped to the medial (second) phalanx of the middle finger.

The `Instance` mapped to the medial (second) phalanx of the middle finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Middle2TposeAdjustment

CFrame applied to `Middle2` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Middle2` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Middle3

The instance mapped to the distal (third) phalanx of the middle finger.

The `Instance` mapped to the distal (third) phalanx of the middle finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Middle3TposeAdjustment

CFrame applied to `Middle3` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Middle3` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.MiddleRange

Motion range vector for the middle finger used by the finger solver.

A `Vector3` describing the motion range of the middle finger, used by the
finger solver and scalable-property system.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.MiddleSize

Scale factor for the middle finger used by the scalable-property system.

Scale factor for the middle finger, used when the rig is scaled through
the scalable-property system.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Pinky1

The instance mapped to the proximal (first) phalanx of the pinky finger.

The `Instance` mapped to the proximal (first) phalanx of the pinky finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Pinky1TposeAdjustment

CFrame applied to `Pinky1` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Pinky1` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Pinky2

The instance mapped to the medial (second) phalanx of the pinky finger.

The `Instance` mapped to the medial (second) phalanx of the pinky finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Pinky2TposeAdjustment

CFrame applied to Pinky2 to normalize the joint into its canonical T-pose
orientation before retargeting or solving.

`CoordinateFrame` applied to `Pinky2` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Pinky3

The instance mapped to the distal (third) phalanx of the pinky finger.

The `Instance` mapped to the distal (third) phalanx of the pinky finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Pinky3TposeAdjustment

CFrame applied to `Pinky3` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Pinky3` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.PinkyRange

Motion range vector for the pinky finger used by the finger solver.

A `Vector3` describing the motion range of the pinky finger, used by the
finger solver and scalable-property system.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.PinkySize

Scale factor for the pinky finger used by the scalable-property system.

Scale factor for the pinky finger, used when the rig is scaled through the
scalable-property system.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Ring1

The instance mapped to the proximal (first) phalanx of the ring finger.

The `Instance` mapped to the proximal (first) phalanx of the ring finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Ring1TposeAdjustment

CFrame applied to `Ring1` to normalize the joint into its canonical T-pose
orientation before retargeting or solving.

`CoordinateFrame` applied to `Ring1` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Ring2

The instance mapped to the medial (second) phalanx of the ring finger.

The `Instance` mapped to the medial (second) phalanx of the ring finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Ring2TposeAdjustment

CFrame applied to `Ring2` to normalize the joint into its canonical T-pose
orientation before retargeting or solving.

`CoordinateFrame` applied to `Ring2` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Ring3

The instance mapped to the distal (third) phalanx of the ring finger.

The `Instance` mapped to the distal (third) phalanx of the ring finger.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Ring3TposeAdjustment

CFrame applied to `Ring3` to normalize the joint into its canonical T-pose
orientation before retargeting or solving.

`CoordinateFrame` applied to `Ring3` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.RingRange

Motion range vector for the ring finger used by the finger solver.

A `Vector3` describing the motion range of the ring finger, used by the
finger solver and scalable-property system.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.RingSize

Scale factor for the ring finger used by the scalable-property system.

Scale factor for the ring finger, used when the rig is scaled through the
scalable-property system.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Side

Which hand this description belongs to: `None`, `Left`, or `Right`.

Which hand this description belongs to: `None`, `Left`, or `Right`. Used
when mapping `HandRigLabel` joints to the corresponding `HumanoidRigLabel`
entries on the parent `HumanoidRigDescription`.

- **Type:** `DigitsRigDescriptionSide`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Thumb1

The instance mapped to the proximal (first) phalanx of the thumb.

The `Instance` mapped to the proximal (first) phalanx of the thumb.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Thumb1TposeAdjustment

CFrame applied to `Thumb1` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Thumb1` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Thumb2

The instance mapped to the medial (second) phalanx of the thumb.

The `Instance` mapped to the medial (second) phalanx of the thumb.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Thumb2TposeAdjustment

CFrame applied to `Thumb2` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Thumb2` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Thumb3

The instance mapped to the distal (third) phalanx of the thumb.

The `Instance` mapped to the distal (third) phalanx of the thumb.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.Thumb3TposeAdjustment

CFrame applied to `Thumb3` to normalize the joint into its canonical
T-pose orientation before retargeting or solving.

`CoordinateFrame` applied to `Thumb3` to normalize the joint into its
canonical T-pose orientation before retargeting or solving.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.ThumbRange

Motion range vector for the thumb used by the finger solver.

A `Vector3` describing the motion range of the thumb, used by the finger
solver and scalable-property system.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### DigitsRigDescription.ThumbSize

Scale factor for the thumb used by the scalable-property system.

Scale factor for the thumb, used when the rig is scaled through the
scalable-property system.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

## Methods

### DigitsRigDescription:GetFingerControl

Returns the current forward-kinematics control vector for the specified
finger.

Returns the current control `Vector3` for the finger at the given 1-based
index (1 = Thumb … 5 = Pinky). The components are:

- **X** — extension in `[0, 1]`: `0` is fully curled, `1` is fully
  extended.
- **Y** — lateral (side) rotation in `[-1, 1]`.
- **Z** — axial (twist) rotation in `[-1, 1]`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `fingerIndex` (`int`) — 1-based index of the finger to query (1 = Thumb, 2 = Index, 3 = Middle, 4 = Ring, 5 = Pinky).

**Returns**

- `Vector3` — The control [`Datatype.Vector3`](../datatypes/Vector3.md) whose X is extension [0, 1], Y is lateral rotation [-1, 1], and Z is axial rotation [-1, 1].

### DigitsRigDescription:GetFingerTip

Returns the world-space position of the fingertip for the specified
finger.

Returns the world-space position of the fingertip for the finger at the
given 1-based index (1 = Thumb … 5 = Pinky). Currently always returns
`Vector3.zero`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `fingerIndex` (`int`) — 1-based index of the finger to query (1 = Thumb, 2 = Index, 3 = Middle, 4 = Ring, 5 = Pinky).

**Returns**

- `Vector3` — The world-space [`Datatype.Vector3`](../datatypes/Vector3.md) position of the fingertip. Currently always returns [`Datatype.Vector3.zero`](../datatypes/Vector3.md).

### DigitsRigDescription:SetFingerControl

Drives the three-joint chain of the specified finger using forward
kinematics.

Drives the three-joint chain of the finger at the given 1-based index (1 =
Thumb … 5 = Pinky) using forward kinematics. The `control` components are
clamped before application:

- **X** — extension, clamped to `[0, 1]`.
- **Y** — lateral rotation, clamped to `[-1, 1]` (maps to ±50°).
- **Z** — axial rotation, clamped to `[-1, 1]` (maps to ±50°).

Joint angles for the three phalanges are computed via Ptolemy's theorem
applied to the chain lengths.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `fingerIndex` (`int`) — 1-based index of the finger to drive (1 = Thumb, 2 = Index, 3 = Middle, 4 = Ring, 5 = Pinky).
- `control` (`Vector3`) — A [`Datatype.Vector3`](../datatypes/Vector3.md) whose X sets extension [0, 1], Y sets lateral rotation [-1, 1], and Z sets axial rotation [-1, 1]; each component is clamped before application.

**Returns**

- `()` — void

### DigitsRigDescription:SetFingerTip

Moves the fingertip of the specified finger toward a world-space target
using inverse kinematics.

Moves the fingertip of the finger at the given 1-based index (1 = Thumb …
5 = Pinky) toward the world-space target `point` using inverse kinematics.
The solver computes the required extension, lateral, and axial control
values and then calls `SetFingerControl` internally.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `fingerIndex` (`int`) — 1-based index of the finger to solve (1 = Thumb, 2 = Index, 3 = Middle, 4 = Ring, 5 = Pinky).
- `point` (`Vector3`) — World-space [`Datatype.Vector3`](../datatypes/Vector3.md) target position for the fingertip.

**Returns**

- `()` — void
