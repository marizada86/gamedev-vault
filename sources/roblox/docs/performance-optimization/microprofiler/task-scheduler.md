---
title: Task scheduler
description: Task Scheduler coordinates tasks done in each frame as the game runs.
tags:
  - roblox
  - roblox/guide
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/performance-optimization/microprofiler/task-scheduler.md
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/performance-optimization/microprofiler/task-scheduler.md
vault_page_url: https://create.roblox.com/docs/en-us/performance-optimization/microprofiler/task-scheduler
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7faa3febb229ab50a83054cd1b4c500e7a8d3a60a2801f0fc69ee22e99857e1f
vault_modified: "frontmatter keys added (vault_*, roles); H1 title heading inserted"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Task scheduler

The **task scheduler** coordinates tasks done each frame as the game runs, even when it is paused. These tasks include detecting player input, animating characters, updating the physics simulation, and resuming scripts in a [`Library.task.wait()`](../../reference/engine/libraries/task.md) state.

While there may be multiple tasks running, the task scheduler can potentially be overloaded, especially in the following situations:

- Using a custom character rig or input scheme.
- Animating parts yourself (instead of using an [`Class.Animator`](../../reference/engine/classes/Animator.md)).
- Depending heavily on precise physics.
- Replicating objects regularly.

## RunService

The most direct way to add frame-by-frame tasks is through the following members of [`Class.RunService`](../../reference/engine/classes/RunService.md):

- [`Class.RunService.PreAnimation`](../../reference/engine/classes/RunService.md)
- [`Class.RunService.PreSimulation`](../../reference/engine/classes/RunService.md)
- [`Class.RunService.PostSimulation`](../../reference/engine/classes/RunService.md)
- [`Class.RunService.Heartbeat`](../../reference/engine/classes/RunService.md)
- [`Class.RunService:BindToRenderStep()`](../../reference/engine/classes/RunService.md)
- [`Class.RunService.PreRender`](../../reference/engine/classes/RunService.md)

## Scheduler priority

The task scheduler categorizes and completes tasks in the following order. Some tasks may not perform work in a frame, while others may run multiple times.

*[image not included]*

\* Script execution during [`Class.RunService.Heartbeat`](../../reference/engine/classes/RunService.md) differs depending on your game's [`Class.Workspace.SignalBehavior`](../../reference/engine/classes/Workspace.md) setting. See [Deferred events](../../scripting/events/deferred.md).

## Best practices

To build performant games with efficiency in mind, note the following:

- **Don't connect/bind functions to the render step unless absolutely necessary.**
  Only tasks that must be done after input but before rendering should be done in such a way, like camera movement. For strict control over order, use [`BindToRenderStep()`](../../reference/engine/classes/RunService.md) instead of [`PreRender`](../../reference/engine/classes/RunService.md).

- **Manage physical states carefully.**
  [`PreSimulation`](../../reference/engine/classes/RunService.md) happens **before** physics, while [`PostSimulation`](../../reference/engine/classes/RunService.md) happens **after** physics. Therefore, gameplay logic that affects the physics state should be done in [`PreSimulation`](../../reference/engine/classes/RunService.md), such as setting the [`Velocity`](../../reference/engine/classes/BasePart.md) of parts. In contrast, gameplay logic that relies on or reacts to the physics state should be handled in [`PostSimulation`](../../reference/engine/classes/RunService.md), such as reading the [`Position`](../../reference/engine/classes/BasePart.md) of parts to detect when they enter defined zones.

- **Motor6D transform changes should be done on the PreSimulation event.**
  If you don't, [`Animators`](../../reference/engine/classes/Animator.md) will overwrite changes on the next frame. Even without an [`Class.Animator`](../../reference/engine/classes/Animator.md), [`PreSimulation`](../../reference/engine/classes/RunService.md) is the last Luau event fired before [`Class.Motor6D.Transform`](../../reference/engine/classes/Motor6D.md) is applied to part positions.
