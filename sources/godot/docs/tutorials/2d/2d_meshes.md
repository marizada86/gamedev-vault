---
title: "2D meshes"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/2d/2d_meshes.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/2d/2d_meshes.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/2d/2d_meshes.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 6791ecf203faeaf6117eb2565b4bdfe72f0cbf91693d49e7d753bf71b8193881
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# 2D meshes

## Introduction

In 3D, meshes are used to display the world. In 2D, they are rare as images are used more often.
Godot's 2D engine is a pure two-dimensional engine, so it can't really display 3D meshes directly (although it can be done
via `Viewport` and `ViewportTexture`).

> **See also**
> If you are interested in displaying 3D meshes on a 2D viewport, see the [Using a SubViewport as a texture](../shaders/using_viewport_as_texture.md) tutorial.
>

2D meshes are meshes that contain two-dimensional geometry (Z can be omitted or ignored) instead of 3D.
You can experiment creating them yourself using `SurfaceTool` from code and displaying them in a `MeshInstance2D` node.

Currently, the only way to generate a 2D mesh within the editor is by either importing an OBJ file as a mesh, or converting it from a Sprite2D.

## Optimizing pixels drawn

This workflow is useful for optimizing 2D drawing in some situations. When drawing large images with transparency, Godot will draw the whole quad to the screen. The large transparent areas will still be drawn.

This can affect performance, especially on mobile devices, when drawing very large images (generally screen sized),
or layering multiple images on top of each other with large transparent areas (for example, when using `ParallaxBackground`).

Converting to a mesh will ensure that only the opaque parts will be drawn and the rest will be ignored.

## Converting Sprite2Ds to 2D meshes

You can take advantage of this optimization by converting a `Sprite2D` to a `MeshInstance2D`.
Start with an image that contains large amounts of transparency on the edges, like this tree:

*[image not included]*

Put it in a `Sprite2D` and select "Convert to MeshInstance2D" from the menu:

*[image not included]*

A dialog will appear, showing a preview of how the 2D mesh will be created:

*[image not included]*

The default values are good enough for many cases, but you can change growth and simplification according to your needs:

*[image not included]*

Finally, push the `Convert 2D Mesh` button and your Sprite2D will be replaced:

*[image not included]*
