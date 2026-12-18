---
title: "ResourceImporterLayeredTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterlayeredtexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterlayeredtexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterlayeredtexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1e065d82ad5281aa0b42ca8673b7741adce93bf70433bf0b5c74d3eb8a7e04a7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterLayeredTexture

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports a 3-dimensional texture ([Texture3D](class_texture3d.md)), a [Texture2DArray](class_texture2darray.md), a [Cubemap](class_cubemap.md) or a [CubemapArray](class_cubemaparray.md).

## Description

This imports a 3-dimensional texture, which can then be used in custom shaders, as a [FogMaterial](class_fogmaterial.md) density map or as a [GPUParticlesAttractorVectorField3D](class_gpuparticlesattractorvectorfield3d.md). See also [ResourceImporterTexture](class_resourceimportertexture.md) and [ResourceImporterTextureAtlas](class_resourceimportertextureatlas.md).

## Tutorials

- [Importing images](../tutorials/assets_pipeline/importing_images.md)

## Properties

| [int](class_int.md) | [compress/channel_pack](class_resourceimporterlayeredtexture.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [compress/hdr_compression](class_resourceimporterlayeredtexture.md) | `1` |
| [bool](class_bool.md) | [compress/high_quality](class_resourceimporterlayeredtexture.md) | `false` |
| [int](class_int.md) | [compress/high_quality_mode](class_resourceimporterlayeredtexture.md) | `0` |
| [float](class_float.md) | [compress/lossy_quality](class_resourceimporterlayeredtexture.md) | `0.7` |
| [int](class_int.md) | [compress/mode](class_resourceimporterlayeredtexture.md) | `1` |
| [float](class_float.md) | [compress/rdo_quality_loss](class_resourceimporterlayeredtexture.md) | `0.0` |
| [int](class_int.md) | [compress/uastc_level](class_resourceimporterlayeredtexture.md) | `0` |
| [bool](class_bool.md) | [mipmaps/generate](class_resourceimporterlayeredtexture.md) | `true` |
| [int](class_int.md) | [mipmaps/limit](class_resourceimporterlayeredtexture.md) | `-1` |
| [int](class_int.md) | [slices/arrangement](class_resourceimporterlayeredtexture.md) | `1` |

----

## Property Descriptions

[int](class_int.md) **compress/channel_pack** = `0` [🔗](class_resourceimporterlayeredtexture.md)

Controls how color channels should be used in the imported texture.

**sRGB Friendly:**, prevents the R and RG color formats from being used, as they do not support nonlinear sRGB encoding.

**Optimized:**, allows the RG color format to be used if the texture does not use the blue channel. This reduces memory usage if the texture's blue channel can be discarded (all pixels must have a blue value of `0`).

**Normal Map (RG Channels):** This forces all layers from the texture to be imported with the RG color format, with only the red and green channels preserved. RGTC (Red-Green Texture Compression) compression is able to preserve its detail much better, while using the same amount of memory as a standard RGBA VRAM-compressed texture. This only has an effect on textures with the VRAM Compressed or Basis Universal compression modes. This mode is only available in layered textures ([Cubemap](class_cubemap.md), [CubemapArray](class_cubemaparray.md), [Texture2DArray](class_texture2darray.md) and [Texture3D](class_texture3d.md)).

----

[int](class_int.md) **compress/hdr_compression** = `1` [🔗](class_resourceimporterlayeredtexture.md)

Controls how VRAM compression should be performed for HDR images.

**Disabled:** Never use VRAM compression for HDR textures, regardless of whether they're opaque or transparent. Instead, the texture is converted to RGBE9995 (9-bits per channel + 5-bit exponent = 32 bits per pixel) to reduce memory usage compared to a half-float or single-precision float image format.

**Opaque Only:** Only uses VRAM compression for opaque HDR textures. This is due to a limitation of HDR formats, as there is no VRAM-compressed HDR format that supports transparency at the same time.

**Always:** Force VRAM compression even for HDR textures with an alpha channel. To perform this, the alpha channel is discarded on import.

**Note:** Only effective on Radiance HDR (`.hdr`) and OpenEXR (`.exr`) images.

----

[bool](class_bool.md) **compress/high_quality** = `false` [🔗](class_resourceimporterlayeredtexture.md)

If `true`, uses BPTC compression on desktop platforms and ASTC compression on mobile platforms. When using BPTC, BC7 is used for SDR textures and BC6H is used for HDR textures.

If `false`, uses the faster but lower-quality S3TC compression on desktop platforms and ETC2 on mobile/web platforms. When using S3TC, DXT1 (BC1) is used for opaque textures and DXT5 (BC3) is used for transparent or normal map (RGTC) textures.

BPTC and ASTC support VRAM compression for HDR textures, but S3TC and ETC2 do not (see [compress/hdr_compression](class_resourceimporterlayeredtexture.md)).

----

[int](class_int.md) **compress/high_quality_mode** = `0` [🔗](class_resourceimporterlayeredtexture.md)

Controls the priorities of the VRAM compression when [compress/high_quality](class_resourceimporterlayeredtexture.md) is enabled.

**Automatic:** Automatically adjusts the quality level based on the number of unique color channels present in the image. For ASTC, this corresponds to picking 8×8 when only one channel is detected (R, L), 6×6 when two channels are detected (RG, LA), and 4×4 in all other cases.

**Max Quality:** Prioritizes highest quality over compression. For ASTC, this corresponds to using a 4×4 block size.

**Compressed:** Prioritizes some compression over quality. For ASTC, this corresponds to using a 6×6 block size.

**Max Compression:** Prioritizes highest compression over quality. For ASTC, this corresponds to using an 8×8 block size.

**Note:** Currently, only the ASTC compressor uses this setting. Other compressors will ignore it.

----

[float](class_float.md) **compress/lossy_quality** = `0.7` [🔗](class_resourceimporterlayeredtexture.md)

The quality to use when using the **Lossy** compression mode. Higher values result in better quality, at the cost of larger file sizes. Lossy quality does not affect memory usage of the imported texture, only its file size on disk.

----

[int](class_int.md) **compress/mode** = `1` [🔗](class_resourceimporterlayeredtexture.md)

The compression mode to use. Each compression mode provides a different tradeoff:

**Lossless**: Original quality, high memory usage, high size on disk, fast import.

**Lossy:** Reduced quality, high memory usage, low size on disk, fast import.

**VRAM Compressed:** Reduced quality, low memory usage, low size on disk, slowest import. Only use for textures in 3D scenes, not for 2D elements.

**VRAM Uncompressed:** Original quality, high memory usage, highest size on disk, fastest import.

**Basis Universal:** Reduced quality, low memory usage, lowest size on disk, slow import. Only use for textures in 3D scenes, not for 2D elements.

See [Compress mode](../tutorials/assets_pipeline/importing_images.html#compress-mode) in the manual for more details.

----

[float](class_float.md) **compress/rdo_quality_loss** = `0.0` [🔗](class_resourceimporterlayeredtexture.md)

If greater than or equal to `0.01`, enables Rate-Distortion Optimization (RDO) to reduce file size. Higher values result in smaller file sizes but lower quality.

**Note:** Enabling RDO makes encoding times significantly longer, especially when the image is large.

See also [ProjectSettings.rendering/textures/basis_universal/rdo_dict_size](class_projectsettings.md) and [ProjectSettings.rendering/textures/basis_universal/zstd_supercompression_level](class_projectsettings.md) if you want to reduce the file size further.

----

[int](class_int.md) **compress/uastc_level** = `0` [🔗](class_resourceimporterlayeredtexture.md)

The UASTC encoding level. Higher values result in better quality but make encoding times longer.

----

[bool](class_bool.md) **mipmaps/generate** = `true` [🔗](class_resourceimporterlayeredtexture.md)

If `true`, smaller versions of the texture are generated on import. For example, a 64×64 texture will generate 6 mipmaps (32×32, 16×16, 8×8, 4×4, 2×2, 1×1). This has several benefits:

- Textures will not become grainy in the distance (in 3D), or if scaled down due to [Camera2D](class_camera2d.md) zoom or [CanvasItem](class_canvasitem.md) scale (in 2D).

- Performance will improve if the texture is displayed in the distance, since sampling smaller versions of the original texture is faster and requires less memory bandwidth.

The downside of mipmaps is that they increase memory usage by roughly 33% (for [Texture2DArray](class_texture2darray.md), [Cubemap](class_cubemap.md) and [CubemapArray](class_cubemaparray.md)) or 14% (for [Texture3D](class_texture3d.md)).

It's recommended to enable mipmaps in 3D. However, in 2D, this should only be enabled if your project visibly benefits from having mipmaps enabled. If the camera never zooms out significantly, there won't be a benefit to enabling mipmaps but memory usage will increase.

----

[int](class_int.md) **mipmaps/limit** = `-1` [🔗](class_resourceimporterlayeredtexture.md)

Unimplemented. This currently has no effect when changed.

----

[int](class_int.md) **slices/arrangement** = `1` [🔗](class_resourceimporterlayeredtexture.md)

Controls how the cubemap's texture is internally laid out. When using high-resolution cubemaps, **2×3** and **3×2** are less prone to exceeding hardware texture size limits compared to **1×6** and **6×1**.
