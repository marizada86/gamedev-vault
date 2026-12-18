---
title: "AnimationLibrary"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationlibrary.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationlibrary.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationlibrary.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 038b5807029f76d72b73446eb11331bdf3e4a9f00e2136865f9bbe4ffbdbe0a8
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationLibrary

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Container for [Animation](class_animation.md) resources.

## Description

An animation library stores a set of animations accessible through [StringName](class_stringname.md) keys, for use with [AnimationPlayer](class_animationplayer.md) nodes.

## Tutorials

- [Animation tutorial index](../tutorials/animation/index.md)

## Methods

| [Error](class_@globalscope.md) | [add_animation](class_animationlibrary.md)(name\: [StringName](class_stringname.md), animation\: [Animation](class_animation.md)) |
| --- | --- |
| [Animation](class_animation.md) | [get_animation](class_animationlibrary.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_animation_list](class_animationlibrary.md)() \|const\| |
| [int](class_int.md) | [get_animation_list_size](class_animationlibrary.md)() \|const\| |
| [bool](class_bool.md) | [has_animation](class_animationlibrary.md)(name\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [remove_animation](class_animationlibrary.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [rename_animation](class_animationlibrary.md)(name\: [StringName](class_stringname.md), newname\: [StringName](class_stringname.md)) |

----

## Signals

**animation_added**(anim_name\: [StringName](class_stringname.md)) [🔗](class_animationlibrary.md)

Emitted when an [Animation](class_animation.md) is added, under the key `anim_name`.

----

**animation_changed**(anim_name\: [StringName](class_stringname.md)) [🔗](class_animationlibrary.md)

Emitted when there's a change in one of the animations, e.g. tracks are added, moved or have changed paths. `anim_name` is the key of the animation that was changed.

See also [Resource.changed](class_resource.md), which this acts as a relay for.

----

**animation_removed**(anim_name\: [StringName](class_stringname.md)) [🔗](class_animationlibrary.md)

Emitted when an [Animation](class_animation.md) stored with the key `anim_name` is removed.

----

**animation_renamed**(old_name\: [StringName](class_stringname.md), new_name\: [StringName](class_stringname.md)) [🔗](class_animationlibrary.md)

Emitted when the key for an [Animation](class_animation.md) is changed, from `old_name` to `new_name`.

----

## Method Descriptions

[Error](class_@globalscope.md) **add_animation**(name\: [StringName](class_stringname.md), animation\: [Animation](class_animation.md)) [🔗](class_animationlibrary.md)

Adds the `animation` to the library, accessible by the key `name`.

----

[Animation](class_animation.md) **get_animation**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationlibrary.md)

Returns the [Animation](class_animation.md) with the key `name`. If the animation does not exist, `null` is returned and an error is logged.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_animation_list**() |const| [🔗](class_animationlibrary.md)

Returns the keys for the [Animation](class_animation.md)s stored in the library.

----

[int](class_int.md) **get_animation_list_size**() |const| [🔗](class_animationlibrary.md)

Returns the key count for the [Animation](class_animation.md)s stored in the library.

----

[bool](class_bool.md) **has_animation**(name\: [StringName](class_stringname.md)) |const| [🔗](class_animationlibrary.md)

Returns `true` if the library stores an [Animation](class_animation.md) with `name` as the key.

----

|void| **remove_animation**(name\: [StringName](class_stringname.md)) [🔗](class_animationlibrary.md)

Removes the [Animation](class_animation.md) with the key `name`.

----

|void| **rename_animation**(name\: [StringName](class_stringname.md), newname\: [StringName](class_stringname.md)) [🔗](class_animationlibrary.md)

Changes the key of the [Animation](class_animation.md) associated with the key `name` to `newname`.
