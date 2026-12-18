---
title: "Using Viewports"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/rendering/viewports.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/rendering/viewports.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/rendering/viewports.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 566bd770b6f36c3a8fe01eea26af66e238a2498f8a3b1e0f45f101ac8e56941c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Using Viewports

## Introduction

Think of a [Viewport](../../classes/class_viewport.md) as a screen onto which the game is projected. In order
to see the game, we need to have a surface on which to draw it. That surface is
the Root Viewport.

*[image not included]*

[SubViewports](../../classes/class_subviewport.md) are a kind of Viewport that can be added to the scene so that there
are multiple surfaces to draw on. When we are drawing to a SubViewport, we call it a render target. We can access the contents
of a render target by accessing its corresponding [texture](../../classes/class_viewport.md).
By using a SubViewport as render target, we can either render multiple scenes simultaneously or we can render to
a [ViewportTexture](../../classes/class_viewporttexture.md) which is applied to an object in the scene, for example a dynamic
skybox.

[SubViewports](../../classes/class_subviewport.md) have a variety of use cases, including:

- Rendering 3D objects within a 2D game
- Rendering 2D elements in a 3D game
- Rendering dynamic textures (more flexible than
  [drawable textures](drawable_textures.md), but with greater overhead)
- Generating procedural textures at runtime
- Rendering multiple cameras in the same scene

What all these use cases have in common is that you are given the ability to
draw objects to a texture as if it were another screen and can then choose
what to do with the resulting texture.

Another kind of Viewports in Godot are [Windows](../../classes/class_window.md). They allow their content to be projected onto a window. While the Root Viewport is a Window, they are less
flexible. If you want to use the texture of a Viewport, you'll be working with [SubViewports](../../classes/class_subviewport.md) most of the time.

## Input

[Viewports](../../classes/class_viewport.md) are also responsible for delivering properly adjusted and
scaled input events to their children nodes. By default [SubViewports](../../classes/class_subviewport.md) don't
automatically receive input, unless they receive it from their direct
[SubViewportContainer](../../classes/class_subviewportcontainer.md) parent node. In this case, input can be
disabled with the [Disable Input](../../classes/class_viewport.md) property.

*[image not included]*

For more information on how Godot handles input, please read the [Input Event Tutorial](../inputs/inputevent.md).

## Listener

Godot supports 3D sound (in both 2D and 3D nodes). More on this can be
found in the [Audio Streams Tutorial](../audio/audio_streams.md). For this type of sound to be
audible, the [Viewport](../../classes/class_viewport.md) needs to be enabled as a listener (for 2D or 3D).
If you are using a [SubViewport](../../classes/class_subviewport.md) to display your [World3D](../../classes/class_world3d.md) or
[World2D](../../classes/class_world2d.md), don't forget to enable this!

## Cameras (2D & 3D)

When using a [Camera3D](../../classes/class_camera3d.md) or
[Camera2D](../../classes/class_camera2d.md), it will always display on the
closest parent [Viewport](../../classes/class_viewport.md) (going towards the root).
For example, in the following hierarchy:

*[image not included]*

By default, SubViewports use the same *world* as the root Viewport. This means
that if you have multiple cameras in the same world, they will all render the
same objects. You can adjust this behavior by using a separate
[world](viewports.md) for the SubViewport, which will
prevent it from rendering objects in the root Viewport's world (and vice versa).

In the above example, `CameraA` will display on the Root
[Viewport](../../classes/class_viewport.md) and it will draw `MeshA`. `CameraB`
will be captured by the [SubViewport](../../classes/class_subviewport.md) along with `MeshB`.
Since `MeshB` is part of the scene hierarchy, it will still be drawn to the
Root Viewport. Similarly, `MeshA` will be visible from the SubViewport as it
uses the same world as the root Viewport. If we made the SubViewport use its
own world, then `MeshA` would be hidden in the SubViewport and `MeshB`
would be hidden in the Root Viewport.

There can only be one active camera per [Viewport](../../classes/class_viewport.md), so if there is more
than one, make sure that the desired one has the [current](../../classes/class_camera3d.md) property set,
or make it the current camera by calling:

```gdscript
camera.make_current()
```

```csharp
camera.MakeCurrent();
```

