---
title: "Logger"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Logger.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Logger.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Logger
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5d56135ad1324decf146e35b649168687fa893eba79b8339169486fd4d1beffb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Logger

A named logger that emits structured log entries scoped to a hierarchical
path.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Object
- **Tags:** NotCreatable, NotReplicated

## Description

A `Logger` emits structured log entries that are tagged with a hierarchical
name, letting you group related messages by subsystem or feature. Obtain a
top-level logger from [`Class.LogService:GetLogger()`](LogService.md), then create nested child
loggers with [`Class.Logger:GetLogger()`](Logger.md). Each logger has a short
[`Class.Logger.Name`](Logger.md) and a dot-joined [`Class.Logger.FullPath`](Logger.md) built from its
ancestry (for example a logger named `Damage` created from a logger named
`Combat` has the full path `Combat.Damage`).

```lua
local LogService = game:GetService("LogService")

local combat = LogService:GetLogger("Combat")
local damage = combat:GetLogger("Damage")

print(damage.Name)      --> Damage
print(damage.FullPath)  --> Combat.Damage

damage:Info("Dealt {amount} damage to {target}", {amount = 25, target = "Goblin"})
```

Loggers behave the same as the structured logging methods on
[`Class.LogService`](LogService.md): messages flow to the **Output** window, the Developer
Console, and [`Class.LogService.MessageOut`](LogService.md), and are included in
[`Class.LogService:GetLogHistory()`](LogService.md) tagged with the logger's full path.

###### Hierarchy and Propagation

When a message is logged on a logger, its [`Class.Logger.MessageOut`](Logger.md) event
fires on that logger **and** on every ancestor up to the root. This lets you
attach a listener on a parent logger to observe all messages emitted by its
descendants. The message is emitted to the engine's output system exactly
once, tagged with the originating logger's full path.

###### Template Syntax and Context

The logging methods accept the same `{key}` template placeholders and
`context` tables as the structured logging methods on [`Class.LogService`](LogService.md). See
[`Class.LogService`](LogService.md) for details on template syntax and how context values are
stored.

###### Lifetime

A logger remains valid as long as you hold a reference to it. Once all
references to a logger (and its descendants) are released, it is reclaimed,
and calling any method on a stale logger raises an error. The number of live
loggers and the length of a logger's full path are both bounded; exceeding
either limit raises an error from [`Class.Logger:GetLogger()`](Logger.md).

###### Warning

This class might have unexpected or unreliable behavior and content might be
truncated. Don't rely on contents of events and messages emitted by loggers
for any important game logic.

## Properties

### Logger.Name

The name segment of this logger within its parent.

The name of this logger as supplied to [`Class.LogService:GetLogger()`](LogService.md) or
[`Class.Logger:GetLogger()`](Logger.md). This is a single path segment and never
contains a `.` character. Use [`Class.Logger.FullPath`](Logger.md) for the complete
dot-joined path.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Logging

### Logger.FullPath

The dot-joined path of this logger from the root logger.

The full path of this logger, formed by joining the [`Class.Logger.Name`](Logger.md) of
each logger from the root down to this one with `.` separators. For a
top-level logger the full path equals its name. Messages logged through
this logger are tagged with this full path in
[`Class.LogService:GetLogHistory()`](LogService.md).

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Logging

## Methods

### Logger:GetLogger

Returns a child logger with the given name, creating it if it does not
already exist.

Returns the child logger with the given `name`, creating it if it does not
already exist. Calling this with the same name repeatedly returns the same
logger instance for as long as a reference to it is held. The returned
logger's [`Class.Logger.FullPath`](Logger.md) is this logger's full path followed by
`.` and `name`.

This method raises an error if the name is empty, contains a `.`, or
contains control characters, if the resulting full path is too long, or if
the maximum number of live loggers has been exceeded.

```lua
local LogService = game:GetService("LogService")

local network = LogService:GetLogger("Network")
local http = network:GetLogger("Http")

print(http.FullPath)  --> Network.Http
```

- **Tags:** CustomLuaState
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Logging

**Parameters**

- `name` (`string`) — The name of the child logger. Must be non-empty, must not contain a `.` character, and must not contain control characters.

**Returns**

- `Logger` — The child [`Class.Logger`](Logger.md) whose full path is this logger's full path followed by `.name`.

### Logger:Output

Logs a message at the [`Enum.MessageType.MessageOutput`](../enums/MessageType.md) level with optional
structured context.

