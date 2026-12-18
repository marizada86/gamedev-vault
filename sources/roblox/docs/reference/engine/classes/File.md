---
title: "File"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/File.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/File.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/File
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: fd17c3dbe26977586c7cb8ba627b1bcf949664c1b37836029dece0cc9bc0ed8d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# File

An asset loaded from a file on disk.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated

## Description

An object that represents an asset loaded from a file on a local disk. Files
generate a temporary asset ID in the form `rbxtemp://` which can be used in
Studio without uploading the asset, but will be destroyed when the
[`Class.File`](File.md) is destroyed or when the Studio session ends. Temporary asset IDs
are not shared across [collaborative](../../../projects/collaboration.md)
sessions.

The default [`Name`](Instance.md) of a [`Class.File`](File.md) instance will be the
filename on disk, excluding the path but including the extension.

## Properties

### File.Size

The size of the file on disk, in bytes.

The file size (in bytes) of the local file associated with this
[`Class.File`](File.md).

- **Type:** `int64`
- **Tags:** Hidden, ReadOnly, NotReplicated
- **security:** `{"read":"PluginSecurity","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** AssetRead

## Methods

### File:GetBinaryContents

Reads the contents of the [`Class.File`](File.md) as a string.

This function is used to read the contents of the [`Class.File`](File.md) as a raw
binary string. This allows the file to be uploaded to web endpoints, or to
be processed by plugins.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Returns**

- `string` — A raw binary string representation of the [`Class.File`](File.md) contents.

### File:GetTemporaryId

Gets a `rbxtemp://` asset ID for this [`Class.File`](File.md).

This function is used to retrieve a temporary asset ID associated with the
[`Class.File`](File.md). The ID can be used like `rbxassetid://`, for example it can
be assigned to the [`Image`](ImageLabel.md) property of an
[`Class.ImageLabel`](ImageLabel.md).

Throws an error if the file does not exist on disk.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** AssetRead

**Returns**

- `ContentId` — The temporary asset ID.
