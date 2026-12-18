---
title: "RestPose"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RestPose.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RestPose.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RestPose
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e5775a736ba673609be9db519d02fe4e5dbbb7226d9fb4048e8dd68003107ae1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RestPose

Determines how the initial joint rest pose is established when importing a
rigged 3D model.

- **Kind:** enum

## Description

Controls the source from which the mesh importer derives the initial (rest)
pose for all joints when building a rig from a 3D file.

## Items

- **Default** (value 0) — Uses the first animation clip found in the source file to define the initial joint rest pose on import.
- **RotationsReset** (value 1) — Resets all joint rotations to zero so that the imported rig starts from an identity rest pose.
- **Custom** (value 2) — Uses a specific animation clip, identified by its index in the file, to set the initial joint rest pose on import.
