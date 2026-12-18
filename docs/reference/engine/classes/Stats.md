---
title: "Stats"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Stats.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Stats.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Stats
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 334b9f3b4c00c1421c7e0d4c87d19a7aef0ec1c177e19b2c628fc8a6c5850c8c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Stats

Performance metrics for a game.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

[`Class.Stats`](Stats.md) is a service that provides real-time performance information
about the current running game instance. Its primary purpose is to provide an
end point to measure where resources are being consumed, as well as how much
memory is being consumed overall.

The service also stores a tree of [`Class.StatsItem`](StatsItem.md) objects which can have
their values read by plugins.

## Properties

### Stats.ContactsCount

A measurement of how many parts are currently in contact with one another.

This property describes how many parts are currently in contact with each
other, such that one of the two parts are being physically simulated, and
thus can be recognized by the [`Class.BasePart:GetTouchingParts()`](BasePart.md) method.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.DataReceiveKbps

In a networked game, this describes roughly how many kilobytes of data are
being received by the current instance, per second.

In a networked game, this property describes roughly how many kilobytes of
data are being received by the current instance, per second. If from the
server's perspective, this represents the total amount of data being
received from the clients connected to the server. If from a client's
perspective, this represents the total amount of data being received from
the server.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.DataSendKbps

In a networked game, this describes roughly how many kilobytes of data are
being sent by the current instance, per second.

In a networked game, this property describes roughly how many kilobytes of
data are being sent by the current instance, per second. If from the
server's perspective, this represents the total amount of data being sent
to the clients connected to the server. If from a client's perspective,
this represents the total amount of data being sent to the server.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.FrameTime

A measurement of how long it takes for the engine to process all tasks
required to render a frame.

This property is only available in client scripts and is a measurement of
how long it took to render the most-recent frame in seconds. Divide `1` by
this value to calculate an FPS value for the frame time. High frame times
are indicative of performance problems on the device. Consider using the
[MicroProfiler](/studio/microprofiler) to troubleshoot.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.HeartbeatTime

A measurement of the total amount of time it takes for the server to
update its task scheduler jobs in seconds.

