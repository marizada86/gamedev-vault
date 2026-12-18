---
title: "DraftsService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/DraftsService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/DraftsService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/DraftsService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3860dd961a5919e8717118cb4a7e7b8fe4e77690207ddf454a412c17a43f1d34
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# DraftsService

A Studio service that manages script drafts in a Team Create session with
collaborative editing enabled.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`DraftsService` backs the collaborative editing "drafts" workflow in a Team
Create session. When collaborative editing is enabled, a collaborator's
changes to a [`Class.Script`](Script.md), [`Class.LocalScript`](LocalScript.md), or [`Class.ModuleScript`](ModuleScript.md) are
kept as a local _draft_ rather than being applied to the shared session copy
immediately, and a draft must be committed before other collaborators receive
it.

The service exposes the operations behind Studio's Drafts interface.
`GetDrafts()` enumerates the current drafts, `GetDraftStatus()` reports a
draft's status, and `GetEditors()` lists the collaborators editing a given
script. `CommitEdits()` and `DiscardEdits()` publish or drop changes;
`RestoreScripts()` and `UpdateToLatestVersion()` reconcile local drafts with
the server; and `ShowDiffsAgainstBase()` and `ShowDiffsAgainstServer()` open
diff views. Events including `DraftAdded`, `DraftRemoved`,
`DraftStatusChanged`, and `EditorsListChanged` fire as drafts and their
editors change.

`DraftsService` is a Studio-only service; retrieve it with
`game:GetService("DraftsService")`.
