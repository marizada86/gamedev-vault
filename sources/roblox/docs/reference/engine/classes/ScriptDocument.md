---
title: "ScriptDocument"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ScriptDocument.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ScriptDocument.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ScriptDocument
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ce7f4b1eba09f725c5e4305ed6c56f162f780866091247a1b195ef47b4902b2a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScriptDocument

Represents the ephemeral state of an open document in the Studio Script
Editor, providing APIs for reading and editing code.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

A [`Class.ScriptDocument`](ScriptDocument.md) instance is a proxy of the document of a Studio
Script Editor. It's different from the [`Class.LuaSourceContainer`](LuaSourceContainer.md) open in the
editor in that it represents the ephemeral state of an open document, and its
representation is in a format that's more suited for reading and editing code
than executing it. In particular, [`Class.ScriptDocument`](ScriptDocument.md) reflects any changes
that have been made to the open script in Drafts Mode, which the source
property doesn't.

The Script Editor itself exists and changes on a different thread than any
[`Class.DataModel`](DataModel.md), so the [`Class.ScriptDocument`](ScriptDocument.md) replicates the open Script
Editor, but it isn't the open editor. Because of the replication, there's
sometimes a slight delay between changing the text in the editor and updating
the [`Class.ScriptDocument`](ScriptDocument.md). The delay usually occurs because the
[`Class.DataModel`](DataModel.md) is busy, and it's almost always extremely small, but it
still exists.

The existence of a [`Class.ScriptDocument`](ScriptDocument.md) indicates that a document is open in
the Script Editor. All [`Class.ScriptDocument`](ScriptDocument.md) instances have
[`Class.ScriptEditorService`](ScriptEditorService.md) as its parent. Each instance adheres to the
following encoding conventions:

- All text in [`Class.ScriptDocument`](ScriptDocument.md) is UTF-8 encoded.
- All line indices are 1-indexed.
- All character indices are 1-indexed and count UTF-8 bytes, not graphemes, so
  the same warning from [`Class.TextBox.CursorPosition`](TextBox.md) applies: many Unicode
  characters take more than one byte.
- All ranges are inclusive of their start position and exclusive of their end
  position, so start == end implies an empty range.

All APIs for [`Class.ScriptDocument`](ScriptDocument.md) are at **Plugin** level security.

## Methods

### ScriptDocument:AddReadOnlyReasonsAsync

Adds reasons for the Script Editor UI to be read-only. Yields the current
thread until the editor acknowledges the change.

Adds reasons for the Script Editor UI to be read-only, which makes the
editor read-only. Yields the current thread until the editor acknowledges
the change. Adding a reason that is already active does nothing.

Read-only state is tracked as a set of named reasons so that multiple
plugins can make an editor read-only without interfering with each other.
The editor stays read-only until every reason is removed with
[`Class.ScriptDocument:RemoveReadOnlyReasonsAsync()`](ScriptDocument.md).

Read-only mode only prevents changes from the editor UI and
[`Class.ScriptDocument`](ScriptDocument.md) edit functions. It doesn't prevent changes made by
other means, such as setting [`Class.Script.Source`](Script.md) or calling
[`Class.ScriptEditorService:UpdateSourceAsync()`](ScriptEditorService.md).

Reasons starting with `RBX` are reserved for Roblox; this function throws
an error if `reasons` contains one. This function also throws an error for
the Command bar.

- **Tags:** Yields
- **Code samples:** ScriptDocument-AddReadOnlyReasonsAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `reasons` (`List<string>`) — An array of non-empty strings naming the reasons to add.

**Returns**

- `()`

### ScriptDocument:CloseAsync

Requests that the editor associated with this document close. Yields the
current thread until the editor responds to the request.

Requests that the editor associated with this document close. Yields the
current thread until the editor responds to the request. If the function
succeeds, it returns (true, nil). If the function fails, it returns
(false, string) as a description of the problem.

This function can't close the command bar.

