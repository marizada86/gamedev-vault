---
title: "CCDIK3D"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_ccdik3d.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_ccdik3d.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_ccdik3d.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e10c6a0eb0e4702f5bb1da2d2a8a23ce85bb52d103c8c69a15f2c9e863c1032
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# CCDIK3D

**Inherits:** [IterateIK3D](class_iterateik3d.md) **<** [ChainIK3D](class_chainik3d.md) **<** [IKModifier3D](class_ikmodifier3d.md) **<** [SkeletonModifier3D](class_skeletonmodifier3d.md) **<** [Node3D](class_node3d.md) **<** [Node](class_node.md) **<** [Object](class_object.md)

Rotation based cyclic coordinate descent inverse kinematics solver.

## Description

**CCDIK3D** is rotation based IK, enabling fast and effective tracking even with large joint rotations. It's especially suitable for chains with limitations, providing smoother and more stable target tracking compared to [FABRIK3D](class_fabrik3d.md).

The resulting twist around the forward vector will always be kept from the previous pose.

**Note:** When the target is close to the root, it can cause unnatural movement, including joint flips and oscillations.
