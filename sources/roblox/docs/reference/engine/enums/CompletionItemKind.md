---
title: "CompletionItemKind"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/CompletionItemKind.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/CompletionItemKind.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/CompletionItemKind
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 10f292d226685b8f4ac667714d7d4827d44aba7e44b93c79efae752617e98e48
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CompletionItemKind

Indicates the category of a script editor autocomplete suggestion, controlling
its icon and display in the completion list.

- **Kind:** enum

## Description

Describes the semantic category of an item returned by the Luau Language
Server Protocol (LSP) autocomplete provider. Roblox Studio's script editor
uses this value to select the icon shown next to each completion item and to
apply autocomplete scoring and filtering logic.

This enum mirrors the
[LSP CompletionItemKind specification](https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#completionItemKind)
(values 1–25). Plugins that register an autocomplete callback via
[`Class.ScriptEditorService:RegisterAutocompleteCallback()`](../classes/ScriptEditorService.md) may set the `kind`
field on each `CompletionItem` to one of these values to hint how their
suggestion should be presented.

## Items

- **Text** (value 1) — Indicates the completion item represents a plain text suggestion.
- **Method** (value 2) — Indicates the completion item represents a method on a class or object.
- **Function** (value 3) — Indicates the completion item represents a function.
- **Constructor** (value 4) — Indicates the completion item represents a constructor.
- **Field** (value 5) — Indicates the completion item represents a field within a record or struct.
- **Variable** (value 6) — Indicates the completion item represents a variable binding.
- **Class** (value 7) — Indicates the completion item represents a class or type definition.
- **Interface** (value 8) — Indicates the completion item represents an interface type.
- **Module** (value 9) — Indicates the completion item represents a module.
- **Property** (value 10) — Indicates the completion item represents a property on a class or object.
- **Unit** (value 11) — Indicates the completion item represents a unit of measurement or a module-level value.
- **Value** (value 12) — Indicates the completion item represents a value expression.
- **Enum** (value 13) — Indicates the completion item represents an enum type.
- **Keyword** (value 14) — Indicates the completion item represents a language keyword.
- **Snippet** (value 15) — Indicates the completion item represents an insertable code snippet with tab stops.
- **Color** (value 16) — Indicates the completion item represents a color value.
- **File** (value 17) — Indicates the completion item represents a file reference.
- **Reference** (value 18) — Indicates the completion item represents a reference to another symbol.
- **Folder** (value 19) — Indicates the completion item represents a folder or directory.
- **EnumMember** (value 20) — Indicates the completion item represents an individual enum member value.
- **Constant** (value 21) — Indicates the completion item represents a constant value.
- **Struct** (value 22) — Indicates the completion item represents a struct or table type.
- **Event** (value 23) — Indicates the completion item represents an event.
- **Operator** (value 24) — Indicates the completion item represents an operator.
- **TypeParameter** (value 25) — Indicates the completion item represents a generic type parameter.
