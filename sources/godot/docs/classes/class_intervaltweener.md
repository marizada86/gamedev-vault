---
title: "IntervalTweener"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_intervaltweener.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_intervaltweener.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_intervaltweener.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 793ffb903dd832b50ba6f8e7a0b429712cc948992e29fee3574383f3878fcfbc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# IntervalTweener

**Inherits:** [Tweener](class_tweener.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Creates an idle interval in a [Tween](class_tween.md) animation.

## Description

**IntervalTweener** is used to make delays in a tweening sequence. See [Tween.tween_interval()](class_tween.md) for more usage information.

**Note:** [Tween.tween_interval()](class_tween.md) is the only correct way to create **IntervalTweener**. Any **IntervalTweener** created manually will not function correctly.
