---
title: "RemoteCommandService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RemoteCommandService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RemoteCommandService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RemoteCommandService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 55dd66909c438d5602b6bcfddc540a4da129ad5c858e313bfe38ff427cff53f0
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RemoteCommandService

Team Create service that executes Luau commands sent from a Studio client on
the collaborative editing server and relays their output back to that client.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

Studio-only Team Create service; not accessible from experience scripts.
Powers remote command execution: a Studio client submits Luau source, which
the collaborative editing server runs inside a dedicated sandboxed thread,
streaming the command's output and errors back to the client that started it.

Commands take one of two forms: a persistent command that opens a two-way
channel between the client and the running code, and a one-shot command that
runs once and hands back a single result or error.

While a persistent command runs, its server-side code communicates with the
originating client through the members on this service:
[`SendUpdate()`](RemoteCommandService.md) pushes values to the
client,
[`GetReceivedUpdateSignal()`](RemoteCommandService.md)
delivers values the client sends back,
[`GetStoppingSignal()`](RemoteCommandService.md) fires
when the command is stopped, and
[`GetExecutingPlayer()`](RemoteCommandService.md)
identifies the collaborator who started it.

## Methods

### RemoteCommandService:GetExecutingPlayer

Returns the [`Class.Player`](Player.md) for the Studio collaborator who started the
command that is currently executing.

Call this from inside a running command on the collaborative editing
server to find the [`Class.Player`](Player.md) that represents the collaborator who
submitted it. The server compares the command's originating network
address against the connected players and returns the matching
[`Class.Player`](Player.md), or `nil` when no player matches.

This method may only be called from within an active persistent command,
and raises an error if there is no such command, such as when called from
a one-shot command or after the command has stopped.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Unknown

**Returns**

- `Player` — The [`Class.Player`](Player.md) representing the collaborator who started the running command, or `nil` if no connected player matches.

### RemoteCommandService:GetReceivedUpdateSignal

Returns a signal that fires on the server each time the Studio client that
started the command sends it an update.

Server-side command code connects to this signal to receive data pushed
from the Studio client that started the command. The event fires with the
tuple of values the client sends, forming the client-to-server half of the
command's two-way channel.

This method may only be called from within an active persistent command,
and raises an error if there is no such command, such as when called from
a one-shot command or after the command has stopped.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Unknown

**Returns**

- `RBXScriptSignal` — An event that fires with the values the initiating Studio client passes each time it sends an update to the running command.

### RemoteCommandService:GetStoppingSignal

Returns a signal that fires on the server when the command that is
currently executing is being stopped.

Server-side command code connects to this signal to learn when its command
is being stopped, giving it a chance to clean up before the sandboxed
thread is torn down. The event fires when the initiating Studio client
stops the command, or when that collaborator disconnects from the Team
Create session.

This method may only be called from within an active persistent command,
and raises an error if there is no such command, such as when called from
a one-shot command or after the command has stopped.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Unknown

**Returns**

- `RBXScriptSignal` — An event that fires, with no arguments, when the running command is stopped.

### RemoteCommandService:SendUpdate

Sends a set of values from the running command back to the Studio client
that started it.

Server-side command code calls this to push values to the Studio client
that started the command, forming the server-to-client half of the
command's two-way channel; the values reach that client through the
command's update event.

This method may only be called from within an active persistent command.
When there is no such command, such as when called from a one-shot command
or after the command has stopped, the call has no effect.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Unknown

**Parameters**

- `args` (`Tuple`) — The values to deliver to the initiating Studio client.

**Returns**

- `()`
