---
title: "SubtweenTweener"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_subtweentweener.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_subtweentweener.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_subtweentweener.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 46152a9a45b7e439a91f6fbc8b565a905648a9c84955b945aa93142af3c5ed92
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# SubtweenTweener

**Inherits:** [Tweener](class_tweener.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Runs a [Tween](class_tween.md) nested within another [Tween](class_tween.md).

## Description

**SubtweenTweener** is used to execute a [Tween](class_tween.md) as one step in a sequence defined by another [Tween](class_tween.md). See [Tween.tween_subtween()](class_tween.md) for more usage information.

**Note:** [Tween.tween_subtween()](class_tween.md) is the only correct way to create **SubtweenTweener**. Any **SubtweenTweener** created manually will not function correctly.

## Methods

| [SubtweenTweener](class_subtweentweener.md) | [set_delay](class_subtweentweener.md)(delay\: [float](class_float.md)) |
| --- | --- |

----

## Method Descriptions

[SubtweenTweener](class_subtweentweener.md) **set_delay**(delay\: [float](class_float.md)) [🔗](class_subtweentweener.md)

Sets the time in seconds after which the **SubtweenTweener** will start running the subtween. By default there's no delay.
