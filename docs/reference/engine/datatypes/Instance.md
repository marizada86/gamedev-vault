---
title: "Instance"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/Instance.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/Instance.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/Instance
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: a4c200f309c439ba51b91bdf3a5bcb485a9a4d19d9eb7bc1c92b820550bdb51b
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Instance

Holds the constructor for Instances.

- **Kind:** datatype

## Description

The [`Class.Instance`](../classes/Instance.md) data type holds constructors for [`Class.Instance`](../classes/Instance.md)
objects.

## Constructors

### Instance.new

Returns an [`Class.Instance`](../classes/Instance.md) of the specified class.

Creates a new [`Class.Instance`](../classes/Instance.md) of type `className`. Abstract classes and
services cannot be created with this constructor.

Note that when the [`Parent`](../classes/Instance.md) of an object is set,
Luau listens to a variety of different property changes for replication,
rendering, and physics. For performance reasons, it's recommended to set
the instance's [`Parent`](../classes/Instance.md) property **last** when
creating new objects, instead of specifying the second argument (`parent`)
of this constructor.

```lua
local Workspace = game:GetService("Workspace")

-- Set new instance's parent last (recommended)
local part = Instance.new("Part")
part.Position = Vector3.new(0, 10, 0)
part.Parent = Workspace

-- Set new instance's parent in constructor (discouraged)
local part = Instance.new("Part", Workspace)
part.Position = Vector3.new(0, 10, 0)
```

**Parameters**

- `className` (`string`) — Class name of the new instance to create.
- `parent` (`Instance?`) — Optional object to parent the new instance to. Not recommended for performance reasons (see description above).

### Instance.fromExisting

Returns an [`Class.Instance`](../classes/Instance.md) which is a copy of an existing
[`Class.Instance`](../classes/Instance.md).

Creates a new object with the same type and property values as an existing
object. In most cases using [`Class.Instance:Clone()`](../classes/Instance.md) is more appropriate,
but this constructor is useful when implementing low‑level libraries or
systems.

There are two behavioral differences between this constructor and the
[`Class.Instance:Clone()`](../classes/Instance.md) method:

- This constructor will not copy any of the descendant
  [`Instances`](../classes/Instance.md) parented to the existing object.

- This constructor will return a new object even if the existing object
  had [`Class.Instance.Archivable`](../classes/Instance.md) set to `false`.

**Parameters**

- `existingInstance` (`Instance`) — The existing [`Class.Instance`](../classes/Instance.md) to copy property values from.
