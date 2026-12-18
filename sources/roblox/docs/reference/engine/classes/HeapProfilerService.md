---
title: "HeapProfilerService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/HeapProfilerService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/HeapProfilerService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/HeapProfilerService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f0a20ac2ecc4402408fd4efc51b4dc16ef0639ce4a5a666650d965b91247c254
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# HeapProfilerService

Generates and retrieves Luau heap memory profiles from the client and server
Luau virtual machines for memory debugging.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`HeapProfilerService` captures snapshots of the Luau heap so that
memory-profiling tools can analyze script memory usage. Requesting a profile
runs a full garbage-collection cycle and then walks the heap of the target
Luau virtual machine, producing a JSON report that breaks memory down by value
type, memory category, and userdata class, together with an aggregated
ownership graph and a list of unique and unparented instance references.

Profiles can be requested for either the server or a specific client.
[`Class.HeapProfilerService:ServerRequestDataAsync()`](HeapProfilerService.md) returns the server's
profile and [`Class.HeapProfilerService:ClientRequestDataAsync()`](HeapProfilerService.md) returns a
given player's client profile. When the profiled machine differs from the
caller, the data is generated remotely, compressed, and replicated back
through the [`Class.HeapProfilerService.OnNewData`](HeapProfilerService.md) event before the yielding
call resolves.

## Methods

### HeapProfilerService:ClientRequestDataAsync

Yields until the Luau heap profile of the specified player's client is
available, then returns it as a JSON string.

Requests a Luau heap profile from the client belonging to `player`. When
called on that client itself, the profile is generated locally and
returned immediately. When called from the server, a request is sent to
the client and this function yields until the compressed profile is
replicated back through [`Class.HeapProfilerService.OnNewData`](HeapProfilerService.md),
decompressed, and returned. If the client does not respond within 10
seconds, the request fails.

The returned string is JSON containing a `Report` section (heap memory
broken down by value type, memory category, and userdata class, plus an
aggregated size graph) and a `Refs` section (unique and unparented
instance references).

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) whose client Luau heap should be profiled.

**Returns**

- `string` — A JSON-encoded string containing the client's Luau heap profile.

### HeapProfilerService:ServerRequestDataAsync

Yields until the server's Luau heap profile is available, then returns it
as a JSON string.

Requests a Luau heap profile from the server. When called on the server,
the profile is generated locally and returned immediately. When called
from a client, a request is sent to the server and this function yields
until the compressed profile is replicated back through
[`Class.HeapProfilerService.OnNewData`](HeapProfilerService.md), decompressed, and returned. If the
server does not respond within 10 seconds, the request fails.

The returned string has the same JSON structure as
[`Class.HeapProfilerService:ClientRequestDataAsync()`](HeapProfilerService.md).

- **Tags:** Yields
- **security:** PluginSecurity
- **thread_safety:** Unsafe

**Returns**

- `string` — A JSON-encoded string containing the server's Luau heap profile.

## Events

### HeapProfilerService.OnNewData

Fires on the requesting machine with the compressed Luau heap profile
produced for an earlier request.

Delivers a Luau heap profile that was generated on a remote machine in
response to a [`Class.HeapProfilerService:ClientRequestDataAsync()`](HeapProfilerService.md) or
[`Class.HeapProfilerService:ServerRequestDataAsync()`](HeapProfilerService.md) call. The profile
JSON is zstd-compressed and carried in `jsonString`; the receiving service
decompresses it, matches it to the pending request by `id`, and resolves
the yielding call. The `compressedLength` and `uncompressedLength`
arguments report the buffer's size before and after decompression.

- **security:** PluginSecurity

**Parameters**

- `player` (`Player`) — The [`Class.Player`](Player.md) the profile is being delivered to, or `nil` when the data is replicated to the server.
- `jsonString` (`buffer`) — A buffer holding the zstd-compressed JSON heap profile.
- `id` (`int`) — The identifier of the request this data corresponds to.
- `compressedLength` (`int`) — The size, in bytes, of the compressed profile buffer.
- `uncompressedLength` (`int`) — The size, in bytes, of the heap profile JSON after decompression.
