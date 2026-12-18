---
title: "AnimationPriority"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/AnimationPriority.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/AnimationPriority.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/AnimationPriority
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ea8bc54634f4d85a82c88e4105650af2d26afe955185982c21e8377fecd879d7
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationPriority

The AnimationPriority Enum determines how concurrently-playing AnimationTracks
contribute to the final animation.

- **Kind:** enum

## Description

When multiple [`AnimationTracks`](../classes/AnimationTrack.md) are played concurrently
by the same [`Class.Animator`](../classes/Animator.md) and affect the same animated joints, the tracks
are evaluated in order from high to low priority, per joint, while the total
track weight sum remains less than 1.0. When the track weight sum reaches or
exceeds 1.0 for a joint, evaluation stops and no lower-priority tracks will be
evaluated for that joint. [`AnimationTracks`](../classes/AnimationTrack.md) with the same
priority that are playing concurrently will blend proportional to their track
weights (normalized if the sum exceeds 1).

Higher priority animation will override lower priority ones per joint. The
priority order is:

1. **Action4**
2. **Action3**
3. **Action2**
4. **Action**
5. **Movement**
6. **Idle**
7. **Core**

Roblox's default character animations, including catalog animation bundles,
play at **Core** priority. **Idle** through **Action4** priority are for
developer use.

## Items

- **Idle** (value 0) — (6) - Recommended priority for character idle animations.
- **Movement** (value 1) — (5) - Recommended priority for walk, run, swim, climb, and other locomotion animations.
- **Action** (value 2) — (4) - Recommended priority for character actions that must override idle and locomotion animations.
- **Action2** (value 3) — (3) - Action2 will override Action.
- **Action3** (value 4) — (2) - Action3 will override Action2.
- **Action4** (value 5) — (1) - Action4 is the highest priority available, overriding all other priority values.
- **Core** (value 1000) — (7) - Lowest priority, intended for use by Roblox default animations and catalog animation bundles.
