---
title: "Enum"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Enum.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Enum.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Enum
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a21e7b3b630e3d1781715d671fd8ece3911d69d693735b78dbc3aa4f1d259371
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Enum

A data type that represents an individual enum.

- **Kind:** datatype

## Description

The [`Datatype.Enum`](Enum.md) data type represents an individual enum in Roblox. An
individual enum can be indexed through the [`Datatype.Enums`](Enums.md) type, via the name
of the enum itself.

## Methods

### Enum:GetEnumItems

Returns an array of all [`Datatype.EnumItem`](EnumItem.md) options available for this
enum.

Returns an array of all the [`Datatype.EnumItem`](EnumItem.md) options available for this
enum.

**Returns**

- `Array` — An array of all [`Datatype.EnumItem`](EnumItem.md) values belonging to this enum.

### Enum:FromName

Converts an enum name to an [`Datatype.Enum`](Enum.md).

Returns either the converted [`Datatype.Enum`](Enum.md) or `nil`.

**Parameters**

- `name` (`string`) — The name of the EnumItem to look up in this enum.

**Returns**

- `Enum | nil` — The [`Datatype.EnumItem`](EnumItem.md) whose Name matches the given string, or nil if no match exists.

### Enum:FromValue

Converts an enum value to an [`Datatype.Enum`](Enum.md).

Returns either the converted [`Datatype.Enum`](Enum.md) or `nil`.

**Parameters**

- `value` (`number`) — The integer value of the EnumItem to look up in this enum.

**Returns**

- `Enum | nil` — The [`Datatype.EnumItem`](EnumItem.md) whose integer value matches the given number, or nil if no match exists.
