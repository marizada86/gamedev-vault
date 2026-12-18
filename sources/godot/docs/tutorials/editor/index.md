---
title: "Editor introduction"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/editor/index.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/editor/index.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/editor/
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 688333d43314dba97d2260a0b36261b7c26b19c7e7ae76774fc1396af9706747
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Editor introduction

In this section, we cover the Godot editor in general, from its interface to
using it with the command line.

## Editor's interface

The following pages explain how to use the various windows, workspaces, and
docks that make up the Godot editor. We cover some specific editors' interfaces
in other sections where appropriate. For example, the [animation editor](../animation/introduction.md).

## XR editor

Godot offers a port of the editor designed to run natively on Meta Quest devices.
The port can be downloaded from the [Meta Horizon Store](https://www.meta.com/experiences/godot-game-engine/7713660705416473/),
or from the [Godot download page](https://godotengine.org/download/preview/).

## Android editor

Godot offers a native port of the editor running entirely on Android devices.
The Android port can be downloaded from the [Android Downloads page](https://godotengine.org/download/android/).
While we strive for feature parity with the Desktop version of the editor,
the Android port has a certain amount of caveats you should be aware of.

## Web editor

Godot offers an HTML5 version of the editor running entirely in your browser. No
download is required to use it, but it has a certain amount of caveats you
should be aware of.

## Advanced features

The articles below focus on advanced features useful for experienced developers,
such as calling Godot from the command line and using an external text editor
like Visual Studio Code or Emacs.

## Managing editor features

Godot allows you to remove features from the editor. This may be useful if you're
an educator trying to ease students into the editor slowly, or if you're working on
a project that's only 2D or only 3D and don't want to see what you don't need.
