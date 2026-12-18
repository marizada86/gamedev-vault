---
title: "IntermediateMeshGenerationResult"
tags:
  - roblox
  - roblox/api/enum
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/enums/IntermediateMeshGenerationResult.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/enums/IntermediateMeshGenerationResult.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/enums/IntermediateMeshGenerationResult
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 592a61f33a586c4bc42603be53511eac555775ec2fc01532fdcdb0073009b7e6
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IntermediateMeshGenerationResult

Indicates the type of result delivered via the intermediate-result callback
during an asynchronous mesh-generation operation.

- **Kind:** enum

## Description

`IntermediateMeshGenerationResult` is returned as the first argument to the
optional intermediate-result callback supplied to
[`GenerateMeshAsync()`](../classes/GenerationService.md). When the
backend finishes producing an intermediate version of the mesh before the
final result is ready, the callback fires with a value from this enum together
with a `generationId` string and a `contextId` string. The only current member
is [`Enum.IntermediateMeshGenerationResult.HighQualityMesh`](IntermediateMeshGenerationResult.md).

`GenerateMeshAsync` and `InternalGenerateMeshAsync` are deprecated; new code
should use
[`GenerateModelAsync()`](../classes/GenerationService.md), which
returns the generated `Model` directly to the calling coroutine and does not
use this enum.

## Items

- **HighQualityMesh** (value 0) — Signals that the intermediate mesh delivered to the callback is high-quality.
