---
title: "Resource"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resource.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resource.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resource.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: dc79a8e54873444a76b4da8bb5b8976820a19ee0dfef968f539527577297333c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Resource

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [Animation](class_animation.md), [AnimationLibrary](class_animationlibrary.md), [AnimationNode](class_animationnode.md), [AnimationNodeObserver](class_animationnodeobserver.md), [AnimationNodeStateMachinePlayback](class_animationnodestatemachineplayback.md), [AnimationNodeStateMachineTransition](class_animationnodestatemachinetransition.md), [AudioBusLayout](class_audiobuslayout.md), [AudioEffect](class_audioeffect.md), [AudioStream](class_audiostream.md), [BitMap](class_bitmap.md), [BoneMap](class_bonemap.md), [ButtonGroup](class_buttongroup.md), [CameraAttributes](class_cameraattributes.md), [ColorPalette](class_colorpalette.md), [Compositor](class_compositor.md), [CompositorEffect](class_compositoreffect.md), [CryptoKey](class_cryptokey.md), [Curve](class_curve.md), [Curve2D](class_curve2d.md), [Curve3D](class_curve3d.md), [EditorNode3DGizmoPlugin](class_editornode3dgizmoplugin.md), [EditorSettings](class_editorsettings.md), [Environment](class_environment.md), [FoldableGroup](class_foldablegroup.md), [Font](class_font.md), [GDExtension](class_gdextension.md), [GLTFAccessor](class_gltfaccessor.md), [GLTFAnimation](class_gltfanimation.md), [GLTFBufferView](class_gltfbufferview.md), [GLTFCamera](class_gltfcamera.md), [GLTFDocument](class_gltfdocument.md), [GLTFDocumentExtension](class_gltfdocumentextension.md), [GLTFLight](class_gltflight.md), [GLTFMesh](class_gltfmesh.md), [GLTFNode](class_gltfnode.md), [GLTFPhysicsBody](class_gltfphysicsbody.md), [GLTFPhysicsShape](class_gltfphysicsshape.md), [GLTFSkeleton](class_gltfskeleton.md), [GLTFSkin](class_gltfskin.md), [GLTFSpecGloss](class_gltfspecgloss.md), [GLTFState](class_gltfstate.md), [GLTFTexture](class_gltftexture.md), [GLTFTextureSampler](class_gltftexturesampler.md), [Gradient](class_gradient.md), [Image](class_image.md), [ImporterMesh](class_importermesh.md), [InputEvent](class_inputevent.md), [JointLimitation3D](class_jointlimitation3d.md), [JSON](class_json.md), [LabelSettings](class_labelsettings.md), [LightmapGIData](class_lightmapgidata.md), [Material](class_material.md), [Mesh](class_mesh.md), [MeshLibrary](class_meshlibrary.md), [MissingResource](class_missingresource.md), [MultiMesh](class_multimesh.md), [NavigationMesh](class_navigationmesh.md), [NavigationMeshSourceGeometryData2D](class_navigationmeshsourcegeometrydata2d.md), [NavigationMeshSourceGeometryData3D](class_navigationmeshsourcegeometrydata3d.md), [NavigationPolygon](class_navigationpolygon.md), [Noise](class_noise.md), [Occluder3D](class_occluder3d.md), [OccluderPolygon2D](class_occluderpolygon2d.md), [OggPacketSequence](class_oggpacketsequence.md), [OpenXRAction](class_openxraction.md), [OpenXRActionMap](class_openxractionmap.md), [OpenXRActionSet](class_openxractionset.md), [OpenXRBindingModifier](class_openxrbindingmodifier.md), [OpenXRHapticBase](class_openxrhapticbase.md), [OpenXRInteractionProfile](class_openxrinteractionprofile.md), [OpenXRIPBinding](class_openxripbinding.md), [PackedDataContainer](class_packeddatacontainer.md), [PackedScene](class_packedscene.md), [PhysicsMaterial](class_physicsmaterial.md), [PolygonPathFinder](class_polygonpathfinder.md), [RDShaderFile](class_rdshaderfile.md), [RDShaderSPIRV](class_rdshaderspirv.md), [RichTextEffect](class_richtexteffect.md), [SceneReplicationConfig](class_scenereplicationconfig.md), [Script](class_script.md), [Shader](class_shader.md), [ShaderInclude](class_shaderinclude.md), [Shape2D](class_shape2d.md), [Shape3D](class_shape3d.md), [Shortcut](class_shortcut.md), [SkeletonModification2D](class_skeletonmodification2d.md), [SkeletonModificationStack2D](class_skeletonmodificationstack2d.md), [SkeletonProfile](class_skeletonprofile.md), [Skin](class_skin.md), [Sky](class_sky.md), [SpriteFrames](class_spriteframes.md), [StyleBox](class_stylebox.md), [SyntaxHighlighter](class_syntaxhighlighter.md), [Texture](class_texture.md), [Theme](class_theme.md), [TileMapPattern](class_tilemappattern.md), [TileSet](class_tileset.md), [TileSetSource](class_tilesetsource.md), [Translation](class_translation.md), [VideoStream](class_videostream.md), [VideoStreamPlayback](class_videostreamplayback.md), [VisualShaderGroup](class_visualshadergroup.md), [VisualShaderNode](class_visualshadernode.md), [VoxelGIData](class_voxelgidata.md), [World2D](class_world2d.md), [World3D](class_world3d.md), [X509Certificate](class_x509certificate.md)

