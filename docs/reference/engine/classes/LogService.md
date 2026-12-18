---
title: "LogService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/LogService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/LogService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/LogService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e8522c3d35ca946a2a4cf099e0dff8ac67e3aa2ca7baf639bc5fa1a8eb54c5a3
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# LogService

A service that allows you to read outputted text.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`LogService` allows you to log structured log entries and read outputted text.
For logging scoped to a named, hierarchical path, use
[`Class.LogService:GetLogger()`](LogService.md) to obtain a [`Class.Logger`](Logger.md).

###### Template Syntax

Methods that accept a `context` table support `{key}` template placeholders in
the message string. To include a literal brace character in the output, use
double braces: `{{` produces a literal `{` and `}}` produces a literal `}`.

```lua
local LogService = game:GetService("LogService")

LogService:Info("Value = {{result}}: {val}", {val = 42})
-- Output: "Value = {result}: 42"
```

###### Context Values

The `context` table accepts any value type. Non-serializable values are
automatically converted to strings in the stored context:

- **Instances** are stored as their full path (e.g.,
  `"Workspace.MyModel.Part"`)
- **Functions** are stored as `"<function>"`
- **Other non-primitive types** are stored using their `tostring()`
  representation

Mixed tables (tables with both string and numeric keys) and pure arrays are
accepted. Numeric keys are converted to string keys (e.g., index `1` becomes
key `"1"`). If a numeric key collides with an existing string key, the
explicit string key takes precedence.

```lua
local LogService = game:GetService("LogService")

-- Instance values are converted to their full path
LogService:Info("Touched {part}", {part = workspace.MyPart})
-- Context stores: {part = "Workspace.MyPart"}

-- Mixed tables are accepted; numeric keys become string keys
LogService:Info("Player {name}", {name = "Alice", 1, 2, 3})
-- Context stores: {name = "Alice", ["1"] = 1, ["2"] = 2, ["3"] = 3}
```

###### Warning

This service might have unexpected or unreliable behavior and content might be
truncated. Don't rely on contents of events and messages emitted by this
service for any important game logic.

## Methods

### LogService:ClearOutput

Clears Roblox Studio's **Output** window.

Clears Roblox Studio's **Output** window. The log history is also cleared,
such that [`Class.LogService:GetLogHistory()`](LogService.md) will not return any entries
from before the `ClearOutput()` call.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Returns**

- `()`

### LogService:Error

Logs a message at the [`Enum.MessageType.MessageError`](../enums/MessageType.md) level and throws a
structured error with optional context.

Logs a message at the [`Enum.MessageType.MessageError`](../enums/MessageType.md) level and throws a
structured error with optional context. As this method always throws, use
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) to catch the error. The thrown error is a
table with `message`, `template`, `context`, and `stack` fields, and a
`__tostring` metamethod that returns the rendered message.

When a `context` table is provided, template placeholders like `{key}` in
the message are replaced with the corresponding context values.

```lua
local LogService = game:GetService("LogService")

local ok, err = pcall(function()
	LogService:Error("Failed: {reason}", {reason = "timeout"})
end)
-- ok is false
-- err.message == "Failed: timeout"
-- err.context == {reason = "timeout"}
-- tostring(err) == "Failed: timeout"
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `message` (`string`) — The message string. Supports `{key}` template placeholders when a context table is provided.
- `context` (`Dictionary`, default `nil`) — An optional dictionary of key-value pairs. When provided, `{key}` placeholders in the message are replaced with the corresponding values.

**Returns**

- `()`

### LogService:GetLogHistory

Returns a table of tables, each with the message string, message type, and
timestamp of a message that the client displays in the **Output** window.

Returns a table of tables, each with the message string, message type, and
timestamp of a message that the client displays in the **Output** window.
Each inner table contains the following keys:

- `message` (string) -- the rendered message text.
- `messageType` ([`Enum.MessageType`](../enums/MessageType.md)) -- the log level (MessageOutput,
  MessageInfo, MessageWarning, or MessageError).
- `timestamp` (number) -- the time the message was emitted, in seconds.
- `context` (dictionary) -- the structured key-value pairs if the message
  was emitted via a structured logging method; absent otherwise.

The history is capped at a maximum of 512 entries by default. Calling
[`Class.LogService:ClearOutput()`](LogService.md) empties the history, so subsequent calls
return only entries logged after the clear.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Returns**

- `Array` — An array of tables, each containing `message` (string), `messageType` ([`Enum.MessageType`](../enums/MessageType.md)), `timestamp` (number, in seconds), and optionally `context` (dictionary) for entries logged with structured context.

### LogService:GetLogHistoryAsync

Returns the log history of another participant's client, or of the server,
during a Team Test session.

Returns the log history of a Team Test participant's client, or of the
Team Test server. Each inner table contains the following keys:

- `message`: The rendered message text.
- `messageType` ([`Enum.MessageType`](../enums/MessageType.md)): The log level
  ([`MessageOutput`](../enums/MessageType.md), [`MessageInfo`](../enums/MessageType.md),
  [`MessageWarning`](../enums/MessageType.md), or [`MessageError`](../enums/MessageType.md)).
- `timestamp`: The time the message was emitted on the participant's
  client or the server, in seconds.

The history contains a maximum of the 512 most recent entries.

This method is only available from a participant's client during a Team
Test.

```lua
local LogService = game:GetService("LogService")
local Players = game:GetService("Players")

