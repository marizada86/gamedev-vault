---
title: "ResourceImporterTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimportertexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimportertexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimportertexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 4b673c7c5b80864caa151f443a2e682ceb3d2066dea7f8818119633eb822e4e7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterTexture

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports an image for use in 2D or 3D rendering.

## Description

This importer imports [CompressedTexture2D](class_compressedtexture2d.md) resources. If you need to process the image in scripts in a more convenient way, use [ResourceImporterImage](class_resourceimporterimage.md) instead. See also [ResourceImporterLayeredTexture](class_resourceimporterlayeredtexture.md).

## Tutorials

- [Importing images](../tutorials/assets_pipeline/importing_images.md)

## Properties

| [int](class_int.md) | [compress/channel_pack](class_resourceimportertexture.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [compress/hdr_compression](class_resourceimportertexture.md) | `1` |
| [bool](class_bool.md) | [compress/high_quality](class_resourceimportertexture.md) | `false` |
| [int](class_int.md) | [compress/high_quality_mode](class_resourceimportertexture.md) | `0` |
| [float](class_float.md) | [compress/lossy_quality](class_resourceimportertexture.md) | `0.7` |
| [int](class_int.md) | [compress/mode](class_resourceimportertexture.md) | `0` |
| [int](class_int.md) | [compress/normal_map](class_resourceimportertexture.md) | `0` |
| [float](class_float.md) | [compress/rdo_quality_loss](class_resourceimportertexture.md) | `0.0` |
| [int](class_int.md) | [compress/uastc_level](class_resourceimportertexture.md) | `0` |
| [int](class_int.md) | [detect_3d/compress_to](class_resourceimportertexture.md) | `1` |
| [bool](class_bool.md) | [editor/convert_colors_with_editor_theme](class_resourceimportertexture.md) | `false` |
| [bool](class_bool.md) | [editor/scale_with_editor_scale](class_resourceimportertexture.md) | `false` |
| [float](class_float.md) | [mipmaps/alpha_test_threshold](class_resourceimportertexture.md) | `0.5` |
| [bool](class_bool.md) | [mipmaps/generate](class_resourceimportertexture.md) | `false` |
| [int](class_int.md) | [mipmaps/limit](class_resourceimportertexture.md) | `-1` |
| [bool](class_bool.md) | [mipmaps/preserve_alpha_test_coverage](class_resourceimportertexture.md) | `false` |
| [int](class_int.md) | [process/channel_remap/alpha](class_resourceimportertexture.md) | `3` |
| [int](class_int.md) | [process/channel_remap/blue](class_resourceimportertexture.md) | `2` |
| [int](class_int.md) | [process/channel_remap/green](class_resourceimportertexture.md) | `1` |
| [int](class_int.md) | [process/channel_remap/red](class_resourceimportertexture.md) | `0` |
| [bool](class_bool.md) | [process/fix_alpha_border](class_resourceimportertexture.md) | `true` |
| [bool](class_bool.md) | [process/hdr_as_srgb](class_resourceimportertexture.md) | `false` |
| [bool](class_bool.md) | [process/hdr_clamp_exposure](class_resourceimportertexture.md) | `false` |
| [bool](class_bool.md) | [process/normal_map_invert_y](class_resourceimportertexture.md) | `false` |
| [bool](class_bool.md) | [process/premult_alpha](class_resourceimportertexture.md) | `false` |
| [int](class_int.md) | [process/size_limit](class_resourceimportertexture.md) | `0` |
| [int](class_int.md) | [roughness/mode](class_resourceimportertexture.md) | `0` |
| [String](class_string.md) | [roughness/src_normal](class_resourceimportertexture.md) | `""` |
| [float](class_float.md) | [svg/scale](class_resourceimportertexture.md) | `1.0` |

----

## Property Descriptions

[int](class_int.md) **compress/channel_pack** = `0` [🔗](class_resourceimportertexture.md)

Controls how color channels should be used in the imported texture.

**sRGB Friendly:** Prevents the R and RG color formats from being used, as they do not support nonlinear sRGB encoding.

**Optimized:** Allows the RG color format to be used if the texture does not use the blue channel. This reduces memory usage if the texture's blue channel can be discarded (all pixels must have a blue value of `0`).

----

[int](class_int.md) **compress/hdr_compression** = `1` [🔗](class_resourceimportertexture.md)

Controls how VRAM compression should be performed for HDR images.

**Disabled:** Never use VRAM compression for HDR textures, regardless of whether they're opaque or transparent. Instead, the texture is converted to RGBE9995 (9-bits per channel + 5-bit exponent = 32 bits per pixel) to reduce memory usage compared to a half-float or single-precision float image format.

**Opaque Only:** Only uses VRAM compression for opaque HDR textures. This is due to a limitation of HDR formats, as there is no VRAM-compressed HDR format that supports transparency at the same time.

**Always:** Force VRAM compression even for HDR textures with an alpha channel. To perform this, the alpha channel is discarded on import.

**Note:** Only effective on Radiance HDR (`.hdr`) and OpenEXR (`.exr`) images.

----

[bool](class_bool.md) **compress/high_quality** = `false` [🔗](class_resourceimportertexture.md)

If `true`, uses BPTC compression on desktop platforms and ASTC compression on mobile platforms. When using BPTC, BC7 is used for SDR textures and BC6H is used for HDR textures.

If `false`, uses the faster but lower-quality S3TC compression on desktop platforms and ETC2 on mobile/web platforms. When using S3TC, DXT1 (BC1) is used for opaque textures and DXT5 (BC3) is used for transparent or normal map (RGTC) textures.

BPTC and ASTC support VRAM compression for HDR textures, but S3TC and ETC2 do not (see [compress/hdr_compression](class_resourceimportertexture.md)).

----

[int](class_int.md) **compress/high_quality_mode** = `0` [🔗](class_resourceimportertexture.md)

Controls the priorities of the VRAM compression when [compress/high_quality](class_resourceimportertexture.md) is enabled.

**Automatic:** Automatically adjusts the quality level based on the number of unique color channels present in the image. For ASTC, this corresponds to picking 8×8 when only one channel is detected (R, L), 6×6 when two channels are detected (RG, LA), and 4×4 in all other cases.

**Max Quality:** Prioritizes highest quality over compression. For ASTC, this corresponds to using a 4×4 block size.

**Compressed:** Prioritizes some compression over quality. For ASTC, this corresponds to using a 6×6 block size.

**Max Compression:** Prioritizes highest compression over quality. For ASTC, this corresponds to using an 8×8 block size.

**Note:** Currently, only the ASTC compressor uses this setting. Other compressors will ignore it.

----

[float](class_float.md) **compress/lossy_quality** = `0.7` [🔗](class_resourceimportertexture.md)

The quality to use when using the **Lossy** compression mode. Higher values result in better quality, at the cost of larger file sizes. Lossy quality does not affect memory usage of the imported texture, only its file size on disk.

----

[int](class_int.md) **compress/mode** = `0` [🔗](class_resourceimportertexture.md)

The compression mode to use. Each compression mode provides a different tradeoff:

**Lossless**: Original quality, high memory usage, high size on disk, fast import.

**Lossy:** Reduced quality, high memory usage, low size on disk, fast import.

**VRAM Compressed:** Reduced quality, low memory usage, low size on disk, slowest import. Only use for textures in 3D scenes, not for 2D elements.

**VRAM Uncompressed:** Original quality, high memory usage, highest size on disk, fastest import.

**Basis Universal:** Reduced quality, low memory usage, lowest size on disk, slow import. Only use for textures in 3D scenes, not for 2D elements.

See [Compress mode](../tutorials/assets_pipeline/importing_images.html#compress-mode) in the manual for more details.

----

[int](class_int.md) **compress/normal_map** = `0` [🔗](class_resourceimportertexture.md)

When using a texture as normal map, only the red and green channels are required. Given regular texture compression algorithms produce artifacts that don't look that nice in normal maps, the RGTC compression format is the best fit for this data. Forcing this option to Enable will make Godot import the image as RGTC compressed. By default, it's set to Detect. This means that if the texture is ever detected to be used as a normal map, it will be changed to Enable and reimported automatically.

Note that RGTC compression affects the resulting normal map image. You will have to adjust custom shaders that use the normal map's blue channel to take this into account. Built-in material shaders already ignore the blue channel in a normal map (regardless of the actual normal map's contents).

----

[float](class_float.md) **compress/rdo_quality_loss** = `0.0` [🔗](class_resourceimportertexture.md)

If greater than or equal to `0.01`, enables Rate-Distortion Optimization (RDO) to reduce file size. Higher values result in smaller file sizes but lower quality.

**Note:** Enabling RDO makes encoding times significantly longer, especially when the image is large.

See also [ProjectSettings.rendering/textures/basis_universal/rdo_dict_size](class_projectsettings.md) and [ProjectSettings.rendering/textures/basis_universal/zstd_supercompression_level](class_projectsettings.md) if you want to reduce the file size further.

----

[int](class_int.md) **compress/uastc_level** = `0` [🔗](class_resourceimportertexture.md)

The UASTC encoding level. Higher values result in better quality but make encoding times longer.

----

[int](class_int.md) **detect_3d/compress_to** = `1` [🔗](class_resourceimportertexture.md)

This changes the [compress/mode](class_resourceimportertexture.md) option that is used when a texture is detected as being used in 3D.

Changing this import option only has an effect if a texture is detected as being used in 3D. Changing this to **Disabled** then reimporting will not change the existing compress mode on a texture (if it's detected to be used in 3D), but choosing **VRAM Compressed** or **Basis Universal** will.

----

[bool](class_bool.md) **editor/convert_colors_with_editor_theme** = `false` [🔗](class_resourceimportertexture.md)

If `true`, converts the imported image's colors to match [EditorSettings.interface/theme/icon_and_font_color](class_editorsettings.md). This assumes the image uses the exact same colors as [Godot's own color palette for editor icons](../engine_details/editor/creating_icons.md), with the source file designed for a dark editor theme. This should be enabled for editor plugin icons and custom class icons, but should be left disabled otherwise.

**Note:** Only available for SVG images.

----

[bool](class_bool.md) **editor/scale_with_editor_scale** = `false` [🔗](class_resourceimportertexture.md)

If `true`, scales the imported image to match [EditorSettings.interface/editor/appearance/custom_display_scale](class_editorsettings.md). This should be enabled for editor plugin icons and custom class icons, but should be left disabled otherwise.

**Note:** Only available for SVG images.

----

[float](class_float.md) **mipmaps/alpha_test_threshold** = `0.5` [🔗](class_resourceimportertexture.md)

The alpha threshold used when preserving alpha test coverage across mipmap levels. The coverage is measured at mipmap 0 using the setting and the lower mipmaps are adjusted to match that coverage. Higher values preserve more detail, lower values create softer edges. Note that this threshold is independent from the `Alpha Scissor Threshold` set on the material and they both may need to be tuned for optimal results.

----

[bool](class_bool.md) **mipmaps/generate** = `false` [🔗](class_resourceimportertexture.md)

If `true`, smaller versions of the texture are generated on import. For example, a 64×64 texture will generate 6 mipmaps (32×32, 16×16, 8×8, 4×4, 2×2, 1×1). This has several benefits:

- Textures will not become grainy in the distance (in 3D), or if scaled down due to [Camera2D](class_camera2d.md) zoom or [CanvasItem](class_canvasitem.md) scale (in 2D).

- Performance will improve if the texture is displayed in the distance, since sampling smaller versions of the original texture is faster and requires less memory bandwidth.

The downside of mipmaps is that they increase memory usage by roughly 33%.

It's recommended to enable mipmaps in 3D. However, in 2D, this should only be enabled if your project visibly benefits from having mipmaps enabled. If the camera never zooms out significantly, there won't be a benefit to enabling mipmaps but memory usage will increase.

----

[int](class_int.md) **mipmaps/limit** = `-1` [🔗](class_resourceimportertexture.md)

Unimplemented. This currently has no effect when changed.

----

[bool](class_bool.md) **mipmaps/preserve_alpha_test_coverage** = `false` [🔗](class_resourceimportertexture.md)

If `true`, automatically adjusts alpha values to maintain consistent coverage when alpha testing is used. This is especially useful for hair, foliage, or other alpha-tested materials, as it prevents fading or popping artifacts across mipmap levels (LODs). This option is intended for color textures and clamps the alpha channel in the 0.0 - 1.0 range.

----

[int](class_int.md) **process/channel_remap/alpha** = `3` [🔗](class_resourceimportertexture.md)

Specifies the data source of the output image's alpha channel.

**Red:** Use the values from the source image's red channel.

**Green:** Use the values from the source image's green channel.

**Blue:** Use the values from the source image's blue channel.

**Alpha:** Use the values from the source image's alpha channel.

**Red Inverted:** Use inverted values from the source image's red channel (`1.0 - R`).

**Green Inverted:** Use inverted values from the source image's green channel (`1.0 - G`).

**Blue Inverted:** Use inverted values from the source image's blue channel (`1.0 - B`).

**Alpha Inverted:** Use inverted values from the source image's alpha channel (`1.0 - A`).

**Unused:** Set the color channel's value to the default (`1.0` for alpha, `0.0` for red, green or blue).

**Zero:** Set the color channel's value to `0.0`.

**One:** Set the color channel's value to `1.0`.

----

[int](class_int.md) **process/channel_remap/blue** = `2` [🔗](class_resourceimportertexture.md)

Specifies the data source of the output image's blue channel.

**Red:** Use the values from the source image's red channel.

**Green:** Use the values from the source image's green channel.

**Blue:** Use the values from the source image's blue channel.

**Alpha:** Use the values from the source image's alpha channel.

**Red Inverted:** Use inverted values from the source image's red channel (`1.0 - R`).

**Green Inverted:** Use inverted values from the source image's green channel (`1.0 - G`).

**Blue Inverted:** Use inverted values from the source image's blue channel (`1.0 - B`).

**Alpha Inverted:** Use inverted values from the source image's alpha channel (`1.0 - A`).

**Unused:** Set the color channel's value to the default (`1.0` for alpha, `0.0` for red, green or blue).

**Zero:** Set the color channel's value to `0.0`.

**One:** Set the color channel's value to `1.0`.

----

[int](class_int.md) **process/channel_remap/green** = `1` [🔗](class_resourceimportertexture.md)

Specifies the data source of the output image's green channel.

**Red:** Use the values from the source image's red channel.

**Green:** Use the values from the source image's green channel.

**Blue:** Use the values from the source image's blue channel.

**Alpha:** Use the values from the source image's alpha channel.

**Red Inverted:** Use inverted values from the source image's red channel (`1.0 - R`).

**Green Inverted:** Use inverted values from the source image's green channel (`1.0 - G`).

**Blue Inverted:** Use inverted values from the source image's blue channel (`1.0 - B`).

**Alpha Inverted:** Use inverted values from the source image's alpha channel (`1.0 - A`).

**Unused:** Set the color channel's value to the default (`1.0` for alpha, `0.0` for red, green or blue).

**Zero:** Set the color channel's value to `0.0`.

**One:** Set the color channel's value to `1.0`.

----

[int](class_int.md) **process/channel_remap/red** = `0` [🔗](class_resourceimportertexture.md)

Specifies the data source of the output image's red channel.

**Red:** Use the values from the source image's red channel.

**Green:** Use the values from the source image's green channel.

**Blue:** Use the values from the source image's blue channel.

**Alpha:** Use the values from the source image's alpha channel.

**Red Inverted:** Use inverted values from the source image's red channel (`1.0 - R`).

**Green Inverted:** Use inverted values from the source image's green channel (`1.0 - G`).

**Blue Inverted:** Use inverted values from the source image's blue channel (`1.0 - B`).

**Alpha Inverted:** Use inverted values from the source image's alpha channel (`1.0 - A`).

**Unused:** Set the color channel's value to the default (`1.0` for alpha, `0.0` for red, green or blue).

**Zero:** Set the color channel's value to `0.0`.

**One:** Set the color channel's value to `1.0`.

----

[bool](class_bool.md) **process/fix_alpha_border** = `true` [🔗](class_resourceimportertexture.md)

If `true`, puts pixels of the same surrounding color in transition from transparent to opaque areas. For textures displayed with bilinear filtering, this helps to reduce the outline effect when exporting images from an image editor.

It's recommended to leave this enabled (as it is by default), unless this causes issues for a particular image.

----

[bool](class_bool.md) **process/hdr_as_srgb** = `false` [🔗](class_resourceimportertexture.md)

Some HDR images you can find online may be broken and contain data that is encoded using the nonlinear sRGB transfer function (instead of using linear encoding). It is advised not to use those files. If you absolutely have to, enabling [process/hdr_as_srgb](class_resourceimportertexture.md) will make them look correct.

**Warning:** Enabling [process/hdr_as_srgb](class_resourceimportertexture.md) on well-formatted HDR images will cause the resulting image to look too dark, so leave this on `false` if unsure.

----

[bool](class_bool.md) **process/hdr_clamp_exposure** = `false` [🔗](class_resourceimportertexture.md)

If `true`, clamps exposure in the imported high dynamic range images using a smart clamping formula (without introducing *visible* clipping).

Some HDR panorama images you can find online may contain extremely bright pixels, due to being taken from real life sources without any clipping.

While these HDR panorama images are accurate to real life, this can cause the radiance map generated by Godot to contain sparkles when used as a background sky. This can be seen in material reflections (even on rough materials in extreme cases). Enabling [process/hdr_clamp_exposure](class_resourceimportertexture.md) can resolve this.

----

[bool](class_bool.md) **process/normal_map_invert_y** = `false` [🔗](class_resourceimportertexture.md)

**Deprecated:** The same result can be achieved by setting [process/channel_remap/green](class_resourceimportertexture.md) to `Green Inverted`.

If `true`, convert the normal map from Y- (DirectX-style) to Y+ (OpenGL-style) by inverting its green color channel. This is the normal map convention expected by Godot.

More information about normal maps (including a coordinate order table for popular engines) can be found [here](http://wiki.polycount.com/wiki/Normal_Map_Technical_Details).

----

[bool](class_bool.md) **process/premult_alpha** = `false` [🔗](class_resourceimportertexture.md)

An alternative to fixing darkened borders with [process/fix_alpha_border](class_resourceimportertexture.md) is to use premultiplied alpha. By enabling this option, the texture will be converted to this format. A premultiplied alpha texture requires specific materials to be displayed correctly:

- In 2D, a [CanvasItemMaterial](class_canvasitemmaterial.md) will need to be created and configured to use the [CanvasItemMaterial.BLEND_MODE_PREMULT_ALPHA](class_canvasitemmaterial.md) blend mode on [CanvasItem](class_canvasitem.md)s that use this texture. In custom `canvas_item` shaders, `render_mode blend_premul_alpha;` should be used.

- In 3D, a [BaseMaterial3D](class_basematerial3d.md) will need to be created and configured to use the [BaseMaterial3D.BLEND_MODE_PREMULT_ALPHA](class_basematerial3d.md) blend mode on materials that use this texture. In custom `spatial` shaders, `render_mode blend_premul_alpha;` should be used.

----

[int](class_int.md) **process/size_limit** = `0` [🔗](class_resourceimportertexture.md)

If set to a value greater than `0`, the size of the texture is limited on import to a value smaller than or equal to the value specified here. For non-square textures, the size limit affects the longer dimension, with the shorter dimension scaled to preserve aspect ratio. Resizing is performed using cubic interpolation.

This can be used to reduce memory usage without affecting the source images, or avoid issues with textures not displaying on mobile/web platforms (as these usually can't display textures larger than 4096×4096).

**Note:** Even if this is set to `0`, import size is limited to the following dimensions for technical reasons. Depending on [compress/mode](class_resourceimportertexture.md), textures will be downsampled on import if necessary:

- **Lossy:** 16383 pixels width or height, whichever is larger;

- **Basis Universal:** 16384 pixels width or height, whichever is larger;

- **All other modes:** 32768 pixels width or height, whichever is larger.

----

[int](class_int.md) **roughness/mode** = `0` [🔗](class_resourceimportertexture.md)

The color channel to consider as a roughness map in this texture. Only effective if [roughness/src_normal](class_resourceimportertexture.md) is not empty.

----

[String](class_string.md) **roughness/src_normal** = `""` [🔗](class_resourceimportertexture.md)

The path to the texture to consider as a normal map for roughness filtering on import. Specifying this can help decrease specular aliasing slightly in 3D.

Roughness filtering on import is only used in 3D rendering, not 2D.

----

[float](class_float.md) **svg/scale** = `1.0` [🔗](class_resourceimportertexture.md)

The scale the SVG should be rendered at, with `1.0` being the original design size. Higher values result in a larger image. Note that unlike font oversampling, this affects the size the SVG is rendered at in 2D. See also [editor/scale_with_editor_scale](class_resourceimportertexture.md).

**Note:** Only available for SVG images.