Base class for serializable objects.

## Description

Resource is the base class for all Godot-specific resource types, serving primarily as data containers. Since they inherit from [RefCounted](class_refcounted.md), resources are reference-counted and freed when no longer in use. They can also be nested within other resources, and saved on disk. [PackedScene](class_packedscene.md), one of the most common [Object](class_object.md)s in a Godot project, is also a resource, uniquely capable of storing and instantiating the [Node](class_node.md)s it contains as many times as desired.

In GDScript, resources can be loaded from disk by their [resource_path](class_resource.md) using [@GDScript.load()](class_@gdscript.md) or [@GDScript.preload()](class_@gdscript.md).

The engine keeps a global cache of all loaded resources, referenced by paths (see [ResourceLoader.has_cached()](class_resourceloader.md)). A resource will be cached when loaded for the first time and removed from cache once all references are released. When a resource is cached, subsequent loads using its path will return the cached reference.

**Note:** In C#, resources will not be freed instantly after they are no longer in use. Instead, garbage collection will run periodically and will free resources that are no longer in use. This means that unused resources will remain in memory for a while before being removed.

## Tutorials

- [Resources](../tutorials/scripting/resources.md)

- [When and how to avoid using nodes for everything](../tutorials/best_practices/node_alternatives.md)

## Properties

| [bool](class_bool.md) | [resource_local_to_scene](class_resource.md) | `false` |
| --- | --- | --- |
| [String](class_string.md) | [resource_name](class_resource.md) | `""` |
| [String](class_string.md) | [resource_path](class_resource.md) | `""` |
| [String](class_string.md) | [resource_scene_unique_id](class_resource.md) |  |

## Methods

