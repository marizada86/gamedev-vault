---
title: "UserService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/UserService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/UserService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/UserService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ca00a13b14166154b9aaf7e53ae9b38c129f5b77f9e30f18d1d79459034d4342
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# UserService

A service that handles queries regarding users on the Roblox platform.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service

## Description

A service that handles queries regarding users on the Roblox platform.

## Methods

### UserService:GetUserInfosByUserIdsAsync

Returns an array of user information including user name and display name.

This function lets you request information about users outside of the
current [`Class.DataModel`](DataModel.md) in bulk. The input and output values are both
arrays.

- The order of the user info objects in the return value's array may not
  match the order of the [`UserIds`](Player.md) sent in the input
  parameter's array. Use the `Id` field of the user info object to
  identify your input array with the output array.
- It's possible to receive fewer user info objects than requested if one
  or more of the [`UserIds`](Player.md) in the request array are
  invalid, such as negative numbers or user IDs that don't have accounts
  associated with them. It's possible to receive a response with zero
  results if all [`UserIds`](Player.md) are invalid.
- If a Roblox user does not have a [`DisplayName`](Player.md)
  associated with their account, this function will instead return the
  same string as the user's username in their info object's `DisplayName`
  field. While a user's [`UserId`](Player.md) will never change,
  they may change their username or display name, so the same input
  [`UserIds`](Player.md) may return a different string for these
  fields from one day to another.
- Since
  [`GetUserInfosByUserIdsAsync()`](UserService.md)
  makes an external web request, it will yield and may fail if the backend
  service is experiencing interruptions. Ensure you can handle downtime
  appropriately by wrapping this method with a
  [`Global.LuaGlobals.pcall()`](../globals/LuaGlobals.md).
- Results are limited to 250 per minute, so if you receive an HTTP 429
  error, try again later, ideally after reducing the number of
  [`UserIds`](Player.md) in your input array, reducing the number
  of method calls, or both.

The signature of a singular user info object is:

<table>
<thead>
<tr>
  <th>Key</th>
  <th>Type</th>
  <th>Description</th>
</tr>
</thead>
<tbody>
<tr>
  <td><code>Id</code></td>
  <td>number</td>
  <td>The
  <code>Class.Player.UserId|UserId</code> associated with the user.</td>
</tr>
<tr>
  <td><code>Username</code></td>
  <td>string</td>
  <td>The username associated with the user.</td>
</tr>
<tr>
  <td><code>DisplayName</code></td>
  <td>string</td>
  <td>The
  <code>Class.Player.DisplayName|DisplayName</code> associated with the
  user.</td>
</tr>
<tr>
  <td><code>HasVerifiedBadge</code></td>
  <td>boolean</td>
  <td>The
  <code>Class.Player.HasVerifiedBadge|HasVerifiedBadge</code> value
  associated with the user.</td>
</tr>
</tbody>
</table>

- **Tags:** Yields
- **Code samples:** userservice-getuserinfosbyuseridsasync-example
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `userIds` (`Array`) — An array of [`UserIds`](Player.md) requested.

**Returns**

- `Array` — An array of dictionary objects that contain user information.

### UserService:GetUserFromGlobalUserIdAsync

Returns a [`Datatype.User`](../datatypes/User.md) for the given global user ID within the current
experience.

Resolves a global user ID to a [`Datatype.User`](../datatypes/User.md) for the current experience
domain. Use this when you have a legacy global user ID (for example, one
previously saved in a data store) and need the corresponding
[`Datatype.User`](../datatypes/User.md) value.

This is a server-only yielding call.

- **Tags:** Yields
- **Code samples:** UserService-GetUserFromGlobalUserIdAsync
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `userId` (`int64`) — The global user ID to resolve.

**Returns**

- `User` — User: The [`Datatype.User`](../datatypes/User.md) representing the resolved domain-scoped identity.
