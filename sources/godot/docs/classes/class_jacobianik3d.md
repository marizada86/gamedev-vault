---
title: "JacobianIK3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_jacobianik3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_jacobianik3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_jacobianik3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 383d3cd89147d6e7c247347f3066d7fcb4dc28ee34a6a390626f29a14da137c4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JacobianIK3D

**Inherits:** [IterateIK3D](class_iterateik3d.md) **<** [ChainIK3D](class_chainik3d.md) **<** [IKModifier3D](class_ikmodifier3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Jacobian transpose based inverse kinematics solver.

## Description

**JacobianIK3D** calculates rotations for all joints simultaneously, producing natural and smooth movement. It is particularly suited for biological animations.

The resulting twist around the forward vector will always be kept from the previous pose.

**Note:** It converges more slowly than other IK solvers, leading to gentler and less immediate tracking of targets.