| [RID](class_rid.md) | [_get_rid](class_resource.md)() \|virtual\| \|const\| |
| --- | --- |
| \|void\| | [_reset_state](class_resource.md)() \|virtual\| |
| \|void\| | [_set_path_cache](class_resource.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| \|void\| | [_setup_local_to_scene](class_resource.md)() \|virtual\| |
| [Error](class_@globalscope.md) | [copy_from_resource](class_resource.md)(resource\: [Resource](class_resource.md)) |
| [Resource](class_resource.md) | [duplicate](class_resource.md)(deep\: [bool](class_bool.md) = false) \|const\| |
| [Resource](class_resource.md) | [duplicate_deep](class_resource.md)(deep_subresources_mode\: [DeepDuplicateMode](class_resource.md) = 1) \|const\| |
| \|void\| | [emit_changed](class_resource.md)() |
| [String](class_string.md) | [generate_scene_unique_id](class_resource.md)() \|static\| |
| [String](class_string.md) | [get_id_for_path](class_resource.md)(path\: [String](class_string.md)) \|const\| |
| [Node](class_node.md) | [get_local_scene](class_resource.md)() \|const\| |
| [RID](class_rid.md) | [get_rid](class_resource.md)() \|const\| |
| [bool](class_bool.md) | [is_built_in](class_resource.md)() \|const\| |
| \|void\| | [reset_state](class_resource.md)() |
| \|void\| | [set_id_for_path](class_resource.md)(path\: [String](class_string.md), id\: [String](class_string.md)) |
| \|void\| | [set_path_cache](class_resource.md)(path\: [String](class_string.md)) |
| \|void\| | [setup_local_to_scene](class_resource.md)() |
| \|void\| | [take_over_path](class_resource.md)(path\: [String](class_string.md)) |

----

## Signals

**changed**() [🔗](class_resource.md)

Emitted when the resource changes, usually when one of its properties is modified. See also [emit_changed()](class_resource.md).

**Note:** This signal is not emitted automatically for properties of custom resources. If necessary, a setter needs to be created to emit the signal.

----

**setup_local_to_scene_requested**() [🔗](class_resource.md)

**Deprecated:** This signal is only emitted when the resource is created. Override [_setup_local_to_scene()](class_resource.md) instead.

Emitted by a newly duplicated resource with [resource_local_to_scene](class_resource.md) set to `true`.

----

## Enumerations

enum **DeepDuplicateMode**: [🔗](class_resource.md)

[DeepDuplicateMode](class_resource.md) **DEEP_DUPLICATE_NONE** = `0`

No subresources at all are duplicated. This is useful even in a deep duplication to have all the arrays and dictionaries duplicated but still pointing to the original resources.

[DeepDuplicateMode](class_resource.md) **DEEP_DUPLICATE_INTERNAL** = `1`

Only subresources without a path or with a scene-local path will be duplicated.

[DeepDuplicateMode](class_resource.md) **DEEP_DUPLICATE_ALL** = `2`

Every subresource found will be duplicated, even if it has a non-local path. In other words, even potentially big resources stored separately will be duplicated.

----

## Property Descriptions

[bool](class_bool.md) **resource_local_to_scene** = `false` [🔗](class_resource.md)

- |void| **set_local_to_scene**(value\: [bool](class_bool.md))
- [bool](class_bool.md) **is_local_to_scene**()

If `true`, the resource is duplicated for each instance of all scenes using it. At run-time, the resource can be modified in one scene without affecting other instances (see [PackedScene.instantiate()](class_packedscene.md)).

**Note:** Changing this property at run-time has no effect on already created duplicate resources.

----

[String](class_string.md) **resource_name** = `""` [🔗](class_resource.md)

- |void| **set_name**(value\: [String](class_string.md))
- [String](class_string.md) **get_name**()

An optional name for this resource. When defined, its value is displayed to represent the resource in the Inspector dock. For built-in scripts, the name is displayed as part of the tab name in the script editor.

**Note:** Some resource formats do not support resource names. You can still set the name in the editor or via code, but it will be lost when the resource is reloaded. For example, only built-in scripts can have a resource name, while scripts stored in separate files cannot.

----

[String](class_string.md) **resource_path** = `""` [🔗](class_resource.md)

- |void| **set_path**(value\: [String](class_string.md))
- [String](class_string.md) **get_path**()

The unique path to this resource. If it has been saved to disk, the value will be its filepath. If the resource is exclusively contained within a scene, the value will be the [PackedScene](class_packedscene.md)'s filepath, followed by a unique identifier.

**Note:** Setting this property manually may fail if a resource with the same path has already been previously loaded. If necessary, use [take_over_path()](class_resource.md).

----

[String](class_string.md) **resource_scene_unique_id** [🔗](class_resource.md)

- |void| **set_scene_unique_id**(value\: [String](class_string.md))
- [String](class_string.md) **get_scene_unique_id**()

A unique identifier relative to this resource's scene. If left empty, the ID is automatically generated when this resource is saved inside a [PackedScene](class_packedscene.md). If the resource is not inside a scene, this property is empty by default.

**Note:** When the [PackedScene](class_packedscene.md) is saved, if multiple resources in the same scene use the same ID, only the earliest resource in the scene hierarchy keeps the original ID. The other resources are assigned new IDs from [generate_scene_unique_id()](class_resource.md).

**Note:** Setting this property does not emit the [changed](class_resource.md) signal.

**Warning:** When setting, the ID must only consist of letters, numbers, and underscores. Otherwise, it will fail and default to a randomly generated ID.

----

## Method Descriptions

[RID](class_rid.md) **_get_rid**() |virtual| |const| [🔗](class_resource.md)

Override this method to return a custom [RID](class_rid.md) when [get_rid()](class_resource.md) is called.

----

|void| **_reset_state**() |virtual| [🔗](class_resource.md)

For resources that store state in non-exported properties, such as via [Object._validate_property()](class_object.md) or [Object._get_property_list()](class_object.md), this method must be implemented to clear them.

----

|void| **_set_path_cache**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_resource.md)

