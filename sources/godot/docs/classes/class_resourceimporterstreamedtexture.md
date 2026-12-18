---
title: "ResourceImporterStreamedTexture"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceimporterstreamedtexture.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceimporterstreamedtexture.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceimporterstreamedtexture.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 9c488f5ec50b3f1fd10798c73a372de9c1bf250519ee530692252fb63830a6fc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceImporterStreamedTexture

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [ResourceImporter](class_resourceimporter.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Imports an image as a streaming-capable texture for dynamic mipmap loading.

## Description

This importer creates [StreamedTexture2D](class_streamedtexture2d.md) resources that support dynamic mipmap streaming. When texture streaming is enabled in the Project Settings ([ProjectSettings.rendering/textures/streaming/enabled](class_projectsettings.md)), these textures can have their mipmap levels dynamically loaded and unloaded based on usage, significantly reducing VRAM consumption for projects with many large textures.

The streaming system monitors which textures are visible in each frame and loads appropriate mipmap levels accordingly. Textures that are far from the camera or not currently visible have their higher-resolution mipmap levels unloaded, while textures being displayed up close are loaded at higher resolutions.

For textures that don't need streaming support, use [ResourceImporterTexture](class_resourceimportertexture.md) instead.

## Properties

| [int](class_int.md) | [compress/channel_pack](class_resourceimporterstreamedtexture.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [compress/hdr_compression](class_resourceimporterstreamedtexture.md) | `1` |
| [bool](class_bool.md) | [compress/high_quality](class_resourceimporterstreamedtexture.md) | `false` |
| [int](class_int.md) | [compress/normal_map](class_resourceimporterstreamedtexture.md) | `0` |
| [int](class_int.md) | [roughness/mode](class_resourceimporterstreamedtexture.md) | `0` |
| [String](class_string.md) | [roughness/src_normal](class_resourceimporterstreamedtexture.md) | `""` |
| [int](class_int.md) | [streaming/max_lod_override](class_resourceimporterstreamedtexture.md) | `0` |
| [int](class_int.md) | [streaming/min_lod_override](class_resourceimporterstreamedtexture.md) | `0` |

----

## Property Descriptions

[int](class_int.md) **compress/channel_pack** = `0` [🔗](class_resourceimporterstreamedtexture.md)

Controls how color channels should be used in the imported texture.

**sRGB Friendly:** Prevents the R and RG color formats from being used, as they do not support nonlinear sRGB encoding.

**Optimized:** Allows the RG color format to be used if the texture does not use the blue channel. This reduces memory usage if the texture's blue channel can be discarded (all pixels must have a blue value of `0`).

----

[int](class_int.md) **compress/hdr_compression** = `1` [🔗](class_resourceimporterstreamedtexture.md)

Controls how VRAM compression should be performed for HDR images.

**Disabled:** Never use VRAM compression for HDR textures, regardless of whether they're opaque or transparent. Instead, the texture is converted to RGBE9995 (9-bits per channel + 5-bit exponent = 32 bits per pixel) to reduce memory usage compared to a half-float or single-precision float image format.

**Opaque Only:** Only uses VRAM compression for opaque HDR textures. This is due to a limitation of HDR formats, as there is no VRAM-compressed HDR format that supports transparency at the same time.

**Always:** Force VRAM compression even for HDR textures with an alpha channel. To perform this, the alpha channel is discarded on import.

**Note:** Only effective on Radiance HDR (`.hdr`) and OpenEXR (`.exr`) images.

----

[bool](class_bool.md) **compress/high_quality** = `false` [🔗](class_resourceimporterstreamedtexture.md)

If `true`, uses BPTC compression on desktop platforms and ASTC compression on mobile platforms. When using BPTC, BC7 is used for SDR textures and BC6H is used for HDR textures.

If `false`, uses the faster but lower-quality S3TC compression on desktop platforms and ETC2 on mobile/web platforms. When using S3TC, DXT1 (BC1) is used for opaque textures and DXT5 (BC3) is used for transparent or normal map (RGTC) textures.

BPTC and ASTC support VRAM compression for HDR textures, but S3TC and ETC2 do not (see [compress/hdr_compression](class_resourceimporterstreamedtexture.md)).

----

[int](class_int.md) **compress/normal_map** = `0` [🔗](class_resourceimporterstreamedtexture.md)

When using a texture as normal map, only the red and green channels are required. Given regular texture compression algorithms produce artifacts that don't look that nice in normal maps, the RGTC compression format is the best fit for this data. Forcing this option to Enable will make Godot import the image as RGTC compressed. By default, it's set to Detect. This means that if the texture is ever detected to be used as a normal map, it will be changed to Enable and reimported automatically.

----

[int](class_int.md) **roughness/mode** = `0` [🔗](class_resourceimporterstreamedtexture.md)

The color channel to consider as a roughness map in this texture. Only effective if Roughness > Src Normal is not empty.

----

[String](class_string.md) **roughness/src_normal** = `""` [🔗](class_resourceimporterstreamedtexture.md)

The path to the texture to consider as a normal map for roughness filtering on import. Specifying this can help decrease specular aliasing slightly in 3D.

----

[int](class_int.md) **streaming/max_lod_override** = `0` [🔗](class_resourceimporterstreamedtexture.md)

The maximum LOD (mipmap level) that can be loaded for this texture. Lower values allow higher resolution. A value of `0` uses the global setting from [ProjectSettings.rendering/textures/streaming/max_lod](class_projectsettings.md). Values `1` to `14` correspond to LOD levels `0` to `13`.

----

[int](class_int.md) **streaming/min_lod_override** = `0` [🔗](class_resourceimporterstreamedtexture.md)

The minimum LOD (mipmap level) the texture starts at when loaded. Higher values result in lower initial resolution. A value of `0` uses the global setting from [ProjectSettings.rendering/textures/streaming/min_lod](class_projectsettings.md). Values `1` to `14` correspond to LOD levels `0` to `13`.
