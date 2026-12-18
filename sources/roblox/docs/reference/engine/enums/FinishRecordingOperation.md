---
title: "FinishRecordingOperation"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FinishRecordingOperation.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FinishRecordingOperation.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FinishRecordingOperation
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 36798ffb7f54748d4ae8173795151611ebe3736e8772b59e7a953e1af185acc0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FinishRecordingOperation

Controls how [`Class.ChangeHistoryService:FinishRecording()`](../classes/ChangeHistoryService.md) completes or
discards a recording session.

- **Kind:** enum

## Description

Controls what [`Class.ChangeHistoryService:FinishRecording()`](../classes/ChangeHistoryService.md) does when a
plugin ends a recording. Pass [`Enum.FinishRecordingOperation.Commit`](FinishRecordingOperation.md) to push
recorded changes onto the undo/redo stack,
[`Enum.FinishRecordingOperation.Append`](FinishRecordingOperation.md) to merge them with the previous entry
when possible, or [`Enum.FinishRecordingOperation.Cancel`](FinishRecordingOperation.md) to discard them.

## Items

- **Cancel** (value 0) — Cancels the recording, automatically undoing any work in progress.
- **Commit** (value 1) — Commits the recorded work.
- **Append** (value 2) — Commits the recorded work and merges with the previous recording if possible.
