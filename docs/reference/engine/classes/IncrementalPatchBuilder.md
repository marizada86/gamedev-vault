---
title: "IncrementalPatchBuilder"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/IncrementalPatchBuilder.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/IncrementalPatchBuilder.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/IncrementalPatchBuilder
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b5573984605d252957daef9b78dff456cb126c3a020701a19fefa55f73c67fdd
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# IncrementalPatchBuilder

Builds signed incremental patches for hot-reloading a running client from
script changes detected by a separate file watcher.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

Internal tooling service, not for creator game scripts. A separate
file-watcher system detects changes in a mapped subtree of scripts; this
service rebuilds an in-memory patch tree and serializes that tree into a
signed binary patch that can be delivered to a running client for hot-reload.

Builds are debounced so rapid successive edits coalesce into a single patch
build. When [`SerializePatch`](IncrementalPatchBuilder.md) is
`true`, the resulting patch is delivered through [`Class.AssetDeliveryProxy`](AssetDeliveryProxy.md)
and written to the configured output path.

## Properties

### IncrementalPatchBuilder.AddPathsToBundle

Whether each script in the patch is tagged with a `FilePath` attribute
recording its on-disk source path.

Defaults to `false`. When `true`, and the builder is running alongside a
`CoreScriptSyncService`, each script instance added to the patch is given
a `FilePath` attribute set to the on-disk path of the file it was synced
from. When `false`, no path attributes are written.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### IncrementalPatchBuilder.BuildDebouncePeriod

The interval, in seconds, used to debounce rebuilds so that rapid script
changes are coalesced into a single patch build.

Defaults to `0.1` (100 milliseconds). When the separate file watcher
reports a script change, the builder waits this interval before
rebuilding, and any additional changes that arrive during the window are
batched into the same build. Larger values reduce redundant rebuilds
during bursts of edits, at the cost of added latency before the patch
updates.

- **Type:** `double`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### IncrementalPatchBuilder.HighCompression

Whether the serialized patch is written with high-compression settings.

Defaults to `false`. When `true`, the builder writes the binary patch with
high-compression settings, trading additional build time for a smaller
patch.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### IncrementalPatchBuilder.SerializePatch

Whether a completed build is serialized into a signed binary patch.

Defaults to `true`. When `true`, each successful build is serialized into
a signed binary patch, delivered through [`Class.AssetDeliveryProxy`](AssetDeliveryProxy.md), and
written to the configured output path. When `false`, the builder still
produces the in-memory patch tree but skips serialization, so no patch
file is emitted.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### IncrementalPatchBuilder.UseFileLevelCompressionInsteadOfChunk

Whether per-chunk compression is skipped so that the patch is compressed
at the file level instead.

Defaults to `false`. When `true`, the builder disables the serializer's
per-chunk compression, storing the patch's chunks uncompressed so that
compression can be applied at the file level instead. This property takes
precedence over
[`ZstdCompression`](IncrementalPatchBuilder.md): when it
is `true`, the Zstandard setting has no effect.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`

### IncrementalPatchBuilder.ZstdCompression

Whether per-chunk compression of the patch uses the Zstandard algorithm.

Defaults to `false`. When `true`, the builder compresses the patch's
chunks with the Zstandard algorithm. This applies only while
[`UseFileLevelCompressionInsteadOfChunk`](IncrementalPatchBuilder.md)
is at its default of `false`, because that property takes precedence and
disables per-chunk compression entirely.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
