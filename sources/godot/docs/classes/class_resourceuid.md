---
title: "ResourceUID"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceuid.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceuid.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceuid.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 827bd383367a07bb4bc1ebb2f9839f4a3df049e752b244908a012a4cfbcd05e4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceUID

**Inherits:** [Object](class_object.md)

A singleton that manages the unique identifiers of all resources within a project.

## Description

Resource UIDs (Unique IDentifiers) allow the engine to keep references between resources intact, even if files are renamed or moved. They can be accessed with `uid://`.

**ResourceUID** keeps track of all registered resource UIDs in a project, generates new UIDs, and converts between their string and integer representations.

## Methods

| \|void\| | [add_id](class_resourceuid.md)(id\: [int](class_int.md), path\: [String](class_string.md)) |
| --- | --- |
| [int](class_int.md) | [create_id](class_resourceuid.md)() |
| [int](class_int.md) | [create_id_for_path](class_resourceuid.md)(path\: [String](class_string.md)) |
| [String](class_string.md) | [ensure_path](class_resourceuid.md)(path_or_uid\: [String](class_string.md)) \|static\| |
| [String](class_string.md) | [get_id_path](class_resourceuid.md)(id\: [int](class_int.md)) \|const\| |
| [bool](class_bool.md) | [has_id](class_resourceuid.md)(id\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [id_to_text](class_resourceuid.md)(id\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [path_to_uid](class_resourceuid.md)(path\: [String](class_string.md)) \|static\| |
| \|void\| | [remove_id](class_resourceuid.md)(id\: [int](class_int.md)) |
| \|void\| | [set_id](class_resourceuid.md)(id\: [int](class_int.md), path\: [String](class_string.md)) |
| [int](class_int.md) | [text_to_id](class_resourceuid.md)(text_id\: [String](class_string.md)) \|const\| |
| [String](class_string.md) | [uid_to_path](class_resourceuid.md)(uid\: [String](class_string.md)) \|static\| |

----

## Constants

**INVALID_ID** = `-1` [🔗](class_resourceuid.md)

The value to use for an invalid UID, for example if the resource could not be loaded.

Its text representation is `uid://<invalid>`.

----

## Method Descriptions

|void| **add_id**(id\: [int](class_int.md), path\: [String](class_string.md)) [🔗](class_resourceuid.md)

Adds a new UID value which is mapped to the given resource path.

Fails with an error if the UID already exists, so be sure to check [has_id()](class_resourceuid.md) beforehand, or use [set_id()](class_resourceuid.md) instead.

----

[int](class_int.md) **create_id**() [🔗](class_resourceuid.md)

Generates a random resource UID which is guaranteed to be unique within the list of currently loaded UIDs.

In order for this UID to be registered, you must call [add_id()](class_resourceuid.md) or [set_id()](class_resourceuid.md).

----

[int](class_int.md) **create_id_for_path**(path\: [String](class_string.md)) [🔗](class_resourceuid.md)

Like [create_id()](class_resourceuid.md), but the UID is seeded with the provided `path` and project name. UIDs generated for that path will be always the same within the current project.

----

[String](class_string.md) **ensure_path**(path_or_uid\: [String](class_string.md)) |static| [🔗](class_resourceuid.md)

Returns a path, converting `path_or_uid` if necessary. Fails and returns an empty string if an invalid UID is provided.

----

[String](class_string.md) **get_id_path**(id\: [int](class_int.md)) |const| [🔗](class_resourceuid.md)

Returns the path that the given UID value refers to.

Fails with an error if the UID does not exist, so be sure to check [has_id()](class_resourceuid.md) beforehand.

----

[bool](class_bool.md) **has_id**(id\: [int](class_int.md)) |const| [🔗](class_resourceuid.md)

Returns whether the given UID value is known to the cache.

----

[String](class_string.md) **id_to_text**(id\: [int](class_int.md)) |const| [🔗](class_resourceuid.md)

Converts the given UID to a `uid://` string value.

----

[String](class_string.md) **path_to_uid**(path\: [String](class_string.md)) |static| [🔗](class_resourceuid.md)

Converts the provided resource `path` to a UID. Returns the unchanged path if it has no associated UID.

----

|void| **remove_id**(id\: [int](class_int.md)) [🔗](class_resourceuid.md)

Removes a loaded UID value from the cache.

Fails with an error if the UID does not exist, so be sure to check [has_id()](class_resourceuid.md) beforehand.

----

|void| **set_id**(id\: [int](class_int.md), path\: [String](class_string.md)) [🔗](class_resourceuid.md)

Updates the resource path of an existing UID.

Fails with an error if the UID does not exist, so be sure to check [has_id()](class_resourceuid.md) beforehand, or use [add_id()](class_resourceuid.md) instead.

----

[int](class_int.md) **text_to_id**(text_id\: [String](class_string.md)) |const| [🔗](class_resourceuid.md)

Extracts the UID value from the given `uid://` string.

----

[String](class_string.md) **uid_to_path**(uid\: [String](class_string.md)) |static| [🔗](class_resourceuid.md)

Converts the provided `uid` to a path. Prints an error if the UID is invalid.
