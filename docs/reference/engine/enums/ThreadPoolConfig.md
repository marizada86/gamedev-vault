---
title: "ThreadPoolConfig"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/ThreadPoolConfig.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/ThreadPoolConfig.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/ThreadPoolConfig
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d5d9ffe60f9c2bfc75d9bff424fcf7f25d4b27028a5464a89f82231d3f15225e
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ThreadPoolConfig

Thread pooling scheme for the task scheduler.

- **Kind:** enum

## Description

Controls the thread pooling scheme used by [`Class.TaskScheduler`](../classes/TaskScheduler.md). The selected
value determines how many worker threads the task scheduler allocates for
background work. [`Class.TaskScheduler.ThreadPoolConfig`](../classes/TaskScheduler.md) defaults to `Auto`.

The `PerCore` variants scale the thread count with the number of physical CPU
cores reported by the operating system. The `Threads` variants use an absolute
count regardless of hardware. `Auto` lets the scheduler choose internally.

## Items

- **Auto** (value 0) — Let task scheduler make a decision internally.
- **Threads1** (value 1) — Utilize 1 worker thread, ignore the physical CPU core count.
- **Threads2** (value 2) — Utilize 2 worker threads, ignore the physical CPU core count.
- **Threads3** (value 3) — Utilize 3 worker threads, ignore the physical CPU core count.
- **Threads4** (value 4) — Utilize 4 worker threads, ignore the physical CPU core count.
- **Threads8** (value 8) — Utilize 8 worker threads, ignore the physical CPU core count.
- **Threads16** (value 16) — Utilize 16 worker threads, ignore the physical CPU core count.
- **PerCore1** (value 101) — Utilize 1 worker thread per available physical CPU core.
- **PerCore2** (value 102) — Utilize 2 worker threads per available physical CPU core.
- **PerCore3** (value 103) — Utilize 3 worker threads per available physical CPU core.
- **PerCore4** (value 104) — Utilize 4 worker threads per available physical CPU core.
