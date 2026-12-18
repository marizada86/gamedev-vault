---
title: "ProjectionType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ProjectionType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ProjectionType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ProjectionType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 0041f703c8ca118710b35bec256368b647f4707f7afcd03743d05bf3a425eeec
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProjectionType

Chooses between perspective and orthographic cameras.

- **Kind:** enum

## Description

Set to [`Enum.ProjectionType.Perspective`](ProjectionType.md) (default) to use a perspective
camera, where parallel lines in 3D converge on the screen and objects get
smaller in the distance. Set to [`Enum.ProjectionType.Orthographic`](ProjectionType.md) to use an
orthographic camera, where parallel lines stay parallel and objects are the
same size at any distance. This is useful for things like 2D games, isometric
games, and minimaps.

## Items

- **Perspective** (value 0) — The camera is perspective, and uses the field of view settings.
- **Orthographic** (value 1) — The camera is orthographic, and uses the orthographic settings.
