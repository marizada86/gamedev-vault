---
title: "ConfigSnapshotErrorState"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ConfigSnapshotErrorState.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ConfigSnapshotErrorState.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ConfigSnapshotErrorState
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bb105b0901c4066b28e4992f4caa511c78068b1f96eb865823a48dd3f20950ea
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ConfigSnapshotErrorState

Describes the error state of a [`Class.ConfigSnapshot`](../classes/ConfigSnapshot.md) object.

- **Kind:** enum

## Description

Indicates whether a [`Class.ConfigSnapshot`](../classes/ConfigSnapshot.md) loaded its configuration data
successfully. Read the [`Class.ConfigSnapshot.Error`](../classes/ConfigSnapshot.md) property (which defaults
to [`Enum.ConfigSnapshotErrorState.None`](ConfigSnapshotErrorState.md)) to check for errors before calling
[`Class.ConfigSnapshot:GetValue()`](../classes/ConfigSnapshot.md).

## Items

- **None** (value 0) — Indicates the snapshot loaded successfully with no error; this is the default state.
- **LoadFailed** (value 1) — Indicates the snapshot failed to load because the underlying config service was unavailable at construction time.
