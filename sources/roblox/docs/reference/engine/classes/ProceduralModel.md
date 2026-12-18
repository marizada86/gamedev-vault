---
title: "ProceduralModel"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/ProceduralModel.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/ProceduralModel.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/ProceduralModel
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6adc3c89e3e483c92b269c57144e8e6afd6924f349671d1e892bcd405b7233f1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# ProceduralModel

Procedural models support edit-time procedural generation. Instead of manually
constructing model content, a procedural model generates its contents
automatically in response to parameter changes.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Model

## Description

`ProceduralModel` inherits from [`Class.Model`](Model.md) and supports edit-time
procedural generation of its contents. Instead of manually constructing model
content, a procedural model generates its contents automatically in response
to parameter changes.

Generation is defined by a **generator module**, a [`Class.ModuleScript`](ModuleScript.md)
referenced by the [`Generator`](ProceduralModel.md) property. The
engine invokes the module's `OnGenerate` function to produce the model's
contents.

A procedural model regenerates when any of the following inputs change:

- The [`Size`](ProceduralModel.md) property of the procedural model,
  which defines a bounding box for the model to generate within.
- Any attributes on the procedural mode, as defined by the generator module.
- The generator's module sandboxing configuration (`Sandboxed` and
  `Capabilities`).
- The source code of the generator module.

When any of these inputs change, the engine schedules regeneration. This
scheduled regeneration is performed by calling `OnGenerate` and applying its
results once it returns. In most cases, generation happens within the same
frame, but can be deferred to maintain performance.

## Properties

### ProceduralModel.GenerationError

Stores errors that the generator module might encounter during generation.

If the generator module encounters an error during generation, the
contents of the `ProceduralModel` are replaced with an error state
placeholder. The error is stored in the `GenerationError` property to give
you visibility into why the generation failed.

- **Type:** `string`
- **Tags:** ReadOnly, NotReplicated
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":false,"can_save":true}`
- **capabilities:** Basic

### ProceduralModel.Generator

A reference to a [`Class.ModuleScript`](ModuleScript.md) that contains code which defines how
the `ProceduralModel` generates its contents in response to parameter
changes.

A reference to a [`Class.ModuleScript`](ModuleScript.md) containing code that defines how the
`ProceduralModel` generates its contents in response to parameter changes.

Setting `Generator` triggers generation using the new generator module.
The `Attributes` table exported by the module is automatically applied as
default attribute values on the `ProceduralModel`.

Clearing `Generator` preserves the current contents of the
`ProceduralModel`, and prevents further generation until a new generator
is assigned.

Guidelines for writing the generator module's `OnGenerate` function:

- Only write results into the provided `targetContainer`. `OnGenerate`
  should not modify the [`Class.DataModel`](DataModel.md) directly; writes elsewhere may
  not interact correctly with engine systems.
- `OnGenerate` is allowed to yield and call yielding methods (for example,
  [`Class.GeometryService`](GeometryService.md) CSG APIs). Generation is considered complete
  whenever `OnGenerate` returns.
- Calling `parameters:Pause()` inside long-running loops lets the engine
  break up work. It only yields when needed to avoid dropping frames, so
  calls are low-cost when the frame budget is not exceeded.

- **Type:** `ModuleScript`
- **Code samples:** ProceduralModel-Generator-Default, ProceduralModel-Generator-Ladder
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Behavior
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### ProceduralModel.Size

Defines the bounding volume used for generation.

The `Size` of a `ProceduralModel` defines the bounding volume used for
generation.

In a standard model, size is a derived output value based on its contents
and can be queried using [`GetBoundingBox()`](Model.md).
A procedural model inverts this relationship: `Size` is an **input** that
determines how generation occurs, and is explicitly set as a property.

The `Size` property represents the **physical** dimensions of the
`ProceduralModel` and is affected by [`ScaleTo`](Model.md). The
`OnGenerate` function in a generator module doesn't need to account for
position or scaling: it produces a result of the specified `Size` around
the origin at a scale of 1, and the procedural model system automatically
uses [`PivotTo()`](PVInstance.md) and
[`ScaleTo()`](Model.md) to place and scale the output in the
`ProceduralModel`.

- **Type:** `Vector3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Transform
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

## Methods

### ProceduralModel:ForceGeneration

Immediately runs any pending generation instead of waiting for the
scheduled regeneration.

Generation is normally scheduled soon after a parameter changes so work
can be deferred for performance. `ForceGeneration()` instead runs any
pending generation synchronously and returns whether the
[`Class.ProceduralModel`](ProceduralModel.md) is up to date.

If nothing is pending, returns `true` without regenerating. Otherwise runs
the generator to completion under a hard timeout, then returns `true` only
if the model is no longer waiting to regenerate and produced no
[`GenerationError`](ProceduralModel.md). On failure or
timeout, returns `false` and re-queues normal scheduled generation. Unlike
scheduled generation, a forced generation doesn't yield to preserve the
frame budget, so `parameters:Pause()` inside the generator returns without
pausing.

Throws if called from within a generator's `OnGenerate` function.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `boolean` — Whether the `ProceduralModel` is up to date after the call: `true` if generation completed successfully or nothing needed to be regenerated, `false` otherwise.

### ProceduralModel:WaitForGenerationAsync

Waits for generation to complete after making parameter changes.

Generation is scheduled to run as soon as possible after a parameter
changes, but not immediately. Use `WaitForGenerationAsync()` to wait for
generation to complete before parameters are changed.

This method errors if called on a [`Class.ProceduralModel`](ProceduralModel.md) that is not in
the [`Class.DataModel`](DataModel.md) because generation isn't performed for instances
without a parent.

This method returns `false` if the [`Class.ProceduralModel`](ProceduralModel.md) is removed from
the [`Class.DataModel`](DataModel.md) while generation is in progress, since this cancels
the operation.

- **Tags:** Yields
- **Code samples:** ProceduralModel-WaitForGenerationAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `boolean` — Was the generation successful?
