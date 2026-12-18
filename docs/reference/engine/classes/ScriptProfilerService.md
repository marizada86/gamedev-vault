---
title: "ScriptProfilerService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ScriptProfilerService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ScriptProfilerService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ScriptProfilerService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e1d3cff7c506c391969d8f38c1a38a53409c057b552acc1ab22bc6d3b19d3873
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ScriptProfilerService

A service that captures sampling-based profiles of Luau script execution on
the server or on a client.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`ScriptProfilerService` provides a scripting interface to Roblox's Luau script
profiler, which periodically samples running Luau threads to attribute CPU
time to the functions that consume it.

Profiling is controlled independently for the server and for individual
clients: [`ServerStart()`](ScriptProfilerService.md) and
[`ServerStop()`](ScriptProfilerService.md) govern server-side
scripts, while [`ClientStart()`](ScriptProfilerService.md) and
[`ClientStop()`](ScriptProfilerService.md) govern a given
player's client. Calling
[`ServerRequestData()`](ScriptProfilerService.md) or
[`ClientRequestData()`](ScriptProfilerService.md) collects
a snapshot of the profiling results, which is delivered asynchronously through
the [`OnNewData`](ScriptProfilerService.md) event as a JSON string.
That string can be turned into a structured Luau table with
[`DeserializeJSON()`](ScriptProfilerService.md).

This service powers the Script Profiler in the in-experience Developer
Console.

## Methods

### ScriptProfilerService:ClientRequestData

Requests the current script profiling data from the specified player's
client.

Requests a snapshot of the profiling data collected for the given player's
client. The data is not returned directly; instead it is delivered
asynchronously through the
[`OnNewData`](ScriptProfilerService.md) event as a JSON string.

When called on the server this replicates a data request to the target
client, and when called on the client it gathers the local player's
profiling data directly. On a client the `player` argument must be the
local player.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose client should report its profiling data. When called on a client, this must be the local player.

**Returns**

- `()`

### ScriptProfilerService:ClientStart

Begins Luau script profiling for the specified player's client.

Begins profiling the Luau scripts running on the given player's client.
The profiler periodically samples running Luau threads at `frequency`
samples per second; if `frequency` is omitted it defaults to `1000`, and a
value outside the range `[1, 10000]` raises an error.

When called on the server this replicates a request to the target client
to start profiling, and when called on the client it starts sampling the
local player's scripts directly. On a client the `player` argument must be
the local player.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose client should start profiling. When called on a client, this must be the local player.
- `frequency` (`int?`) — Optional sampling frequency in samples per second. Defaults to `1000` and must be within the range `[1, 10000]`.

**Returns**

- `()`

### ScriptProfilerService:ClientStop

Stops Luau script profiling for the specified player's client.

Stops profiling the Luau scripts running on the given player's client.

When called on the server this replicates a request to the target client
to stop profiling, and when called on the client it stops sampling the
local player's scripts directly. On a client the `player` argument must be
the local player.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose client should stop profiling. When called on a client, this must be the local player.

**Returns**

- `()`

### ScriptProfilerService:DeserializeJSON

Parses a script-profiling JSON string into a structured Luau table.

Converts the raw JSON produced by the profiler into a Luau table so the
results can be inspected programmatically rather than parsed by hand. The
returned table mirrors the profiling session, exposing entries such as its
version, session start and end times, categories, call nodes, and function
metadata.

An empty or non-object input yields no data.

- **Tags:** CustomLuaState
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `jsonString` (`string?`) — The profiling data encoded as a JSON string, such as the value delivered by [`OnNewData`](ScriptProfilerService.md).

**Returns**

- `Dictionary` — A dictionary representing the parsed profiling data, including the session's categories, call nodes, and function metadata.

### ScriptProfilerService:ServerRequestData

Requests the current script profiling data from the server.

Requests a snapshot of the profiling data collected on the server. The
data is not returned directly; instead it is delivered asynchronously
through the [`OnNewData`](ScriptProfilerService.md) event as a
JSON string, with no associated player.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

### ScriptProfilerService:ServerStart

Begins Luau script profiling on the server.

Begins profiling the Luau scripts running on the server. The profiler
periodically samples running Luau threads at `frequency` samples per
second; if `frequency` is omitted it defaults to `1000`, and a value
outside the range `[1, 10000]` raises an error.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `frequency` (`int?`) — Optional sampling frequency in samples per second. Defaults to `1000` and must be within the range `[1, 10000]`.

**Returns**

- `()`

### ScriptProfilerService:ServerStop

Stops Luau script profiling on the server.

Stops profiling the Luau scripts running on the server.

- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `()`

## Events

### ScriptProfilerService.OnNewData

Fires when a new profiling data snapshot becomes available after a data
request.

Fires when a new profiling snapshot becomes available, in response to
[`ClientRequestData()`](ScriptProfilerService.md) or
[`ServerRequestData()`](ScriptProfilerService.md). The
data is delivered as a JSON string in `jsonString`; pass it to
[`DeserializeJSON()`](ScriptProfilerService.md) to
obtain a structured table. `player` identifies the client the data came
from, or is `nil` when the data was collected on the server.

- **security:** PluginSecurity

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose client produced the data, or `nil` for data collected on the server.
- `jsonString` (`string`) — The profiling data encoded as a JSON string.
