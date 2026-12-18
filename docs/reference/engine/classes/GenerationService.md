---
title: "GenerationService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GenerationService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GenerationService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GenerationService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a181c5e9615947d166d18f6662f5ed4a2293a0e37b03579eb1d780849413aadb
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GenerationService

Service that allows developers to generate 3D objects from text prompts.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

`GenerationService` enables you to generate 3D objects from text prompts using
Roblox's Cube 3D foundation model. This enables the generation of objects like
environmental props in-experience, as well as fully functional models like
vehicles that drive, planes that fly, and weapons that shoot.

## Methods

### GenerationService:GenerateMeshAsync

Starts the generation of a new 3D mesh from a text prompt and returns
unique IDs used to track and retrieve the result.

Starts the generation of a new 3D mesh from a text prompt and returns
unique IDs used to track and retrieve the result. Must be called from
server scripts. You can optionally receive intermediate results, such as
the untextured mesh, by providing an `intermediateResultCallback`
function.

After the generation is complete, use
[`LoadGeneratedMeshAsync()`](GenerationService.md)
to load and display the generated mesh.

###### Error Codes

| Error                                      | Description                                                              | Recommended action                                                                   |
| ------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Rate limit exceeded                        | The maximum number of mesh generations has been exceeded for the minute. | Wait until the rate limit resets.                                                    |
| Moderation failed                          | The mesh generation was flagged for moderation.                          | Review and modify the prompt to ensure it adheres to Roblox's moderation guidelines. |
| Internal server error                      | An unexpected issue occurred on the server.                              | Retry the request later or check server status for issues.                           |
| Character limit exceeded                   | The input prompt length for this generation request exceeded the limit.  | Reduce the number of characters in the `Prompt` string of the `input` dictionary.    |
| Service overloaded                         | The service is overloaded.                                               | Retry the request later.                                                             |
| Size dimensions must all be greater than 0 | Invalid size provided.                                                   | Change the size to above `0`.                                                        |

- **Tags:** Yields
- **Deprecated:** This method is scheduled for future deprecation. Explore
[`GenerateModelAsync()`](GenerationService.md) as a
newer method.
- **Code samples:** GenerationService-ClientSideMeshGeneration, GenerationService-ServerSideMeshGeneration, GenerationService-ClientSideMeshGeneration-WithSuggestedSize, GenerationService-ServerSideMeshGeneration-WithSuggestedSize, GenerationService-StarterPlayerScripts-WithSuggestedSize
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `inputs` (`Dictionary`) — A dictionary containing the mesh generation prompts. Currently, the only supported key is the `Prompt` (string) that describes the mesh to generate.
- `player` (`Player`) — The [`Class.Player`](Player.md) requesting the generation.
- `options` (`Dictionary`) — A dictionary for additional generation options to influence the result. The optional `SuggestedSize` key ([`Datatype.Vector3`](../datatypes/Vector3.md)) represents a size guide for the generated asset, meaning `GenerationService` will attempt to create a model with a size and proportion similar to the provided [`Datatype.Vector3`](../datatypes/Vector3.md), although there is no guarantee on the final output size.
- `intermediateResultCallback` (`Function?`) — A callback function triggered with intermediate generation results. Useful for retrieving early mesh versions before textures are applied.

**Returns**

- `Tuple` — A tuple of the generation ID (a unique ID returned for each invocation of `GenerateMeshAsync()`) and context ID (not currently used).

### GenerationService:GenerateModelAsync

Enables generation of multi-mesh geometries according to provided `inputs`
and a `schema`.

Enables generation of multi-mesh geometries according to provided `inputs`
and a `schema`.

Provide creative direction through `inputs`: a `TextPrompt`, an `Image` to
condition on visually, or both. Control the output structure through
`schema`, supplying either a built-in `PredefinedSchema` or a custom
`SchemaDefinition` that names the parts to produce.

