---
title: "StudioTestService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/StudioTestService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/StudioTestService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/StudioTestService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f9ab56113a4e1bb820891a5d9740ba8635f7a15e4d4cb0b2ef575e70962a911e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# StudioTestService

Service allowing plugins to automate and customize Test and Run mode testing.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`StudioTestService` allows plugins to automate and customize Test and Run mode
testing. With `StudioTestService`, your plugins can launch tests that jump
straight to a specific part of your game, or run complex code tests
automatically.

You can use `StudioTestService` to start a server with multiple simulated
clients, add players mid-session, pass arguments into running tests, end tests
from the server, and trigger client disconnections, all without manually
clicking through the Test tab in Studio.

These methods complement the existing playtest automation available through
Studio's built-in MCP server. Where the MCP server's `start_stop_play` tool
starts a single Play Client session, the `StudioTestService` methods are
designed for scripted multi-client scenarios such as lobby, matchmaking, and
join/leave flow testing.

A typical multiplayer test splits across three script contexts: the plugin
that launches it, the server that drives it, and the clients that participate:

Plugin script:

```lua
local StudioTestService = game:GetService("StudioTestService")

local toolbar = plugin:CreateToolbar("STS Tests")
local button = toolbar:CreateButton("MyTest", "", "")

button.Click:Connect(function()
    button.Enabled = false
    local result = StudioTestService:ExecuteMultiplayerTestAsync(1, "MyArguments")
    assert(result == "Success!")
    print("Test finished successfully!")
    button.Enabled = true
end)
```

Server script:

```lua
local Players = game:GetService("Players")
local StudioTestService = game:GetService("StudioTestService")

assert(StudioTestService:GetTestArgs() == "MyArguments")

Players.PlayerRemoving:Connect(function(player)
    print(player.Name .. " left the experience")
    task.wait(3)
    StudioTestService:EndTest("Success!")
end)
```

Client script:

```lua
if not game:IsLoaded() then
    game.Loaded:Wait()
end

local StudioTestService = game:GetService("StudioTestService")
task.wait(3)
StudioTestService:LeaveTest()
```

###### Limitations

- `ExecuteMultiplayerTestAsync` can only be called from plugin scripts. It
  yields until the test ends, so wrap it in a coroutine if the calling plugin
  needs to remain responsive.
- `ExecuteMultiplayerTestAsync` cannot be called from inside a running test.
- `ExecuteMultiplayerTestAsync` supports up to 8 simulated clients per test
  session.
- Only one multiplayer test session can run at a time per Studio instance.
- `AddPlayers` and `EndTest` must be called from the server DataModel of a
  running test.
- `CanLeaveTest` and `LeaveTest` must be called from a client DataModel.
- `GetTestArgs` currently has a known issue when called from a client
  LocalScript.

## Properties

### StudioTestService.EditModeActive

Plugin-facing. Indicates whether the session is the idle edit
[`Class.DataModel`](DataModel.md) with no Studio test session running.

Plugin-facing; requires plugin security and is readable only from plugins
and the command bar. Indicates whether the session is the edit
[`Class.DataModel`](DataModel.md) with no Studio test session currently running. Defaults
to `true`.

In the edit [`Class.DataModel`](DataModel.md), this is `true` while Studio is idle and
becomes `false` during an in-Studio play or Team Test session, returning
to `true` when that session stops. In the server and client
[`Class.DataModel`](DataModel.md) of a running Test or Run session, it is `false`.

- **Type:** `boolean`
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

## Methods

### StudioTestService:AddPlayers

Adds additional simulated clients to the running multiplayer test session.

Adds `numPlayers` additional client DataModels to the running test
session. Useful for simulating staggered joins, testing lobby-to-game
transitions under load, or reproducing race conditions that only appear
when clients connect at different times.

Must be called from the server DataModel of an active multiplayer test.

Errors if called outside of an active test, or if called from a client
DataModel.

- **Code samples:** StudioTestService-AddPlayers
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `numPlayers` (`int`) — The number of additional client DataModels to add. Must be between 1 and 8.

**Returns**

- `()`

### StudioTestService:CanLeaveTest

Returns whether the calling client DataModel can disconnect from the test.

Returns `true` if the calling client DataModel is allowed to disconnect
from the test, and `false` otherwise. Check this before calling
`LeaveTest` to avoid errors during session teardown or during states where
disconnection is blocked.

Call from a client DataModel.

