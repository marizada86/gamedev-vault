---
title: "HumanoidRigDescription"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HumanoidRigDescription.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HumanoidRigDescription.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HumanoidRigDescription
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f37db29ee6c58dd308050dc36a91b1bf836694200ca7f634fd28a03ecf74b58b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HumanoidRigDescription

Stores the joint mapping, T-pose, and per-joint properties for a 22-joint
bipedal character rig. Joints may be [`Class.AnimationConstraint`](AnimationConstraint.md),
[`Class.Motor6D`](Motor6D.md), or [`Class.Bone`](Bone.md) instances.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance

## Description

Stores the joint mapping, reference T-pose and per-joint properties for a
bipedal `Humanoid` character rig. Each of the 22 joints in the rig hierarchy
can reference an `Instance` (typically a `Motor6D`, `AnimationConstraint` or
`Bone`), define a T-pose adjustment transform, rotation range limits, and
carry a size for volumetric visualization and retargeting. For an example
Blender and Maya rig hierarchy with all optional joints, see
[Character specifications - Advanced R15 rigs](../../../avatar/character-bodies/specifications.md#advanced-r15-rigs).

Use `AutoRig` to automatically populate joint references from a character
model, or assign joints individually. Supports both R6 (6-joint) and R15
(15-joint) rig subsets in addition to the full 22-joint standard set, as well
as rigs with more than 22 joints by mapping the key subset of joints.

## Properties

### HumanoidRigDescription.Chest

The chest joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the chest joint. This joint is the branch point for the neck
chain and both clavicle chains.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.ChestRangeMax

Maximum rotation limit per axis for the chest joint.

Maximum rotation range in degrees for the chest joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.ChestRangeMin

Minimum rotation limit per axis for the chest joint.

Minimum rotation range in degrees for the chest joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.ChestSize

Volume sphere diameter for the chest joint.

Size of the chest joint's volume sphere, used for rig visualization and
collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.ChestTposeAdjustment

T-pose alignment transform for the chest joint.

Coordinate frame adjustment applied to the chest joint to align it with
the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.HeadBase

The head base joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the head base joint. This is the terminal joint of the head
chain.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.HeadBaseRangeMax

Maximum rotation limit per axis for the head base joint.

Maximum rotation range in degrees for the head base joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.HeadBaseRangeMin

Minimum rotation limit per axis for the head base joint.

Minimum rotation range in degrees for the head base joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.HeadBaseSize

Volume sphere diameter for the head base joint.

Diameter of the head base joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.HeadBaseTposeAdjustment

T-pose alignment transform for the head base joint.

Coordinate frame adjustment applied to the head base joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftAnkle

The left ankle joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left ankle joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftAnkleRangeMax

Maximum rotation limit per axis for the left ankle joint.

Maximum rotation range in degrees for the left ankle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftAnkleRangeMin

Minimum rotation limit per axis for the left ankle joint.

Minimum rotation range in degrees for the left ankle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftAnkleSize

Volume sphere diameter for the left ankle joint.

Diameter of the left ankle joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftAnkleTposeAdjustment

T-pose alignment transform for the left ankle joint.

Coordinate frame adjustment applied to the left ankle joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftClavicle

The left clavicle joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left clavicle (collarbone) joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftClavicleRangeMax

Maximum rotation limit per axis for the left clavicle joint.

Maximum rotation range in degrees for the left clavicle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftClavicleRangeMin

Minimum rotation limit per axis for the left clavicle joint.

Minimum rotation range in degrees for the left clavicle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftClavicleSize

Volume sphere diameter for the left clavicle joint.

Diameter of the left clavicle joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftClavicleTposeAdjustment

T-pose alignment transform for the left clavicle joint.

Coordinate frame adjustment applied to the left clavicle joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftElbow

The left elbow joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left elbow joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftElbowRangeMax

Maximum rotation limit per axis for the left elbow joint.

Maximum rotation range in degrees for the left elbow joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftElbowRangeMin

Minimum rotation limit per axis for the left elbow joint.

Minimum rotation range in degrees for the left elbow joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftElbowSize

Volume sphere diameter for the left elbow joint.

Diameter of the left elbow joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftElbowTposeAdjustment

T-pose alignment transform for the left elbow joint.

Coordinate frame adjustment applied to the left elbow joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftHip

The left hip joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left hip joint. This is the root of the left leg chain.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftHipRangeMax

Maximum rotation limit per axis for the left hip joint.

Maximum rotation range in degrees for the left hip joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftHipRangeMin

Minimum rotation limit per axis for the left hip joint.

Minimum rotation range in degrees for the left hip joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftHipSize

Volume sphere diameter for the left hip joint.

Diameter of the left hip joint's volume sphere, used for rig visualization
and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftHipTposeAdjustment

T-pose alignment transform for the left hip joint.

Coordinate frame adjustment applied to the left hip joint to align it with
the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftKnee

The left knee joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left knee joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftKneeRangeMax

Maximum rotation limit per axis for the left knee joint.

Maximum rotation range in degrees for the left knee joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftKneeRangeMin

Minimum rotation limit per axis for the left knee joint.

Minimum rotation range in degrees for the left knee joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftKneeSize

Volume sphere diameter for the left knee joint.

Diameter of the left knee joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftKneeTposeAdjustment

T-pose alignment transform for the left knee joint.

Coordinate frame adjustment applied to the left knee joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftShoulder

The left shoulder joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left shoulder joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftShoulderRangeMax

Maximum rotation limit per axis for the left shoulder joint.

Maximum rotation range in degrees for the left shoulder joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftShoulderRangeMin

Minimum rotation limit per axis for the left shoulder joint.

Minimum rotation range in degrees for the left shoulder joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftShoulderSize

Volume sphere diameter for the left shoulder joint.

Diameter of the left shoulder joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftShoulderTposeAdjustment

T-pose alignment transform for the left shoulder joint.

Coordinate frame adjustment applied to the left shoulder joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftToeBase

The left toe base joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left toe base joint. This is the terminal joint of the
left leg chain.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftToeBaseRangeMax

Maximum rotation limit per axis for the left toe base joint.

Maximum rotation range in degrees for the left toe base joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftToeBaseRangeMin

Minimum rotation limit per axis for the left toe base joint.

Minimum rotation range in degrees for the left toe base joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftToeBaseSize

Volume sphere diameter for the left toe base joint.

Diameter of the left toe base joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftToeBaseTposeAdjustment

T-pose alignment transform for the left toe base joint.

Coordinate frame adjustment applied to the left toe base joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftWrist

The left wrist joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the left wrist joint. This is the terminal joint of the left
arm chain.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftWristRangeMax

Maximum rotation limit per axis for the left wrist joint.

Maximum rotation range in degrees for the left wrist joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftWristRangeMin

Minimum rotation limit per axis for the left wrist joint.

Minimum rotation range in degrees for the left wrist joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftWristSize

Volume sphere diameter for the left wrist joint.

Diameter of the left wrist joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.LeftWristTposeAdjustment

T-pose alignment transform for the left wrist joint.

Coordinate frame adjustment applied to the left wrist joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.Neck

The neck joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the neck joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.NeckRangeMax

Maximum rotation limit per axis for the neck joint.

Maximum rotation range in degrees for the neck joint along each local axis
(X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.NeckRangeMin

Minimum rotation limit per axis for the neck joint.

Minimum rotation range in degrees for the neck joint along each local axis
(X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.NeckSize

Volume sphere diameter for the neck joint.

Diameter of the neck joint's volume sphere, used for rig visualization and
collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.NeckTposeAdjustment

T-pose alignment transform for the neck joint.

Coordinate frame adjustment applied to the neck joint to align it with the
T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.OriginOffset

Offset of the rig origin from the character model's primary part.

Coordinate frame offset of the rig origin relative to the character
model's primary part. Adjusts where the rig hierarchy is anchored within
the character.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation, PluginOrOpenCloud

### HumanoidRigDescription.RightAnkle

The right ankle joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right ankle joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightAnkleRangeMax

Maximum rotation limit per axis for the right ankle joint.

Maximum rotation range in degrees for the right ankle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightAnkleRangeMin

Minimum rotation limit per axis for the right ankle joint.

Minimum rotation range in degrees for the right ankle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightAnkleSize

Volume sphere diameter for the right ankle joint.

Diameter of the right ankle joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightAnkleTposeAdjustment

T-pose alignment transform for the right ankle joint.

Coordinate frame adjustment applied to the right ankle joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightClavicle

The right clavicle joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right clavicle (collarbone) joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightClavicleRangeMax

Maximum rotation limit per axis for the right clavicle joint.

Maximum rotation range in degrees for the right clavicle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightClavicleRangeMin

Minimum rotation limit per axis for the right clavicle joint.

Minimum rotation range in degrees for the right clavicle joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightClavicleSize

Volume sphere diameter for the right clavicle joint.

Diameter of the right clavicle joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightClavicleTposeAdjustment

T-pose alignment transform for the right clavicle joint.

Coordinate frame adjustment applied to the right clavicle joint to align
it with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightElbow

The right elbow joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right elbow joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightElbowRangeMax

Maximum rotation limit per axis for the right elbow joint.

Maximum rotation range in degrees for the right elbow joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightElbowRangeMin

Minimum rotation limit per axis for the right elbow joint.

Minimum rotation range in degrees for the right elbow joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightElbowSize

Volume sphere diameter for the right elbow joint.

Diameter of the right elbow joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightElbowTposeAdjustment

T-pose alignment transform for the right elbow joint.

Coordinate frame adjustment applied to the right elbow joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightHip

The right hip joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right hip joint. This is the root of the right leg chain.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightHipRangeMax

Maximum rotation limit per axis for the right hip joint.

Maximum rotation range in degrees for the right hip joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightHipRangeMin

Minimum rotation limit per axis for the right hip joint.

Minimum rotation range in degrees for the right hip joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightHipSize

Volume sphere diameter for the right hip joint.

Diameter of the right hip joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightHipTposeAdjustment

T-pose alignment transform for the right hip joint.

Coordinate frame adjustment applied to the right hip joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightKnee

The right knee joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right knee joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightKneeRangeMax

Maximum rotation limit per axis for the right knee joint.

Maximum rotation range in degrees for the right knee joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightKneeRangeMin

Minimum rotation limit per axis for the right knee joint.

Minimum rotation range in degrees for the right knee joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightKneeSize

Volume sphere diameter for the right knee joint.

Diameter of the right knee joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightKneeTposeAdjustment

T-pose alignment transform for the right knee joint.

Coordinate frame adjustment applied to the right knee joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightShoulder

The right shoulder joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right shoulder joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightShoulderRangeMax

Maximum rotation limit per axis for the right shoulder joint.

Maximum rotation range in degrees for the right shoulder joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightShoulderRangeMin

Minimum rotation limit per axis for the right shoulder joint.

Minimum rotation range in degrees for the right shoulder joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightShoulderSize

Volume sphere diameter for the right shoulder joint.

Diameter of the right shoulder joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightShoulderTposeAdjustment

T-pose alignment transform for the right shoulder joint.

Coordinate frame adjustment applied to the right shoulder joint to align
it with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightToeBase

The right toe base joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right toe base joint. This is the terminal joint of the
right leg chain.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightToeBaseRangeMax

Maximum rotation limit per axis for the right toe base joint.

Maximum rotation range in degrees for the right toe base joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightToeBaseRangeMin

Minimum rotation limit per axis for the right toe base joint.

Minimum rotation range in degrees for the right toe base joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightToeBaseSize

Volume sphere diameter for the right toe base joint.

Diameter of the right toe base joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightToeBaseTposeAdjustment

T-pose alignment transform for the right toe base joint.

Coordinate frame adjustment applied to the right toe base joint to align
it with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightWrist

The right wrist joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the right wrist joint. This is the terminal joint of the
right arm chain.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightWristRangeMax

Maximum rotation limit per axis for the right wrist joint.

Maximum rotation range in degrees for the right wrist joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightWristRangeMin

Minimum rotation limit per axis for the right wrist joint.

Minimum rotation range in degrees for the right wrist joint along each
local axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightWristSize

Volume sphere diameter for the right wrist joint.

Diameter of the right wrist joint's volume sphere, used for rig
visualization and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RightWristTposeAdjustment

T-pose alignment transform for the right wrist joint.

Coordinate frame adjustment applied to the right wrist joint to align it
with the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.Root

The root joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the root joint, which is the base of the entire rig
hierarchy. The waist, left hip, and right hip chains all originate from
this joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RootRangeMax

Maximum rotation limit per axis for the root joint.

Maximum rotation range in degrees for the root joint along each local axis
(X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RootRangeMin

Minimum rotation limit per axis for the root joint.

Minimum rotation range in degrees for the root joint along each local axis
(X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RootSize

Volume sphere diameter for the root joint.

Diameter of the root joint's volume sphere, used for rig visualization and
collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.RootTposeAdjustment

T-pose alignment transform for the root joint.

Coordinate frame adjustment applied to the root joint to align it with the
T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.Spine

The spine joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the spine joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.SpineRangeMax

Maximum rotation limit per axis for the spine joint.

Maximum rotation range in degrees for the spine joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.SpineRangeMin

Minimum rotation limit per axis for the spine joint.

Minimum rotation range in degrees for the spine joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.SpineSize

Volume sphere diameter for the spine joint.

Diameter of the spine joint's volume sphere, used for rig visualization
and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.SpineTposeAdjustment

T-pose alignment transform for the spine joint.

Coordinate frame adjustment applied to the spine joint to align it with
the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.Waist

The waist joint instance in the rig hierarchy.

The [`Class.Motor6D`](Motor6D.md), [`Class.AnimationConstraint`](AnimationConstraint.md), or [`Class.Bone`](Bone.md) joint
instance for the waist joint.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Mapping
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.WaistRangeMax

Maximum rotation limit per axis for the waist joint.

Maximum rotation range in degrees for the waist joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.WaistRangeMin

Minimum rotation limit per axis for the waist joint.

Minimum rotation range in degrees for the waist joint along each local
axis (X, Y, Z).

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Range
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.WaistSize

Volume sphere diameter for the waist joint.

Diameter of the waist joint's volume sphere, used for rig visualization
and collision.

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Size
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### HumanoidRigDescription.WaistTposeAdjustment

T-pose alignment transform for the waist joint.

Coordinate frame adjustment applied to the waist joint to align it with
the T-pose reference orientation.

- **Type:** `CFrame`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Tpose
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

## Methods

### HumanoidRigDescription:GetJointFromName

Returns the joint instance associated with the given name string.

Returns the joint instance associated with the given joint name. Accepts
both standard joint names (e.g., `"LeftShoulder"`) and R15 body part names
(e.g., `"LeftLowerLeg"`). Name matching is case-insensitive. Returns `nil`
if no joint with the given name is mapped.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Animation

**Parameters**

- `name` (`string`) — string

**Returns**

- `Instance` — Instance

### HumanoidRigDescription:GetJointNames

Returns the full set of 22 standard joint names in hierarchy order.

Returns an array of all 22 standard joint name strings for this rig
description, in hierarchy order: Root, Waist, Spine, Chest, Neck,
HeadBase, LeftClavicle, LeftShoulder, LeftElbow, LeftWrist, RightClavicle,
RightShoulder, RightElbow, RightWrist, LeftHip, LeftKnee, LeftAnkle,
LeftToeBase, RightHip, RightKnee, RightAnkle, RightToeBase.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Animation

**Returns**

- `Array` — Array

### HumanoidRigDescription:GetR15JointNames

Returns the 15 joint names used by R15 rigs.

Returns an array of the 15 joint name strings used by R15 rigs: Root,
Waist, Neck, LeftShoulder, LeftElbow, LeftWrist, RightShoulder,
RightElbow, RightWrist, LeftHip, LeftKnee, LeftAnkle, RightHip, RightKnee,
RightAnkle.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Animation

**Returns**

- `Array` — Array

### HumanoidRigDescription:GetR6JointNames

Returns the 6 joint names used by R6 rigs.

Returns an array of the 6 joint name strings used by R6 rigs: Root, Neck,
LeftShoulder, RightShoulder, LeftHip, RightHip.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Animation

**Returns**

- `Array` — Array
