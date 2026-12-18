---
title: "AnimationNodeTimeSeek"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationnodetimeseek.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationnodetimeseek.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationnodetimeseek.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 83f71218e9ead884743719e03a4b9051288b00f438f7f1d656928975b0313d11
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationNodeTimeSeek

**Inherits:** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A time-seeking animation node used in [AnimationTree](class_animationtree.md).

## Description

This animation node can be used to cause a seek command to happen to any sub-children of the animation graph. Use to play an [Animation](class_animation.md) from the start or a certain playback position inside the [AnimationNodeBlendTree](class_animationnodeblendtree.md).

After setting the time and changing the animation playback, the time seek node automatically goes into sleep mode on the next process frame by setting its `seek_request` value to `-1.0`.

```gdscript
# Play child animation from the start.
animation_tree.set("parameters/TimeSeek/seek_request", 0.0)
# Alternative syntax (same result as above).
animation_tree["parameters/TimeSeek/seek_request"] = 0.0

# Play child animation from 12 second timestamp.
animation_tree.set("parameters/TimeSeek/seek_request", 12.0)
# Alternative syntax (same result as above).
animation_tree["parameters/TimeSeek/seek_request"] = 12.0
```

```csharp
// Play child animation from the start.
animationTree.Set("parameters/TimeSeek/seek_request", 0.0);

// Play child animation from 12 second timestamp.
animationTree.Set("parameters/TimeSeek/seek_request", 12.0);
```

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)

## Properties

| [bool](class_bool.md) | [explicit_elapse](class_animationnodetimeseek.md) | `true` |
| --- | --- | --- |

----

## Property Descriptions

[bool](class_bool.md) **explicit_elapse** = `true` [🔗](class_animationnodetimeseek.md)

- |void| **set_explicit_elapse**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_explicit_elapse**()

If `true`, some processes are executed to handle keys between seeks, such as calculating root motion and finding the nearest discrete key.
