---
title: "AnimationNodeObserver"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodeobserver.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodeobserver.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodeobserver.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 68258f54cf0185cbc6c3810ce3b8a2071b7cb07cae78a1a7ff1de6ee63a2f0cd
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeObserver

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AnimationNodeObserverBlendSpace](class_animationnodeobserverblendspace.md), [AnimationNodeObserverOneShot](class_animationnodeobserveroneshot.md), [AnimationNodeObserverTransition](class_animationnodeobservertransition.md)

Base class for observer types which relay [AnimationNode](class_animationnode.md) events for a particular [AnimationTree](class_animationtree.md) node.

## Properties

| [bool](class_bool.md) | resource_local_to_scene | `true` (overrides [Resource](class_resource.md)) |
| --- | --- | --- |