for _, player in Players:GetPlayers() do
	local ok, history = pcall(LogService.GetLogHistoryAsync, LogService, player.User)
	if not ok then
		warn(`Couldn't read {player.Name}'s logs: {history}`)
		continue
	end
	for _, entry in history do
		if entry.messageType == Enum.MessageType.MessageError then
			print(`[{player.Name}] {entry.message}`)
		end
	end
end
```

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `user` (`User`) — The [`Class.Player.User`](Player.md) of the Team Test participant whose log history to read. Pass [`Datatype.User.fromId(0)`](../datatypes/User.md) to read the Team Test server's log history.

**Returns**

- `Array` — An array of tables, each containing `message` (string), `messageType` ([`Enum.MessageType`](../enums/MessageType.md)), and `timestamp` (number, in seconds), in the same format as [`Class.LogService:GetLogHistory()`](LogService.md).

### LogService:GetLogger

Returns a top-level [`Class.Logger`](Logger.md) with the given name, creating it if it
does not already exist.

Returns the top-level logger with the given `name`, creating it if it does
not already exist. Calling this with the same name repeatedly returns the
same logger instance for as long as a reference to it is held. Use the
returned [`Class.Logger`](Logger.md) to emit structured log entries scoped to a
hierarchical path, and [`Class.Logger:GetLogger()`](Logger.md) to create nested child
loggers.

This method raises an error if the name is empty, contains a `.`, or
contains control characters, or if the maximum number of live loggers has
been exceeded.

```lua
local LogService = game:GetService("LogService")

local combat = LogService:GetLogger("Combat")
combat:Info("Match started with {count} players", {count = 8})
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `name` (`string`) — The name of the logger. Must be non-empty, must not contain a `.` character, and must not contain control characters.

**Returns**

- `Logger` — A [`Class.Logger`](Logger.md) whose [`Class.Logger.Name`](Logger.md) and [`Class.Logger.FullPath`](Logger.md) both equal `name`.

### LogService:Info

Logs a message at the [`Enum.MessageType.MessageInfo`](../enums/MessageType.md) level with optional
structured context.

Logs a message at the [`Enum.MessageType.MessageInfo`](../enums/MessageType.md) level. When a
`context` table is provided, template placeholders like `{key}` in the
message are replaced with the corresponding context values. The context is
preserved as structured data for display in the Developer Console and
Studio's **Output** window.

```lua
local LogService = game:GetService("LogService")

LogService:Info("User {name} has {count} items", {name = "Alice", count = 42})
-- Output: "User Alice has 42 items"
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `message` (`string`) — The message string. Supports `{key}` template placeholders when a context table is provided.
- `context` (`Dictionary`, default `nil`) — An optional dictionary of key-value pairs. When provided, `{key}` placeholders in the message are replaced with the corresponding values.

**Returns**

- `()`

### LogService:Log

Logs a message at the specified level with optional structured context.

Logs a message at the specified [`Enum.MessageType`](../enums/MessageType.md) level. This is a
general-purpose method that combines the functionality of
[`Output()`](LogService.md), [`Info()`](LogService.md),
[`Warn()`](LogService.md), and [`Error()`](LogService.md)
into a single call with an explicit message type parameter.

When `messageType` is [`Enum.MessageType.MessageError`](../enums/MessageType.md), this method throws
a structured error object (same behavior as
[`Error()`](LogService.md)).

```lua
local LogService = game:GetService("LogService")

