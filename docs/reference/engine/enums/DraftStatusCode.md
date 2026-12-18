---
title: "DraftStatusCode"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/DraftStatusCode.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/DraftStatusCode.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/DraftStatusCode
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e432827229aa49b5a45aa0c753d72376a12f5106e6959d7ee8faca0d007ef7e8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DraftStatusCode

Describes the state of a script draft tracked by [`Class.DraftsService`](../classes/DraftsService.md).

- **Kind:** enum

## Description

State of a script draft from `GetDraftStatus` and from `CommitStatusChanged` /
`UpdateStatusChanged`. See individual items for in-sync, outdated, committed,
and removed-script outcomes.

## Items

- **OK** (value 0) — The draft is in sync with the server's base version and has no blocking conflicts.
- **DraftOutdated** (value 1) — The server version of the script has advanced beyond the base version used when the draft was created, so the draft must be updated before it can be committed.
- **ScriptRemoved** (value 2) — The script referenced by the draft no longer exists in the data model.
- **DraftCommitted** (value 3) — The draft was successfully committed to the server and removed from the local sandbox.