By default, cameras will render all objects in their world. In 3D, cameras can use their
[cull_mask](../../classes/class_camera3d.md) property combined with the
[VisualInstance3D's](../../classes/class_visualinstance3d.md) [layer](../../classes/class_visualinstance3d.md)
property to restrict which objects are rendered.

## Scale & stretching

[SubViewports](../../classes/class_subviewport.md) have a [size](../../classes/class_subviewport.md) property, which represents the size of the SubViewport
in pixels. For SubViewports which are children of [SubViewportContainers](../../classes/class_subviewportcontainer.md),
these values are overridden, but for all others, this sets their resolution.

It is also possible to scale the 2D content and make the [SubViewport](../../classes/class_subviewport.md) resolution
different from the one specified in size, by calling:

```gdscript
sub_viewport.set_size_2d_override(Vector2i(width, height)) # Custom size for 2D.
sub_viewport.set_size_2d_override_stretch(true) # Enable stretch for custom size.
```

```csharp
subViewport.Size2DOverride = new Vector2I(width, height); // Custom size for 2D.
subViewport.Size2DOverrideStretch = true; // Enable stretch for custom size.
```

For information on scaling and stretching with the Root Viewport visit the [Multiple Resolutions Tutorial](multiple_resolutions.md)

## Worlds

For 3D, a [Viewport](../../classes/class_viewport.md) will contain a [World3D](../../classes/class_world3d.md). This
is basically the universe that links physics and rendering together.
Node3D-based nodes will register using the World3D of the closest Viewport.
By default, newly created Viewports do not contain a World3D but
use the same as their parent Viewport. The Root Viewport always contains a
World3D, which is the one objects are rendered to by default.

A [World3D](../../classes/class_world3d.md) can
be set in a [Viewport](../../classes/class_viewport.md) using the [World 3D](../../classes/class_viewport.md) property, that will separate
all children nodes of this [Viewport](../../classes/class_viewport.md) and will prevent them from interacting with the parent
Viewport's World3D. This is especially useful in scenarios where, for
example, you might want to show a separate character in 3D imposed over
the game (like in StarCraft).

As a helper for situations where you want to create [Viewports](../../classes/class_viewport.md) that
display single objects and don't want to create a [World3D](../../classes/class_world3d.md), Viewport has
the option to use its [Own World3D](../../classes/class_viewport.md). This is useful when you want to
instantiate 3D characters or objects in [World2D](../../classes/class_world2d.md).

For 2D, each [Viewport](../../classes/class_viewport.md) always contains its own [World2D](../../classes/class_world2d.md).
This suffices in most cases, but in case sharing them may be desired, it
is possible to do so by setting [world_2d](../../classes/class_viewport.md) on the Viewport through code.

For an example of how this works, see the demo projects [3D in 2D](https://github.com/godotengine/godot-demo-projects/tree/master/viewport/3d_in_2d) and [2D in 3D](https://github.com/godotengine/godot-demo-projects/tree/master/viewport/2d_in_3d) respectively.

## Capture

It is possible to query a capture of the [Viewport](../../classes/class_viewport.md) contents. For the Root
Viewport, this is effectively a screen capture. This is done with the
following code:

```gdscript
# Retrieve the captured Image using get_image().
var img = get_viewport().get_texture().get_image()
# Convert Image to ImageTexture.
var tex = ImageTexture.create_from_image(img)
# Set sprite texture.
sprite.texture = tex
```

```csharp
// Retrieve the captured Image using get_image().
var img = GetViewport().GetTexture().GetImage();
// Convert Image to ImageTexture.
var tex = ImageTexture.CreateFromImage(img);
// Set sprite texture.
sprite.Texture = tex;
```

But if you use this in `_ready()` or from the first frame of the [Viewport's](../../classes/class_viewport.md) initialization,
you will get an empty texture because there is nothing to get as texture. You can deal with
it using (for example):

```gdscript
# Wait until the frame has finished before getting the texture.
await RenderingServer.frame_post_draw
# You can get the image after this.
```

```csharp
// Wait until the frame has finished before getting the texture.
await ToSignal(RenderingServer.Singleton, RenderingServer.SignalName.FramePostDraw);
// You can get the image after this.
```

## Viewport Container

If the [SubViewport](../../classes/class_subviewport.md) is a child of a [SubViewportContainer](../../classes/class_subviewportcontainer.md), it will become active and display anything it has inside. The layout looks like this:

*[image not included]*

The [SubViewport](../../classes/class_subviewport.md) will cover the area of its parent [SubViewportContainer](../../classes/class_subviewportcontainer.md) completely
if [Stretch](../../classes/class_subviewportcontainer.md) is set to `true` in the SubViewportContainer.

> **Note**
> The size of the [SubViewportContainer](../../classes/class_subviewportcontainer.md) cannot be smaller than the size of the [SubViewport](../../classes/class_subviewport.md).

## Rendering

Due to the fact that the [Viewport](../../classes/class_viewport.md) is an entryway into another rendering surface, it exposes a few
rendering properties that can be different from the project settings. You can
choose to use a different level of [MSAA](../../classes/class_viewport.md) for each Viewport. The default behavior is `Disabled`.

If you know that the [Viewport](../../classes/class_viewport.md) is only going to be used for 2D, you can [Disable 3D](../../classes/class_viewport.md). Godot will then
restrict how the Viewport is drawn.
Disabling 3D is slightly faster and uses less memory compared to enabled 3D. It's a good idea to disable 3D if your viewport doesn't render anything in 3D.

> **Note**
> If you need to render 3D shadows in the viewport, make sure to set the viewport's [positional_shadow_atlas_size](../../classes/class_viewport.md) property to a value higher than `0`.
> Otherwise, shadows won't be rendered. By default, the equivalent project setting is set to `4096` on desktop platforms and `2048` on mobile platforms.

Godot also provides a way of customizing how everything is drawn inside [Viewports](../../classes/class_viewport.md) using [Debug Draw](../../classes/class_viewport.md).
Debug Draw allows you to specify a mode which determines how the Viewport will display things drawn
inside it. Debug Draw is `Disabled` by default. Some other options are `Unshaded`, `Overdraw`, and `Wireframe`. For a full list, refer to the [Viewport Documentation](../../classes/class_viewport.md).

-  **Debug Draw = Disabled** (default): The scene is drawn normally.

  .. image:: img/default_scene.webp

-  **Debug Draw = Unshaded**: Unshaded draws the scene without using lighting information so all the objects appear flatly colored in their albedo color.

  .. image:: img/unshaded.webp

-  **Debug Draw = Overdraw**: Overdraw draws the meshes semi-transparent with an additive blend so you can see how the meshes overlap.

  .. image:: img/overdraw.webp

-  **Debug Draw = Wireframe**: Wireframe draws the scene using only the edges of triangles in the meshes.

  .. image:: img/wireframe.webp

> **Note**
> Debug Draw modes are currently **not** supported when using the
> Compatibility rendering method. They will appear as regular draw modes.

## Render target

When rendering to a [SubViewport](../../classes/class_subviewport.md), whatever is inside will not be
visible in the scene editor. To display the contents, you have to draw the SubViewport's [ViewportTexture](../../classes/class_viewporttexture.md) somewhere.
This can be requested via code using (for example):

```gdscript
# This gives us the ViewportTexture.
var tex = viewport.get_texture()
sprite.texture = tex
```

```csharp
// This gives us the ViewportTexture.
var tex = viewport.GetTexture();
sprite.Texture = tex;
```

Or it can be assigned in the editor by selecting "New ViewportTexture"

*[image not included]*

and then selecting the [Viewport](../../classes/class_viewport.md) you want to use.

*[image not included]*

Every frame, the [Viewport's](../../classes/class_viewport.md) texture is cleared away with the default clear color (or a transparent
color if [Transparent BG](../../classes/class_viewport.md) is set to `true`). This can be changed by setting [Clear Mode](../../classes/class_subviewport.md) to `Never` or `Next Frame`.
As the name implies, Never means the texture will never be cleared, while next frame will
clear the texture on the next frame and then set itself to Never.

By default, re-rendering of the [SubViewport](../../classes/class_subviewport.md) happens when
its [ViewportTexture](../../classes/class_viewporttexture.md) has been drawn in a frame. If visible, it will be
rendered, otherwise, it will not. This behavior can be changed by setting [Update Mode](../../classes/class_subviewport.md) to `Never`, `Once`, `Always`, or `When Parent Visible`.
Never and Always will never or always re-render respectively. Once will re-render the next frame and change to Never afterwards. This can be used to manually update the Viewport.
This flexibility allows users to render an image once and then use the texture without incurring the cost of rendering every frame.

> **Note**
> Make sure to check the Viewport demos. They are available in the
> viewport folder of the demos archive, or at
> https://github.com/godotengine/godot-demo-projects/tree/master/viewport.