- **Tags:** Yields
- **Code samples:** ScriptDocument-CloseAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Tuple` — A tuple where the first element is `true` if the editor closed successfully, or `false` followed by a string describing the failure reason.

### ScriptDocument:EditTextAsync

Replaces the text in the specified range from (`startLine`, `startColumn`)
to (`endLine`, `endColumn`) with newText.

Replaces the text in the specified range from (`startLine`, `startColumn`)
to (`endLine`, `endColumn`) with `newText`. If the range is empty, then
the function inserts the text at (`startLine`, `startColumn`). If the text
cursor is within the specified range, the cursor moves to the end position
of the edit. Otherwise, the text cursor doesn't move. This function yields
the current thread until it receives a reply from the editor about the
edit.

If the function succeeds, it returns (`true`, `nil`).

The function throws an error if:

- The range is invalid.
- The range would slice one Unicode character, for example replace only
  some of the bytes of the unicode character.
- The `newText` itself contains invalid UTF-8.

If the function fails, it returns (false, string). The string is a
description of the problem. The most common failure type is a version
mismatch. This occurs when you try to call `EditTextAsync` during the time
when the [`Class.ScriptDocument`](ScriptDocument.md) is out of sync with the contents of the
editor. If this happens, you can retry the edit.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `newText` (`string`) — The replacement string to insert into the specified range.
- `startLine` (`int`) — The 1-indexed line number where the replacement range begins.
- `startCharacter` (`int`) — The 1-indexed UTF-8 byte offset within `startLine` where the replacement range begins.
- `endLine` (`int`) — The 1-indexed line number where the replacement range ends (exclusive).
- `endCharacter` (`int`) — The 1-indexed UTF-8 byte offset within `endLine` where the replacement range ends (exclusive).

**Returns**

- `Tuple` — A tuple where the first element is `true` if the edit was applied successfully, or `false` followed by a string describing the failure reason.

### ScriptDocument:ForceSetSelectionAsync

Asks the editor to set its cursor selection to the argument values.

Asks the editor to set its cursor selection to the argument values. Both
anchor arguments must be passed, or neither. If neither is passed, then
they each default to being the same as the corresponding cursor argument.
The editor might decline to update its cursor if the text content of the
document has changed. Unlike
[`Class.ScriptDocument:RequestSetSelectionAsync()`](ScriptDocument.md), the editor will not
decline to move its cursor if the cursor has moved since the request was
made. Returns (true, nil) if the cursor was updated, and (false, string)
with an explanation string if it was not. Yields the current thread until
the editor replies.

- **Tags:** Yields
- **Code samples:** ScriptDocument-ForceSetSelectionAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `cursorLine` (`int`) — The 1-indexed line number for the cursor position.
- `cursorCharacter` (`int`) — The 1-indexed UTF-8 byte offset within the line for the cursor position.
- `anchorLine` (`int?`, default `nil`) — The 1-indexed line number for the anchor position. Defaults to `cursorLine` if not provided.
- `anchorCharacter` (`int?`, default `nil`) — The 1-indexed UTF-8 byte offset within the line for the anchor position. Defaults to `cursorCharacter` if not provided.

**Returns**

- `Tuple` — A tuple where the first element is `true` if the cursor was updated, or `false` followed by a string explaining why the update was declined.

### ScriptDocument:GetLine

Returns the text of the specified line. When no argument is provided,
returns the line of the current cursor position.

Returns the text of the specified line. When no argument is provided,
returns the line of the current cursor position.

- **Code samples:** ScriptDocument-SelectionChanged-GetLine
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `lineIndex` (`int?`, default `nil`) — The 1-indexed line number to retrieve. Defaults to the current cursor line if not provided.

**Returns**

- `string` — The text content of the specified line as a string.

### ScriptDocument:GetLineCount

Returns the number of lines in the document.

Returns the number of lines in the active document.

- **Code samples:** ScriptDocument-GetLineCount
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `int` — The total number of lines in the document.

### ScriptDocument:GetReadOnlyReasons

Returns the reasons the Script Editor UI is currently read-only.

Returns the reasons the Script Editor UI is currently read-only, sorted
alphabetically. The array includes reasons added by any plugin as well as
reasons that start with `RBX`, which Roblox reserves for its own features.

- **Code samples:** ScriptDocument-GetReadOnlyReasons
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `List<string>` — A sorted array of strings. The array is empty if the editor isn't read-only.

### ScriptDocument:GetScript

Returns the underlying [`Class.LuaSourceContainer`](LuaSourceContainer.md) instance, if one exists,
otherwise `nil`.

Returns the underlying [`Class.LuaSourceContainer`](LuaSourceContainer.md) instance, if one exists,
otherwise `nil`.

- **Code samples:** ScriptDocument-GetScript
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `LuaSourceContainer` — The [`Class.LuaSourceContainer`](LuaSourceContainer.md) that the document is editing, or `nil` if the document does not represent a script instance in the place (e.g. the Command Bar is not a real script instance).

### ScriptDocument:GetSelectedText

Gets the text selected in the editor, or an empty string if there is no
selection.

Gets the text selected in the editor, or an empty string if there is no
selection.

- **Code samples:** ScriptDocument-HasSelectedText-GetSelectedText
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `string` — The currently selected text as a string, or an empty string if nothing is selected.

### ScriptDocument:GetSelection

Returns the last known selection of the Script Editor in the format:
`CursorLine, CursorChar, AnchorLine, AnchorChar`. If the Script Editor has
no selection, `CursorLine == AnchorLine` and `CursorChar == AnchorChar`.

Returns the last known selection of the Script Editor in the format:
`CursorLine, CursorChar, AnchorLine, AnchorChar`. If the Script Editor has
no selection, `CursorLine == AnchorLine` and `CursorChar == AnchorChar`.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Tuple` — CursorLine, CursorChar, AnchorLine, AnchorChar.

