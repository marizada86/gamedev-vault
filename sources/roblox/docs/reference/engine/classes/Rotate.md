---
title: "Rotate"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Rotate.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Rotate.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Rotate
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: acfc1b93c69a6595a223058b0d28aafe87b2da49f768eba8a2755c709bdff613
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Rotate

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** JointInstance
- **Tags:** Deprecated
- **Deprecated:** This class works alongside the deprecated [`Enum.SurfaceType`](../enums/SurfaceType.md) and should not be
used for future work; use [`Class.HingeConstraint`](HingeConstraint.md) instead.

## Description

The **Rotate** object is used to allow rotation between two parts. Most
commonly created through the [`Enum.SurfaceType.Hinge`](../enums/SurfaceType.md) on a [`Class.BasePart`](BasePart.md).
If created like this, the rotation will be about the normal vector from the
face of the part the hinge is placed on. If created through a script, the axis
and point of rotation can be defined arbitrarily.