This method throws an error during the generation process for issues like
prompt rejection, generation timeouts, `schema` mismatches, or backend
service errors. It's recommended to wrap it in a
[`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) to catch such errors.

See [this guide](../../../parts/model-generation.md) for more detailed
examples including usage of a `Behaviors` module to connect functional
behaviors to generated models.

- **Tags:** Yields
- **Code samples:** GenerationService-Basic-Car5, GenerationService-Custom-Schema, GenerationService-Image-Conditioning
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `inputs` (`GenerateModelInputs`) — A table representing conditioning inputs with the following keys: - `TextPrompt` — String description of the object to generate.   Required unless an `Image` is provided; you must supply at least one   of `TextPrompt` or `Image`. - `Image` — Optional [`Datatype.Content`](../datatypes/Content.md) referencing an image asset   (for example, the result of [`Datatype.Content.fromAssetId()`](../datatypes/Content.md)) used   to visually condition the generation. Supply it together with or   instead of `TextPrompt`. - `Size` — Optional [`Datatype.Vector3`](../datatypes/Vector3.md) describing the object size to   generate. This is only approximate; scale the model extents   post‑generation if you need a specific size. - `MaxTriangles` — Optional integer describing the maximum number of   triangles that the returned model will contain. Lower values result   in more faceted and low-poly generations. - `GenerateTextures` — `true` (default) textures the resulting   generation, while `false` will not generate textures.
- `schema` (`GenerateModelSchema`) — Table representing the generation schema. Provide exactly one of the following keys: - `PredefinedSchema` — String selecting a built-in schema. Current   valid options are `Car5` for a basic vehicle chassis consisting of   five [`Models`](Model.md), or `Body1` which results in a single mesh   output. - `SchemaDefinition` — Table describing a custom multi-part structure.   It contains a `Groups` array of part-name strings (one entry per   desired part); the returned [`Class.Model`](Model.md) is organized to match the   named groups. Use this instead of `PredefinedSchema` when you need a   structure the predefined schemas don't cover.
- `options` (`Dictionary?`) — Currently not used; reserved for future customization options.

**Returns**

- `Tuple` — Tuple with the following elements: - A standard [`Class.Model`](Model.md) container instance that is compliant with   the specified `schema`. - A table containing a UUID and other metadata about the generation.

### GenerationService:GetGenerationBalanceAsync

Returns the user's generation balance as JSON text.

Returns the signed-in user's generation balance and remaining limits.

This method is ephemeral: it is temporary, only available to Roblox
Assistant in Studio edit mode while its fast flag is on, and may change or
be removed without notice.

- **Tags:** Yields
- **Code samples:** GenerationService-GenerationDetails
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration, Assistant
- **release_state:** Ephemeral

**Returns**

- `string` — A JSON string with the user's generation balance and limits.

### GenerationService:GetGenerationDetailsAsync

Returns registry details for models, optionally for a given input, as JSON
text.

Use it to look up a model's details before starting a generation with it.

This method is ephemeral: it is temporary, only available to Roblox
Assistant in Studio edit mode while its fast flag is on, and may change or
be removed without notice.

- **Tags:** Yields
- **Code samples:** GenerationService-GenerationDetails
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration, Assistant
- **release_state:** Ephemeral

**Parameters**

- `modelIds` (`Array`) — An array of 1 to 50 registry model ids.
- `input` (`Dictionary`) — An optional model-specific qualifier such as `{ mode = "preview" }`. When non-empty, `modelIds` must contain exactly one id.

**Returns**

- `string` — A JSON string with the registry's details for each model.

### GenerationService:GetGenerationModelSchemaAsync

Returns a registry model's input and output JSON schemas, as JSON text.

Use it to learn which inputs a model accepts before calling
[`StartModelGenerationAsync()`](GenerationService.md).

This method is ephemeral: it is temporary, only available to Roblox
Assistant in Studio edit mode while its fast flag is on, and may change or
be removed without notice.

- **Tags:** Yields
- **Code samples:** GenerationService-ListGenerationModels
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration, Assistant
- **release_state:** Ephemeral

**Parameters**

- `modelId` (`string`) — The registry model id.

**Returns**

- `string` — A JSON string with the model's input and output schemas.

### GenerationService:GetModelGenerationStatus

Reports a model generation job's status, by job id or idempotency key.

Only jobs started in the current Studio session are tracked. Throws if no
job matches.

`Status` is a string, not an enum. Its values are:

- `Running`: the job is still in progress.
- `Completed`: the job finished and its result can be loaded with
  `LoadModelGenerationResultAsync()`.
- `Failed`: the job failed. `Error` describes why.
- `Canceled`: the job was canceled.

This method is ephemeral: it is temporary, only available to Roblox
Assistant in Studio edit mode while its fast flag is on, and may change or
be removed without notice.

- **Code samples:** GenerationService-ModelGeneration-Job
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration, Assistant
- **release_state:** Ephemeral

**Parameters**

- `jobIdOrKey` (`string`) — The job id returned by `StartModelGenerationAsync()`, or the `IdempotencyKey` it was started with.

**Returns**

- `Dictionary` — A dictionary with `JobId`, `Status`, `ModelId` and, when known, `IdempotencyKey`, `Error` and `AssetId`. `Status` is a string that is one of `Running`, `Completed`, `Failed` or `Canceled`.

### GenerationService:ListGenerationModelsAsync

Lists the models the generation registry offers, as JSON text.

Use it to discover which models can be passed to
`StartModelGenerationAsync()`.

This method is ephemeral: it is temporary, only available to Roblox
Assistant in Studio edit mode while its fast flag is on, and may change or
be removed without notice.

- **Tags:** Yields
- **Code samples:** GenerationService-ListGenerationModels
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration, Assistant
- **release_state:** Ephemeral

**Parameters**

- `query` (`Dictionary`) — A dictionary that may contain `query`, `category`, `limit`, `cursor` and `tags`.

**Returns**

- `string` — A JSON string with the matching models and paging information.

### GenerationService:LoadGeneratedMeshAsync

Retrieves and loads a mesh generated by
[`Class.GenerationService:GenerateMeshAsync()`](GenerationService.md) using the provided
`generationId`.

Retrieves and loads a mesh generated by
[`GenerateMeshAsync()`](GenerationService.md) using
the provided `generationId`. Must be called from client scripts.

The mesh can be returned as a [`Class.MeshPart`](MeshPart.md) or [`Class.Model`](Model.md). Because
editable meshes are not replicated, the loaded mesh is not replicated to
any other clients and can only be loaded once per `generationId`.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `generationId` (`string`) — The unique ID returned by [`GenerateMeshAsync()`](GenerationService.md). Identifies the mesh to load.

**Returns**

- `MeshPart` — The generated asset, returned as a [`Class.Model`](Model.md) with a single [`Class.MeshPart`](MeshPart.md) containing an [`Class.EditableMesh`](EditableMesh.md).

### GenerationService:LoadModelGenerationResultAsync

Loads a completed model generation job's result, publishing it first when
needed.

Errors if the job has not completed or publishing fails.

This method is ephemeral: it is temporary, only available to Roblox
Assistant in Studio edit mode while its fast flag is on, and may change or
be removed without notice.

- **Tags:** Yields
- **Code samples:** GenerationService-ModelGeneration-Job
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration, Assistant
- **release_state:** Ephemeral

**Parameters**

- `jobIdOrKey` (`string`) — The job id or `IdempotencyKey` of a job whose status is `Completed`.

**Returns**

- `Instance` — The generated asset as an [`Class.Instance`](Instance.md).

### GenerationService:SegmentMeshAsync

Segments an existing [`Class.MeshPart`](MeshPart.md) into multiple named parts according
to a provided schema, returning a [`Class.Model`](Model.md) organized by the schema
groups.

Segments an existing [`Class.MeshPart`](MeshPart.md) into multiple named parts according
to a provided schema and returns a [`Class.Model`](Model.md) with the segmented parts
organized by the schema groups.

The `schema` parameter accepts the same structure as
[`GenerateModelAsync()`](GenerationService.md):
either a `PredefinedSchema` string (such as `"Car5"` for a five-part
vehicle chassis or `"Body1"` for a single-mesh output) or a
`SchemaDefinition` table with a `Groups` array of custom part names.

This method can only be called from Roblox Studio (edit mode or plugin
context). For published mesh assets, the caller must have edit permission
for the asset. Wrap calls in [`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md) to handle errors
such as permission failures or mesh export issues.

