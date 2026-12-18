---
title: "NumberPose"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/NumberPose.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/NumberPose.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/NumberPose
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 487a25563b33f42b53762971dafde2dbab12a88da93d48a3171420628fa3f056
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# NumberPose

Holds the value applied to a specific FACS control.

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** PoseBase

## Description

A **NumberPose** holds the value applied to a specific FACS control. The
control which is affected depends on its name.

**NumberPose** instances are the building blocks of facial animation and, with
[`Keyframes`](Keyframe.md), make up
[`KeyframeSequences`](KeyframeSequence.md).

###### NumberPoses and Facial Animation

Although a **NumberPose** is assigned to a single FACS control by name, that
control can in turn affect multiple bones of the face rig. FACS controls act
as an abstraction layer between facial muscle movements and how they are
defined in the rig.

###### NumberPose Hierarchy

Contrary to [`Class.Pose`](Pose.md) Instances, **NumberPose** instances cannot be
parented together. However, they all must be stored in a [`Class.Folder`](Folder.md) named
**FaceControls** that is a child of the **Head** [`Class.Pose`](Pose.md).

###### NumberPose Value

The Roblox animation system applies **NumberPose** values to the corresponding
FACS controls. Because those controls only respond to values between 0 and 1,
the values calculated by the animation system are always clamped to that
range.

## Properties

### NumberPose.Value

The value that will be applied to the FACS control corresponding to the
[`Class.NumberPose`](NumberPose.md).

The value that will be applied to the FACS control corresponding with the
[`Class.NumberPose`](NumberPose.md).

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
