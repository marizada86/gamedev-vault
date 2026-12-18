---
title: "CompletionAcceptanceBehavior"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CompletionAcceptanceBehavior.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CompletionAcceptanceBehavior.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CompletionAcceptanceBehavior
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a919ae939ef2707489f763db56b5bb75b3c8a361911edde41d0fcd283dc471b1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CompletionAcceptanceBehavior

Controls how the Script Editor inserts or replaces text when an autocomplete
suggestion is accepted with Enter or Tab.

- **Kind:** enum

## Description

Controls how the Script Editor treats existing text **after** the cursor when
you accept an autocomplete suggestion with Enter or Tab. Accepting a
completion always replaces the typed prefix **before** the cursor. The active
value is stored in [`Class.Studio.AutocompleteAcceptanceBehavior`](../classes/Studio.md), which
defaults to [`Enum.CompletionAcceptanceBehavior.InsertOnEnterReplaceOnTab`](CompletionAcceptanceBehavior.md).

## Items

- **Insert** (value 0) — Accepting a completion with either Enter or Tab inserts the suggestion without replacing existing text after the cursor.
- **Replace** (value 1) — Accepting a completion with either Enter or Tab replaces existing text after the cursor with the full suggestion text.
- **ReplaceOnEnterInsertOnTab** (value 2) — Pressing Enter replaces existing text after the cursor; pressing Tab inserts without replacing text after the cursor.
- **InsertOnEnterReplaceOnTab** (value 3) — Pressing Enter inserts without replacing text after the cursor; pressing Tab replaces text after the cursor. This is the default of [`Class.Studio.AutocompleteAcceptanceBehavior`](../classes/Studio.md).
