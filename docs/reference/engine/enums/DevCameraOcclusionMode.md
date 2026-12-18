---
title: "DevCameraOcclusionMode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DevCameraOcclusionMode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DevCameraOcclusionMode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DevCameraOcclusionMode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8324c8bb514764e456e043ce49abdc5484d5b28038ae39c363cee587adc9784a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DevCameraOcclusionMode

Determines how the default camera handles objects that are in-between the
camera and the camera subject.

- **Kind:** enum

## Description

Determines how the default camera handles objects that are in-between the
camera and the camera subject.

## Items

- **Zoom** (value 0) — The camera zooms in until there is nothing between it and its subject.
- **Invisicam** (value 1) — Any objects between the camera and its subject become translucent locally.
