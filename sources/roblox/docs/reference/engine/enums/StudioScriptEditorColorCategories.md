---
title: "StudioScriptEditorColorCategories"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/StudioScriptEditorColorCategories.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/StudioScriptEditorColorCategories.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/StudioScriptEditorColorCategories
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cd06cd0eb4b0db625b5f89a9c5af6eceb842c5e3576b839e3900b45405c4ca87
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioScriptEditorColorCategories

Color categories used to theme the Script Editor in Roblox Studio.

- **Kind:** enum

## Description

Identifies visual element categories whose colors can be customized in the
Roblox Studio Script Editor theme system. Each value is a distinct syntactic
or UI region in the editor.

## Items

- **Default** (value 0) — Fallback foreground color used for script text that does not match any more specific syntax category.
- **Operator** (value 1) — Color applied to operator tokens such as `+`, `-`, `*`, `/`, `==`, and `..` in scripts.
- **Number** (value 2) — Color applied to numeric literal tokens in scripts.
- **String** (value 3) — Color applied to string literal tokens, including quoted strings and long-string literals.
- **Comment** (value 4) — Color applied to comment tokens (single-line `--` and block `--[[ ]]` comments) in scripts.
- **Keyword** (value 5) — Color applied to Luau reserved keywords such as `if`, `then`, `else`, `do`, `end`, `return`, and `while`.
- **Builtin** (value 6) — Color applied to Luau built-in functions and standard library identifiers in scripts.
- **Method** (value 7) — Color applied to method call identifiers in scripts.
- **Property** (value 8) — Color applied to property access identifiers (tokens following a `.` operator) in scripts.
- **Nil** (value 9) — Color applied to the `nil` literal token in scripts.
- **Bool** (value 10) — Foreground color used to highlight boolean literals (`true` and `false`) in scripts.
- **Function** (value 11) — Color applied to the `function` keyword token in function declarations.
- **Local** (value 12) — Color applied to the `local` keyword token in local variable and function declarations.
- **Self** (value 13) — Color applied to the `self` identifier token in method bodies.
- **LuauKeyword** (value 14) — Color applied to Luau-specific type annotation keywords such as `type` and `typeof`.
- **FunctionName** (value 15) — Color applied to the identifier that names a function in its declaration.
- **TODO** (value 16) — Color applied to `TODO` markers found inside comments in scripts.
- **Background** (value 17) — Main background color of the Script Editor canvas.
- **SelectionText** (value 18) — Foreground color for text within the currently selected range in the Script Editor.
- **SelectionBackground** (value 19) — Background highlight color for the currently selected text range in the Script Editor.
- **FindSelectionBackground** (value 20) — Background highlight color applied to text ranges matched by a Find or Replace operation.
- **MatchingWordBackground** (value 21) — Background highlight color applied to all occurrences of the word under the cursor when word-highlight is active.
- **Warning** (value 22) — Color used for warning-severity diagnostic markers and underlines in scripts.
- **Error** (value 23) — Color used for error-severity diagnostic markers and underlines in scripts.
- **Info** (value 24) — Color used for information-severity diagnostic markers in scripts.
- **Hint** (value 25) — Color used for hint-severity diagnostic markers in scripts.
- **Whitespace** (value 26) — Color used to render visible whitespace characters (spaces and tabs) when that display option is enabled.
- **ActiveLine** (value 27) — Background highlight color applied to the line that currently contains the text cursor.
- **DebuggerCurrentLine** (value 28) — Background highlight color for the line the debugger is currently paused on.
- **DebuggerErrorLine** (value 29) — Background highlight color for a line that caused a runtime error during a debugging session.
- **Ruler** (value 30) — Color of the vertical column ruler line drawn at the configured character-width limit in the Script Editor.
- **Bracket** (value 31) — Color applied to bracket characters such as `(`, `)`, `[`, `]`, `{`, and `}` in scripts.
- **Type** (value 32) — Color applied to Luau type name tokens in type annotations and declarations.
- **MenuPrimaryText** (value 33) — Primary text color for items listed in autocomplete and context-menu popups.
- **MenuSecondaryText** (value 34) — Secondary text color (for example, type annotations or documentation hints) in autocomplete popups.
- **MenuSelectedText** (value 35) — Text color of the currently highlighted item in autocomplete and context-menu popups.
- **MenuBackground** (value 36) — Background color for autocomplete and context-menu popups in the Script Editor.
- **MenuSelectedBackground** (value 37) — Background color of the currently highlighted item in autocomplete and context-menu popups.
- **MenuScrollbarBackground** (value 38) — Background color of the scrollbar track inside autocomplete and context-menu popups.
- **MenuScrollbarHandle** (value 39) — Color of the scrollbar thumb (handle) inside autocomplete and context-menu popups.
- **MenuBorder** (value 40) — Border color for autocomplete and context-menu popups in the Script Editor.
- **DocViewCodeBackground** (value 41) — Background color for inline code blocks rendered in the documentation viewer panel within Studio.
- **AICOOverlayText** (value 42) — Text color for labels displayed in the AI Code Overlay panel.
- **AICOOverlayButtonBackground** (value 43) — Background color for AI Code Overlay action buttons in their default (idle) state.
- **AICOOverlayButtonBackgroundHover** (value 44) — Background color for AI Code Overlay action buttons when the pointer hovers over them.
- **AICOOverlayButtonBackgroundPressed** (value 45) — Background color for AI Code Overlay action buttons while they are being pressed.
- **IndentationRuler** (value 46) — Color of the vertical guide lines drawn at each indentation level in the script editor gutter.