### ScriptDocument:GetSelectionEnd

Gets the larger of the cursor position and anchor. If the editor has no
selection, they are the same value.

Gets the larger of the cursor position and anchor. If the editor has no
selection, they are the same value.

- **Code samples:** ScriptDocument-GetSelectionStart-GetSelectionEnd
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Tuple` — A tuple of (line, character) representing the larger of the cursor and anchor positions, both 1-indexed.

### ScriptDocument:GetSelectionStart

Gets the smaller of the cursor position and anchor. If the editor has no
selection, they are the same value.

Gets the smaller of the cursor position and anchor. If the editor has no
selection, they are the same value.

- **Code samples:** ScriptDocument-GetSelectionStart-GetSelectionEnd
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Tuple` — A tuple of (line, character) representing the smaller of the cursor and anchor positions, both 1-indexed.

### ScriptDocument:GetText

Returns text from the open editor.

Returns text from the open editor. Must be called with 0, 2 or 4
arguments:

- If called with 0 arguments, gets the entire contents of the open editor.
- If called with 2 arguments, gets the text of the document starting at
  (`startLine`, `startColumn`).
- If called with 4 arguments, gets the text of the document starting at
  (`startLine`, `startColumn`) and ending at (`endLine`, `endColumn`).

- **Code samples:** ScriptDocument-GetText
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `startLine` (`int?`, default `nil`) — The 1-indexed line number where the text range begins. Optional; omit all arguments to get the entire document.
- `startCharacter` (`int?`, default `nil`) — The 1-indexed UTF-8 byte offset within `startLine` where the text range begins.
- `endLine` (`int?`, default `nil`) — The 1-indexed line number where the text range ends (exclusive). Optional; omit to read from `startLine`/`startCharacter` to the end of the document.
- `endCharacter` (`int?`, default `nil`) — The 1-indexed UTF-8 byte offset within `endLine` where the text range ends (exclusive).

**Returns**

- `string` — The text content within the specified range as a string.

### ScriptDocument:GetViewport

Returns the currently displayed line numbers in the editor change.

Returns the currently displayed line numbers in the editor change. The
editor displays the lines between startLine and endLine, inclusive. The
first and last line might only display partially. For example, only the
topmost pixel of the last line might be on screen. Furthermore, code
folding might hide lines between startLine and endLine.

- **Code samples:** ScriptDocument-GetViewport
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `Tuple` — A tuple of (startLine, endLine) representing the 1-indexed range of lines currently visible in the editor.

### ScriptDocument:HasSelectedText

Returns whether or not the editor has any text selected.

Returns whether or not the editor has any text selected.

