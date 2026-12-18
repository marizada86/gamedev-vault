---
title: "FilterErrorType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/FilterErrorType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/FilterErrorType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/FilterErrorType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 2ded9c79fb0216fcdeec3d9a94fa6e5eab77a4388dfc9984b2340548b89d342c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# FilterErrorType

Identifies the category of a parse or validation error produced by the Studio
Explorer filter expression engine.

- **Kind:** enum

## Description

[`Enum.FilterErrorType`](FilterErrorType.md) classifies each `FilterError` returned when the Studio
Explorer filter bar cannot parse or validate a filter expression. A
`FilterError` carries the type alongside the source range and human-readable
message so tooling can distinguish failure categories programmatically.

Values fall into three groups:

- **Lexer errors** — the raw character stream cannot be tokenized.
- **Parser errors** — a valid token stream forms an invalid expression tree.
- **Bespoke-filter and property errors** — the expression is syntactically
  valid but semantically incorrect (unknown property, unsupported type, bad
  operator, and similar).

## Items

- **BackslashNotEscapingAnything** (value 0) — A backslash at the end of a quoted string has nothing after it to escape.
- **BadBespokeFilter** (value 1) — A recognized bespoke filter keyword (such as `classname:`) is missing its required value, or a `query:` expression contains an invalid query string.
- **BadName** (value 2) — An unexpected token was encountered where a name or identifier was expected.
- **IncompleteOr** (value 3) — Reserved error code for an incomplete `or` expression; currently not emitted by the filter engine.
- **IncompleteParenthesis** (value 4) — An opening parenthesis `(` in the filter expression has no matching closing parenthesis `)`.
- **InvalidDoubleStar** (value 5) — A `**` wildcard token directly follows a `*` wildcard in a dotted name path (for example, `A.*.**.X`), which is not allowed.
- **InvalidTilde** (value 6) — A lone `~` character was found that is not part of the `~=` not-equal operator.
- **PropertyBadOperator** (value 7) — A comparison operator other than `=` or `~=` was used with a property type that only supports equality comparisons.
- **PropertyDoesNotExist** (value 8) — The named property does not exist on any reflected class known to the filter engine.
- **PropertyInvalidField** (value 9) — A sub-field index (such as `.W`) was used with a vector or color property that does not have a field by that name.
- **PropertyInvalidValue** (value 10) — The value string provided for a property comparison cannot be parsed into the expected type for that property (for example, `Locked=notabool`).
- **PropertyUnsupportedFields** (value 11) — A sub-field index was used with a property type that does not support field access (for example, `Locked.X=true`).
- **PropertyUnsupportedProperty** (value 12) — The named property exists but its type is not supported by the filter engine (for example, complex datatypes such as `CFrame` or `TweenInfo`).
- **UnexpectedNameIndex** (value 13) — A `.` in a dotted name path is not followed by a valid name, number, or wildcard token.
- **UnexpectedToken** (value 14) — A token that cannot be a value (such as an operator) appears where a value is expected after a comparison operator.
- **UnfinishedBinaryOperator** (value 15) — An `and` or `or` binary operator appears with no right-hand operand.
- **UnfinishedQuote** (value 16) — A quoted string was opened but not closed before the end of the filter input.
- **UnknownBespokeFilter** (value 17) — A `name:value` token uses a keyword that is not a recognized bespoke filter type (for example, `foo:Bar`).
- **WildcardInProperty** (value 18) — A wildcard (`*` or `**`) appears in the property portion of a dotted expression where a concrete property name is required.
