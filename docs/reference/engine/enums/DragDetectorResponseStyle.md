---
title: "DragDetectorResponseStyle"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DragDetectorResponseStyle.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DragDetectorResponseStyle.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DragDetectorResponseStyle
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 48be13becc5139c5ae43c9237d6b8bb19399bf3fb42a17828da05d0ba8d3a918
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DragDetectorResponseStyle

Describes how the clicked object will be treated once the desired motion has
been calculated.

- **Kind:** enum

## Description

Describes how the clicked object will be treated once the desired motion has
been calculated.

## Items

- **Geometric** (value 0) — For an [`Anchored`](../classes/BasePart.md) object both inside the running experience and in Studio edit mode, the position/orientation of the object will be updated to exactly reflect the proposed motion. For an unanchored object, behavior is the same as for an anchored object; however, in a running experience, the object will be anchored at the start of the drag and restored to unanchored upon drag release.
- **Physical** (value 1) — An [`Anchored`](../classes/BasePart.md) object will default to **Geometric** behavior as it is not affected by forces. An unanchored object will be moved by constraint forces that attempt to bring it to the desired position and/or orientation given by the proposed motion.
- **Custom** (value 2) — The object will not move at all, but [`DragFrame`](../classes/DragDetector.md) will still be updated and you can respond to drag manipulation however you'd like.