LogService:Log(Enum.MessageType.MessageInfo, "Event {action}", {action = "click"})
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `messageType` (`MessageType`) — The [`Enum.MessageType`](../enums/MessageType.md) specifying the log level.
- `message` (`string`) — The message string. Supports `{key}` template placeholders when a context table is provided.
- `context` (`Dictionary`, default `nil`) — An optional dictionary of key-value pairs. When provided, `{key}` placeholders in the message are replaced with the corresponding values.

**Returns**

- `()`

### LogService:Output

Logs a message at the [`Enum.MessageType.MessageOutput`](../enums/MessageType.md) level with optional
structured context.

Logs a message at the [`Enum.MessageType.MessageOutput`](../enums/MessageType.md) level. When a
`context` table is provided, template placeholders like `{key}` in the
message are replaced with the corresponding context values. The context is
preserved as structured data for display in the Developer Console and
Studio's **Output** window.

```lua
local LogService = game:GetService("LogService")

LogService:Output("Player {name} joined", {name = "Alice"})
-- Output: "Player Alice joined"
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `message` (`string`) — The message string. Supports `{key}` template placeholders when a context table is provided.
- `context` (`Dictionary`, default `nil`) — An optional dictionary of key-value pairs. When provided, `{key}` placeholders in the message are replaced with the corresponding values.

**Returns**

- `()`

### LogService:Warn

Logs a message at the [`Enum.MessageType.MessageWarning`](../enums/MessageType.md) level with
optional structured context.

Logs a message at the [`Enum.MessageType.MessageWarning`](../enums/MessageType.md) level with
optional structured context. When a `context` table is provided, template
placeholders like `{key}` in the message are replaced with the
corresponding context values. The context is preserved as structured data
for display in the Developer Console and Studio's **Output** window.

```lua
local LogService = game:GetService("LogService")

LogService:Warn("Memory usage at {pct}%", {pct = 95})
-- Output: "Memory usage at 95%"
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `message` (`string`) — The message string. Supports `{key}` template placeholders when a context table is provided.
- `context` (`Dictionary`, default `nil`) — An optional dictionary of key-value pairs. When provided, `{key}` placeholders in the message are replaced with the corresponding values.

**Returns**

- `()`

## Events

### LogService.MessageOut

Fires when the client outputs text.

Fires whenever a message is logged through the engine's output system,
including calls to [`Global.LuaGlobals.print()`](../globals/LuaGlobals.md),
[`Global.RobloxGlobals.warn()`](../globals/RobloxGlobals.md), and the structured logging methods on
[`Class.LogService`](LogService.md). The `message` parameter contains the fully rendered
text (template placeholders already replaced). The `context` parameter
carries the structured key-value pairs when the message was emitted via a
method that accepts a context table; otherwise it is nil.

```lua
local LogService = game:GetService("LogService")

LogService.MessageOut:Connect(function(message, messageType, context)
	if messageType == Enum.MessageType.MessageError then
		print("Error:", message)
	end
	if context then
		-- Access structured data from structured logging calls
		for key, value in context do
			print(key, "=", value)
		end
	end
end)
```

- **Code samples:** LogService-MessageOut1
- **security:** None
- **capabilities:** Logging

**Parameters**

- `message` (`string`) — The fully rendered message string after any template placeholder substitution.
- `messageType` (`MessageType`) — A [`Enum.MessageType`](../enums/MessageType.md) value indicating the severity level of the message.
- `context` (`Dictionary`) — A dictionary of key-value pairs provided when the message was logged via a structured logging method ([`Class.LogService:Output()`](LogService.md), [`Class.LogService:Info()`](LogService.md), [`Class.LogService:Warn()`](LogService.md), or [`Class.LogService:Error()`](LogService.md)), or nil if no context was supplied.