- **Code samples:** ScriptDocument-HasSelectedText-GetSelectedText
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — `true` if the editor has a non-empty text selection, `false` otherwise.

### ScriptDocument:IsCommandBar

Returns true if the [`Class.ScriptDocument`](ScriptDocument.md) represents the Command bar.

Returns true if the [`Class.ScriptDocument`](ScriptDocument.md) represents the Command bar. The
command bar has special rules and limitations in this API:

- Studio creates the Command bar before running plugins, so it doesn't
  always fire the opened event, although it does close and reopen as
  Studio transitions between DataModels.
- You can't edit the Command bar with `EditTextAsync` for security
  reasons.

- **Code samples:** ScriptDocument-IsCommandBar
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — `true` if this document represents the Command bar, `false` otherwise.

### ScriptDocument:IsReadOnly

Returns true if the Script Editor UI is currently read-only.

Returns true if the Script Editor UI is currently read-only. This is
equivalent to checking whether [`Class.ScriptDocument:GetReadOnlyReasons()`](ScriptDocument.md)
returns a non-empty array.

A read-only editor prevents the user from changing the script through the
editor UI, and [`Class.ScriptDocument`](ScriptDocument.md) edit functions such as
[`Class.ScriptDocument:EditTextAsync()`](ScriptDocument.md) fail. It doesn't prevent changes
made by other means, such as setting [`Class.Script.Source`](Script.md) or calling
[`Class.ScriptEditorService:UpdateSourceAsync()`](ScriptEditorService.md).

- **Code samples:** ScriptDocument-IsReadOnly
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `boolean` — `true` if the editor is read-only, `false` otherwise.

### ScriptDocument:MultiEditTextAsync

Applies a batch of text edits to the document as a single atomic
operation. Yields the current thread until the editor responds.

Applies a batch of text edits to the document as a single atomic
operation, then yields the current thread until it receives a reply from
the editor. Each entry in the `edits` array is a table describing one
replacement, with the same meaning as the arguments to
[`Class.ScriptDocument:EditTextAsync()`](ScriptDocument.md), and the following fields:

- `NewText`: The replacement text.
- `StartLine`: The line of the start of the range to replace.
- `StartCharacter`: The character of the start of the range to replace.
- `EndLine`: The line of the end of the range to replace.
- `EndCharacter`: The character of the end of the range to replace.

The edits are applied together, so either all of them succeed or none of
them are applied. Before applying any edit, the function validates every
edit and throws an error if:

- Any range is invalid.
- Any range would slice one Unicode character, for example replace only
  some of the bytes of the unicode character.
- Any `NewText` itself contains invalid UTF-8.
- The ranges of two edits overlap.

If the function succeeds, it returns (`true`, `nil`). If the function
fails, it returns (`false`, `string`), where the string describes the
problem. As with [`Class.ScriptDocument:EditTextAsync()`](ScriptDocument.md), the most common
failure is a version mismatch, which occurs when the
[`Class.ScriptDocument`](ScriptDocument.md) is momentarily out of sync with the contents of the
editor; if this happens, you can retry the edits.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `edits` (`Array`) — An array of tables, each describing a text replacement with fields `NewText`, `StartLine`, `StartCharacter`, `EndLine`, and `EndCharacter`.

**Returns**

- `Tuple` — A tuple where the first element is `true` if all edits were applied successfully, or `false` followed by a string describing the failure reason.

### ScriptDocument:RemoveReadOnlyReasonsAsync

Removes reasons for the Script Editor UI to be read-only. Yields the
current thread until the editor acknowledges the change.

Removes reasons for the Script Editor UI to be read-only, previously added
with [`Class.ScriptDocument:AddReadOnlyReasonsAsync()`](ScriptDocument.md) or the
`InitialReadOnlyReasons` option of
[`Class.ScriptEditorService:OpenScriptDocumentAsync()`](ScriptEditorService.md). Yields the current
thread until the editor acknowledges the change. Removing a reason that
isn't active does nothing.

The editor stays read-only while any other reason remains active. Reasons
starting with `RBX` are reserved for Roblox; plugins can't remove them,
and this function throws an error if `reasons` contains one.

