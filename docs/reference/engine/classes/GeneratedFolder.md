---
title: "GeneratedFolder"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/GeneratedFolder.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/GeneratedFolder.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/GeneratedFolder
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 7369cd6be9a26d3c195831f86ed9b05c28a53582d9bdb7ce70b8bcc2a053f92a
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# GeneratedFolder

A container that stores [`Class.ProceduralModel`](ProceduralModel.md) generation results.

- **Kind:** class
- **Memory category:** BaseParts
- **Inherits:** Folder

## Description

`GeneratedFolder` is a container used to represent non-source-of-truth data in
the [`Class.DataModel`](DataModel.md). These are branches that are deterministically generated
from other parts of the [`Class.DataModel`](DataModel.md) instead of containing
source-of-truth data.

`GeneratedFolder` is primarily used by [`Class.ProceduralModel`](ProceduralModel.md) to store
generation results. It can also be used by plugins or other tools to organize
generated content.

## Methods

### GeneratedFolder:SetPrimaryPart

Specifies which part within the `GeneratedFolder` should be set as the
[`PrimaryPart`](Model.md) of the [`Class.ProceduralModel`](ProceduralModel.md).

This method allows a generator module to specify which part within the
`GeneratedFolder` should be set as the
[`PrimaryPart`](Model.md) of the [`Class.ProceduralModel`](ProceduralModel.md) that
results get parented to.

Generation of results happens outside of the [`Class.DataModel`](DataModel.md) and doesn't
have direct access to the [`Class.ProceduralModel`](ProceduralModel.md) instance being
generated. As a result, the generator must use this method instead of
setting the [`PrimaryPart`](Model.md) directly.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `part` (`BasePart`) — The [`Class.BasePart`](BasePart.md) inside this `GeneratedFolder` to designate as the [`PrimaryPart`](Model.md) of the resulting [`Class.ProceduralModel`](ProceduralModel.md).

**Returns**

- `()`
