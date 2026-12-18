---
title: "CompletionItemTag"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CompletionItemTag.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CompletionItemTag.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CompletionItemTag
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 44bdf171f4959f520130186d70c26c5255f3ab7d8dafbf4b2803fa279a110dbe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CompletionItemTag

Determines the tags for completion items in
[`Class.ScriptEditorService:RegisterAutocompleteCallback()`](../classes/ScriptEditorService.md).

- **Kind:** enum

## Description

Determines the tags for completion items in
[`Class.ScriptEditorService:RegisterAutocompleteCallback()`](../classes/ScriptEditorService.md).

## Items

- **Deprecated** (value 1) — Indicates that the completion is deprecated, applying a penalty towards its score and crossing it out in the completion list.
- **IncorrectIndexType** (value 2) — Indicates that the completion is a member and being accessed with the wrong index type (e.g. using `:` to access a property), hiding it from the completion list.
- **PluginPermissions** (value 3) — Indicates that the completion requires Plugin security level to access, hiding it if the client lacks this level.
- **CommandLinePermissions** (value 4) — Indicates that the completion requires Command line security level to access, hiding it if the client lacks this level.
- **RobloxPermissions** (value 5) — Indicates that the completion requires core script security level to access, hiding it if the client lacks this level.
- **AddParens** (value 6) — Instructs the editor to add parentheses before the cursor after inserting the given completion, if accepted.
- **PutCursorInParens** (value 7) — Instructs the editor to add parentheses before the cursor and move the cursor into the parentheses after inserting the given completion, if accepted.
- **TypeCorrect** (value 8) — Indicates that the completion is type correct in the current context, granting a bonus to its score.
- **ClientServerBoundaryViolation** (value 9) — Indicates that the completion is being accessed from the wrong side of the client/server boundary (e.g. Players.LocalPlayer in a server script), hiding it from the completion list.
- **Invalidated** (value 10) — Indicates that the completion is stale because the cursor has moved outside the item's valid replacement range, hiding it from the completion list.
- **PutCursorBeforeEnd** (value 11) — Instructs the editor to move the cursor to just before the nearest preceding `end` keyword after inserting the given completion, if accepted.
