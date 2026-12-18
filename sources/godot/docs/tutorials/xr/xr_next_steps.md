---
title: "Where to go from here"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/xr/xr_next_steps.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/xr/xr_next_steps.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/xr/xr_next_steps.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6b5da9df9335a836758ad95b58a02183470f8373b2a5ad4abfd55bc37804a956
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Where to go from here

Now that we have the basics covered there are several options to look at for your XR game dev journey:

* You can take a look at the `Advanced topics` section.
* You can look at a number of [XR demos here](https://github.com/godotengine/godot-demo-projects/tree/master/xr).
* You can find 3rd party tutorials on our [Tutorials and resources](../../community/tutorials.md) page.

## Godot OpenXR vendor plugin

The vendor plugin isn't just for [deploying to Android](deploying_to_android.md).
In the vendor plugin, we implement many OpenXR vendor extensions that unlock unique features on certain devices,
or features that are new enough that a standardized implementation is not available yet.

Together with the OpenXR working group we maintain a
[client support matrix](https://github.khronos.org/OpenXR-Inventory/extension_support.html#client_matrix) that lists
all the OpenXR extensions Godot supports and whether they require the vendor plugin.

## XR Toolkits

There are various XR toolkits available that implement more complex XR logic ready for you to use.
We have a :Ref:`small introduction to Godot XR Tools <doc_introducing_xr_tools>` that you can look at,
a toolkit developed by core contributors of Godot.

There are more toolkits available for Godot:

* [Godot XR handtracking toolkit](https://github.com/RevolNoom/godot_xr_handtracking) (GDScript)
* [Godot XR Kit](https://github.com/patrykkalinowski/godot-xr-kit) (GDScript)
* [Godot XR Tools](https://github.com/godotvr/godot-xr-tools) (GDScript)
* [NXR](https://github.com/stumpynub/NXR) (C#)
