---
title: "ResourceFormatLoader"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_resourceformatloader.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_resourceformatloader.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_resourceformatloader.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 420cf939e67e984856efcea10fc08b5c2f81d9dbecc4815934588c5a0014b19c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ResourceFormatLoader

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Loads a specific resource type from a file.

## Description

Godot loads resources in the editor or in exported games using ResourceFormatLoaders. They are queried automatically via the [ResourceLoader](class_resourceloader.md) singleton, or when a resource with internal dependencies is loaded. Each file type may load as a different resource type, so multiple ResourceFormatLoaders are registered in the engine.

Extending this class allows you to define your own loader. Be sure to respect the documented return types and values. You should give it a global class name with `class_name` for it to be registered. Like built-in ResourceFormatLoaders, it will be called automatically when loading resources of its handled type(s). You may also implement a [ResourceFormatSaver](class_resourceformatsaver.md).

**Note:** You can also extend [EditorImportPlugin](class_editorimportplugin.md) if the resource type you need exists but Godot is unable to load its format. Choosing one way over another depends on if the format is suitable or not for the final exported game. For example, it's better to import `.png` textures as `.ctex` ([CompressedTexture2D](class_compressedtexture2d.md)) first, so they can be loaded with better efficiency on the graphics card.

## Methods

| [bool](class_bool.md) | [_exists](class_resourceformatloader.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| --- | --- |
| [PackedStringArray](class_packedstringarray.md) | [_get_classes_used](class_resourceformatloader.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_dependencies](class_resourceformatloader.md)(path\: [String](class_string.md), add_types\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_recognized_extensions](class_resourceformatloader.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_resource_script_class](class_resourceformatloader.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_resource_type](class_resourceformatloader.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_get_resource_uid](class_resourceformatloader.md)(path\: [String](class_string.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_handles_type](class_resourceformatloader.md)(type\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [Variant](class_variant.md) | [_load](class_resourceformatloader.md)(path\: [String](class_string.md), original_path\: [String](class_string.md), use_sub_threads\: [bool](class_bool.md), cache_mode\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_recognize_path](class_resourceformatloader.md)(path\: [String](class_string.md), type\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [Error](class_@globalscope.md) | [_rename_dependencies](class_resourceformatloader.md)(path\: [String](class_string.md), renames\: [Dictionary](class_dictionary.md)) \|virtual\| \|const\| |

----

## Enumerations

enum **CacheMode**: [🔗](class_resourceformatloader.md)

[CacheMode](class_resourceformatloader.md) **CACHE_MODE_IGNORE** = `0`

Neither the main resource (the one requested to be loaded) nor any of its subresources are retrieved from cache nor stored into it. Dependencies (external resources) are loaded with [CACHE_MODE_REUSE](class_resourceformatloader.md).

[CacheMode](class_resourceformatloader.md) **CACHE_MODE_REUSE** = `1`

The main resource (the one requested to be loaded), its subresources, and its dependencies (external resources) are retrieved from cache if present, instead of loaded. Those not cached are loaded and then stored into the cache. The same rules are propagated recursively down the tree of dependencies (external resources).

[CacheMode](class_resourceformatloader.md) **CACHE_MODE_REPLACE** = `2`

Like [CACHE_MODE_REUSE](class_resourceformatloader.md), but the cache is checked for the main resource (the one requested to be loaded) as well as for each of its subresources. Those already in the cache, as long as the loaded and cached types match, have their data refreshed from storage into the already existing instances. Otherwise, they are recreated as completely new objects.

[CacheMode](class_resourceformatloader.md) **CACHE_MODE_IGNORE_DEEP** = `3`

Like [CACHE_MODE_IGNORE](class_resourceformatloader.md), but propagated recursively down the tree of dependencies (external resources).

[CacheMode](class_resourceformatloader.md) **CACHE_MODE_REPLACE_DEEP** = `4`

Like [CACHE_MODE_REPLACE](class_resourceformatloader.md), but propagated recursively down the tree of dependencies (external resources).

----

## Method Descriptions

[bool](class_bool.md) **_exists**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedStringArray](class_packedstringarray.md) **_get_classes_used**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedStringArray](class_packedstringarray.md) **_get_dependencies**(path\: [String](class_string.md), add_types\: [bool](class_bool.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

Should return the dependencies for the resource at the given `path`. Each dependency is a string composed of one to three sections separated by `::`, with trailing empty sections omitted:

- The first section should contain the UID if the resource has one. Otherwise, it should contain the file path.

- The second section should contain the class name of the dependency if `add_types` is `true`. Otherwise, it should be empty.

- The third section should contain the fallback path if the resource has a UID. Otherwise, it should be empty.

```
func _get_dependencies(path, add_types):
    return [
        "uid://fqgvuwrkuixh::Script::res://script.gd",
        "uid://fqgvuwrkuixh::::res://script.gd",
        "res://script.gd::Script",
        "res://script.gd",
    ]
```

**Note:** Custom resource types defined by scripts aren't known by the [ClassDB](class_classdb.md), so `"Resource"` can be used for the class name.

----

[PackedStringArray](class_packedstringarray.md) **_get_recognized_extensions**() |virtual| |const| [🔗](class_resourceformatloader.md)

Gets the list of extensions for files this loader is able to read.

----

[String](class_string.md) **_get_resource_script_class**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

Returns the script class name associated with the [Resource](class_resource.md) under the given `path`. If the resource has no script or the script isn't a named class, it should return `""`.

----

[String](class_string.md) **_get_resource_type**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

Gets the class name of the resource associated with the given path. If the loader cannot handle it, it should return `""`.

**Note:** Custom resource types defined by scripts aren't known by the [ClassDB](class_classdb.md), so you might just return `"Resource"` for them.

----

[int](class_int.md) **_get_resource_uid**(path\: [String](class_string.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

Should return the unique ID for the resource associated with the given path. If this method is not overridden, a `.uid` file is generated along with the resource file, containing the unique ID.

----

[bool](class_bool.md) **_handles_type**(type\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

Tells which resource class this loader can load.

**Note:** Custom resource types defined by scripts aren't known by the [ClassDB](class_classdb.md), so you might just handle `"Resource"` for them.

----

[Variant](class_variant.md) **_load**(path\: [String](class_string.md), original_path\: [String](class_string.md), use_sub_threads\: [bool](class_bool.md), cache_mode\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_resourceformatloader.md)

Loads a resource when the engine finds this loader to be compatible. If the loaded resource is the result of an import, `original_path` will target the source file. Returns a [Resource](class_resource.md) object on success, or an [Error](class_@globalscope.md) constant in case of failure.

The `cache_mode` property defines whether and how the cache should be used or updated when loading the resource. See [CacheMode](class_resourceformatloader.md) for details.

----

[bool](class_bool.md) **_recognize_path**(path\: [String](class_string.md), type\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

Tells whether or not this loader should load a resource from its resource path for a given type.

If it is not implemented, the default behavior returns whether the path's extension is within the ones provided by [_get_recognized_extensions()](class_resourceformatloader.md), and if the type is within the ones provided by [_get_resource_type()](class_resourceformatloader.md).

----

[Error](class_@globalscope.md) **_rename_dependencies**(path\: [String](class_string.md), renames\: [Dictionary](class_dictionary.md)) |virtual| |const| [🔗](class_resourceformatloader.md)

If implemented, renames dependencies within the given resource and saves it. `renames` is a dictionary `{ String => String }` mapping old dependency paths to new paths.

Returns [@GlobalScope.OK](class_@globalscope.md) on success, or an [Error](class_@globalscope.md) constant in case of failure.