Override this method to execute additional logic after [set_path_cache()](class_resource.md) is called on this object.

----

|void| **_setup_local_to_scene**() |virtual| [🔗](class_resource.md)

Override this method to customize the newly duplicated resource created from [PackedScene.instantiate()](class_packedscene.md), if the original's [resource_local_to_scene](class_resource.md) is set to `true`.

**Example:** Set a random `damage` value to every local resource from an instantiated scene:

```
extends Resource

var damage = 0

func _setup_local_to_scene():
    damage = randi_range(10, 40)
```

----

[Error](class_@globalscope.md) **copy_from_resource**(resource\: [Resource](class_resource.md)) [🔗](class_resource.md)

Copies the data from `resource` into this resource. Both resources must share the same class.

----

[Resource](class_resource.md) **duplicate**(deep\: [bool](class_bool.md) = false) |const| [🔗](class_resource.md)

Duplicates this resource, returning a new resource with its `export`ed or [@GlobalScope.PROPERTY_USAGE_STORAGE](class_@globalscope.md) properties copied from the original.

If `deep` is `false`, a **shallow** copy is returned: nested [Array](class_array.md), [Dictionary](class_dictionary.md), and **Resource** properties are not duplicated and are shared with the original resource.

If `deep` is `true`, a **deep** copy is returned: all nested arrays, dictionaries, and packed arrays are also duplicated (recursively). Any **Resource** found inside will only be duplicated if it's local, like [DEEP_DUPLICATE_INTERNAL](class_resource.md) used with [duplicate_deep()](class_resource.md).

The following exceptions apply:

- Subresource properties with the [@GlobalScope.PROPERTY_USAGE_ALWAYS_DUPLICATE](class_@globalscope.md) flag are always duplicated (recursively or not, depending on `deep`).

- Subresource properties with the [@GlobalScope.PROPERTY_USAGE_NEVER_DUPLICATE](class_@globalscope.md) flag are never duplicated.

**Note:** For custom resources, this method will fail if [Object._init()](class_object.md) has been defined with required parameters.

**Note:** When duplicating with `deep` set to `true`, each resource found, including the one on which this method is called, will be only duplicated once and referenced as many times as needed in the duplicate. For instance, if you are duplicating resource A that happens to have resource B referenced twice, you'll get a new resource A' referencing a new resource B' twice.

----

[Resource](class_resource.md) **duplicate_deep**(deep_subresources_mode\: [DeepDuplicateMode](class_resource.md) = 1) |const| [🔗](class_resource.md)

Duplicates this resource, deeply, like [duplicate()](class_resource.md) when passing `true`, with extra control over how subresources are handled.

----

|void| **emit_changed**() [🔗](class_resource.md)

Emits the [changed](class_resource.md) signal. This method is called automatically for some built-in resources.