- **Tags:** Yields
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration

**Parameters**

- `meshPart` (`MeshPart`) — The [`Class.MeshPart`](MeshPart.md) to segment. Must contain mesh geometry (either an [`Class.EditableMesh`](EditableMesh.md) or a published mesh asset the caller has edit permission for).
- `schema` (`GenerateModelSchema`) — A table specifying how to segment the mesh. Provide exactly one of `PredefinedSchema` (a string such as `"Car5"` or `"Body1"`) or `SchemaDefinition` (a table with a `Groups` array of part-name strings defining the segmentation structure).
- `options` (`Dictionary?`) — Has no effect.

**Returns**

- `Tuple` — A tuple containing a [`Class.Model`](Model.md) whose children are organized according to the specified schema (each group as a child [`Class.Model`](Model.md) with a [`Class.MeshPart`](MeshPart.md) inside), and a table with a `UUID` key holding the backend job identifier.

### GenerationService:StartModelGenerationAsync

Starts a model generation job on a gateway model that can be polled and
loaded later.

Poll the job with `GetModelGenerationStatus()` and load it with
`LoadModelGenerationResultAsync()`.

This method is ephemeral: it is temporary, only available to Roblox
Assistant in Studio edit mode while its fast flag is on, and may change or
be removed without notice.

- **Tags:** Yields
- **Code samples:** GenerationService-ModelGeneration-Job
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** DynamicGeneration, Assistant
- **release_state:** Ephemeral

**Parameters**

- `request` (`Dictionary`) — A dictionary with `ModelId` and `Input`, plus optional `IdempotencyKey` and `DisplayName`.

**Returns**

- `string` — The job id. The method returns after the job is submitted, not when it finishes.
