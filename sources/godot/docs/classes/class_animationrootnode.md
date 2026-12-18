---
title: "AnimationRootNode"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_animationrootnode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_animationrootnode.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_animationrootnode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1881b68557a0c5ff0785b653378265614fc8196d1641b0c7e2522cc437a2944a
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AnimationRootNode

**Inherits:** [AnimationNode](class_animationnode.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [AnimationNodeAnimation](class_animationnodeanimation.md), [AnimationNodeBlendSpace1D](class_animationnodeblendspace1d.md), [AnimationNodeBlendSpace2D](class_animationnodeblendspace2d.md), [AnimationNodeBlendTree](class_animationnodeblendtree.md), [AnimationNodeStateMachine](class_animationnodestatemachine.md)

Base class for [AnimationNode](class_animationnode.md)s that hold one or multiple composite animations. Usually used for [AnimationTree.tree_root](class_animationtree.md).

## Description

**AnimationRootNode** is a base class for [AnimationNode](class_animationnode.md)s that hold a complete animation. A complete animation refers to the output of an [AnimationNodeOutput](class_animationnodeoutput.md) in an [AnimationNodeBlendTree](class_animationnodeblendtree.md) or the output of another **AnimationRootNode**. Used for [AnimationTree.tree_root](class_animationtree.md) or in other **AnimationRootNode**s.

Examples of built-in root nodes include [AnimationNodeBlendTree](class_animationnodeblendtree.md) (allows blending nodes between each other using various modes), [AnimationNodeStateMachine](class_animationnodestatemachine.md) (allows to configure blending and transitions between nodes using a state machine pattern), [AnimationNodeBlendSpace2D](class_animationnodeblendspace2d.md) (allows linear blending between **three** [AnimationNode](class_animationnode.md)s), [AnimationNodeBlendSpace1D](class_animationnodeblendspace1d.md) (allows linear blending only between **two** [AnimationNode](class_animationnode.md)s).

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.md)
