---
title: "TextureStreaming"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_texturestreaming.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_texturestreaming.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_texturestreaming.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3e44aa1a9f2ea08f20960613b9757c6a4d2a0dab472de8333858c858fa20581c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# TextureStreaming

**Experimental:** This class may be changed or removed in future versions.

**Inherits:** [Object](class_object.md)

Manages dynamic texture mipmap streaming to optimize VRAM usage.

## Description

The TextureStreaming singleton manages dynamic loading and unloading of texture mipmap levels based on what is visible in the current frame. This allows projects with many large textures to significantly reduce VRAM usage while maintaining visual quality for visible textures.

Texture streaming works by analyzing shader feedback to determine which textures are actively being used and at what resolution they're being displayed. Textures that are far from the camera or not currently visible have their higher-resolution mipmap levels unloaded, while textures being displayed up close are loaded at higher resolutions.

The system includes a memory budget feature that automatically manages texture resolutions to stay within a specified VRAM limit. When the budget is exceeded, the system prioritizes textures based on how recently they were used and how much screen space they occupy.

**Note:** Texture streaming must be enabled in the Project Settings ([ProjectSettings.rendering/textures/streaming/enabled](class_projectsettings.md)) and textures must be imported with streaming support to use this feature.

## Properties

| [int](class_int.md) | [max_lod_override](class_texturestreaming.md) | `-1` |
| --- | --- | --- |
| [int](class_int.md) | [memory_budget_mb_override](class_texturestreaming.md) | `4294967295` |
| [int](class_int.md) | [min_lod_override](class_texturestreaming.md) | `-1` |

## Methods

| \|void\| | [flush_texture_streaming](class_texturestreaming.md)() |
| --- | --- |
| [int](class_int.md) | [get_memory_budget_bytes_used](class_texturestreaming.md)() |

----

## Signals

**flush_completed**() [🔗](class_texturestreaming.md)

Emitted when a texture streaming flush operation finishes, after [flush_texture_streaming()](class_texturestreaming.md) has been called and all managed textures have reached their target resolutions.

----

## Property Descriptions

[int](class_int.md) **max_lod_override** = `-1` [🔗](class_texturestreaming.md)

- |void| **set_max_lod_override**(value\: [int](class_int.md))
- [int](class_int.md) **get_max_lod_override**()

Overrides the maximum LOD (mipmap level) that can be loaded for streamed textures at runtime. Lower values allow higher resolution textures. Valid values are `0` (full resolution) to `13` (lowest resolution). Values outside that range clear the override and use the default from [ProjectSettings.rendering/textures/streaming/max_lod](class_projectsettings.md); when no override is active this property returns `-1`.

----

[int](class_int.md) **memory_budget_mb_override** = `4294967295` [🔗](class_texturestreaming.md)

- |void| **set_memory_budget_mb_override**(value\: [int](class_int.md))
- [int](class_int.md) **get_memory_budget_mb_override**()

Overrides the memory budget for streamed textures at runtime (in megabytes). When the budget is exceeded, the system reduces texture resolution to stay within the limit. A value of `UINT32_MAX` (`4294967295`, the maximum unsigned 32-bit integer) disables the override and uses the default from [ProjectSettings.rendering/textures/streaming/memory_budget_mb](class_projectsettings.md).

----

[int](class_int.md) **min_lod_override** = `-1` [🔗](class_texturestreaming.md)

- |void| **set_min_lod_override**(value\: [int](class_int.md))
- [int](class_int.md) **get_min_lod_override**()

Overrides the minimum LOD (mipmap level) that textures start at when loaded. Higher values result in lower initial resolution. Valid values are `0` (full resolution) to `13` (lowest resolution). Values outside that range clear the override and use the default from [ProjectSettings.rendering/textures/streaming/min_lod](class_projectsettings.md); when no override is active this property returns `-1`.

----

## Method Descriptions

|void| **flush_texture_streaming**() [🔗](class_texturestreaming.md)

Forces all currently queued texture streaming operations to complete immediately, bypassing the normal gradual transition and I/O throttling. This immediately loads or unloads mipmap levels to reach the target resolution for all managed textures, then emits the [flush_completed](class_texturestreaming.md) signal. Useful during loading screens or when teleporting the player to ensure all textures are at their optimal resolution without a visible transition.

----

[int](class_int.md) **get_memory_budget_bytes_used**() [🔗](class_texturestreaming.md)

Returns the current VRAM usage of streamed textures in bytes. This represents the total memory consumed by all streamed textures at their currently loaded mipmap levels.
