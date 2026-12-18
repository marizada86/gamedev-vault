---
title: "RotateP"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RotateP.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RotateP.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RotateP
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2a60b6c0679ade8c56a19151807294848661dad8ca3fb504be8857604ba06e51
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RotateP

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** DynamicRotate
- **Tags:** Deprecated
- **Deprecated:** This class works alongside the deprecated [`Enum.SurfaceType`](../enums/SurfaceType.md) and should not be
used for future work; use [`Class.HingeConstraint`](HingeConstraint.md) instead.

## Description

A **RotateP** object joins two parts together and allows rotation about a set
axis. The joint will attempt to rotate the two parts until a desired
rotational position is reached. This object is most commonly created by the
[`Enum.SurfaceType.SteppingMotor`](../enums/SurfaceType.md) on a [`Class.BasePart`](BasePart.md). If created through a
script, behavior is still governed by the surface input of
[`Class.JointInstance.Part0`](JointInstance.md).

The three inputs of note are as follows:

- `NoInput` &mdash; The joint will not rotate under its own power. It can
  still be rotated by external forces (such as from a character pushing one of
  the parts).

- `Constant` &mdash; The joint will rotate based on the `ParamB` property of
  [`Class.JointInstance.Part0`](JointInstance.md). This rotation is measured in radians per
  physics frame (which is approximately 1/60th of a second).

- `Sin` &mdash; The joint will rotate based on the `ParamA` and `ParamB`
  properties of [`Class.JointInstance.Part0`](JointInstance.md).