- **Code samples:** StudioTestService-CanLeaveTest
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `boolean` — `true` if the client can leave, `false` otherwise.

### StudioTestService:EndTest

Ends the current Studio test session from the server DataModel.

Ends the current Studio test session if called from the server
[`Class.DataModel`](DataModel.md), even if the test was not started by this service.

If the test was started by
[`Class.StudioTestService:ExecutePlayModeAsync()`](StudioTestService.md) or
[`Class.StudioTestService:ExecuteRunModeAsync()`](StudioTestService.md), the value passed here is
returned by that method.

This method returns immediately and ends the test session asynchronously.
It errors if called from any [`Class.DataModel`](DataModel.md) other than that of the
server during a running Studio test session.

- **Code samples:** StudioTestService-EndTest
- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `value` (`Variant`) — Value returned to the calling [`Class.StudioTestService:ExecutePlayModeAsync()`](StudioTestService.md) or [`Class.StudioTestService:ExecuteRunModeAsync()`](StudioTestService.md) method.

**Returns**

- `()`

### StudioTestService:ExecuteMultiplayerTestAsync

Launches a multiplayer test session and yields until it completes.

Launches a multiplayer test session with one server and `numPlayers`
client DataModels. Yields until the test completes and returns the value
passed to `EndTest` on the server.

Supports up to 8 simulated clients per test session.

The optional `args` value is forwarded to scripts running inside the test
session and can be read via `GetTestArgs`. It can be any
Roblox-serializable value, for example a string, a Color3, or a table.
Common uses include passing a test name, a timeout, or configuration
flags.

Errors if a test is already running. Errors if `numPlayers` is less than 1
or exceeds 8.

- **Tags:** Yields
- **Code samples:** StudioTestService-ExecuteMultiplayerTestAsync
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `numPlayers` (`int`) — The number of client DataModels to create. Must be between 1 and 8.
- `args` (`Variant`) — An optional Roblox-serializable value forwarded to scripts inside the test session.

**Returns**

- `Variant` — The value passed to [`Class.StudioTestService:EndTest()`](StudioTestService.md).

### StudioTestService:ExecutePlayModeAsync

Starts a solo Test session and yields until it ends.

Starts a solo **Test** session and yields until that session ends.

The `args` parameter can be retrieved using
[`Class.StudioTestService:GetTestArgs()`](StudioTestService.md). Returns the value passed to
[`Class.StudioTestService:EndTest()`](StudioTestService.md), or `nil` if the test ended by other
means.

This method errors if a test session is already running.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `args` (`Variant`) — Argument passed to the test session, or `nil`.

**Returns**

- `Variant` — Value passed from [`Class.StudioTestService:EndTest()`](StudioTestService.md), or `nil`.

### StudioTestService:ExecuteRunModeAsync

Starts a Run test session and yields until it ends.

Starts a **Run** test session and yields until that session ends.

The `args` parameter can be retrieved using
[`Class.StudioTestService:GetTestArgs()`](StudioTestService.md). Returns the value passed to
[`Class.StudioTestService:EndTest()`](StudioTestService.md), or `nil` if the test ended by other
means.

This method errors if a test session is already running.

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `args` (`Variant`) — Argument passed to the test session, or `nil`.

**Returns**

- `Variant` — Value passed from [`Class.StudioTestService:EndTest()`](StudioTestService.md), or `nil`.

### StudioTestService:GetTestArgs

Returns the argument passed to the method that started the current test
session.

Returns the argument passed to
[`Class.StudioTestService:ExecutePlayModeAsync()`](StudioTestService.md) or
[`Class.StudioTestService:ExecuteRunModeAsync()`](StudioTestService.md) for the current test
session, or `nil` if the session was not started by those methods.

`GetTestArgs` returns the value as-is, preserving its type. For example,
if the plugin passed a Color3, `GetTestArgs` returns a Color3.

Note that if you call `GetTestArgs` a client `LocalScript`, it may fail.
Server-side calls work as expected.

- **Code samples:** StudioTestService-GetTestArgs
- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `Variant` — Arguments passed to the test, or `nil`.

### StudioTestService:LeaveTest

Disconnects the calling client from the active multiplayer test.

Disconnects the calling client from the active multiplayer test. Useful
for testing player leave and reconnection logic, cleanup-on-disconnect
behavior, and leader reassignment in lobby systems.

Call from a client DataModel. Make sure to check `CanLeaveTest()` first.

Errors if the client cannot currently leave or if called from a server
DataModel.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `()`
