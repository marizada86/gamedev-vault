---
title: "User"
tags:
  - roblox
  - roblox/api/datatype
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/datatypes/User.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/datatypes/User.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/datatypes/User
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 35233b7c1bdf175e21ace4fc69329ae6a104952d4168f2c45564fd9bfb7fc42d
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# User

Represents a user's domain-scoped identity within a specific domain.

- **Kind:** datatype
- **Code samples:** User-Overview

## Description

The **User** data type represents a user's scoped identity within a specific
domain, such as an experience or OAuth application. It encapsulates a domain
user ID alongside the domain metadata that uniquely identifies that user
within that domain.

Unlike a numeric user ID alone, a [`Datatype.User`](User.md) value carries its domain
context, making it unambiguous across experiences and apps. It is the standard
identifier for referencing users in new experience code and is available from
[`Class.Player.User`](../classes/Player.md).

###### Domain User IDs

User IDs on Roblox are **domain-scoped**: a single account has a unique domain
user ID for each experience or app it interacts with. This ensures that user
activity in one experience cannot be correlated with activity in another by a
third party using the user ID alone.

A domain user ID is an integer that is unique within a given domain
(identified by [`Enum.DomainType`](../enums/DomainType.md) and domain ID). Domain user IDs are
guaranteed not to collide with existing global user IDs.

###### Serialization

[`Datatype.User`](User.md) supports round-trip string serialization via
[`ToString()`](User.md) and
[`fromString()`](User.md). A [`Datatype.User`](User.md) serialized with
`ToString()` and deserialized with `fromString()` produces an identical value.
The encoded string is stable, URL-safe, and compact. Use it when persisting or
transmitting user identity across systems.

###### Users vs. Players

A [`Datatype.User`](User.md) represents persistent identity, not live server presence. It
can reference any account in the domain, whether or not that user is currently
connected. Use [`Class.Player`](../classes/Player.md) when you need the in-server instance.

## Constructors

### User.fromId

Creates a [`Datatype.User`](User.md) from a domain user ID within the current
experience.

Creates a new [`Datatype.User`](User.md) from the given domain user ID, using the
current experience as the domain. The ID must be a valid domain user ID
(above the global user ID range).

- **Code samples:** User-fromId

**Parameters**

- `domainUserId` (`int64`) — The domain-scoped user ID to construct the User from. Must be above the global user ID range.

### User.fromString

Creates a [`Datatype.User`](User.md) from its serialized string form.

Deserializes a [`Datatype.User`](User.md) from a string previously produced by
[`ToString()`](User.md).

- **Code samples:** User-fromString

**Parameters**

- `userString` (`string`) — A string previously produced by [`ToString()`](User.md).

## Properties

### User.Id

The domain user ID, unique within this domain.

The domain user ID for this user within the associated domain. This is an
integer that uniquely identifies the user within the specific domain type
and domain ID combination.

- **Type:** `int64`

### User.DomainType

The type of domain that this domain user ID belongs to.

The [`Enum.DomainType`](../enums/DomainType.md) that identifies the kind of domain this domain user
ID belongs to. Currently supported values are [`Enum.DomainType.Experience`](../enums/DomainType.md)
and [`Enum.DomainType.OAuth`](../enums/DomainType.md).

- **Type:** `DomainType`

### User.DomainId

The identifier of the specific domain instance.

The identifier of the specific domain instance that this user ID is scoped
to. For [`Enum.DomainType.Experience`](../enums/DomainType.md), this is the universe ID. For
[`Enum.DomainType.Group`](../enums/DomainType.md), this is the group ID. For
[`Enum.DomainType.OAuth`](../enums/DomainType.md), this is the application ID.

- **Type:** `int64`

## Methods

### User:ToString

Serializes this [`Datatype.User`](User.md) into a stable string representation.

Serializes this [`Datatype.User`](User.md) into a string that encodes the domain
type, domain ID, and domain user ID. The result is stable, URL-safe, and
compact. Use this when storing or transmitting user identity.

The string can be converted back to a [`Datatype.User`](User.md) via
[`fromString()`](User.md).

- **Code samples:** User-ToString

**Returns**

- `string` — A stable, URL-safe encoded string representing the domain type, domain ID, and domain user ID that can be deserialized back with [`fromString()`](User.md).
