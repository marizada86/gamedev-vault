---
title: "PlaneConstraint"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/PlaneConstraint.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/PlaneConstraint.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/PlaneConstraint
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 19ef5ef08def871e63cad5458c0ddda6106bc4724979f1dfdbb6792e2b3aa8e4
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PlaneConstraint

Moves its attachments into a position/orientation along a plane whose normal
vector is the primary axis of [`Attachment0`](Constraint.md).

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Constraint
- **Descendants:** Plane

## Description

A **PlaneConstraint** moves its [`Attachment0`](Constraint.md) and
[`Attachment1`](Constraint.md) into a position/orientation along a
plane whose normal vector is the primary axis of
[`Attachment0`](Constraint.md). Both parent assemblies remain free
to translate and rotate unless otherwise constrained.