**Note:** For custom resources, it's recommended to call this method whenever a meaningful change occurs, such as a modified property. This ensures that custom [Object](class_object.md)s depending on the resource are properly updated.

```
var damage:
    set(new_value):
        if damage != new_value:
            damage = new_value
            emit_changed()
```

----

[String](class_string.md) **generate_scene_unique_id**() |static| [🔗](class_resource.md)

Generates a unique identifier for a resource to be contained inside a [PackedScene](class_packedscene.md), based on the current date, time, and a random value. The returned string is only composed of letters (`a` to `y`) and numbers (`0` to `8`). See also [resource_scene_unique_id](class_resource.md).

----

[String](class_string.md) **get_id_for_path**(path\: [String](class_string.md)) |const| [🔗](class_resource.md)

From the internal cache for scene-unique IDs, returns the ID of this resource for the scene at `path`. If there is no entry, an empty string is returned. Useful to keep scene-unique IDs the same when implementing a VCS-friendly custom resource format by extending [ResourceFormatLoader](class_resourceformatloader.md) and [ResourceFormatSaver](class_resourceformatsaver.md).

**Note:** This method is only implemented when running in an editor context. At runtime, it returns an empty string.

----

[Node](class_node.md) **get_local_scene**() |const| [🔗](class_resource.md)

If [resource_local_to_scene](class_resource.md) is set to `true` and the resource has been loaded from a [PackedScene](class_packedscene.md) instantiation, returns the root [Node](class_node.md) of the scene where this resource is used. Otherwise, returns `null`.

----

[RID](class_rid.md) **get_rid**() |const| [🔗](class_resource.md)

Returns the [RID](class_rid.md) of this resource (or an empty RID). Many resources (such as [Texture2D](class_texture2d.md), [Mesh](class_mesh.md), and so on) are high-level abstractions of resources stored in a specialized server ([DisplayServer](class_displayserver.md), [RenderingServer](class_renderingserver.md), etc.), so this function will return the original [RID](class_rid.md).

----

[bool](class_bool.md) **is_built_in**() |const| [🔗](class_resource.md)

Returns `true` if the resource is saved on disk as a part of another resource's file.

----

|void| **reset_state**() [🔗](class_resource.md)

Makes the resource clear its non-exported properties. See also [_reset_state()](class_resource.md). Useful when implementing a custom resource format by extending [ResourceFormatLoader](class_resourceformatloader.md) and [ResourceFormatSaver](class_resourceformatsaver.md).

----

|void| **set_id_for_path**(path\: [String](class_string.md), id\: [String](class_string.md)) [🔗](class_resource.md)

In the internal cache for scene-unique IDs, sets the ID of this resource to `id` for the scene at `path`. If `id` is empty, the cache entry for `path` is cleared. Useful to keep scene-unique IDs the same when implementing a VCS-friendly custom resource format by extending [ResourceFormatLoader](class_resourceformatloader.md) and [ResourceFormatSaver](class_resourceformatsaver.md).

**Note:** This method is only implemented when running in an editor context.

----

|void| **set_path_cache**(path\: [String](class_string.md)) [🔗](class_resource.md)

Sets the resource's path to `path` without involving the resource cache. Useful for handling [CacheMode](class_resourceformatloader.md) values when implementing a custom resource format by extending [ResourceFormatLoader](class_resourceformatloader.md) and [ResourceFormatSaver](class_resourceformatsaver.md).

----

|void| **setup_local_to_scene**() [🔗](class_resource.md)

**Deprecated:** This method should only be called internally.

Calls [_setup_local_to_scene()](class_resource.md). If [resource_local_to_scene](class_resource.md) is set to `true`, this method is automatically called from [PackedScene.instantiate()](class_packedscene.md) by the newly duplicated resource within the scene instance.

----

|void| **take_over_path**(path\: [String](class_string.md)) [🔗](class_resource.md)

Sets the [resource_path](class_resource.md) to `path`, potentially overriding an existing cache entry for this path. Further attempts to load an overridden resource by path will instead return this resource.
