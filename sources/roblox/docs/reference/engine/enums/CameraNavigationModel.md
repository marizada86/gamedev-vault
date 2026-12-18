---
title: "CameraNavigationModel"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CameraNavigationModel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CameraNavigationModel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CameraNavigationModel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 577a15b880c1ae879c4117a87dab5ca26522629736c1f4fae841d629046dacf8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CameraNavigationModel

Determines the camera navigation paradigm used in the Roblox Studio editor
viewport.

- **Kind:** enum

## Description

The **CameraNavigationModel** enum selects the camera navigation paradigm for
the Roblox Studio editor viewport. It is used by the
[`Class.Studio.CameraNavigationModel`](../classes/Studio.md) property to choose between the classic
Roblox navigation model ([`Enum.CameraNavigationModel.Roblox`](CameraNavigationModel.md)) and an
industry-standard model ([`Enum.CameraNavigationModel.IndustryCompatible`](CameraNavigationModel.md)) that
matches conventions found in other professional 3D applications.

[`Class.Studio.CameraNavigationModel`](../classes/Studio.md) defaults to
[`Enum.CameraNavigationModel.Roblox`](CameraNavigationModel.md).

## Items

- **Roblox** (value 0) — Classic Roblox Studio camera navigation model with linear zoom and focus-locked orbiting; the default value.
- **IndustryCompatible** (value 1) — Camera navigation model that follows industry-standard 3D application conventions, with non-linear zoom and simultaneous WASD-plus-orbit movement.
