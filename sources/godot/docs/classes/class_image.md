---
title: "Image"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_image.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_image.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_image.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9b1cadb67b50986777b3cc784e4841a81cd166edd5626fb58b097b092cb472c0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Image

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Image datatype.

## Description

Native image datatype. Contains image data which can be converted to an [ImageTexture](class_imagetexture.md) and provides commonly used *image processing* methods. The maximum width and height for an **Image** are [MAX_WIDTH](class_image.md) and [MAX_HEIGHT](class_image.md).

An **Image** cannot be assigned to a texture property of an object directly (such as [Sprite2D.texture](class_sprite2d.md)), and has to be converted manually to an [ImageTexture](class_imagetexture.md) first.

**Note:** Methods that modify the image data cannot be used on VRAM-compressed images. Use [decompress()](class_image.md) to convert the image to an uncompressed format first.

**Note:** The maximum image size is 16384×16384 pixels due to graphics hardware limitations. Larger images may fail to import.

## Tutorials

- [Importing images](../tutorials/assets_pipeline/importing_images.md)

- [Runtime file loading and saving](../tutorials/io/runtime_file_loading_and_saving.md)

## Properties

| [Dictionary](class_dictionary.md) | [data](class_image.md) | `{ "data": PackedByteArray(), "format": "Lum8", "height": 0, "mipmaps": false, "width": 0 }` |
| --- | --- | --- |

## Methods

