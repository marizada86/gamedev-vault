---
title: "Content"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Content.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Content.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Content
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ac4e6ad785f0f463acee51a72189ed7e295d23c38ddfa139e94fcee731be8b8f
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Content

Represents a reference to asset content stored externally or as an object
within the place.

- **Kind:** datatype
- **constants:** `[{"name":"Content.none","type":"Content","summary":"An empty `Content` value with [`Datatype.Content.SourceType`](Content.md) of\n[`None`](../enums/ContentSourceType.md).\n","description":"An empty `Content` value with [`Datatype.Content.SourceType`](Content.md) of\n[`None`](../enums/ContentSourceType.md).\n","code_samples":[],"tags":[],"deprecation_message":""}]`

## Description

The `Content` data type represents a reference to asset content stored
externally or as an object within the place, wrapping a single value of one of
the supported [`Enum.ContentSourceType`](../enums/ContentSourceType.md) values.

###### Warning

Replication is not yet supported for [`Object`](Content.md) values.
When an [`Class.Instance`](../classes/Instance.md) with a [`Datatype.Content`](Content.md) property containing a
[`Object`](Content.md) value is replicated, an unusable placeholder
[`Class.Object`](../classes/Object.md) of the same type will be used instead of the [`Class.Object`](../classes/Object.md)
itself, and any attempt to read or write the contents of that placeholder
object will throw. These placeholder objects will render as a cyan and magenta
checkerboard pattern.

This will be replaced with standard replication behavior in the future. For
now, do not use [`Class.EditableImage`](../classes/EditableImage.md) or [`Class.EditableMesh`](../classes/EditableMesh.md) as
[`Datatype.Content`](Content.md) on the server on an [`Class.Instance`](../classes/Instance.md) that can replicate to
clients.

## Constructors

### Content.fromUri

Returns a new `Content` with an
[asset URI](../../../projects/assets/index.md#asset-uris) `string` value
referencing content external to the place.

Returns a new `Content` with an
[asset URI](../../../projects/assets/index.md#asset-uris) `string` value
referencing content external to the place.

[`Datatype.Content.SourceType`](Content.md) will be [`Uri`](../enums/ContentSourceType.md), and
[`Datatype.Content.Uri`](Content.md) will contain a non‑`nil` `string` value.

If `uri` is empty, [`Datatype.Content.none`](Content.md) will be returned instead.

**Parameters**

- `uri` (`string`) — The [asset URI](../../../projects/assets/index.md#asset-uris) string.

### Content.fromAssetId

Returns a new `Content` from a numeric asset ID.

Returns a new `Content` from a numeric asset ID. This is a convenience
constructor equivalent to calling
`Content.fromUri("rbxassetid://" .. tostring(assetId))`.

[`Datatype.Content.SourceType`](Content.md) will be [`Uri`](../enums/ContentSourceType.md), and
[`Datatype.Content.Uri`](Content.md) will contain the formatted `rbxassetid://` URI
string.

If `assetId` is `0`, [`Datatype.Content.none`](Content.md) will be returned instead.

Throws if `assetId` is non‑finite, for example [`Library.math.huge()`](../libraries/math.md) or
`0/0`.

**Parameters**

- `assetId` (`number`) — The numeric asset ID.

### Content.fromObject

Returns a new `Content` with a strong reference to an [`Class.Object`](../classes/Object.md).

Returns a new `Content` with a strong reference to an [`Class.Object`](../classes/Object.md).

[`Datatype.Content.SourceType`](Content.md) will be [`Object`](../enums/ContentSourceType.md), and
[`Datatype.Content.Object`](Content.md) will contain a non‑`nil` [`Class.Object`](../classes/Object.md)
reference.

[`Datatype.Content.Object`](Content.md) references are **strong** references that hold
**shared ownership** of the [`Class.Object`](../classes/Object.md). Any [`Datatype.Content.Object`](Content.md)
reference will extend the lifetime of that [`Class.Object`](../classes/Object.md) and prevent it
from being garbage collected.

Throws if `object` is `nil`.

**Parameters**

- `object` (`Object`) — The [`Class.Object`](../classes/Object.md) to reference.

## Properties

### Content.SourceType

The source type of the contained value.

The source type of the contained value. Indicates which property contains
a non‑`nil` value.

- **Type:** [`Enum.ContentSourceType`](../enums/ContentSourceType.md)

### Content.Uri

A URI `string` if [`Datatype.Content.SourceType`](Content.md) is
[`Uri`](../enums/ContentSourceType.md), otherwise `nil`.

A URI `string` if [`Datatype.Content.SourceType`](Content.md) is
[`Uri`](../enums/ContentSourceType.md), otherwise `nil`.

- **Type:** `string?`

### Content.Object

A reference to a non-`nil` [`Class.Object`](../classes/Object.md) if [`Datatype.Content.SourceType`](Content.md)
is [`Object`](../enums/ContentSourceType.md), otherwise `nil`.

A reference to a non-`nil` [`Class.Object`](../classes/Object.md) if [`Datatype.Content.SourceType`](Content.md)
is [`Object`](../enums/ContentSourceType.md), otherwise `nil`.

- **Type:** `Object?`
