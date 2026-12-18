---
title: "Actor"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Actor.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Actor.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Actor
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 282b0ac8114bf01b9ddb268fb6bf98e6fc5819d6a7551bfd2565b37d0085a750
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Actor

An [`Class.Actor`](Actor.md) is a container for code that can be safely split into its own
thread.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Model

## Description

An [`Class.Actor`](Actor.md) is a container for code that can be safely split into its own
thread using [`Library.task.desynchronize()`](../libraries/task.md). It should also contain the
instances used by its scripts.

To learn more about using multiple Actors to optimize script performance, see
[Parallel Luau](../../../scripting/multithreading.md).

###### Notes

- Each `Actor` runs in its own Luau VM. [`ModuleScripts`](ModuleScript.md)
  required by an `Actor` are **not** shared or cached across `Actors` or with
  the main thread. Each VM executes its own copy of the module, so
  module-level state is isolated per `Actor`. Design accordingly if your
  modules hold state you intend to share.
- `script:GetActor()` returns `nil` when called from a [`Class.ModuleScript`](ModuleScript.md)
  unless the `ModuleScript` is a descendant of the `Actor`. `ModuleScripts`
  stored elsewhere (for example, [`Class.ReplicatedStorage`](ReplicatedStorage.md)) and required by an
  `Actor` are not considered descendants of the `Actor`.

## Methods

### Actor:BindToMessage

Binds a Luau callback to a message with the specified topic.

This method is used to bind a Luau callback to a message with the
specified topic. When a message is sent (using
[`SendMessage()`](Actor.md)) to the topic specified the
provided callback will be called in a _serial_ execution context.

Multiple Luau callbacks may be bound to a single actor and even to a
single message topic.

Note: Only the scripts which are descendants of an Actor may bind to its
messages.

- **Code samples:** Actor-BindToMessage
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Parameters**

- `topic` (`string`) — The topic used to identify the type of message.
- `function` (`Function`) — The Luau callback to invoke when a message with the specified topic is received. The callback receives the message contents as its arguments.

**Returns**

- `RBXScriptConnection` — This connection object may be used to disconnect the Luau callback from receiving messages.

### Actor:BindToMessageParallel

Binds a Luau callback to a message with the specified topic.

This method is used to bind a Luau callback to a message with the
specified topic. When a message is sent (using
[`SendMessage()`](Actor.md)) to the topic specified the
provided callback will be called in a _parallel_ execution context.

Multiple Luau callbacks may be bound to a single actor and even to a
single message topic.

Note: Only the scripts which are descendants of an Actor may bind to its
messages.

- **Code samples:** Actor-BindToMessageParallel
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Parameters**

- `topic` (`string`) — The topic used to identify the type of message.
- `function` (`Function`) — The Luau callback to invoke when a message with the specified topic is received. The callback receives the message contents as its arguments.

**Returns**

- `RBXScriptConnection` — This connection object may be used to disconnect the Luau callback from receiving messages.

### Actor:SendMessage

Sends a message to an Actor.

Sends a message to an Actor. Messages are sent asynchronously, so the
sender will not block or yield when calling the
[`SendMessage()`](Actor.md) method.

Since a single Actor may receive different kinds of messages, a `topic`
parameter is used to distinguish between various kinds of messages.

See [`BindToMessage()`](Actor.md) for details on receiving
a message sent using [`SendMessage()`](Actor.md).

Note that message arguments are **passed by copy** across Luau VM
boundaries, not by reference. Sending large tables incurs a full copy on
each call. Functions are bound to a specific VM and cannot be passed in
messages.

- **Code samples:** Actor-SendMessage
- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Parameters**

- `topic` (`string`) — The topic used to identify the message being sent.
- `message` (`Tuple`) — The contents of the message to send to the Actor.

**Returns**

- `()`
