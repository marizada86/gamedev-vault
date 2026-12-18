---
title: "Plane"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Plane.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Plane.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Plane
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 88f7e40ca61d7ece208ab0f3f84c3d7aec45f76caea397ba38b67e854991336a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Plane

Constrains Attachment0 and Attachment1 such that both points lie in a plane
with origin at Attachment0's position and unit normal vector equal to
Attachment0's primary axis.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** PlaneConstraint
- **Tags:** Deprecated

## Description

Constrains Attachment0 and Attachment1 such that both points lie in a plane
defined by Attachment0. The plane origin is at Attachment0 and the plane unit
normal is the primary axis of Attachment0. This means that Attachment0 and
Attachment1 will move to a position/orientation such that the distance between
Attachment1 and Attachment0, projected onto the Plane unit normal, is zero.
