---
title: "RemoteDebuggerServer"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RemoteDebuggerServer.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RemoteDebuggerServer.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RemoteDebuggerServer
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9a90bd073413c16024aa28ede71fced5ee41eca57112a1e4ea3dd281a3ebaabe
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RemoteDebuggerServer

Studio service that runs the server side of Luau remote debugging over DAP;
not created during normal script execution.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Not created during normal script execution. Implements the server side of Luau
remote debugging: it bridges the script debugger to an external debug client
over a JSON-RPC channel that speaks the Debug Adapter Protocol (DAP), and is
compatible with the `vscode-rbx-lrdb` Visual Studio Code extension.

Once a client connects, the service handles debug requests (initialize,
breakpoints, stepping, continue/pause, threads, stack frames, scopes,
variables, expression evaluation, and source) and pushes debugger events
(stopped, continued, breakpoint changes, exit) back to the client.
