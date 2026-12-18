---
title: "LexemeType"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/LexemeType.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/LexemeType.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/LexemeType
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5b89d7afb598bbbbdbcfac66334a91a54ef2352b92efe9985bf5f8f441b8a7f6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LexemeType

Identifies the category of a token produced when the Studio Explorer filter
bar lexes a filter expression.

- **Kind:** enum

## Description

Studio-only Explorer filter lexer token kinds — not used by experience
scripts. Classifies each token produced while tokenizing text in the Studio
Explorer filter search bar. The lexer assigns one of these categories to every
token; the parser builds an expression tree that the filter evaluates against
the Explorer hierarchy.

## Items

- **Eof** (value 0) — End-of-input token emitted when the lexer reaches the end of the filter string.
- **Name** (value 1) — An unquoted identifier token, such as an instance name or property key in a filter expression.
- **QuotedString** (value 2) — A string literal token delimited by single (`'`) or double (`"`) quotes, with backslash escape support.
- **Number** (value 3) — A numeric literal token representing an integer or decimal value used in a comparison.
- **And** (value 4) — The case-insensitive keyword `and`, used to combine filter conditions with logical AND.
- **Or** (value 5) — The case-insensitive keyword `or`, used to combine filter conditions with logical OR.
- **Equal** (value 6) — The equality comparison operator, matched as `=` or `==` in a filter expression.
- **TildeEqual** (value 7) — The not-equal comparison operator (`~=`).
- **GreaterThan** (value 8) — The greater-than comparison operator (`>`).
- **GreaterThanEqual** (value 9) — The greater-than-or-equal comparison operator (`>=`).
- **LessThan** (value 10) — The less-than comparison operator (`<`).
- **LessThanEqual** (value 11) — The less-than-or-equal comparison operator (`<=`).
- **Colon** (value 12) — The colon character (`:`), used as a separator in filter expressions such as `ClassName:PropertyName`.
- **Dot** (value 13) — The dot character (`.`), used to navigate nested property paths in a filter expression.
- **LeftParenthesis** (value 14) — The opening parenthesis character (`(`), used to begin a grouped subexpression in a filter.
- **RightParenthesis** (value 15) — The closing parenthesis character (`)`), used to end a grouped subexpression in a filter.
- **Star** (value 16) — The single wildcard character (`*`), used to match any single name segment in a filter path.
- **DoubleStar** (value 17) — The double wildcard token (`**`), which matches any number of path segments recursively across the instance hierarchy.
- **ReservedSpecial** (value 18) — A character that is syntactically recognized but has no defined meaning in the current filter grammar.