This property is a measurement of the total amount of time it takes for
the server to update its task scheduler jobs in seconds. If this value is
high, examine
[server compute](/performance-optimization/identifying#server-compute).

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.HeartbeatTimeMs

A measurement of the total amount of time it takes long it takes for
Roblox to update all of its task scheduler jobs, in milliseconds.

The `HeartbeatTimeMs` property is a measurement of the total amount of
time it takes long it takes for Roblox to update all of its task scheduler
jobs, in milliseconds. If this value is high, then it means one of the
tasks are hogging up a lot of resources.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** Use [`Class.Stats.HeartbeatTime`](Stats.md) instead.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.InstanceCount

A measurement of how many [`Class.Instance`](Instance.md) are currently in memory.

`InstanceCount` is a read-only measurement of how many [`Class.Instance`](Instance.md)
are currently in memory. This includes the [`Class.DataModel`](DataModel.md), its
descendants, as well as any object created with [`Datatype.Instance.new()`](../datatypes/Instance.md)
which is still present in memory.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.MemoryTrackingEnabled

An indication of whether memory tracking is enabled. This is guaranteed to
be unchanged until the next time the Client is started.

If `MemoryTrackingEnabled` returns `false`, any API that returns
category-based memory usage such as [`Class.Stats:GetMemoryUsageMbForTag()`](Stats.md)
or [`Class.Stats:GetMemoryUsageMbAllCategories()`](Stats.md) will return `0` and emit
a warning. Therefore, usage of category-based memory usage API should be
conditional on `MemoryTrackingEnabled` returning `true`. The value of
`MemoryTrackingEnabled` will not change from one experience to the next;
it will only potentially change after restarting the Roblox client
application.

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.MovingPrimitivesCount

A measurement of how many physically simulated components are currently
moving in the game world.

A measurement of how many physically simulated components are currently
moving in the game world.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.PhysicsReceiveKbps

In a networked game, this describes roughly how many kilobytes of physics
data are being received by the current instance, per second.

PhysicsReceiveKbps is a measurement of roughly how many kilobytes of
physics data are being received by the current instance, per second.If
from the server's perspective, this represents the total amount of physics
data being received from the clients connected to the server.If from a
client's perspective, this represents the total amount of physics data
being received from the server.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.PhysicsSendKbps

In a networked game, this describes roughly how many kilobytes of physics
data are being sent by the current instance, per second.

`PhysicsSendKbps` describes roughly how many kilobytes of physics data are
being sent by the current instance, per second. If from the server's
perspective, this represents the total amount of physics data being sent
to the clients connected to the server. If from a client's perspective,
this represents the total amount of physics data being sent to the server.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.PhysicsStepTime

A measurement of how long it takes for the physics engine to update its
current state, in seconds.

This property is a measurement of how long it takes for the physics engine
to update its current state, in seconds. If this value is high, it means
the game instance is under stress from the physics simulations taking
place.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.PhysicsStepTimeMs

A measurement of how long it takes for the physics engine to update its
current state, in milliseconds. If this value is high, then it means the
game instance is under stress from the physics simulations taking place.

A measurement of how long it takes for the physics engine to update its
current state, in milliseconds. If this value is high, then it means the
game instance is under stress from the physics simulations taking place.
[`Class.Stats.PhysicsStepTime`](Stats.md) reports the same duration in seconds.
Multiply by 1000 to convert that value to milliseconds.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated, Deprecated
- **Deprecated:** Use [`Class.Stats.PhysicsStepTime`](Stats.md) instead. That property reports the same
duration in seconds rather than milliseconds. Multiply by 1000 to convert
to milliseconds.
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.PrimitivesCount

A measurement of how many physically simulated components currently exist
in the game world.

A measurement of how many physically simulated components currently exist
in the game world.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.RenderCPUFrameTime

A measurement of how long it takes for the CPU to process all of its
rendering tasks for a frame.

This property is a measurement of how long it takes for the CPU to process
all of its rendering tasks for a frame.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.RenderGPUFrameTime

A measurement of how long it takes for the GPU to process all of its tasks
required to render a frame.

This property is a measurement of how long it takes for the GPU to process
all of its tasks required to render a frame.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.SceneDrawcallCount

A measurement of the number of draw calls made by the game's current
scene.

This property is a measurement of the number of draw calls made by the
game's current scene. A draw call is a single rendering operation, such as
drawing a mesh. A high draw call count could mean a scene is too complex
or unoptimized, which can lead to performance issues.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.SceneTriangleCount

A measurement of the number of triangles rendered by the game's current
scene.

This property is a measurement of the number of triangles rendered by the
game's current scene. A count of triangles rendered is useful when trying
to estimate the complexity and performance of a scene.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.ShadowsDrawcallCount

A measurement of the number of draw calls being made for shadows by the
game's current scene.

This property is a measurement of the number of draw calls being made for
shadows by the game's current scene. A high count means more shadows are
being created by the amount of rendered objects in a scene.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.ShadowsTriangleCount

A measurement of the number of triangles rendered as shadows in the game's
current scene.

This property is a measurement of the number of triangles rendered as
shadows in the game's current scene. A high count means there are a lot of
triangles used to cast shadows, which can hinder performance.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.UI2DDrawcallCount

A measurement of the number of 2D draw calls made for UI elements in the
game's current scene.

This property is a measurement of the number of 2D draw calls made for UI
elements in the game's current scene. A high count can mean there are a
lot of 2D UI elements being used.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.UI2DTriangleCount

A measurement of the number of triangles that are being rendered for 2D UI
elements in the game's current scene.

This property is a measurement of the number of triangles that are being
rendered for 2D UI elements in the game's current scene. A high count can
mean there are many or complex 2D UI elements used, which can contribute
to performance loss in regards to rendering.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.UI3DDrawcallCount

A measurement of the number of 3D draw calls made for UI elements in the
game's current scene.

This property is a measurement of the number of 3D draw calls made for UI
elements in the game's current scene. A high count could indicate a high
amount of 3D objects being used within UI, potentially hurting
performance; however, it is very unlikely you would see a significant
count since UI elements are typically 2D.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

### Stats.UI3DTriangleCount

A measurement of the number of triangles being rendered for 3D UI elements
in the game's current scene.

This property is a measurement of the number of triangles being rendered
for 3D UI elements in the game's current scene; however, it is very
unlikely you would see a significant count since UI elements are typically
2D.

- **Type:** `int`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`

## Methods

### Stats:GetHarmonyQualityLevel

Internal-only. Returns the engine's current dynamic-quality level as a
score normalized from `0` to `100`.

Requires the `InternalTest` security capability; not callable from
ordinary scripts. Returns the current quality level selected by the
engine's dynamic performance-control system, expressed as a score
normalized between `0` (the lowest-quality configuration) and `100` (the
highest). The score reflects how the system is currently balancing visual
quality against resource usage such as memory and frame time.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Returns**

- `int` — The current dynamic-quality level, normalized from `0` (lowest quality) to `100` (highest quality).

### Stats:GetMemoryCategoryNames

Internal-only. Returns an array of the names of every developer memory
category the engine tracks.

Requires the `InternalTest` security capability; not callable from
ordinary scripts. Returns an array of strings containing the name of every
memory category the engine tracks, in category-index order. The entries
correspond one-to-one with the measurements returned by
[`Class.Stats:GetMemoryUsageMbAllCategories()`](Stats.md), so the two arrays can be
read together to label each per-category memory value.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Returns**

- `Array` — An array of strings, one per tracked memory category, ordered to match the values returned by [`Class.Stats:GetMemoryUsageMbAllCategories()`](Stats.md).

### Stats:GetMemoryUsageMbAllCategories

Returns the number of megabytes that are being consumed by all available
categories, or an empty array if
[`MemoryTrackingEnabled`](Stats.md) is `false`.

Returns the number of megabytes that are being consumed by all available
categories. If [`MemoryTrackingEnabled`](Stats.md)
is `false`, calling `GetMemoryUsageMbAllCategories()` will return an empty
array and emit a warning to the console.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Returns**

- `Array` — An array of numbers in which each entry is the memory, in megabytes, consumed by one memory category, ordered to match the categories returned by [`Class.Stats:GetMemoryCategoryNames()`](Stats.md). Returns an empty array if [`MemoryTrackingEnabled`](Stats.md) is `false`.

### Stats:GetMemoryUsageMbForTag

Returns the number of megabytes that are being consumed in the specified
[`Enum.DeveloperMemoryTag`](../enums/DeveloperMemoryTag.md) category, or `0` if
[`MemoryTrackingEnabled`](Stats.md) is `false`.

Returns the number of megabytes that are being consumed in the specified
[`Enum.DeveloperMemoryTag`](../enums/DeveloperMemoryTag.md) category. If
[`MemoryTrackingEnabled`](Stats.md) is `false`,
calling `GetMemoryUsageMbForTag()` will return `0` and emit a warning to
the console.

- **security:** None
- **thread_safety:** Unsafe

**Parameters**

- `tag` (`DeveloperMemoryTag`) — The [`Enum.DeveloperMemoryTag`](../enums/DeveloperMemoryTag.md) memory category to measure.

**Returns**

- `float` — The memory, in megabytes, consumed by the given [`Enum.DeveloperMemoryTag`](../enums/DeveloperMemoryTag.md) category, or `0` if [`MemoryTrackingEnabled`](Stats.md) is `false`.

### Stats:GetTotalMemoryUsageMb

Returns the total amount of memory being consumed by the current game
session, in megabytes.

Returns the total amount of memory being consumed by the current game
session, in megabytes.

This method gets memory usage from the operating system, which may exclude
memory that has been paged out to disk. As such, the return value tends to
differ significantly from the sum of usage for all
[`DeveloperMemoryTags`](../enums/DeveloperMemoryTag.md). The return value should be
very similar to memory usage for Roblox in the Windows Task Manager or
macOS Activity Monitor.

- **security:** None
- **thread_safety:** Unsafe

**Returns**

- `float` — The total memory, in megabytes, used by the current game session, as reported by the operating system.

### Stats:ResetHarmonyMemoryTarget

Internal-only. Restores the performance-control system's memory budget to
the values in effect before [`Class.Stats:SetHarmonyMemoryTarget()`](Stats.md) was
called.

Requires the `InternalTest` security capability; not callable from
ordinary scripts. Reverts the artificial memory budget applied by
[`Class.Stats:SetHarmonyMemoryTarget()`](Stats.md), restoring the memory-override
enable state and limit that were captured before the first call to
`SetHarmonyMemoryTarget()`. After this call, the performance-control
system resumes using the device's real available memory when making
dynamic-quality decisions.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Returns**

- `()`

### Stats:SetHarmonyMemoryTarget

Internal-only. Overrides the performance-control system's memory budget
with a target value, in megabytes, for testing.

Requires the `InternalTest` security capability; not callable from
ordinary scripts. Forces the engine's dynamic performance-control system
to operate against an artificial memory budget of `targetMB` megabytes
instead of the device's real available memory, making it behave as though
only that much memory is available. This lets you test how dynamic quality
and memory reclamation respond under a chosen level of memory pressure.
The first call records the pre-override settings so that a later call to
[`Class.Stats:ResetHarmonyMemoryTarget()`](Stats.md) can restore them.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** InternalTest

**Parameters**

- `targetMB` (`int`) — The memory budget to impose on the performance-control system, in megabytes.

**Returns**

- `()`
