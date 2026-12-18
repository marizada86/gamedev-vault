---
title: "List of features"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: about/list_of_features.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/about/list_of_features.rst
vault_page_url: https://docs.godotengine.org/en/latest/about/list_of_features.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 99ff321e66c38defae48f0beda0dd3c11f97779e4f0146a177ed894bb82b3e53
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# List of features

This page aims to list **all** features currently supported by Godot.

> **Note**
> This page lists features supported by the current stable version of
> Godot. Some of these features are not available in the
> [3.x release series](https://docs.godotengine.org/en/3.6/about/list_of_features.html).

## Platforms

> **See also**
> See [System requirements](system_requirements.md) for hardware and software version requirements.

> **Note**
> For information about console support, see the [Godot website](https://godotengine.org/consoles/).

**Can run both the editor and exported projects:**

- Windows (x86 and ARM, 64-bit and 32-bit).
- macOS (x86 and ARM, 64-bit only).
- Linux (x86 and ARM, 64-bit and 32-bit).

   - Binaries are statically linked and can run on any distribution if compiled
     on an old enough base distribution.
   - Official binaries are compiled using the
     [Godot Engine buildroot](https://github.com/godotengine/buildroot),
     allowing for binaries that work across common Linux distributions.

- Android (editor support is experimental).
- [Web browsers](../tutorials/editor/using_the_web_editor.md). Experimental in 4.0,
  using Godot 3.x is recommended instead when targeting HTML5.

> **Note**
> Linux supports rv64 (RISC-V), ppc64 & ppc32 (PowerPC), and loongarch64. However
> you must compile the editor for that platform (as well as export templates)
> yourself, no official downloads are currently provided. RISC-V compiling
> instructions can be found on the [Compiling for Linux, \*BSD](../engine_details/development/compiling/compiling_for_linuxbsd.md) page.

**Runs exported projects:**

- iOS.

Godot aims to be as platform-independent as possible and can be
[ported to new platforms](../engine_details/engine_api/custom_platform_ports.md) with relative ease.

> **Note**
> Projects written in C# using Godot 4 currently cannot be exported to the
> web platform. To use C# on that platform, consider Godot 3 instead.
> Android and iOS platform support is available as of Godot 4.2, but is
> experimental and [some limitations apply](../tutorials/scripting/c_sharp/index.md).

## Editor

**Features:**

- Scene tree editor.
- Built-in script editor. Also supports editing text files and using custom
  syntax highlighters.
- Support for [external script editors](../tutorials/editor/external_editor.md) such as
  Visual Studio Code or Vim.
- GDScript [debugger](../tutorials/scripting/debug/debugger_panel.md).

   - Supports debugging in threads.

- GDScript symbol renaming (refactoring).
- Visual profiler with CPU and GPU time indications for each step of the
  rendering pipeline.
- Performance monitoring tools, including
  [custom performance monitors](../tutorials/scripting/debug/custom_performance_monitors.md).
- Supports [tracing profilers](../engine_details/development/profiling/index.md) like
  [Tracy](../engine_details/development/profiling/tracy.md) and [Perfetto](../engine_details/development/profiling/perfetto.md) for deeper optimization tasks.
- Any script can be [run in the editor](../tutorials/plugins/running_code_in_the_editor.md)
  and provide custom functionality such as clickable buttons in the inspector,
  without needing to create an editor plugin.
- Live script reloading.
- Live scene editing.

   - Changes *will* reflect in the editor and *will* be kept after closing the running project.

- Live camera replication (disabled by default).

   - Move the in-editor camera and see the result in the running project.

- Remote inspector.

   - Changes *won't* reflect in the editor and *won't* be kept after closing the running project.

- Run multiple simultaneous project instances from a single editor instance
  (useful for client/server testing).
- Optional [game embedding](../tutorials/editor/game_embedding.md) to run the project in a panel within the editor.

  - Select 2D and 3D nodes in the project's viewport to inspect them in the editor.
  - Move the camera within the project using the 2D and 3D camera overrides.
  - Supports time scale adjustments, pausing, and frame advance.
  - Supports muting the project.

- Ruler tool to measure distances in 2D and 3D.
- Vertex snapping support in 3D.
- Support for following the selection as it moves in 3D by using Focus Selection twice.
- Built-in offline class reference documentation.
- Use the editor in dozens of languages contributed by the community.

**Plugins:**

- Editor plugins can be downloaded from the
  [Asset Store](../community/asset_store/what_is_asset_store.md) to extend editor functionality.
- [Create your own plugins](../tutorials/plugins/editor/making_plugins.md) using GDScript to add new
  features or speed up your workflow.
- [Download projects from the Asset Store](../community/asset_store/using_in_editor.md)
  in the Project Manager and import them directly.

## Rendering

Godot 4 includes three renderers:

- **Forward+**. The most advanced renderer, suited for desktop platforms only.
  Used by default on desktop platforms. This renderer uses **Vulkan**, **Direct3D 12**,
  or **Metal** as the rendering driver, and it uses the **RenderingDevice** backend.
- **Mobile**. Fewer features, but renders simple scenes faster. Suited for mobile
  and desktop platforms. Used by default on mobile platforms. This renderer uses
  **Vulkan**, **Direct3D 12**, or **Metal** as the rendering driver, and it uses
  the **RenderingDevice** backend.
- **Compatibility**, sometimes called **GL Compatibility**. The least advanced
  renderer, suited for low-end desktop and mobile platforms. Used by default on
  the web platform. This renderer uses **OpenGL** as the rendering driver.

> **See also**
> See [Overview of renderers](../tutorials/rendering/renderers.md) for a detailed comparison of the rendering methods.

## 2D graphics

- Sprite, polygon and line rendering.

   - High-level tools to draw lines and polygons such as
     [Polygon2D](../classes/class_polygon2d.md) and [Line2D](../classes/class_line2d.md), with support for texturing.

- [AnimatedSprite2D](../classes/class_animatedsprite2d.md) as a helper for creating animated sprites.
- Parallax layers.

   - Pseudo-3D support including preview in the editor.

- [2D lighting](../tutorials/2d/2d_lights_and_shadows.md) with normal maps and specular maps.

   - Point (omni/spot) and directional 2D lights.
   - Hard or soft shadows (adjustable on a per-light basis).
   - Custom shaders can access a real-time SDF (Signed Distance Field)
     representation of the 2D scene based on [LightOccluder2D](../classes/class_lightoccluder2d.md) nodes,
     which can be used for improved 2D lighting effects including 2D global illumination.

- [Font rendering](../tutorials/ui/gui_using_fonts.md) using bitmaps, rasterization using FreeType
  or multi-channel signed distance fields (MSDF).

   - Bitmap fonts can be exported using tools like BMFont, or imported from images
     (for fixed-width fonts only).
   - Dynamic fonts support monochrome fonts as well as colored fonts (e.g. for emoji).
     Supported formats are TTF, OTF, WOFF1 and WOFF2.
   - Dynamic fonts support optional font outlines with adjustable width and color.
   - Dynamic fonts support variable fonts and OpenType features including ligatures.
   - Dynamic fonts support simulated bold and italic when the font file lacks
     those styles.
   - Dynamic fonts support oversampling to keep fonts sharp at higher resolutions.
   - Dynamic fonts support subpixel positioning to make fonts crisper at low sizes.
   - Dynamic fonts support LCD subpixel optimizations to make fonts even crisper at low sizes.
   - Signed distance field fonts can be scaled at any resolution without
     requiring re-rasterization. Multi-channel usage makes SDF fonts scale down
     to lower sizes better compared to monochrome SDF fonts.

- [Oversampling](../tutorials/rendering/multiple_resolutions.md) for SVG images
  using the [DPITexture](../classes/class_dpitexture.md) import type. This allows for sharper results when scaling
  up the texture by re-rasterizing the SVG source image to a new resolution at run-time.

  - Oversampling can optionally take individual [CanvasItem](../classes/class_canvasitem.md) scales into
    account for crisper rendering when scaling nodes.

- GPU-based [particles](../tutorials/2d/particle_systems_2d.md) with support for
  [custom particle shaders](../tutorials/shaders/shader_reference/particle_shader.md).
- CPU-based particles.
- Optional [2D HDR rendering](../tutorials/3d/environment_and_post_processing.md)
  for better glow capabilities.
- Optional debanding to reduce banding artifacts in gradients.
- [HDR output](../tutorials/rendering/hdr_output.md) on supported platforms and renderers.

## 2D tools

- [TileMaps](../tutorials/2d/using_tilemaps.md) for 2D tile-based level design.
- 2D camera with built-in smoothing and drag margins.
- Path2D node to represent a path in 2D space.

   - Can be drawn in the editor or generated procedurally.
   - PathFollow2D node to make nodes follow a Path2D.

- [2D geometry helper class](../classes/class_geometry2d.md).

## 2D physics

**Physics bodies:**

- Static bodies.
- Animatable bodies (for objects moving only by script or animation, such as doors and platforms).
- Rigid bodies.
- Character bodies.
- Joints.
- Areas to detect bodies entering or leaving it.
- [Physics interpolation](../tutorials/physics/interpolation/index.md).

**Collision detection:**

- Built-in shapes: line, box, circle, capsule, world boundary (infinite plane).
- Collision polygons (can be drawn manually or generated from a sprite in the editor).

## 3D graphics

- Linear HDR internal lighting calculations.
- Optional debanding to reduce banding artifacts in gradients.
- [HDR output](../tutorials/rendering/hdr_output.md) on supported platforms and renderers.
- Perspective, orthographic and frustum-offset cameras.
- Experimental support for custom camera projections (designed for XR usage).
- When using the Forward+ renderer, a depth prepass is used to improve
  performance in complex scenes by reducing the cost of overdraw.
- [Variable rate shading](../tutorials/3d/variable_rate_shading.md) on supported GPUs in Forward+ and Mobile.

**Physically-based rendering (built-in material features):**

- Follows the Disney PBR model.
- Supports Burley, Lambert, Lambert Wrap (half-Lambert) and Toon diffuse shading modes.
- Supports Schlick-GGX, Toon and Disabled specular shading modes.
- Uses a roughness-metallic workflow with support for ORM textures.
- Uses horizon specular occlusion (Filament model) to improve material appearance.
- Normal mapping.
- Parallax/relief mapping with automatic level of detail based on distance.
- Detail mapping for the albedo and normal maps.
- Subsurface scattering and transmittance.
- Screen-space refraction with support for material roughness (resulting in blurry refraction).
- Proximity fade (soft particles) and distance fade.
- Distance fade can use alpha blending or dithering to avoid going through
  the transparent pipeline.
- Dithering can be determined on a per-pixel or per-object basis.

**Real-time lighting:**

- [Directional lights](../tutorials/3d/lights_and_shadows.md) (sun/moon).
- [Omnidirectional lights](../tutorials/3d/lights_and_shadows.md).
- [Spot lights](../tutorials/3d/lights_and_shadows.md) with adjustable cone angle and attenuation.
- [Rectangular area lights](../tutorials/3d/lights_and_shadows.md) with an optional texture
  to determine the shape and color.
- Specular, indirect light, and volumetric fog energy can be adjusted on a per-light basis.
- Adjustable light "size" for spherical omni and disc spot lights (will also make shadows
  blurrier with variable penumbra).
- Optional distance fade system to fade distant lights and their shadows, improving performance.
- When using the Forward+ renderer (default on desktop), lights are
  rendered with clustered forward optimizations to decrease their individual cost.
  Clustered rendering also lifts any limits on the number of lights that can be used on a mesh.
- When using the Mobile renderer, up to 8 omni lights, 8 spot lights, and 8 area lights can
  be displayed per mesh resource. Baked lighting can be used to overcome this limit
  if needed.

**Shadow mapping:**

- *DirectionalLight3D:* Orthogonal (fastest), PSSM 2-split and 4-split.
  Supports blending between splits.
- *OmniLight3D:* Dual paraboloid (fast) or cubemap (slower but more accurate).
  Supports colored projector textures in the form of panoramas.
- *SpotLight3D:* Single texture. Supports colored projector textures.
- *AreaLight3D:* Single texture with dual paraboloid distortion to approximate
  the light's shape.
- Shadow normal offset bias and shadow pancaking to decrease the amount of
  visible shadow acne and peter-panning.
- PCSS (Percentage Closer Soft Shadows)-like shadow blur based on the
  light size and distance from the surface the shadow is cast on. Supported for
  all light types.
- Adjustable shadow blur on a per-light basis.
- Optional screen-space contact shadows for additional shadow detail (directional lights only).

**Global illumination with indirect lighting:**

- [Baked lightmaps](../tutorials/3d/global_illumination/using_lightmap_gi.md) (fast, but can't be updated at runtime).

   - Supports baking indirect light only or baking both direct and indirect lighting.
     The bake mode can be adjusted on a per-light basis to allow for hybrid light
     baking setups.
   - Supports lighting dynamic objects using automatic and manually placed probes.
   - Optionally supports directional lighting based on spherical harmonics,
     as well as specular light approximation based on directional lighting.
   - Optionally supports baking a shadowmask for distant static directional shadows.
   - Optional supersampling at bake-time to improve quality and reduce light leaking
     at the cost of increased bake times and memory usage during baking.
   - Lightmaps are baked on the GPU using compute shaders (much faster than
     CPU lightmapping). Baking can only be performed from the editor, not in
     exported projects.
   - Supports GPU-based [denoising](../tutorials/3d/global_illumination/using_lightmap_gi.md)
     with JNLM out of the box, or higher-quality CPU/GPU-based denoising with
     OIDN (requires downloading OIDN separately).
   - Lightmaps are rendered with bicubic filtering to reduce scaling artifacts.

- [Voxel-based GI probes](../tutorials/3d/global_illumination/using_voxel_gi.md). Supports
  dynamic lights *and* dynamic occluders, while also supporting reflections.
  Requires a fast baking step which can be performed in the editor or at
  runtime (including from an exported project).
- [Signed-distance field GI](../tutorials/3d/global_illumination/using_sdfgi.md) designed for large open worlds.
  Supports dynamic lights, but not dynamic occluders. Supports reflections.
  No baking required.
- [Screen-space indirect lighting (SSIL)](../tutorials/3d/environment_and_post_processing.md)
  at half or full resolution. Fully real-time and supports any kind of emissive
  light source (including decals).
- VoxelGI and SDFGI use a deferred pass to allow for rendering GI at half
  resolution to improve performance (while still having functional MSAA support).

**Reflections:**

- Voxel-based reflections (when using GI probes) and SDF-based reflections
  (when using signed distance field GI). Voxel-based reflections are visible
  on transparent surfaces, while rough SDF-based reflections are visible
  on transparent surfaces.
- Fast baked reflections or slow real-time reflections using ReflectionProbe.
  Parallax box correction can optionally be enabled.
- Screen-space reflections with support for material roughness.
- Reflection techniques can be mixed together for greater accuracy or scalability.
- When using the Forward+ renderer (default on desktop), reflection probes are
  rendered with clustered forward optimizations to decrease their individual cost.
  Clustered rendering also lifts any limits on the number of reflection probes
  that can be used on a mesh.
- When using the Mobile renderer, up to 8 reflection probes can be displayed per mesh
  resource. When using the Compatibility renderer, up to 2 reflection probes can
  be displayed per mesh resource.

**Decals:**

- [Supports albedo](../tutorials/3d/using_decals.md), emissive, ORM (Occlusion Roughness Metallic),
  and normal mapping.
- Texture channels are smoothly overlaid on top of the underlying material,
  with support for normal/ORM-only decals.
- Support for normal fade to fade the decal depending on its incidence angle.
- Does not rely on runtime mesh generation. This means decals can be used on
  complex skinned meshes with no performance penalty, even if the decal moves every frame.
- Support for nearest, bilinear, trilinear or anisotropic texture filtering (configured globally).
- Optional distance fade system to fade distant decals, improving performance.
- When using the Forward+ renderer (default on desktop), decals are
  rendered with clustered forward optimizations to decrease their individual cost.
  Clustered rendering also lifts any limits on the number of decals that can be used on a mesh.
- When using the Mobile and Compatibility renderers, up to 8 decals can be
  displayed per mesh resource.

**Sky:**

- Panorama sky (using an HDRI).
- Procedural sky and Physically-based sky that respond to the DirectionalLights in the scene.
- Support for [custom sky shaders](../tutorials/shaders/shader_reference/sky_shader.md), which can be animated.
- The radiance map used for ambient and specular light can be updated in
  real-time depending on the quality settings chosen.

**Fog:**

- Exponential depth fog.
- Exponential height fog.
- Support for automatic fog color depending on the sky color (aerial perspective).
- Support for sun scattering in the fog.
- Support for controlling how much fog rendering should affect the sky, with
  separate controls for traditional and volumetric fog.
- Support for making specific materials ignore fog.

**Volumetric fog:**

- Global [volumetric fog](../tutorials/3d/volumetric_fog.md) that reacts to lights and shadows.
- Volumetric fog can take indirect light into account when using VoxelGI or SDFGI.
- Fog volume nodes that can be placed to add fog to specific areas (or remove fog from specific areas).
  Supported shapes include box, ellipse, cone, cylinder, and 3D texture-based density maps.
- Each fog volume can have its own custom shader.
- Can be used together with traditional fog.

**Particles:**

- GPU-based particles with support for subemitters (2D + 3D), trails (2D + 3D),
  attractors (3D only) and collision (2D + 3D).

  - 3D particle attractor shapes supported: box, sphere and 3D vector fields.
  - 3D particle collision shapes supported: box, sphere, baked signed distance field
    and real-time heightmap (suited for open world weather effects).
  - 2D particle collision is handled using a signed distance field generated in real-time
    based on [LightOccluder2D](../classes/class_lightoccluder2d.md) nodes in the scene.
  - Trails can use the built-in ribbon trail and tube trail meshes, or custom
    meshes with skeletons.
  - Support for custom particle shaders with manual emission.

- CPU-based particles.
- [Trails](../tutorials/3d/using_trail_3d.md) for VFX.

**Post-processing:**

- Tonemapping (Linear, Reinhard, Filmic, ACES, AgX).
- Automatic exposure adjustments based on viewport brightness (and manual exposure override).
- Near and far depth of field with adjustable bokeh simulation (box, hexagon, circle).
- Screen-space ambient occlusion (SSAO) at half or full resolution,
  with support for multi-bounce ambient occlusion approximation.
- Glow/bloom with optional bicubic upscaling and several blend modes available:
  Screen, Soft Light, Add, Replace, Mix.
- Glow can have a colored dirt map texture, acting as a lens dirt effect.
- Glow can be [used as a screen-space blur effect](../tutorials/3d/environment_and_post_processing.md).
- Color correction using a one-dimensional ramp or a 3D LUT texture.
- Roughness limiter to reduce the impact of specular aliasing.
- Brightness, contrast and saturation adjustments.

**Texture filtering:**

- Nearest, bilinear, trilinear or anisotropic filtering.
- Filtering options are defined on a per-use basis, not a per-texture basis.
- Transparent texture mipmaps can optionally
  [preserve alpha test coverage on import](../tutorials/assets_pipeline/importing_images.md),
  which prevents objects from becoming more transparent than intended at a distance.

**Texture VRAM compression:**

- BPTC (for high-quality compression targeting desktop platforms).
- ASTC (for high-quality compression targeting mobile platforms).
- ETC2 (for fast compression targeting mobile platforms).
- S3TC (for fast compression targeting desktop platforms).
- Basis Universal (slow, but only requires one encoding for all platforms).
- Support for [texture streaming](../tutorials/rendering/texture_streaming.md).

**Antialiasing:**

- Temporal [antialiasing](../tutorials/3d/3d_antialiasing.md) (TAA).
- AMD FidelityFX Super Resolution 2.2 [antialiasing](../tutorials/3d/3d_antialiasing.md) (FSR2),
  which can be used at native resolution as a form of high-quality temporal antialiasing.
- Multi-sample antialiasing (MSAA), for both [2D antialiasing](../tutorials/2d/2d_antialiasing.md) and [3D antialiasing](../tutorials/3d/3d_antialiasing.md).
- Fast approximate antialiasing (FXAA).
- Super-sample antialiasing (SSAA) using bilinear 3D scaling and a 3D resolution scale above 1.0.
- Alpha antialiasing, MSAA alpha to coverage and alpha hashing on a per-material basis.

**Resolution scaling:**

- Support for [rendering 3D at a lower resolution](../tutorials/3d/resolution_scaling.md)
  while keeping 2D rendering at the original scale. This can be used to improve
  performance on low-end systems or improve visuals on high-end systems.
- Resolution scaling uses nearest-neighbor filtering, bilinear filtering,
  AMD FidelityFX Super Resolution 1.0 (FSR1), or AMD FidelityFX Super Resolution 2.2.1
  (FSR2).
- Texture mipmap LOD bias is adjusted automatically to improve quality at lower
  resolution scales. It can also be modified with a manual offset.

Most effects listed above can be adjusted for better performance or to further
improve quality. This can be helpful when
[using Godot for offline rendering](../tutorials/animation/creating_movies.md).

## 3D tools

- Built-in meshes: cube, cylinder/cone, (hemi)sphere, prism, plane, quad, torus, ribbon, tube.
- [GridMaps](../tutorials/3d/using_gridmaps.md) for 3D tile-based level design.
- [Constructive solid geometry](../tutorials/3d/csg_tools.md) (intended for prototyping).
- Tools for [procedural geometry generation](../tutorials/3d/procedural_geometry/index.md).
- Path3D node to represent a path in 3D space.

   - Can be drawn in the editor or generated procedurally.
   - PathFollow3D node to make nodes follow a Path3D.

- [3D geometry helper class](../classes/class_geometry3d.md).
- Support for exporting the current scene as a glTF 2.0 file, both from the editor
  and at runtime from an exported project.

## 3D physics

**Physics bodies:**

- Static bodies.
- Animatable bodies (for objects moving only by script or animation, such as doors and platforms).
- Rigid bodies.
- Character bodies.
- Vehicle bodies (intended for arcade physics, not simulation).
- Joints.
- [Soft bodies](../tutorials/physics/soft_body.md).
- [Ragdolls](../tutorials/physics/ragdoll_system.md).
- Areas to detect bodies entering or leaving it.
- [Physics interpolation](../tutorials/physics/interpolation/index.md).

**Collision detection:**

- Built-in shapes: cuboid, sphere, capsule, cylinder, world boundary (infinite plane).
- Generate triangle collision shapes for any mesh from the editor.
- Generate one or several convex collision shapes for any mesh from the editor.

## Shaders

- *2D:* Custom vertex, fragment, and light shaders.
- *3D:* Custom vertex, fragment, light, sky, and fog shaders.
- Custom shaders can procedurally generate and modify textures in real-time using
  [DrawableTexture2D](../classes/class_drawabletexture2d.md).
- Text-based shaders using a [shader language inspired by GLSL](../tutorials/shaders/shader_reference/shading_language.md).
- Syntax highlighting is provided on GitHub by using `gdshader`
  as the language name in a Markdown code block.
- Visual shader editor.

   - Support for [visual shader plugins](../tutorials/plugins/editor/visual_shader_plugins.md).
   - Visual shaders can make use of node groups (also known as subgraphs or functions)
     to organize and reuse parts of the shader.

## Scripting

**General:**

- Object-oriented design pattern with scripts extending nodes.
- Signals and groups for communicating between scripts.
- Support for [cross-language scripting](../tutorials/scripting/cross_language_scripting.md).
- Many 2D, 3D and 4D linear algebra data types such as vectors and transforms.
- [Expression language](../tutorials/scripting/evaluating_expressions.md) to evaluate simple
  expressions within the engine, independently of any scripting language.
- Regular expressions with [RegEx](../classes/class_regex.md).
- Fuzzy search with [FuzzySearch](../classes/class_fuzzysearch.md).
- Over 100 common math helper methods in [@GlobalScope](../classes/class_@globalscope.md), tailored for
  game development.
- [Random number generation](../tutorials/math/random_number_generation.md).

[GDScript:](../tutorials/scripting/gdscript/index.md)

- [High-level interpreted language](../tutorials/scripting/gdscript/gdscript_basics.md) with
  [optional static typing](../tutorials/scripting/gdscript/static_typing.md).
- Syntax inspired by Python. However, GDScript is **not** based on Python.
- Syntax highlighting is provided on GitHub by using `gdscript`
  as the language name in a Markdown code block.
- [Use threads](../tutorials/performance/using_multiple_threads.md) to perform asynchronous actions
  or make use of multiple processor cores.

[C#:](../tutorials/scripting/c_sharp/index.md)

- Packaged in a separate binary to keep file sizes and dependencies down.
- Supports .NET 10 and higher.

   - Full support for the C# 14.0 syntax and features.

- Supports Windows, Linux, and macOS. Since Godot 4.2, experimental support for
  Android and iOS is also available.

   - On the iOS platform only some architectures are supported: `arm64`.
   - The web platform is currently unsupported. To use C# on that platform,
     consider Godot 3 instead.

- Using an external editor is recommended to benefit from IDE functionality.

**GDExtension (C, C++, Rust, D, ...):**

- When you need it, link to native libraries for higher performance and third-party
  integrations.

   - For scripting game logic, GDScript or C# are recommended if their
     performance is suitable.

- Official GDExtension bindings for [C++](https://github.com/godotengine/godot-cpp).

   - Official bindings support SCons and CMake as build systems.

- Actively developed GDExtension bindings for [D](https://github.com/godot-dlang/godot-dlang),
  [Swift](https://github.com/migueldeicaza/SwiftGodot), and [Rust](https://github.com/godot-rust/gdextension)
  bindings provided by the community. (Some of these bindings may be experimental and not production-ready).

## Audio

**Features:**

- Mono, stereo, 5.1 and 7.1 output.
- Non-positional and positional playback in 2D and 3D.

   - Optional Doppler effect in 2D and 3D.

- Support for re-routable [audio buses](../tutorials/audio/audio_buses.md) and effects
  with dozens of effects included.
- Support for polyphony (playing several sounds from a single [AudioStreamPlayer](../classes/class_audiostreamplayer.md)
  node).
- Support for random volume and pitch.
- Support for real-time pitch scaling.
- Support for sequential/random sample selection with
  [AudioStreamRandomizer](../classes/class_audiostreamrandomizer.md), including repetition prevention when using
  random sample selection.
- [AudioListener2D](../classes/class_audiolistener2d.md) and [AudioListener3D](../classes/class_audiolistener3d.md) nodes to listen from a position
  different from the camera.
- Support for [procedural audio generation](../classes/class_audiostreamgenerator.md).
- Audio input to record microphones.
- [Text to speech](../tutorials/audio/text_to_speech.md) using platform-provided TTS engines.
- MIDI input.

   - No support for MIDI output yet.

**APIs used:**

- *Windows:* WASAPI.
- *macOS:* CoreAudio.
- *Linux:* PulseAudio or ALSA.

## Import

- Support for [custom import plugins](../tutorials/plugins/editor/import_plugins.md).

**Formats:**

- *Images:* See [Importing images](../tutorials/assets_pipeline/importing_images.md).
- *Audio:*

   - WAV with optional QOA (Quite OK Audio) or IMA-ADPCM compression.
   - Ogg Vorbis.
   - MP3.

- *3D scenes:* See [Importing 3D scenes](../tutorials/assets_pipeline/importing_3d_scenes/index.md).

   - glTF 2.0 *(recommended)*.
   - `.blend` (by calling Blender's glTF export functionality transparently).
   - FBX (by calling [FBX2glTF](https://github.com/godotengine/FBX2glTF) transparently).
   - Collada (.dae).
   - Wavefront OBJ (static scenes only, can be loaded directly as a mesh or imported as a 3D scene).

- Support for loading glTF 2.0 scenes at runtime, including from an exported project.
- 3D meshes use [Mikktspace](http://www.mikktspace.com/) to generate tangents
  on import, which ensures consistency with other 3D applications such as Blender.

## Input

- [Input mapping system](../tutorials/inputs/input_examples.md) using hardcoded input events
  or remappable input actions.

   - Axis values can be mapped to two different actions with a configurable deadzone.
   - Use the same code to support both keyboards and gamepads.

- Keyboard input.

   - Keys can be mapped in "physical" mode to be independent of the keyboard layout.

- Mouse input.

   - The mouse cursor can be visible, hidden, captured or confined within the window.
   - The mouse cursor's appearance can be changed to a custom image or one of the
     system cursors.
   - When captured, raw input is used on Windows and Linux to sidestep the OS'
     mouse acceleration settings.

- [Gamepad input](../tutorials/inputs/controllers_gamepads_joysticks.md)
  (up to 8 simultaneous controllers).

  - Support for [changing the LED color](../tutorials/inputs/controller_features.md)
    on supported controllers.
  - Support for [reading motion sensors](../tutorials/inputs/controller_features.md)
    on supported controllers (used to implement gyro aiming).
  - Support for [reading touchpad input](../tutorials/inputs/controller_features.md)
    on supported controllers.

- Pen/tablet input with pressure and tilt support.

## Navigation

- A* algorithm in [2D](../classes/class_astar2d.md) and [3D](../classes/class_astar3d.md).
- Navigation meshes with dynamic obstacle avoidance in
  [2D](../tutorials/navigation/navigation_introduction_2d.md) and [3D](../tutorials/navigation/navigation_introduction_3d.md).
- Generate navigation meshes from the editor or at runtime (including from an exported project).

## Networking

- Low-level TCP networking using [StreamPeer](../classes/class_streampeer.md) and [TCPServer](../classes/class_tcpserver.md).
- Low-level UDP networking using [PacketPeer](../classes/class_packetpeer.md) and [UDPServer](../classes/class_udpserver.md).
- Low-level HTTP requests using [HTTPClient](../classes/class_httpclient.md).
- High-level HTTP requests using [HTTPRequest](../classes/class_httprequest.md).

   - Supports HTTPS out of the box using bundled certificates.

- [High-level multiplayer](../tutorials/networking/high_level_multiplayer.md) API using UDP and ENet.

   - Automatic replication using remote procedure calls (RPCs).
   - Supports unreliable, reliable and ordered transfers.

- [WebSocket](../tutorials/networking/websocket.md) client and server, available on all platforms.
- [WebRTC](../tutorials/networking/webrtc.md) client and server, available on all platforms.
- Support for [UPnP](../classes/class_upnp.md) to sidestep the requirement to forward ports
  when hosting a server behind a NAT.

## Internationalization

- Full support for Unicode including emoji.
- Support for loading system fonts on Windows, macOS, and Linux.

  - By default, system fonts are used as a fallback to display unsupported
    characters. This allows proper display of multilingual text without
    having to bundle large font files with a project.

- Store localization strings using [CSV](../tutorials/i18n/internationalizing_games.md)
  or [gettext](../tutorials/i18n/localization_using_gettext.md).

  - Support for generating gettext POT and PO files from the editor.

- Use localized strings in your project automatically in GUI elements or by
  using the `tr()` function.
- Support for pluralization and translation contexts.
- Support for [bidirectional typesetting](../tutorials/i18n/internationalizing_games.md),
  text shaping and OpenType localized forms.
- Automatic UI mirroring for right-to-left locales.
- Support for [pseudolocalization](../tutorials/i18n/pseudolocalization.md) to test your project
  for i18n-friendliness.

## Windowing and OS integration

- Spawn multiple independent windows within a single process.
- Move, resize, minimize, and maximize windows spawned by the project.
- Change the window title and icon.
- Create transparent windows to use as overlays, with polygon-based
  mouse passthrough support.
- Request attention (will cause the title bar to blink on most platforms).
- Fullscreen mode (borderless and exclusive).
- Borderless windows (fullscreen or non-fullscreen).
- Keep a window always on top.
- Make a window ignore focus (useful for overlays).
- Declare a window as a popup (hidden from task switcher)
  or exclusive (prevents interacting with other windows from the same process).
- Native file dialog support on Windows, macOS, Linux, and Android.
- Desktop notification (toast) support on Windows and macOS.
- Tray icon support on Windows and macOS.
- Taskbar/Dock progress reporting on Windows and macOS.
- Global menu integration on macOS.
- Client-side decorations on macOS.
- Execute commands in a blocking or non-blocking manner (including running
  multiple instances of the same project).
- Open file paths and URLs using default or custom protocol handlers (if registered on the system).
- Parse custom command line arguments.
- Support for screen readers on Windows, macOS, and Linux with [AccessibilityServer](../classes/class_accessibilityserver.md).
- Any Godot binary (editor or exported project) can be
  [used as a headless server](../tutorials/export/exporting_for_dedicated_servers.md)
  by starting it with the `--headless` command line argument.
  This allows running the engine without a GPU or display server.

> **See also**
> See [Creating applications](../tutorials/ui/creating_applications.md) for details on using these features.

## Mobile

- [Virtual joystick](../classes/class_virtualjoystick.md) and [buttons](../classes/class_touchscreenbutton.md)
  for touch input.
- In-app purchases on [Android](../tutorials/platform/android/android_in_app_purchases.md)
  and [iOS](https://github.com/godot-sdk-integrations/godot-storekit2).
- Support for advertisements using third-party modules.
- Support for picture-in-picture mode on Android.

## XR support (AR and VR)

- Support for desktop headsets using [OpenXR](../tutorials/xr/setting_up_xr.md). If a headset
  works with SteamVR, it should work with Godot.

   - Godot also supports Quest over Link, AndroidXR Direct Preview, and Pico
     Connect.

- Support for [Android-based headsets](../tutorials/xr/deploying_to_android.md) using OpenXR.
  Including support for the following standalone headsets:

   - Meta Quest 1/2/3 and Pro
   - Pico 4/4 Ultra
   - Magic Leap 2
   - Lynx R1
   - HTC Vive Focus Vision
   - Android XR headsets

- Support for the XREAL Aura optical see-through glasses on Android XR.

- Support for the Linux-based standalone Steam Frame using OpenXR.

- Limited support for visionOS Apple headsets.

  - Currently only exporting an application for use on a flat plane within the
    headset is supported. Immersive experiences are not supported.

- Other devices supported through an XR plugin structure.
- Various advanced toolkits are available that implement common features required by XR applications.

## GUI system

Godot's GUI is built using the same Control nodes used to make games in Godot.
The editor UI can easily be extended in many ways using add-ons.

**Nodes:**

- Buttons.
- Checkboxes, check buttons, radio buttons.
- Text entry using [LineEdit](../classes/class_lineedit.md) (single line), [TextEdit](../classes/class_textedit.md)
  (multiple lines), and [CodeEdit](../classes/class_codeedit.md) (supports syntax highlighting,
  line numbers, and more).
- Dropdown menus using [PopupMenu](../classes/class_popupmenu.md) and [OptionButton](../classes/class_optionbutton.md)
  with support for an optional search bar.
- Scrollbars.
- Labels.
- RichTextLabel for [text formatted using BBCode](../tutorials/ui/bbcode_in_richtextlabel.md),
  with support for animated custom effects.
- Trees (can also be used to represent tables).
- Color picker with RGB, HSV, and OKHSL modes, as well as custom color palettes.
- Controls can be rotated and scaled.
- Drag-and-drop support.
- Touchscreen support in many control nodes, with intuitive actions.

**Sizing:**

- Anchors to keep GUI elements in a specific corner, edge or centered.
- Containers to place GUI elements automatically following certain rules.

   - [Stack](../classes/class_boxcontainer.md) layouts.
   - [Grid](../classes/class_gridcontainer.md) layouts.
   - [Flow](../classes/class_flowcontainer.md) layouts (similar to autowrapping text).
   - [Margin](../classes/class_margincontainer.md), [centered](../classes/class_centercontainer.md)
     and [aspect ratio](../classes/class_aspectratiocontainer.md) layouts.
   - [Draggable splitter](../classes/class_splitcontainer.md) layouts.
   - [Foldable section](../classes/class_foldablecontainer.md) layouts.

- Scale to [multiple resolutions](../tutorials/rendering/multiple_resolutions.md) using the
  `canvas_items` or `viewport` stretch modes.
- Support any aspect ratio using anchors and the `expand` stretch aspect.
- Label and RichTextLabel options to automatically adjust their size based on
  content.

**Theming:**

- Built-in theme editor.

   - Generate a theme based on the current editor theme settings.

- Procedural vector-based theming using [StyleBoxFlat](../classes/class_styleboxflat.md).

   - Supports rounded/beveled corners, drop shadows, per-border widths and antialiasing.

- Texture-based theming using [StyleBoxTexture](../classes/class_styleboxtexture.md).
- Sound theme items to play audio on common events (such as pressing buttons).

Godot's small distribution size can make it a suitable alternative to frameworks
like Electron or Qt.

## Animation

- Direct kinematics and inverse kinematics.
- Support for animating any property with customizable easing.
- Support for nearest, linear, cubic, and Makima interpolation.
- Support for calling methods in animation tracks.
- Support for playing sounds in animation tracks.
- Support for Bézier curves in animation.

## File formats

- Scenes and resources can be saved in [text-based](../engine_details/file_formats/tscn.md) or binary formats.

   - Text-based formats are human-readable and more friendly to version control.
   - Binary formats are faster to save/load for large scenes/resources.

- Read and write text or binary files using [FileAccess](../classes/class_fileaccess.md).

   - Can optionally be compressed or encrypted.

- Read and write [JSON](../classes/class_json.md) files.
- Read and write INI-style configuration files using [ConfigFile](../classes/class_configfile.md).

   - Can (de)serialize any Godot datatype, including Vector2/3, Color, ...

- Read XML files using [XMLParser](../classes/class_xmlparser.md).
- [Load and save images, audio/video, fonts and ZIP archives](../tutorials/io/runtime_file_loading_and_saving.md)
  in an exported project without having to go through Godot's import system.
- Pack game data into a PCK file (custom format optimized for fast seeking),
  into a ZIP archive, or directly into the executable for single-file distribution.
- [Export additional PCK files](../tutorials/export/exporting_pcks.md) that can be read
  by the engine to support mods and DLCs.

## Miscellaneous

- [Video playback](../tutorials/animation/playing_videos.md) with built-in support for Ogg Theora.
- [Movie Maker mode](../tutorials/animation/creating_movies.md) to record videos from a running
  project with synchronized audio and perfect frame pacing.
- [Low-level access to servers](../tutorials/performance/using_servers.md) which allows bypassing
  the scene tree's overhead when needed.
- [Command line interface](../tutorials/editor/command_line_tutorial.md) for automation.

   - Export and deploy projects using continuous integration platforms.
   - [Shell completion scripts](https://github.com/godotengine/godot/tree/master/misc/dist/shell)
     are available for Bash, zsh and fish.
   - Print colored text to standard output on all platforms using
     [print_rich](../classes/class_@globalscope.md).

- The editor can
  [detect features used in a project and create a compilation profile](../tutorials/editor/using_engine_compilation_configuration_editor.md),
  which can be used to create smaller export template binaries
  with unneeded features disabled.
- Support for [C++ modules](../engine_details/engine_api/custom_modules_in_cpp.md) statically linked
  into the engine binary.

  - Most built-in modules can be disabled at compile-time to reduce binary size
    in custom builds. See [Optimizing a build for size](../engine_details/development/compiling/optimizing_for_size.md) for details.

- Engine and editor written in C++17.

   - Can be [compiled](../engine_details/development/compiling/introduction_to_the_buildsystem.md) using GCC,
     Clang and MSVC. MinGW is also supported.
   - Friendly towards packagers. In most cases, system libraries can be used
     instead of the ones provided by Godot. The build system doesn't download anything.
     Builds can be fully reproducible.

- The engine can be [used as a library](faq.md) on
  desktop platforms (experimental).

- Licensed under the permissive MIT license.

   - Open development process with [contributions welcome](https://contributing.godotengine.org/en/latest/index.html).

> **See also**
> The [Godot proposals repository](https://github.com/godotengine/godot-proposals)
> lists features that have been requested by the community and may be implemented
> in future Godot releases.
