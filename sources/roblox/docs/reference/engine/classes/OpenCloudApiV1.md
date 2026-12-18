---
title: "OpenCloudApiV1"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/OpenCloudApiV1.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/OpenCloudApiV1.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/OpenCloudApiV1
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 29f44f05191cdef6590c6c8593b848dd3906bc3178c7d751220548f9d427d9b8
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# OpenCloudApiV1

Deprecated Open Cloud API surface for in-experience cloud operations such as
user notifications.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, NotReplicated, Deprecated
- **Deprecated:** This class is deprecated and should not be used for new work. Use
[`Class.HttpService`](HttpService.md) instead and see the
[In-experience HTTP requests guide](../../../cloud-services/http-service.md).

## Description

Deprecated Open Cloud API class for in-experience cloud operations. Do not use
it for new work. Use [`Class.HttpService`](HttpService.md) with the
[In-experience HTTP requests](../../../cloud-services/http-service.md)
workflow instead.

## Methods

### OpenCloudApiV1:CreateModel

Creates and returns an `OpenCloudModel` container for a registered model
type name.

Deprecated. Creates and returns an `OpenCloudModel` container of the given
type name. The factory instantiates a model object that can hold Open
Cloud data structures (such as a user-notification payload) for use with
other [`Class.OpenCloudApiV1`](OpenCloudApiV1.md) methods.

The `name` parameter must match a registered model type (for example,
`"UserNotification"`). The returned container wraps a typed model instance
whose properties are accessible from Luau via PascalCase keys.

- **Tags:** Deprecated, CustomLuaState
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `name` (`string`) — The registered model type name (for example, `"UserNotification"`).

**Returns**

- `OpenCloudModel` — An `OpenCloudModel` container wrapping a typed model instance.

### OpenCloudApiV1:CreateUserNotificationAsync

Deprecated method that attempted to send a user notification via Open
Cloud; always errors.

Deprecated. Attempted to send a notification to the specified user via the
Open Cloud Notifications API. Always errors with
`"API CreateUserNotificationAsync is not enabled."`

The `user` parameter is the target user identifier and `userNotification`
is an `OpenCloudModel` container (created via
[`Class.OpenCloudApiV1:CreateModel()`](OpenCloudApiV1.md)) populated with notification payload
fields.

- **Tags:** Yields, Deprecated
- **Deprecated:** This method is deprecated. Do not use it for new work.
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Network

**Parameters**

- `user` (`string`) — The target user identifier.
- `userNotification` (`OpenCloudModel`) — An `OpenCloudModel` container (from [`Class.OpenCloudApiV1:CreateModel()`](OpenCloudApiV1.md)) populated with notification payload fields.

**Returns**

- `OpenCloudModel` — Unused; the call always errors.
