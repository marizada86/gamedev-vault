---
title: "CallbackTweener"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_callbacktweener.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_callbacktweener.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_callbacktweener.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6e0fdc84ebb2514634d26d09e03b1ab8403897bfa765347e936d85be7719936c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CallbackTweener

**Inherits:** [Tweener](class_tweener.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Calls the specified method after optional delay.

## Description

**CallbackTweener** is used to call a method in a tweening sequence. See [Tween.tween_callback()](class_tween.md) for more usage information.

The tweener will finish automatically if the callback's target object is freed.

**Note:** [Tween.tween_callback()](class_tween.md) is the only correct way to create **CallbackTweener**. Any **CallbackTweener** created manually will not function correctly.

## Methods

| [CallbackTweener](class_callbacktweener.md) | [set_delay](class_callbacktweener.md)(delay\: [float](class_float.md)) |
| --- | --- |

----

## Method Descriptions

[CallbackTweener](class_callbacktweener.md) **set_delay**(delay\: [float](class_float.md)) [🔗](class_callbacktweener.md)

Makes the callback call delayed by given time in seconds.

**Example:** Call [Node.queue_free()](class_node.md) after 2 seconds:

```
var tween = get_tree().create_tween()
tween.tween_callback(queue_free).set_delay(2)
```