Logs a message at the [`Enum.MessageType.MessageOutput`](../enums/MessageType.md) level, tagged with
this logger's [`Class.Logger.FullPath`](Logger.md). When a `context` table is provided,
template placeholders like `{key}` in the message are replaced with the
corresponding context values, and the context is preserved as structured
data for display in the Developer Console and Studio's **Output** window.

```lua
local LogService = game:GetService("LogService")
local logger = LogService:GetLogger("Shop")

logger:Output("Player {name} opened the shop", {name = "Alice"})
-- Output: "Player Alice opened the shop"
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

### Logger:Info

Logs a message at the [`Enum.MessageType.MessageInfo`](../enums/MessageType.md) level with optional
structured context.

Logs a message at the [`Enum.MessageType.MessageInfo`](../enums/MessageType.md) level, tagged with
this logger's [`Class.Logger.FullPath`](Logger.md). When a `context` table is provided,
template placeholders like `{key}` in the message are replaced with the
corresponding context values.

```lua
local LogService = game:GetService("LogService")
local logger = LogService:GetLogger("Combat")

logger:Info("Dealt {amount} damage", {amount = 42})
-- Output: "Dealt 42 damage"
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

### Logger:Warn

Logs a message at the [`Enum.MessageType.MessageWarning`](../enums/MessageType.md) level with
optional structured context.

Logs a message at the [`Enum.MessageType.MessageWarning`](../enums/MessageType.md) level, tagged with
this logger's [`Class.Logger.FullPath`](Logger.md). When a `context` table is provided,
template placeholders like `{key}` in the message are replaced with the
corresponding context values.

```lua
local LogService = game:GetService("LogService")
local logger = LogService:GetLogger("Combat")

logger:Warn("Health low: {hp}", {hp = 5})
-- Output: "Health low: 5"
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

### Logger:Error

Logs a message at the [`Enum.MessageType.MessageError`](../enums/MessageType.md) level with optional
structured context.

Logs a message at the [`Enum.MessageType.MessageError`](../enums/MessageType.md) level, tagged with
this logger's [`Class.Logger.FullPath`](Logger.md). Unlike [`Class.LogService:Error()`](LogService.md),
this method emits an error-level log entry and returns normally; it does
**not** throw. When a `context` table is provided, template placeholders
like `{key}` in the message are replaced with the corresponding context
values.

```lua
local LogService = game:GetService("LogService")
local logger = LogService:GetLogger("Network")

logger:Error("Request failed: {reason}", {reason = "timeout"})
-- Emits an error-level log; execution continues.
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

### Logger:Log

Logs a message at the specified level with optional structured context.

Logs a message at the specified [`Enum.MessageType`](../enums/MessageType.md) level, tagged with this
logger's [`Class.Logger.FullPath`](Logger.md). This is a general-purpose method that
combines [`Output()`](Logger.md), [`Info()`](Logger.md),
[`Warn()`](Logger.md), and [`Error()`](Logger.md) into a
single call with an explicit message type parameter. Unlike
[`Class.LogService:Log()`](LogService.md), passing [`Enum.MessageType.MessageError`](../enums/MessageType.md) emits an
error-level log and returns normally rather than throwing.

```lua
local LogService = game:GetService("LogService")
local logger = LogService:GetLogger("Combat")

logger:Log(Enum.MessageType.MessageInfo, "Event {action}", {action = "spawn"})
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

## Events

### Logger.MessageOut

Fires when a message is logged through this logger or any of its
descendants.

Fires whenever a message is logged through this logger or any logger
beneath it in the hierarchy. Because a logged message fires `MessageOut`
on the originating logger and each of its ancestors, a listener attached
to a parent logger observes every message emitted by its descendants. The
`message` parameter contains the fully rendered text (template
placeholders already replaced), and the `context` parameter carries the
structured key-value pairs when the message was logged with a context
table; otherwise it is nil.

```lua
local LogService = game:GetService("LogService")
local combat = LogService:GetLogger("Combat")

combat.MessageOut:Connect(function(message, messageType, context)
	print("[Combat]", message)
end)

-- A message logged on a descendant also fires the parent's MessageOut.
combat:GetLogger("Damage"):Info("Hit for {amount}", {amount = 10})
-- Prints: [Combat] Hit for 10
```

- **security:** None
- **capabilities:** Logging

**Parameters**

- `message` (`string`) — The fully rendered message string after any template placeholder substitution.
- `messageType` (`MessageType`) — A [`Enum.MessageType`](../enums/MessageType.md) value indicating the severity level of the message.
- `context` (`Dictionary`) — A dictionary of key-value pairs provided when the message was logged, or nil if no context was supplied.
