---
title: "XR on visionOS"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/xr/visionos_intro.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/xr/visionos_intro.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/xr/visionos_intro.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 072f3da7b1163d07c0d3b52ea4417a168b7ad242f1677fab12a446f22169ab59
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# XR on visionOS

To use the XR mode on visionOS, start by [setting up XR](setting_up_xr.md):

-  enable **XR shaders**.
-  add an [XROrigin3D](../../classes/class_xrorigin3d.md).
-  add an [XRCamera3D](../../classes/class_xrcamera3d.md).

You can initialize the visionOS XR interface similarly to any
other [XRInterface](../../classes/class_xrinterface.md). In your viewport, enable `use_xr`,
enable `use_hdr_2d`, and set `vrs_mode` to `Viewport.VRS_XR`.

```gdscript
func _ready() -> void:
    var interface = XRServer.find_interface("visionOS")
    if interface and interface.initialize():
        var viewport: Viewport = get_viewport()
        viewport.use_hdr_2d = true
        viewport.vrs_mode = Viewport.VRS_XR
        viewport.use_xr = true
```

## Hand and controller tracking

You can enable hand and controller tracking in the project settings.
visionOS will show a prompt asking for authorization when the game is launched. You
can customize the prompt's message, in the export settings, to explain why your game needs hand
or controller tracking.

The Godot nodes to use controller and hand tracking are the same as the other XRInterfaces:
[XRController3D](../../classes/class_xrcontroller3d.md), [XRHandTracker](../../classes/class_xrhandtracker.md),
and [XRHandModifier3D](../../classes/class_xrhandmodifier3d.md).

## Transparent background

When using **Mixed** immersion, the game is displayed as alpha-premultiplied on top of your physical
surroundings. To get a fully transparent background, use a black background color with an alpha of 0.
Any color other than black will render as additive on top of passthrough, even if alpha is 0.

*[image not included]*

Here are examples of different background modes:

| Background Color | Result |
| --- | --- |
| Color(0, 0, 0, 0) | Passthrough |
| Color(0, 0, 0, 1) | Opaque Black |
| Color(0, 0, 0, 0.9) | Dimmed Passthrough |
| Color(0.5, 0.25, 0, 0.5) | Orange semi-transparent |
| Color(1.0, 0.5, 0, 0) | Orange additive |

If you are using a colored background (either a flat color or a custom sky), make sure
to [write to the depth buffer](visionos_intro.md).

## Mobile renderer

The immersive mode on visionOS only supports the Mobile renderer. The game will
fall back to the Mobile renderer, even if your project is configured to use Forward+.

However, you might want to increase the [quality of shadows](../3d/lights_and_shadows.md)
in the **Project Settings** since Godot's default quality for shadows is lower on mobile.

## Depth Re-projection

visionOS uses the depth buffer of your rendered scene to re-project frames
when the game doesn't render at the display's refresh rate. Be mindful of this when
rendering transparent objects: write to the depth buffer for opaque parts that
should be re-projected but do not write to the depth buffer for transparent or invisible objects
that are less opaque than their background.

For transparent objects on top of the passthrough background (such as particles or
[glow](../3d/environment_and_post_processing.md)), make sure that at least one layer is
writing depth, to avoid having [the content be discarded](visionos_intro.md).

# Troubleshooting

## Block-shaped artifacts around edges

*[image not included]*

If you see block-shaped artifacts around the edges, this is because Godot's sky shader
does not write to depth and visionOS only displays content that has written depth.

Fix this by doing one of the following:

1. Make the sky black if you want a transparent background.
2. Add a full-screen quad that writes depth to the background, if you want to render a virtual sky
   (opaque or semi-transparent).

To write depth to the sky, add a [MeshInstance3D](../../classes/class_meshinstance3d.md) with the
following shader:

```glsl

shader_type spatial;
render_mode unshaded, fog_disabled, depth_draw_always, blend_add;

// visionOS interprets a depth of 0 as having no content.
#define DEPTH_BIAS 0.00000001

// between 0 (transparent background) and 1 (opaque background).
uniform float alpha: hint_range(0, 1) = 1.0;

void vertex() {
    POSITION = vec4(VERTEX.xy, DEPTH_BIAS, 1.0);
}

void fragment() {
    ALBEDO = vec3(0);
    ALPHA = alpha;
}
```

And the following geometry:

| \|depth_geometry\| | \|depth_material\| |
| --- | --- |

This object does the following:

-  renders in `[-1.0; 1.0]` in screen space.
-  writes depth to `0.00000001` and alpha to `1.0` (or another alpha if you want semi-transparency).
-  renders as the first transparent object.
-  never gets culled.

This is similar to doing [post-processing](../shaders/advanced_postprocessing.md) in Godot, but is
just writing depth and alpha.

## Camera near plane

visionOS (and more specifically [CompositorServices](https://developer.apple.com/documentation/compositorservices))
requires the near plane of the [XRCamera3D](../../classes/class_xrcamera3d.md) to be at least 0.1 meters.

If you use a value below 0.1, the scene won't render. To solve this:

- increase the near value of you *XRCamera3D* to be `0.1` or greater.
- take into account the *world_scale* (including floating-point precision errors): `znear = 0.1 * world_scale + margin`.
- make sure that the *XRCamera3D* is the current camera, because Godot derives the near/far planes
  from the camera on your viewport, which might not be the *XRCamera3D*. You can check the current
  camera with `get_viewport().get_camera_3d()`.

## Crash after freezing for 2 seconds

On visionOS, the OS kills CompositorServices apps if they hang for more than 2 seconds (except on
the first frame).

Godot does not currently support loading shaders in the background without freezing the render
thread; you can fix this error by loading all your shaders upfront in the first scene of
your Godot game.

> **Attention**
> The 2 seconds timeout does not apply when the app is attached to Xcode. So make sure
> to test your game without launching from Xcode, before sharing it with more people, especially
> if it has long loading times.
