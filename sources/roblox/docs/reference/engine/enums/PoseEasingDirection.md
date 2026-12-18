---
title: "PoseEasingDirection"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/PoseEasingDirection.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/PoseEasingDirection.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/PoseEasingDirection
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3eca6e6010ddb1a012d276898726e62a8aa4ae7195c9cdaf59c1bf6fd915c9ac
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# PoseEasingDirection

Used exclusively by Pose.EasingDirection to specify direction of the
EasingStyle curve.

- **Kind:** enum

## Description

When a Pose has an EasingStyle which is not symmetric, the EasingDirection
determines if the curve is applied from previous keyframe to next, next
keyframe to previous, or in both directions by using two copies of the curve
back to back. For the symmetric Linear and Constant EasingStyles, this
property has no effect. For legacy compatibility reasons, the use of In and
Out are backwards from how these terms are used by most other animation tools
and by TweenService.

## Items

- **In** (value 0) — The EasingStyle curve is reversed, with the easing becoming linear as it approaches the next keyframe.
- **Out** (value 1) — EasingStyle curves are applied in the forward direction, from the current keyframe to the next.
- **InOut** (value 2) — Two easing curves are applied back-to-back with the linear ends of the curves meeting in the middle.
