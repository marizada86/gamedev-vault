---
title: "Texture blit shaders"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/shaders/shader_reference/texture_blit_shader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/shaders/shader_reference/texture_blit_shader.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/shaders/shader_reference/texture_blit_shader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 84874922221d992c545b57dd078f3e6d3986350757e243de8e06c4d8fc1065e4
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Texture blit shaders

Texture blit shaders are used to define the behavior of blit calls on a
[DrawableTexture2D](../../rendering/drawable_textures.md).

Texture blit shaders only have one processing function, the `blit()` function,
which runs for every pixel of the source texture inside the rect given to
`blit_rect()`.

> **See also**
> See [Using DrawableTextures](../../rendering/drawable_textures.md) for more information on how to use texture
> blit shaders as part of a DrawableTexture.

## Render modes

| Render mode | Description |
| --- | --- |
| **blend_disabled** | Disable blending, values (including alpha) are written as-is. Default. |
| **blend_mix** | Mix blend mode (alpha is transparency). |
| **blend_add** | Additive blend mode. |
| **blend_sub** | Subtractive blend mode. |
| **blend_mul** | Multiplicative blend mode. |

> **Note**
> There is no premultiplied alpha blend mode for Texture blit shaders.

## Built-ins

Values marked as `in` are read-only. Values marked as `out` can optionally be written to and will
not necessarily contain sensible values. Values marked as `inout` provide a sensible default
value, and can optionally be written to. Samplers cannot be written to so they are not marked.

## Global built-ins

Global built-ins are available everywhere, including in custom functions.

| Built-in | Description |
| --- | --- |
| in float **TIME** | Global time since the engine has started, in seconds. It repeats after every `3,600` seconds (which can be changed with the [rollover](../../../classes/class_projectsettings.md) setting). It's affected by [time_scale](../../../classes/class_engine.md) but not by pausing. If you need a `TIME` variable that is not affected by time scale, add your own [global shader uniform](shading_language.md) and update it each frame. |
| in float **PI** | A `PI` constant (`3.141592`). The ratio of a circle's circumference to its diameter and the number of radians in a half turn. |
| in float **TAU** | A `TAU` constant (`6.283185`). An equivalent of `PI * 2` and amount of radians in full turn. |
| in float **E** | An `E` constant (`2.718281`). Euler's number and a base of the natural logarithm. |

## Blit built-ins

### Source textures

Texture blit shaders have up to 4 source textures bound as inputs. These can be
accessed with a `sampler2D` using `hint_blit_source0`,
`hint_blit_source1`, `hint_blit_source2`, and `hint_blit_source3`.

| Built-in | Description |
| --- | --- |
| in vec4 **FRAGCOORD** | Coordinate of pixel center, in screen space. `xy` specifies position in viewport in pixels from the upper-left. |
| in vec2 **UV** | UV from the `vertex()` function. This is set to sample all of a source texture. |
| in vec4 **MODULATE** | `MODULATE` color passed in by RenderingServer API. |
| out vec4 **COLOR0** | Output color to blended with the DrawableTexture target. Initialized to `(0.0, 0.0, 0.0, 0.0)`. |
| out vec4 **COLOR1** | Output color to blended with an extra DrawableTexture target. Initialized to `(0.0, 0.0, 0.0, 0.0)`. |
| out vec4 **COLOR2** | Output color to blended with an extra DrawableTexture target. Initialized to `(0.0, 0.0, 0.0, 0.0)`. |
| out vec4 **COLOR3** | Output color to blended with an extra DrawableTexture target. Initialized to `(0.0, 0.0, 0.0, 0.0)`. |

