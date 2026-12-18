---
title: "JointsService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/JointsService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/JointsService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/JointsService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cecdb6a718bf074737bdc13d8a62a9828aca9f19f5fc5e08528a8f912e23ddd1
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# JointsService

A service that stores joints created by surface connections.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, Deprecated
- **Deprecated:** This service has been deprecated in favor of
[constraints](../../../physics/mechanical-constraints.md) which should be used
for surface connections instead

## Description

The JointsService is a service that stores joints created by surface
connections. It also has API available for visualizing surface to surface
contact, and joining surfaces together.

## Methods

### JointsService:ClearJoinAfterMoveJoints

Will remove any 'create joints' that were made visible via the
[`Class.JointsService:ShowPermissibleJoints()`](JointsService.md) method.

Will remove any 'create joints' that were made visible via the
[`Class.JointsService:ShowPermissibleJoints()`](JointsService.md) method.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `()`

### JointsService:CreateJoinAfterMoveJoints

Updates all visible joints for the parts assigned by the
[`Class.JointsService:SetJoinAfterMoveTarget()`](JointsService.md) and
[`Class.JointsService:SetJoinAfterMoveInstance()`](JointsService.md) methods.

Updates all visible joints for the parts assigned by the
[`Class.JointsService:SetJoinAfterMoveTarget()`](JointsService.md) and
[`Class.JointsService:SetJoinAfterMoveInstance()`](JointsService.md) methods.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `()`

### JointsService:SetJoinAfterMoveInstance

Sets the PVInstance that will be connected with the target PVInstance
specified by [`Class.JointsService:SetJoinAfterMoveTarget()`](JointsService.md).

Sets the PVInstance that will be connected with the target PVInstance
specified by [`Class.JointsService:SetJoinAfterMoveTarget()`](JointsService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `joinInstance` (`Instance`) — The [`Class.PVInstance`](PVInstance.md) to be joined to the target set by [`Class.JointsService:SetJoinAfterMoveTarget()`](JointsService.md).

**Returns**

- `()`

### JointsService:SetJoinAfterMoveTarget

Sets the PVInstance that will be connected with the PVInstance specified
by [`Class.JointsService:SetJoinAfterMoveInstance()`](JointsService.md).

Sets the PVInstance that will be connected with the PVInstance specified
by [`Class.JointsService:SetJoinAfterMoveInstance()`](JointsService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Parameters**

- `joinTarget` (`Instance`) — The [`Class.PVInstance`](PVInstance.md) to serve as the connection target for the instance set by [`Class.JointsService:SetJoinAfterMoveInstance()`](JointsService.md).

**Returns**

- `()`

### JointsService:ShowPermissibleJoints

When used it will visibly display a potential surface connection between
the two [`Class.BasePart`](BasePart.md), which were set with
[`Class.JointsService:SetJoinAfterMoveTarget()`](JointsService.md) and
[`Class.JointsService:SetJoinAfterMoveInstance()`](JointsService.md).

When used it will visibly display a potential surface connection between
the two [`Class.BasePart`](BasePart.md), which were set with
[`Class.JointsService:SetJoinAfterMoveTarget()`](JointsService.md) and
[`Class.JointsService:SetJoinAfterMoveInstance()`](JointsService.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Physics

**Returns**

- `()`
