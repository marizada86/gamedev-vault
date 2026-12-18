---
title: "Exporting for visionOS"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/export/exporting_for_visionos.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/export/exporting_for_visionos.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/export/exporting_for_visionos.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f61a7260d140e0b480c693916244d8ffa6adf9a0a5702c74b23084a4a3a149f7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Exporting for visionOS

> **See also**
> This page describes how to export a Godot project to visionOS.
> If you're looking to compile export template binaries from source instead,
> see [Compiling for visionOS](../../engine_details/development/compiling/compiling_for_visionos.md).

Exporting instructions for visionOS are very similar to [Exporting for iOS](exporting_for_ios.md).
You can refer to it for more details about the Xcode workflow.

## Requirements

-  [Xcode](https://developer.apple.com/xcode/) (from the macOS App Store).
-  An Apple account, for code-signing ([free for on-device testing](https://developer.apple.com/support/compare-memberships/)).

> **Attention**
> Projects written in C# are currently not supported on visionOS, as
> the [.NET runtime](../scripting/c_sharp/index.md) does not support visionOS.

## App Role

*[image not included]*

-  The **Window** mode (default) presents your game in a flat window, similar to an iOS app.
-  The **Immersive** mode presents your game as an XR app.

For more information about the immersive mode, see [XR on visionOS](../xr/visionos_intro.md).

## Immersion Mode

*[image not included]*

The **Mixed** immersion style displays your Godot game on top of the passthrough environment.
The **Full** and **Progressive** immersion styles display your game on top of an
opaque background and defines a 1.5-meter boundary around the player.

See Apple's [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/immersive-experiences#Immersion-styles)
for more details.
