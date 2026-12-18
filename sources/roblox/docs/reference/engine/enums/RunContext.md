---
title: "RunContext"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/RunContext.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/RunContext.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/RunContext
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7df22a90044a9d390db1900c15d4c4edee66a79a8d88f3c31f5cc96e66319d32
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RunContext

Controls the execution context of a [`Class.Script`](../classes/Script.md), determining whether it
runs as server, client, plugin, or legacy container-based code.

- **Kind:** enum

## Description

The `RunContext` enum is used with the [`Class.BaseScript.RunContext`](../classes/BaseScript.md) property
to specify the context in which a [`Class.Script`](../classes/Script.md) executes. The default value
is [`Enum.RunContext.Legacy`](RunContext.md), which preserves the original container-based
behavior where a [`Class.Script`](../classes/Script.md) runs on the server and a [`Class.LocalScript`](../classes/LocalScript.md)
runs on the client depending on its placement in the instance hierarchy.

Setting a non-`Legacy` value allows a [`Class.Script`](../classes/Script.md) to run explicitly on the
server, client, or as plugin code, regardless of container placement.
[`Class.LocalScript`](../classes/LocalScript.md) objects cannot use this property — only [`Class.Script`](../classes/Script.md)
objects support non-`Legacy` run contexts.

Changing this property while the script is running terminates any active
threads and restarts the script under the new context if conditions permit.

## Items

- **Legacy** (value 0) — Runs with legacy container-based behavior that depends on the script type, such as [`Class.LocalScript`](../classes/LocalScript.md) or [`Class.Script`](../classes/Script.md).
- **Server** (value 1) — Runs on the server.
- **Client** (value 2) — Runs on the client.
- **Plugin** (value 3) — Runs as a descendant of [`Class.Plugin`](../classes/Plugin.md) instances.