| \|void\| | [adjust_bcs](class_image.md)(brightness\: [float](class_float.md), contrast\: [float](class_float.md), saturation\: [float](class_float.md)) |
| --- | --- |
| \|void\| | [blend_rect](class_image.md)(src\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) |
| \|void\| | [blend_rect_mask](class_image.md)(src\: [Image](class_image.md), mask\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) |
| \|void\| | [blit_rect](class_image.md)(src\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) |
| \|void\| | [blit_rect_mask](class_image.md)(src\: [Image](class_image.md), mask\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) |
| \|void\| | [bump_map_to_normal_map](class_image.md)(bump_scale\: [float](class_float.md) = 1.0) |
| \|void\| | [clear_mipmaps](class_image.md)() |
| [Error](class_@globalscope.md) | [compress](class_image.md)(mode\: [CompressMode](class_image.md), source\: [CompressSource](class_image.md) = 0, profile\: [CompressProfile](class_image.md) = 0) |
| [Error](class_@globalscope.md) | [compress_from_channels](class_image.md)(mode\: [CompressMode](class_image.md), channels\: [UsedChannels](class_image.md), profile\: [CompressProfile](class_image.md) = 0) |
| [Dictionary](class_dictionary.md) | [compute_image_metrics](class_image.md)(compared_image\: [Image](class_image.md), use_luma\: [bool](class_bool.md)) |
| \|void\| | [convert](class_image.md)(format\: [Format](class_image.md)) |
| \|void\| | [copy_from](class_image.md)(src\: [Image](class_image.md)) |
| [Image](class_image.md) | [create](class_image.md)(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md)) \|static\| |
| [Image](class_image.md) | [create_empty](class_image.md)(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md)) \|static\| |
| [Image](class_image.md) | [create_from_data](class_image.md)(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md), data\: [PackedByteArray](class_packedbytearray.md)) \|static\| |
| \|void\| | [crop](class_image.md)(width\: [int](class_int.md), height\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [decompress](class_image.md)() |
| [AlphaMode](class_image.md) | [detect_alpha](class_image.md)() \|const\| |
| [UsedChannels](class_image.md) | [detect_used_channels](class_image.md)(source\: [CompressSource](class_image.md) = 0) \|const\| |
| \|void\| | [fill](class_image.md)(color\: [Color](class_color.md)) |
| \|void\| | [fill_rect](class_image.md)(rect\: [Rect2i](class_rect2i.md), color\: [Color](class_color.md)) |
| \|void\| | [fix_alpha_edges](class_image.md)() |
| \|void\| | [flip_x](class_image.md)() |
| \|void\| | [flip_y](class_image.md)() |
| [Error](class_@globalscope.md) | [generate_mipmaps](class_image.md)(renormalize\: [bool](class_bool.md) = false, preserve_alpha_test_coverage\: [bool](class_bool.md) = false, alpha_test_threshold\: [float](class_float.md) = 0.5) |
| [PackedByteArray](class_packedbytearray.md) | [get_data](class_image.md)() \|const\| |
| [int](class_int.md) | [get_data_size](class_image.md)() \|const\| |
| [Format](class_image.md) | [get_format](class_image.md)() \|const\| |
| [int](class_int.md) | [get_height](class_image.md)() \|const\| |
| [int](class_int.md) | [get_mipmap_count](class_image.md)() \|const\| |
| [int](class_int.md) | [get_mipmap_offset](class_image.md)(mipmap\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_pixel](class_image.md)(x\: [int](class_int.md), y\: [int](class_int.md)) \|const\| |
| [Color](class_color.md) | [get_pixelv](class_image.md)(point\: [Vector2i](class_vector2i.md)) \|const\| |
| [Image](class_image.md) | [get_region](class_image.md)(region\: [Rect2i](class_rect2i.md)) \|const\| |
| [Vector2i](class_vector2i.md) | [get_size](class_image.md)() \|const\| |
| [Rect2i](class_rect2i.md) | [get_used_rect](class_image.md)() \|const\| |
| [int](class_int.md) | [get_width](class_image.md)() \|const\| |
| [bool](class_bool.md) | [has_mipmaps](class_image.md)() \|const\| |
| [bool](class_bool.md) | [is_compressed](class_image.md)() \|const\| |
| [bool](class_bool.md) | [is_empty](class_image.md)() \|const\| |
| [bool](class_bool.md) | [is_invisible](class_image.md)() \|const\| |
| \|void\| | [linear_to_srgb](class_image.md)() |
| [Error](class_@globalscope.md) | [load](class_image.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [load_bmp_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [load_dds_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [load_exr_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Image](class_image.md) | [load_from_file](class_image.md)(path\: [String](class_string.md)) \|static\| |
| [Error](class_@globalscope.md) | [load_jpg_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [load_ktx_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [load_png_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [load_svg_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md), scale\: [float](class_float.md) = 1.0) |
| [Error](class_@globalscope.md) | [load_svg_from_string](class_image.md)(svg_str\: [String](class_string.md), scale\: [float](class_float.md) = 1.0) |
| [Error](class_@globalscope.md) | [load_tga_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [load_webp_from_buffer](class_image.md)(buffer\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [normal_map_to_xy](class_image.md)() |
| \|void\| | [premultiply_alpha](class_image.md)() |
| \|void\| | [resize](class_image.md)(width\: [int](class_int.md), height\: [int](class_int.md), interpolation\: [Interpolation](class_image.md) = 1) |
| \|void\| | [resize_to_po2](class_image.md)(square\: [bool](class_bool.md) = false, interpolation\: [Interpolation](class_image.md) = 1) |
| [Image](class_image.md) | [rgbe_to_srgb](class_image.md)() |
| \|void\| | [rotate_90](class_image.md)(direction\: [ClockDirection](class_@globalscope.md)) |
| \|void\| | [rotate_180](class_image.md)() |
| [Error](class_@globalscope.md) | [save_dds](class_image.md)(path\: [String](class_string.md)) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [save_dds_to_buffer](class_image.md)() \|const\| |
| [Error](class_@globalscope.md) | [save_exr](class_image.md)(path\: [String](class_string.md), grayscale\: [bool](class_bool.md) = false, color_image\: [bool](class_bool.md) = false, max_linear_value\: [float](class_float.md) = -1.0) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [save_exr_to_buffer](class_image.md)(grayscale\: [bool](class_bool.md) = false, color_image\: [bool](class_bool.md) = false, max_linear_value\: [float](class_float.md) = -1.0) \|const\| |
| [Error](class_@globalscope.md) | [save_jpg](class_image.md)(path\: [String](class_string.md), quality\: [float](class_float.md) = 0.75) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [save_jpg_to_buffer](class_image.md)(quality\: [float](class_float.md) = 0.75) \|const\| |
| [Error](class_@globalscope.md) | [save_png](class_image.md)(path\: [String](class_string.md)) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [save_png_to_buffer](class_image.md)() \|const\| |
| [Error](class_@globalscope.md) | [save_webp](class_image.md)(path\: [String](class_string.md), lossy\: [bool](class_bool.md) = false, quality\: [float](class_float.md) = 0.75) \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [save_webp_to_buffer](class_image.md)(lossy\: [bool](class_bool.md) = false, quality\: [float](class_float.md) = 0.75) \|const\| |
| \|void\| | [set_data](class_image.md)(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md), data\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [set_pixel](class_image.md)(x\: [int](class_int.md), y\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [set_pixelv](class_image.md)(point\: [Vector2i](class_vector2i.md), color\: [Color](class_color.md)) |
| \|void\| | [shrink_x2](class_image.md)() |
| \|void\| | [srgb_to_linear](class_image.md)() |

----

## Enumerations

enum **Format**: [🔗](class_image.md)

[Format](class_image.md) **FORMAT_L8** = `0`

Texture format with a single 8-bit depth representing luminance.

[Format](class_image.md) **FORMAT_LA8** = `1`

OpenGL texture format with two values, luminance and alpha each stored with 8 bits.

[Format](class_image.md) **FORMAT_R8** = `2`

OpenGL texture format `RED` with a single component and a bitdepth of 8.

[Format](class_image.md) **FORMAT_RG8** = `3`

OpenGL texture format `RG` with two components and a bitdepth of 8 for each.

[Format](class_image.md) **FORMAT_RGB8** = `4`

OpenGL texture format `RGB` with three components, each with a bitdepth of 8.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_RGBA8** = `5`

OpenGL texture format `RGBA` with four components, each with a bitdepth of 8.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_RGBA4444** = `6`

OpenGL texture format `RGBA` with four components, each with a bitdepth of 4.

[Format](class_image.md) **FORMAT_RGB565** = `7`

OpenGL texture format `RGB` with three components. Red and blue have a bitdepth of 5, and green has a bitdepth of 6.

[Format](class_image.md) **FORMAT_RF** = `8`

OpenGL texture format `GL_R32F` where there's one component, a 32-bit floating-point value.

[Format](class_image.md) **FORMAT_RGF** = `9`

OpenGL texture format `GL_RG32F` where there are two components, each a 32-bit floating-point values.

[Format](class_image.md) **FORMAT_RGBF** = `10`

OpenGL texture format `GL_RGB32F` where there are three components, each a 32-bit floating-point values.

[Format](class_image.md) **FORMAT_RGBAF** = `11`

OpenGL texture format `GL_RGBA32F` where there are four components, each a 32-bit floating-point values.

[Format](class_image.md) **FORMAT_RH** = `12`

OpenGL texture format `GL_R16F` where there's one component, a 16-bit "half-precision" floating-point value.

[Format](class_image.md) **FORMAT_RGH** = `13`

OpenGL texture format `GL_RG16F` where there are two components, each a 16-bit "half-precision" floating-point value.

[Format](class_image.md) **FORMAT_RGBH** = `14`

OpenGL texture format `GL_RGB16F` where there are three components, each a 16-bit "half-precision" floating-point value.

[Format](class_image.md) **FORMAT_RGBAH** = `15`

OpenGL texture format `GL_RGBA16F` where there are four components, each a 16-bit "half-precision" floating-point value.

[Format](class_image.md) **FORMAT_RGBE9995** = `16`

A special OpenGL texture format where the three color components have 9 bits of precision and all three share a single 5-bit exponent.

[Format](class_image.md) **FORMAT_DXT1** = `17`

The [S3TC](https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format that uses Block Compression 1, and is the smallest variation of S3TC, only providing 1 bit of alpha and color data being premultiplied with alpha.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_DXT3** = `18`

The [S3TC](https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format that uses Block Compression 2, and color data is interpreted as not having been premultiplied by alpha. Well suited for images with sharp alpha transitions between translucent and opaque areas.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_DXT5** = `19`

The [S3TC](https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format also known as Block Compression 3 or BC3 that contains 64 bits of alpha channel data followed by 64 bits of DXT1-encoded color data. Color data is not premultiplied by alpha, same as DXT3. DXT5 generally produces superior results for transparent gradients compared to DXT3.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_RGTC_R** = `20`

Texture format that uses [Red Green Texture Compression](https://www.khronos.org/opengl/wiki/Red_Green_Texture_Compression), normalizing the red channel data using the same compression algorithm that DXT5 uses for the alpha channel.

[Format](class_image.md) **FORMAT_RGTC_RG** = `21`

Texture format that uses [Red Green Texture Compression](https://www.khronos.org/opengl/wiki/Red_Green_Texture_Compression), normalizing the red and green channel data using the same compression algorithm that DXT5 uses for the alpha channel.

[Format](class_image.md) **FORMAT_BPTC_RGBA** = `22`

Texture format that uses [BPTC](https://www.khronos.org/opengl/wiki/BPTC_Texture_Compression) compression with unsigned normalized RGBA components.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_BPTC_RGBF** = `23`

Texture format that uses [BPTC](https://www.khronos.org/opengl/wiki/BPTC_Texture_Compression) compression with signed floating-point RGB components.

[Format](class_image.md) **FORMAT_BPTC_RGBFU** = `24`

Texture format that uses [BPTC](https://www.khronos.org/opengl/wiki/BPTC_Texture_Compression) compression with unsigned floating-point RGB components.

[Format](class_image.md) **FORMAT_ETC** = `25`

[Ericsson Texture Compression format 1](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC1), also referred to as "ETC1", and is part of the OpenGL ES graphics standard. This format cannot store an alpha channel.

[Format](class_image.md) **FORMAT_ETC2_R11** = `26`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`R11_EAC` variant), which provides one channel of unsigned data.

[Format](class_image.md) **FORMAT_ETC2_R11S** = `27`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`SIGNED_R11_EAC` variant), which provides one channel of signed data.

[Format](class_image.md) **FORMAT_ETC2_RG11** = `28`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RG11_EAC` variant), which provides two channels of unsigned data.

[Format](class_image.md) **FORMAT_ETC2_RG11S** = `29`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`SIGNED_RG11_EAC` variant), which provides two channels of signed data.

[Format](class_image.md) **FORMAT_ETC2_RGB8** = `30`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGB8` variant), which is a follow-up of ETC1 and compresses RGB888 data.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_ETC2_RGBA8** = `31`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGBA8`variant), which compresses RGBA8888 data with full alpha support.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_ETC2_RGB8A1** = `32`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGB8_PUNCHTHROUGH_ALPHA1` variant), which compresses RGBA data to make alpha either fully transparent or fully opaque.

**Note:** When creating an [ImageTexture](class_imagetexture.md), a nonlinear sRGB to linear encoding conversion is performed.

[Format](class_image.md) **FORMAT_ETC2_RA_AS_RG** = `33`

[Ericsson Texture Compression format 2](https://en.wikipedia.org/wiki/Ericsson_Texture_Compression#ETC2_and_EAC) (`RGBA8` variant), which compresses RA data and interprets it as two channels (red and green). See also [FORMAT_ETC2_RGBA8](class_image.md).

[Format](class_image.md) **FORMAT_DXT5_RA_AS_RG** = `34`

The [S3TC](https://en.wikipedia.org/wiki/S3_Texture_Compression) texture format also known as Block Compression 3 or BC3, which compresses RA data and interprets it as two channels (red and green). See also [FORMAT_DXT5](class_image.md).

[Format](class_image.md) **FORMAT_ASTC_4x4** = `35`

[Adaptive Scalable Texture Compression](https://en.wikipedia.org/wiki/Adaptive_scalable_texture_compression). This implements the 4×4 (high quality) mode.

[Format](class_image.md) **FORMAT_ASTC_4x4_HDR** = `36`

Same format as [FORMAT_ASTC_4x4](class_image.md), but with the hint to let the GPU know it is used for HDR.

[Format](class_image.md) **FORMAT_ASTC_8x8** = `37`

[Adaptive Scalable Texture Compression](https://en.wikipedia.org/wiki/Adaptive_scalable_texture_compression). This implements the 8×8 (low quality) mode.

[Format](class_image.md) **FORMAT_ASTC_8x8_HDR** = `38`

Same format as [FORMAT_ASTC_8x8](class_image.md), but with the hint to let the GPU know it is used for HDR.

[Format](class_image.md) **FORMAT_R16** = `39`

OpenGL texture format `GL_R16` where there's one component, a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).

**Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to [FORMAT_RF](class_image.md).

[Format](class_image.md) **FORMAT_RG16** = `40`

OpenGL texture format `GL_RG16` where there are two components, each a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).

**Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to [FORMAT_RGF](class_image.md).

[Format](class_image.md) **FORMAT_RGB16** = `41`

OpenGL texture format `GL_RGB16` where there are three components, each a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).

**Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to [FORMAT_RGBF](class_image.md).

[Format](class_image.md) **FORMAT_RGBA16** = `42`

OpenGL texture format `GL_RGBA16` where there are four components, each a 16-bit unsigned normalized integer value. Since the value is normalized, each component is clamped between `0.0` and `1.0` (inclusive).

**Note:** Due to limited hardware support, it is mainly recommended to be used on desktop or console devices. It may be unsupported on mobile or web, and will consequently be converted to [FORMAT_RGBAF](class_image.md).

[Format](class_image.md) **FORMAT_R16I** = `43`

OpenGL texture format `GL_R16UI` where there's one component, a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).

**Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.

**Note:** When sampling using [get_pixel()](class_image.md), returned [Color](class_color.md)s have to be divided by `65535` to get the correct color value.

[Format](class_image.md) **FORMAT_RG16I** = `44`

OpenGL texture format `GL_RG16UI` where there are two components, each a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).

**Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.

**Note:** When sampling using [get_pixel()](class_image.md), returned [Color](class_color.md)s have to be divided by `65535` to get the correct color value.

[Format](class_image.md) **FORMAT_RGB16I** = `45`

OpenGL texture format `GL_RGB16UI` where there are three components, each a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).

**Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.

**Note:** When sampling using [get_pixel()](class_image.md), returned [Color](class_color.md)s have to be divided by `65535` to get the correct color value.

[Format](class_image.md) **FORMAT_RGBA16I** = `46`

OpenGL texture format `GL_RGBA16UI` where there are four components, each a 16-bit unsigned integer value. Each component is clamped between `0` and `65535` (inclusive).

**Note:** When used in a shader, the texture requires usage of `usampler` samplers. Additionally, it only supports nearest-neighbor filtering under the Compatibility renderer.

**Note:** When sampling using [get_pixel()](class_image.md), returned [Color](class_color.md)s have to be divided by `65535` to get the correct color value.

[Format](class_image.md) **FORMAT_ASTC_6x6** = `47`

[Adaptive Scalable Texture Compression](https://en.wikipedia.org/wiki/Adaptive_scalable_texture_compression). This implements the 6×6 (medium quality) mode.

[Format](class_image.md) **FORMAT_ASTC_6x6_HDR** = `48`

Same format as [FORMAT_ASTC_6x6](class_image.md), but with the hint to let the GPU know it is used for HDR.

[Format](class_image.md) **FORMAT_MAX** = `49`

Represents the size of the [Format](class_image.md) enum.

----

enum **Interpolation**: [🔗](class_image.md)

[Interpolation](class_image.md) **INTERPOLATE_NEAREST** = `0`

Performs nearest-neighbor interpolation. If the image is resized, it will be pixelated.

[Interpolation](class_image.md) **INTERPOLATE_BILINEAR** = `1`

Performs bilinear interpolation. If the image is resized, it will be blurry. This mode is faster than [INTERPOLATE_CUBIC](class_image.md), but it results in lower quality.

[Interpolation](class_image.md) **INTERPOLATE_CUBIC** = `2`

Performs cubic interpolation. If the image is resized, it will be blurry. This mode often gives better results compared to [INTERPOLATE_BILINEAR](class_image.md), at the cost of being slower.

[Interpolation](class_image.md) **INTERPOLATE_TRILINEAR** = `3`

Performs bilinear separately on the two most-suited mipmap levels, then linearly interpolates between them.

It's slower than [INTERPOLATE_BILINEAR](class_image.md), but produces higher-quality results with far fewer aliasing artifacts.

If the image does not have mipmaps, they will be generated and used internally, but no mipmaps will be generated on the resulting image.

**Note:** If you intend to scale multiple copies of the original image, it's better to call [generate_mipmaps()](class_image.md) on it in advance, to avoid wasting processing power in generating them again and again.

On the other hand, if the image already has mipmaps, they will be used, and a new set will be generated for the resulting image.

[Interpolation](class_image.md) **INTERPOLATE_LANCZOS** = `4`

Performs Lanczos interpolation. This is the slowest image resizing mode, but it typically gives the best results, especially when downscaling images.

----

enum **AlphaMode**: [🔗](class_image.md)

[AlphaMode](class_image.md) **ALPHA_NONE** = `0`

Image is fully opaque. It does not store alpha data.

[AlphaMode](class_image.md) **ALPHA_BIT** = `1`

Image stores either fully opaque or fully transparent pixels. Also known as punchthrough alpha.

[AlphaMode](class_image.md) **ALPHA_BLEND** = `2`

Image stores alpha data with values varying between `0.0` and `1.0`.

----

enum **CompressMode**: [🔗](class_image.md)

[CompressMode](class_image.md) **COMPRESS_S3TC** = `0`

Use S3TC compression.

[CompressMode](class_image.md) **COMPRESS_ETC** = `1`

Use ETC compression.

[CompressMode](class_image.md) **COMPRESS_ETC2** = `2`

Use ETC2 compression.

[CompressMode](class_image.md) **COMPRESS_BPTC** = `3`

Use BPTC compression.

[CompressMode](class_image.md) **COMPRESS_ASTC** = `4`

Use ASTC compression.

[CompressMode](class_image.md) **COMPRESS_MAX** = `5`

Represents the size of the [CompressMode](class_image.md) enum.

----

enum **UsedChannels**: [🔗](class_image.md)

[UsedChannels](class_image.md) **USED_CHANNELS_L** = `0`

The image only uses one channel for luminance (grayscale).

[UsedChannels](class_image.md) **USED_CHANNELS_LA** = `1`

The image uses two channels for luminance and alpha, respectively.

[UsedChannels](class_image.md) **USED_CHANNELS_R** = `2`

The image only uses the red channel.

[UsedChannels](class_image.md) **USED_CHANNELS_RG** = `3`

The image uses two channels for red and green.

[UsedChannels](class_image.md) **USED_CHANNELS_RGB** = `4`

The image uses three channels for red, green, and blue.

[UsedChannels](class_image.md) **USED_CHANNELS_RGBA** = `5`

The image uses four channels for red, green, blue, and alpha.

----

enum **CompressSource**: [🔗](class_image.md)

[CompressSource](class_image.md) **COMPRESS_SOURCE_GENERIC** = `0`

Source texture (before compression) is a regular texture. Default for all textures.

[CompressSource](class_image.md) **COMPRESS_SOURCE_SRGB** = `1`

Source texture (before compression) uses nonlinear sRGB encoding.

[CompressSource](class_image.md) **COMPRESS_SOURCE_NORMAL** = `2`

Source texture (before compression) is a normal texture (e.g. it can be compressed into two channels).

----

enum **CompressProfile**: [🔗](class_image.md)

[CompressProfile](class_image.md) **COMPRESS_PROFILE_AUTOMATIC** = `0`

Automatically adjusts the quality level based on the number of unique color channels present in the image. For ASTC, this corresponds to picking 8×8 when only one channel is detected (R, L), 6×6 when two channels are detected (RG, LA), and 4×4 in all other cases.

[CompressProfile](class_image.md) **COMPRESS_PROFILE_MAX_QUALITY** = `1`

Prioritizes highest quality over compression. For ASTC, this corresponds to using a 4×4 block size.

[CompressProfile](class_image.md) **COMPRESS_PROFILE_COMPRESSED** = `2`

Prioritizes some compression over quality. For ASTC, this corresponds to using a 6×6 block size.

[CompressProfile](class_image.md) **COMPRESS_PROFILE_MAX_COMPRESSION** = `3`

Prioritizes highest compression over quality. For ASTC, this corresponds to using an 8×8 block size.

[CompressProfile](class_image.md) **COMPRESS_PROFILE_MAX** = `4`

Represents the size of the [CompressProfile](class_image.md) enum.

----

enum **ASTCFormat**: [🔗](class_image.md)

[ASTCFormat](class_image.md) **ASTC_FORMAT_4x4** = `0`

Hint to indicate that the high quality 4×4 ASTC compression format should be used.

[ASTCFormat](class_image.md) **ASTC_FORMAT_8x8** = `1`

Hint to indicate that the low quality 8×8 ASTC compression format should be used.

----

## Constants

**MAX_WIDTH** = `16777216` [🔗](class_image.md)

The maximal width allowed for **Image** resources.

**MAX_HEIGHT** = `16777216` [🔗](class_image.md)

The maximal height allowed for **Image** resources.

----

## Property Descriptions

[Dictionary](class_dictionary.md) **data** = `{ "data": PackedByteArray(), "format": "Lum8", "height": 0, "mipmaps": false, "width": 0 }` [🔗](class_image.md)

Holds all the image's color data in a given format. See [Format](class_image.md) constants.

----

## Method Descriptions

|void| **adjust_bcs**(brightness\: [float](class_float.md), contrast\: [float](class_float.md), saturation\: [float](class_float.md)) [🔗](class_image.md)

Adjusts this image's `brightness`, `contrast`, and `saturation` by the given values. Does not work if the image is compressed (see [is_compressed()](class_image.md)).

----

|void| **blend_rect**(src\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) [🔗](class_image.md)

Alpha-blends `src_rect` from `src` image to this image at coordinates `dst`, clipped accordingly to both image bounds. This image and `src` image **must** have the same format. `src_rect` with non-positive size is treated as empty.

**Note:** Simultaneously reading and writing to the same image reference may lead to unexpected results.

----

|void| **blend_rect_mask**(src\: [Image](class_image.md), mask\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) [🔗](class_image.md)

Alpha-blends `src_rect` from `src` image to this image using `mask` image at coordinates `dst`, clipped accordingly to both image bounds. Alpha channels are required for both `src` and `mask`. `dst` pixels and `src` pixels will blend if the corresponding mask pixel's alpha value is not 0. This image and `src` image **must** have the same format. `src` image and `mask` image **must** have the same size (width and height) but they can have different formats. `src_rect` with non-positive size is treated as empty.

----

|void| **blit_rect**(src\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) [🔗](class_image.md)

Copies `src_rect` from `src` image to this image at coordinates `dst`, clipped accordingly to both image bounds. This image and `src` image **must** have the same format. `src_rect` with non-positive size is treated as empty.

**Note:** The alpha channel data in `src` will overwrite the corresponding data in this image at the target position. To blend alpha channels, use [blend_rect()](class_image.md) instead.

----

|void| **blit_rect_mask**(src\: [Image](class_image.md), mask\: [Image](class_image.md), src_rect\: [Rect2i](class_rect2i.md), dst\: [Vector2i](class_vector2i.md)) [🔗](class_image.md)

Blits `src_rect` area from `src` image to this image at the coordinates given by `dst`, clipped accordingly to both image bounds. `src` pixel is copied onto `dst` if the corresponding `mask` pixel's alpha value is not 0. This image and `src` image **must** have the same format. `src` image and `mask` image **must** have the same size (width and height) but they can have different formats. `src_rect` with non-positive size is treated as empty.

----

|void| **bump_map_to_normal_map**(bump_scale\: [float](class_float.md) = 1.0) [🔗](class_image.md)

Converts a bump map to a normal map. A bump map provides a height offset per-pixel, while a normal map provides a normal direction per pixel.

----

|void| **clear_mipmaps**() [🔗](class_image.md)

Removes the image's mipmaps.

----

[Error](class_@globalscope.md) **compress**(mode\: [CompressMode](class_image.md), source\: [CompressSource](class_image.md) = 0, profile\: [CompressProfile](class_image.md) = 0) [🔗](class_image.md)

Compresses the image with a VRAM-compressed format to use less memory. Can not directly access pixel data while the image is compressed. Returns error if the chosen compression mode is not available.

The `source` parameter helps to pick the best compression method for DXT and ETC2 formats. It is ignored for ASTC compression.

The `profile` lets the user pick whether the compression should prioritize quality or a smaller size. Only ASTC compression uses this currently.

**Note:** [compress()](class_image.md) is only supported in editor builds. When run in an exported project, this method always returns [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md).

----

[Error](class_@globalscope.md) **compress_from_channels**(mode\: [CompressMode](class_image.md), channels\: [UsedChannels](class_image.md), profile\: [CompressProfile](class_image.md) = 0) [🔗](class_image.md)

Compresses the image with a VRAM-compressed format to use less memory. Can not directly access pixel data while the image is compressed. Returns error if the chosen compression mode is not available.

This is an alternative to [compress()](class_image.md) that lets the user supply the channels used in order for the compressor to pick the best DXT, ETC2, and ASTC formats. For other formats (non DXT, ETC2, or ASTC), this argument is ignored.

The `profile` lets the user pick whether the compression should prioritize quality or a smaller size. Only ASTC compression uses this currently.

**Note:** [compress_from_channels()](class_image.md) is only supported in editor builds. When run in an exported project, this method always returns [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md).

----

[Dictionary](class_dictionary.md) **compute_image_metrics**(compared_image\: [Image](class_image.md), use_luma\: [bool](class_bool.md)) [🔗](class_image.md)

Compute image metrics on the current image and the compared image. This can be used to calculate the similarity between two images.

The dictionary contains `max`, `mean`, `mean_squared`, `root_mean_squared` and `peak_snr`.

----

|void| **convert**(format\: [Format](class_image.md)) [🔗](class_image.md)

Converts this image's format to the given `format`.

----

|void| **copy_from**(src\: [Image](class_image.md)) [🔗](class_image.md)

Copies `src` image to this image.

----

[Image](class_image.md) **create**(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md)) |static| [🔗](class_image.md)

**Deprecated:** Use [create_empty()](class_image.md).

Creates an empty image of the given size and format. If `use_mipmaps` is `true`, generates mipmaps for this image (see [generate_mipmaps()](class_image.md)).

----

[Image](class_image.md) **create_empty**(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md)) |static| [🔗](class_image.md)

Creates an empty image of the given size and format. If `use_mipmaps` is `true`, generates mipmaps for this image (see [generate_mipmaps()](class_image.md)).

----

[Image](class_image.md) **create_from_data**(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md), data\: [PackedByteArray](class_packedbytearray.md)) |static| [🔗](class_image.md)

Creates a new image of the given size and format. Fills the image with the given raw data. If `use_mipmaps` is `true`, loads the mipmaps for this image from `data`. See [generate_mipmaps()](class_image.md).

----

|void| **crop**(width\: [int](class_int.md), height\: [int](class_int.md)) [🔗](class_image.md)

Crops the image to the given `width` and `height`. If the specified size is larger than the current size, the extra area is filled with black pixels.

----

[Error](class_@globalscope.md) **decompress**() [🔗](class_image.md)

Decompresses the image if it is VRAM-compressed in a supported format. This increases memory utilization, but allows modifying the image. Returns [@GlobalScope.OK](class_@globalscope.md) if the format is supported, otherwise [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md). All VRAM-compressed formats supported by Godot can be decompressed with this method, except [FORMAT_ETC2_R11S](class_image.md), [FORMAT_ETC2_RG11S](class_image.md), and [FORMAT_ETC2_RGB8A1](class_image.md).

----

[AlphaMode](class_image.md) **detect_alpha**() |const| [🔗](class_image.md)

Returns [ALPHA_BLEND](class_image.md) if the image has data for alpha values. Returns [ALPHA_BIT](class_image.md) if all the alpha values are stored in a single bit. Returns [ALPHA_NONE](class_image.md) if no data for alpha values is found.

----

[UsedChannels](class_image.md) **detect_used_channels**(source\: [CompressSource](class_image.md) = 0) |const| [🔗](class_image.md)

Returns the color channels used by this image. If the image is compressed, the original `source` must be specified.

----

|void| **fill**(color\: [Color](class_color.md)) [🔗](class_image.md)

Fills the image with `color`.

----

|void| **fill_rect**(rect\: [Rect2i](class_rect2i.md), color\: [Color](class_color.md)) [🔗](class_image.md)

Fills `rect` with `color`.

----

|void| **fix_alpha_edges**() [🔗](class_image.md)

Blends low-alpha pixels with nearby pixels.

----

|void| **flip_x**() [🔗](class_image.md)

Flips the image horizontally.

----

|void| **flip_y**() [🔗](class_image.md)

Flips the image vertically.

----

[Error](class_@globalscope.md) **generate_mipmaps**(renormalize\: [bool](class_bool.md) = false, preserve_alpha_test_coverage\: [bool](class_bool.md) = false, alpha_test_threshold\: [float](class_float.md) = 0.5) [🔗](class_image.md)

Generates mipmaps for the image. Mipmaps are precalculated lower-resolution copies of the image that are automatically used if the image needs to be scaled down when rendered. They help improve image quality and performance when rendering. This method returns an error if the image is compressed, in a custom format, or if the image's width/height is `0`. Enabling `renormalize` when generating mipmaps for normal map textures will make sure all resulting vector values are normalized.

It is possible to check if the image has mipmaps by calling [has_mipmaps()](class_image.md) or [get_mipmap_count()](class_image.md). Calling [generate_mipmaps()](class_image.md) on an image that already has mipmaps will replace existing mipmaps in the image.

If `preserve_alpha_test_coverage` is `true` it automatically adjusts alpha values to maintain consistent coverage when alpha testing is used. This is especially useful for hair, foliage, or other alpha-tested materials, as it prevents fading or popping artifacts across mipmap levels (LODs). This option is intended for color textures and clamps the alpha channel in the 0.0 - 1.0 range.

The `alpha_test_threshold` parameter is the alpha threshold used when preserving alpha test coverage across mipmap levels. The coverage is measured at mipmap 0 using the setting and the lower mipmaps are adjusted to match that coverage. Higher values preserve more detail, lower values create softer edges. Note that this threshold is independent from the `Alpha Scissor Threshold` set on the material and they both may need to be tuned for optimal results.

----

[PackedByteArray](class_packedbytearray.md) **get_data**() |const| [🔗](class_image.md)

Returns a copy of the image's raw data.

----

[int](class_int.md) **get_data_size**() |const| [🔗](class_image.md)

Returns size (in bytes) of the image's raw data.

----

[Format](class_image.md) **get_format**() |const| [🔗](class_image.md)

Returns this image's format.

----

[int](class_int.md) **get_height**() |const| [🔗](class_image.md)

Returns the image's height.

----

[int](class_int.md) **get_mipmap_count**() |const| [🔗](class_image.md)

Returns the number of mipmap levels or 0 if the image has no mipmaps. The largest main level image is not counted as a mipmap level by this method, so if you want to include it you can add 1 to this count.

----

[int](class_int.md) **get_mipmap_offset**(mipmap\: [int](class_int.md)) |const| [🔗](class_image.md)

Returns the offset where the image's mipmap with index `mipmap` is stored in the [data](class_image.md) dictionary.

----

[Color](class_color.md) **get_pixel**(x\: [int](class_int.md), y\: [int](class_int.md)) |const| [🔗](class_image.md)

Returns the color of the pixel at `(x, y)`.

This is the same as [get_pixelv()](class_image.md), but with two integer arguments instead of a [Vector2i](class_vector2i.md) argument.

----

[Color](class_color.md) **get_pixelv**(point\: [Vector2i](class_vector2i.md)) |const| [🔗](class_image.md)

Returns the color of the pixel at `point`.

This is the same as [get_pixel()](class_image.md), but with a [Vector2i](class_vector2i.md) argument instead of two integer arguments.

----

[Image](class_image.md) **get_region**(region\: [Rect2i](class_rect2i.md)) |const| [🔗](class_image.md)

Returns a new **Image** that is a copy of this **Image**'s area specified with `region`.

----

[Vector2i](class_vector2i.md) **get_size**() |const| [🔗](class_image.md)

Returns the image's size (width and height).

----

[Rect2i](class_rect2i.md) **get_used_rect**() |const| [🔗](class_image.md)

Returns a [Rect2i](class_rect2i.md) enclosing the visible portion of the image, considering each pixel with a non-zero alpha channel as visible.

----

[int](class_int.md) **get_width**() |const| [🔗](class_image.md)

Returns the image's width.

----

[bool](class_bool.md) **has_mipmaps**() |const| [🔗](class_image.md)

Returns `true` if the image has generated mipmaps.

----

[bool](class_bool.md) **is_compressed**() |const| [🔗](class_image.md)

Returns `true` if the image is compressed.

----

[bool](class_bool.md) **is_empty**() |const| [🔗](class_image.md)

Returns `true` if the image has no data.

----

[bool](class_bool.md) **is_invisible**() |const| [🔗](class_image.md)

Returns `true` if all the image's pixels have an alpha value of 0. Returns `false` if any pixel has an alpha value higher than 0.

----

|void| **linear_to_srgb**() [🔗](class_image.md)

Converts the entire image from linear encoding to nonlinear sRGB encoding. Only works on images with [FORMAT_RGB8](class_image.md), [FORMAT_RGBA8](class_image.md), [FORMAT_RGBH](class_image.md), or [FORMAT_RGBAH](class_image.md) format.

----

[Error](class_@globalscope.md) **load**(path\: [String](class_string.md)) [🔗](class_image.md)

Loads an image from file `path`. See [Supported image formats](../tutorials/assets_pipeline/importing_images.html#supported-image-formats) for a list of supported image formats and limitations.

**Warning:** This method should only be used in the editor or in cases when you need to load external images at run-time, such as images located at the `user://` directory, and may not work in exported projects.

See also [ImageTexture](class_imagetexture.md) description for usage examples.

----

[Error](class_@globalscope.md) **load_bmp_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of a BMP file.

**Note:** Godot's BMP module doesn't support 16-bit per pixel images. Only 1-bit, 4-bit, 8-bit, 24-bit, and 32-bit per pixel images are supported.

**Note:** This method is only available in engine builds with the BMP module enabled. By default, the BMP module is enabled, but it can be disabled at build-time using the `module_bmp_enabled=no` SCons option.

----

[Error](class_@globalscope.md) **load_dds_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of a DDS file.

**Note:** This method is only available in engine builds with the DDS module enabled. By default, the DDS module is enabled, but it can be disabled at build-time using the `module_dds_enabled=no` SCons option.

----

[Error](class_@globalscope.md) **load_exr_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of an OpenEXR file.

----

[Image](class_image.md) **load_from_file**(path\: [String](class_string.md)) |static| [🔗](class_image.md)

Creates a new **Image** and loads data from the specified file.

----

[Error](class_@globalscope.md) **load_jpg_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of a JPEG file.

----

[Error](class_@globalscope.md) **load_ktx_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of a [KTX](https://github.com/KhronosGroup/KTX-Software) file. Unlike most image formats, KTX can store VRAM-compressed data and embed mipmaps.

**Note:** Godot's libktx implementation only supports 2D images. Cubemaps, texture arrays, and de-padding are not supported.

**Note:** This method is only available in engine builds with the KTX module enabled. By default, the KTX module is enabled, but it can be disabled at build-time using the `module_ktx_enabled=no` SCons option.

----

[Error](class_@globalscope.md) **load_png_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of a PNG file.

----

[Error](class_@globalscope.md) **load_svg_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md), scale\: [float](class_float.md) = 1.0) [🔗](class_image.md)

Loads an image from the UTF-8 binary contents of an **uncompressed** SVG file (**.svg**).

**Note:** Beware when using compressed SVG files (like **.svgz**), they need to be `decompressed` before loading.

**Note:** This method is only available in engine builds with the SVG module enabled. By default, the SVG module is enabled, but it can be disabled at build-time using the `module_svg_enabled=no` SCons option.

----

[Error](class_@globalscope.md) **load_svg_from_string**(svg_str\: [String](class_string.md), scale\: [float](class_float.md) = 1.0) [🔗](class_image.md)

Loads an image from the string contents of an SVG file (**.svg**).

**Note:** This method is only available in engine builds with the SVG module enabled. By default, the SVG module is enabled, but it can be disabled at build-time using the `module_svg_enabled=no` SCons option.

----

[Error](class_@globalscope.md) **load_tga_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of a TGA file.

**Note:** This method is only available in engine builds with the TGA module enabled. By default, the TGA module is enabled, but it can be disabled at build-time using the `module_tga_enabled=no` SCons option.

----

[Error](class_@globalscope.md) **load_webp_from_buffer**(buffer\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Loads an image from the binary contents of a WebP file.

----

|void| **normal_map_to_xy**() [🔗](class_image.md)

Converts the image's data to represent coordinates on a 3D plane. This is used when the image represents a normal map. A normal map can add lots of detail to a 3D surface without increasing the polygon count.

----

|void| **premultiply_alpha**() [🔗](class_image.md)

Multiplies color values with alpha values. Resulting color values for a pixel are `(color * alpha)/256`. See also [CanvasItemMaterial.blend_mode](class_canvasitemmaterial.md).

----

|void| **resize**(width\: [int](class_int.md), height\: [int](class_int.md), interpolation\: [Interpolation](class_image.md) = 1) [🔗](class_image.md)

Resizes the image to the given `width` and `height`. New pixels are calculated using the `interpolation` mode defined via [Interpolation](class_image.md) constants.

**Note:** If the image's format is [FORMAT_RGBA4444](class_image.md), [FORMAT_RGB565](class_image.md), or [FORMAT_RGBE9995](class_image.md), it will be temporarily converted to either [FORMAT_RGBA8](class_image.md) or [FORMAT_RGBAH](class_image.md). This can affect the quality of the resized image.

----

|void| **resize_to_po2**(square\: [bool](class_bool.md) = false, interpolation\: [Interpolation](class_image.md) = 1) [🔗](class_image.md)

Resizes the image to the nearest power of 2 for the width and height. If `square` is `true`, sets width and height to be the same. New pixels are calculated using the `interpolation` mode defined via [Interpolation](class_image.md) constants.

----

[Image](class_image.md) **rgbe_to_srgb**() [🔗](class_image.md)

Converts a standard linear RGBE (Red Green Blue Exponent) image to an image that uses nonlinear sRGB encoding.

----

|void| **rotate_90**(direction\: [ClockDirection](class_@globalscope.md)) [🔗](class_image.md)

Rotates the image in the specified `direction` by `90` degrees. The width and height of the image must be greater than `1`. If the width and height are not equal, the image will be resized.

----

|void| **rotate_180**() [🔗](class_image.md)

Rotates the image by `180` degrees. The width and height of the image must be greater than `1`.

----

[Error](class_@globalscope.md) **save_dds**(path\: [String](class_string.md)) |const| [🔗](class_image.md)

Saves the image as a DDS (DirectDraw Surface) file to `path`. DDS is a container format that can store textures in various compression formats, such as DXT1, DXT5, or BC7. This function will return [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md) if Godot was compiled without the DDS module.

**Note:** The DDS module may be disabled in certain builds, which means [save_dds()](class_image.md) will return [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md) when it is called from an exported project.

----

[PackedByteArray](class_packedbytearray.md) **save_dds_to_buffer**() |const| [🔗](class_image.md)

Saves the image as a DDS (DirectDraw Surface) file to a byte array. DDS is a container format that can store textures in various compression formats, such as DXT1, DXT5, or BC7. This function will return an empty byte array if Godot was compiled without the DDS module.

**Note:** The DDS module may be disabled in certain builds, which means [save_dds_to_buffer()](class_image.md) will return an empty byte array when it is called from an exported project.

----

[Error](class_@globalscope.md) **save_exr**(path\: [String](class_string.md), grayscale\: [bool](class_bool.md) = false, color_image\: [bool](class_bool.md) = false, max_linear_value\: [float](class_float.md) = -1.0) |const| [🔗](class_image.md)

Saves the image as an EXR file to `path`. If `grayscale` is `true` and the image has only one channel, it will be saved explicitly as monochrome rather than one red channel. Set `color_image` to `true` when saving a color image, such as a screenshot. Negative values will be included when `color_image` is `false`, which may be useful for saving raw floating point data such as a lightmap that includes negative light information. Color component values in the resulting EXR file will not exceed `max_linear_value` if `max_linear_value` is not negative. This function will return [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md) if Godot was compiled without the TinyEXR module.

When saving screenshots of a project that uses HDR output, use [Window.get_output_max_linear_value()](class_window.md) for `max_linear_value`.

----

[PackedByteArray](class_packedbytearray.md) **save_exr_to_buffer**(grayscale\: [bool](class_bool.md) = false, color_image\: [bool](class_bool.md) = false, max_linear_value\: [float](class_float.md) = -1.0) |const| [🔗](class_image.md)

Saves the image as an EXR file to a byte array. If `grayscale` is `true` and the image has only one channel, it will be saved explicitly as monochrome rather than one red channel. Set `color_image` to `true` when saving a color image, such as a screenshot. Negative values will be included when `color_image` is `false`, which may be useful for saving raw floating point data such as a lightmap that includes negative light information. Color component values in the resulting EXR file will not exceed `max_linear_value` if `max_linear_value` is not negative. This function will return an empty byte array if Godot was compiled without the TinyEXR module.

When saving screenshots of a project that uses HDR output, use [Window.get_output_max_linear_value()](class_window.md) for `max_linear_value`.

----

[Error](class_@globalscope.md) **save_jpg**(path\: [String](class_string.md), quality\: [float](class_float.md) = 0.75) |const| [🔗](class_image.md)

Saves the image as a JPEG file to `path` with the specified `quality` between `0.01` and `1.0` (inclusive). Higher `quality` values result in better-looking output at the cost of larger file sizes. Recommended `quality` values are between `0.75` and `0.90`. Even at quality `1.00`, JPEG compression remains lossy.

**Note:** JPEG does not save an alpha channel. If the **Image** contains an alpha channel, the image will still be saved, but the resulting JPEG file won't contain the alpha channel.

----

[PackedByteArray](class_packedbytearray.md) **save_jpg_to_buffer**(quality\: [float](class_float.md) = 0.75) |const| [🔗](class_image.md)

Saves the image as a JPEG file to a byte array with the specified `quality` between `0.01` and `1.0` (inclusive). Higher `quality` values result in better-looking output at the cost of larger byte array sizes (and therefore memory usage). Recommended `quality` values are between `0.75` and `0.90`. Even at quality `1.00`, JPEG compression remains lossy.

**Note:** JPEG does not save an alpha channel. If the **Image** contains an alpha channel, the image will still be saved, but the resulting byte array won't contain the alpha channel.

----

[Error](class_@globalscope.md) **save_png**(path\: [String](class_string.md)) |const| [🔗](class_image.md)

Saves the image as a PNG file to the file at `path`.

----

[PackedByteArray](class_packedbytearray.md) **save_png_to_buffer**() |const| [🔗](class_image.md)

Saves the image as a PNG file to a byte array.

----

[Error](class_@globalscope.md) **save_webp**(path\: [String](class_string.md), lossy\: [bool](class_bool.md) = false, quality\: [float](class_float.md) = 0.75) |const| [🔗](class_image.md)

Saves the image as a WebP (Web Picture) file to the file at `path`. By default it will save lossless. If `lossy` is `true`, the image will be saved lossy, using the `quality` setting between `0.0` and `1.0` (inclusive). Lossless WebP offers more efficient compression than PNG.

**Note:** The WebP format is limited to a size of 16383×16383 pixels, while PNG can save larger images.

----

[PackedByteArray](class_packedbytearray.md) **save_webp_to_buffer**(lossy\: [bool](class_bool.md) = false, quality\: [float](class_float.md) = 0.75) |const| [🔗](class_image.md)

Saves the image as a WebP (Web Picture) file to a byte array. By default it will save lossless. If `lossy` is `true`, the image will be saved lossy, using the `quality` setting between `0.0` and `1.0` (inclusive). Lossless WebP offers more efficient compression than PNG.

**Note:** The WebP format is limited to a size of 16383×16383 pixels, while PNG can save larger images.

----

|void| **set_data**(width\: [int](class_int.md), height\: [int](class_int.md), use_mipmaps\: [bool](class_bool.md), format\: [Format](class_image.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_image.md)

Overwrites data of an existing **Image**. Non-static equivalent of [create_from_data()](class_image.md).

----

|void| **set_pixel**(x\: [int](class_int.md), y\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_image.md)

Sets the [Color](class_color.md) of the pixel at `(x, y)` to `color`.

```gdscript
var img_width = 10
var img_height = 5
var img = Image.create(img_width, img_height, false, Image.FORMAT_RGBA8)

img.set_pixel(1, 2, Color.RED) # Sets the color at (1, 2) to red.
```

```csharp
int imgWidth = 10;
int imgHeight = 5;
var img = Image.Create(imgWidth, imgHeight, false, Image.Format.Rgba8);

img.SetPixel(1, 2, Colors.Red); // Sets the color at (1, 2) to red.
```

This is the same as [set_pixelv()](class_image.md), but with a two integer arguments instead of a [Vector2i](class_vector2i.md) argument.

**Note:** Depending on the image's format, the color set here may be clamped or lose precision. Do not assume the color returned by [get_pixel()](class_image.md) to be identical to the one set here; any comparisons will likely need to use an approximation like [Color.is_equal_approx()](class_color.md).

**Note:** On grayscale image formats, only the red channel of `color` is used (and alpha if relevant). The green and blue channels are ignored.

----

|void| **set_pixelv**(point\: [Vector2i](class_vector2i.md), color\: [Color](class_color.md)) [🔗](class_image.md)

Sets the [Color](class_color.md) of the pixel at `point` to `color`.

```gdscript
var img_width = 10
var img_height = 5
var img = Image.create(img_width, img_height, false, Image.FORMAT_RGBA8)

img.set_pixelv(Vector2i(1, 2), Color.RED) # Sets the color at (1, 2) to red.
```

```csharp
int imgWidth = 10;
int imgHeight = 5;
var img = Image.Create(imgWidth, imgHeight, false, Image.Format.Rgba8);

img.SetPixelv(new Vector2I(1, 2), Colors.Red); // Sets the color at (1, 2) to red.
```

This is the same as [set_pixel()](class_image.md), but with a [Vector2i](class_vector2i.md) argument instead of two integer arguments.

**Note:** Depending on the image's format, the color set here may be clamped or lose precision. Do not assume the color returned by [get_pixelv()](class_image.md) to be identical to the one set here; any comparisons will likely need to use an approximation like [Color.is_equal_approx()](class_color.md).

**Note:** On grayscale image formats, only the red channel of `color` is used (and alpha if relevant). The green and blue channels are ignored.

----

|void| **shrink_x2**() [🔗](class_image.md)

Shrinks the image by a factor of 2 on each axis (this divides the pixel count by 4).

----

|void| **srgb_to_linear**() [🔗](class_image.md)

Converts the raw data from nonlinear sRGB encoding to linear encoding. Only works on images with [FORMAT_RGB8](class_image.md), [FORMAT_RGBA8](class_image.md), [FORMAT_RGBH](class_image.md), or [FORMAT_RGBAH](class_image.md) format.

**Note:** The 8-bit formats are not suitable for storing linearly encoded values; a significant amount of color information will be lost in darker values. Use this function on images that use a floating point format instead.
