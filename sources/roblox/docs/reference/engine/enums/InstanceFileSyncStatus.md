---
title: "InstanceFileSyncStatus"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/InstanceFileSyncStatus.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/InstanceFileSyncStatus.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/InstanceFileSyncStatus
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 35dcf0eae278e18bec854f5ef0f70d4151f581a326cd5b384c9a68f57b416d43
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# InstanceFileSyncStatus

Describes the file sync status of an Instance.

- **Kind:** enum

## Description

Describes the file sync status of an [`Class.Instance`](../classes/Instance.md).

## Items

- **NotSynced** (value 0) — The [`Class.Instance`](../classes/Instance.md) is not being synced or errored.
- **Errored** (value 1) — The [`Class.Instance`](../classes/Instance.md) is a sync root that has errored and stopped syncing.
- **SyncedAsRoot** (value 2) — The [`Class.Instance`](../classes/Instance.md) is being synced as the root of a sync tree.
- **SyncedAsDescendant** (value 3) — The [`Class.Instance`](../classes/Instance.md) is being synced because it is a descendant of a sync root.
- **AncestorErrored** (value 4) — The [`Class.Instance`](../classes/Instance.md) is not currently being synced because the root of its sync tree is `Errored`.
