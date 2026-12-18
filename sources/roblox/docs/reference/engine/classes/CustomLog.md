---
title: "CustomLog"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/CustomLog.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/CustomLog.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/CustomLog
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e2459d0f4031611ff1a6f22288cf3f8a0e4159e5c040e8529be6151416f1ab23
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# CustomLog

Internal-only instance that writes text to a file in the engine's logs
directory.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotReplicated

## Description

Internal-only (`InternalTest` security); not available to ordinary experience
scripts. [`Class.CustomLog`](CustomLog.md) writes text to a file in the engine's logs
directory: [`Class.CustomLog:Open()`](CustomLog.md) creates a file named after the instance's
[`Class.Instance.Name`](Instance.md) (with a `.log` extension),
[`Class.CustomLog:WriteAppend()`](CustomLog.md) appends text, and [`Class.CustomLog:Close()`](CustomLog.md)
closes the file handle. The instance cannot be parented to or contain other
instances.

## Methods

### CustomLog:Close

Closes the open log file.

Closes the file handle previously opened by [`Class.CustomLog:Open()`](CustomLog.md).
Closing an already-closed log has no effect.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Returns**

- `()`

### CustomLog:GetLogPath

Returns the full filesystem path of the log file.

Returns the full filesystem path of the log file targeted by
[`Class.CustomLog:Open()`](CustomLog.md). The path is set when [`Class.CustomLog:Open()`](CustomLog.md) is
called and is derived from the instance's [`Class.Instance.Name`](Instance.md); it is
empty before the log has been opened.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Returns**

- `string` — The absolute filesystem path of the log file.

### CustomLog:Open

Opens the log file for writing, creating or truncating it.

Opens a file named after the instance's [`Class.Instance.Name`](Instance.md) (with a
`.log` extension) in the engine's logs directory, truncating any existing
contents so that writing starts from an empty file.

This method throws a runtime error if the log is already open, if
[`Class.Instance.Name`](Instance.md) is empty, if the name resolves to a path outside the
logs directory, or if the file otherwise fails to open.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Returns**

- `()`

### CustomLog:WriteAppend

Appends a string to the open log file.

Writes `append` to the end of the open log file. The text is written
verbatim, without adding a trailing newline.

This method throws a runtime error if the log is not open (call
[`Class.CustomLog:Open()`](CustomLog.md) first) or if the write fails.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Parameters**

- `append` (`string`) — The text to append to the log file.

**Returns**

- `()`