- **Tags:** Yields
- **Code samples:** ScriptDocument-RemoveReadOnlyReasonsAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `reasons` (`List<string>`) — An array of non-empty strings naming the reasons to remove.

**Returns**

- `()`

### ScriptDocument:RequestSetSelectionAsync

Asks the editor to set its cursor selection to the argument values.

Asks the editor to set its cursor selection to the argument values. Both
anchor arguments must be passed, or neither. If neither is passed, then
they each default to being the same as the corresponding cursor argument.
The editor might decline to update its cursor if the text content of the
document has changed, or the cursor has moved since the request was made.
Returns (true, nil) if the cursor was updated, and (false, string) with an
explanation string if it was not. Yields the current thread until the
editor replies.

- **Tags:** Yields
- **Code samples:** ScriptDocument-RequestSetSelectionAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `cursorLine` (`int`) — The 1-indexed line number for the cursor position.
- `cursorCharacter` (`int`) — The 1-indexed UTF-8 byte offset within the line for the cursor position.
- `anchorLine` (`int?`, default `nil`) — The 1-indexed line number for the anchor position. Defaults to `cursorLine` if not provided.
- `anchorCharacter` (`int?`, default `nil`) — The 1-indexed UTF-8 byte offset within the line for the anchor position. Defaults to `cursorCharacter` if not provided.

**Returns**

- `Tuple` — A tuple where the first element is `true` if the cursor was updated, or `false` followed by a string explaining why the update was declined.

### ScriptDocument:ReviewableTextEditsAsync

Applies a batch of line-based text edits that appear in the editor as
reviewable inline diffs, allowing users to accept or reject each change.

Applies a batch of line-based text edits to the document that are
presented to the user as reviewable inline diffs in the Script Editor
gutter. Each entry in the `changes` array is a table with the following
fields:

- `Text`: The replacement text to insert. Must be a non-empty string
  unless `EndLine` is provided.
- `StartLine`: The 1-indexed line number where the edit begins. If
  `EndLine` is omitted, the text is inserted before this line. If
  `EndLine` is provided, lines from `StartLine` through `EndLine` are
  replaced.
- `EndLine`: Optional. The 1-indexed last line of the range to replace
  (inclusive). Must be greater than or equal to `StartLine`.

The edits must not overlap or border each other; there must be at least
one unchanged line between any two edits. Edits are applied atomically.
The function throws an error if any entry has invalid fields. If the
function fails due to a version mismatch or other editor-side issue, it
returns (`false`, `string`).

This method cannot be used on the Command bar.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `changes` (`{{Text: string, StartLine: number, EndLine: number?}}`) — An array of tables, each with a `Text` field (the replacement string), a `StartLine` field (1-indexed line to insert or begin replacing at), and an optional `EndLine` field (1-indexed last line to replace, inclusive).

**Returns**

- `Tuple` — A tuple where the first element is `true` if the edits were applied successfully, or `false` followed by a string describing the failure reason.

## Events

### ScriptDocument.SelectionChanged

Fires when the ScriptDocument changes, including immediately after a text
change.

Fires when the ScriptDocument changes, including immediately after a text
change.

- **Code samples:** ScriptDocument-SelectionChanged-GetLine
- **security:** PluginSecurity

**Parameters**

- `positionLine` (`int64`) — The 1-indexed line number of the cursor position after the change.
- `positionCharacter` (`int64`) — The 1-indexed UTF-8 byte offset of the cursor position after the change.
- `anchorLine` (`int64`) — The 1-indexed line number of the selection anchor after the change.
- `anchorCharacter` (`int64`) — The 1-indexed UTF-8 byte offset of the selection anchor after the change.

### ScriptDocument.ViewportChanged

Fires when the displayed line numbers in the editor change.

Fires when the displayed line numbers in the editor change. See
[`Class.ScriptDocument.GetViewport`](ScriptDocument.md) for details.

- **Code samples:** ScriptDocument-ViewportChanged
- **security:** PluginSecurity

**Parameters**

- `startLine` (`int64`) — The 1-indexed first line currently visible in the editor viewport.
- `endLine` (`int64`) — The 1-indexed last line currently visible in the editor viewport.
