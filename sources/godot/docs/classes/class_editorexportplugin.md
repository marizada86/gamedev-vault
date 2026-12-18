---
title: "EditorExportPlugin"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorexportplugin.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorexportplugin.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorexportplugin.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e1a905f52419642f36496d171ac65e2b70392868a75710e440e99168d7e4448d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorExportPlugin

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A script that is executed when exporting the project.

## Description

**EditorExportPlugin**s are automatically invoked whenever the user exports the project. They can be used to modify scenes and resources during project export based on what [Feature Tags](../tutorials/export/feature_tags.md) are set. For each plugin, [_export_begin()](class_editorexportplugin.md) is called at the beginning of the export process and then [_export_file()](class_editorexportplugin.md) is called for each exported file.

Register a **EditorExportPlugin** by creating a new [EditorPlugin](class_editorplugin.md) and calling its [EditorPlugin.add_export_plugin()](class_editorplugin.md) method.

## Tutorials

- [Export Android plugins](../tutorials/platform/android/android_plugin.md)

## Methods

| [bool](class_bool.md) | [_begin_customize_resources](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), features\: [PackedStringArray](class_packedstringarray.md)) \|virtual\| \|const\| |
| --- | --- |
| [bool](class_bool.md) | [_begin_customize_scenes](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), features\: [PackedStringArray](class_packedstringarray.md)) \|virtual\| \|const\| |
| [Resource](class_resource.md) | [_customize_resource](class_editorexportplugin.md)(resource\: [Resource](class_resource.md), path\: [String](class_string.md)) \|virtual\| \|required\| |
| [Node](class_node.md) | [_customize_scene](class_editorexportplugin.md)(scene\: [Node](class_node.md), path\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_end_customize_resources](class_editorexportplugin.md)() \|virtual\| |
| \|void\| | [_end_customize_scenes](class_editorexportplugin.md)() \|virtual\| |
| \|void\| | [_end_generate_apple_embedded_project](class_editorexportplugin.md)(path\: [String](class_string.md), will_build_archive\: [bool](class_bool.md)) \|virtual\| |
| \|void\| | [_export_begin](class_editorexportplugin.md)(features\: [PackedStringArray](class_packedstringarray.md), is_debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: [int](class_int.md)) \|virtual\| |
| \|void\| | [_export_end](class_editorexportplugin.md)() \|virtual\| |
| \|void\| | [_export_file](class_editorexportplugin.md)(path\: [String](class_string.md), type\: [String](class_string.md), features\: [PackedStringArray](class_packedstringarray.md)) \|virtual\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_android_dependencies](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_android_dependencies_maven_repos](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_android_libraries](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_android_manifest_activity_element_contents](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_android_manifest_application_element_contents](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_android_manifest_element_contents](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [int](class_int.md) | [_get_customization_configuration_hash](class_editorexportplugin.md)() \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_export_features](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_get_export_option_visibility](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), option\: [String](class_string.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_export_option_warning](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), option\: [String](class_string.md)) \|virtual\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_export_options](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md)) \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_export_options_overrides](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md)) \|virtual\| \|const\| |
| [String](class_string.md) | [_get_name](class_editorexportplugin.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_should_update_export_options](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_supports_platform](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md)) \|virtual\| \|const\| |
| [PackedByteArray](class_packedbytearray.md) | [_update_android_prebuilt_manifest](class_editorexportplugin.md)(platform\: [EditorExportPlatform](class_editorexportplatform.md), manifest_data\: [PackedByteArray](class_packedbytearray.md)) \|virtual\| \|const\| |
| \|void\| | [add_apple_embedded_platform_bundle_file](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_apple_embedded_platform_cpp_code](class_editorexportplugin.md)(code\: [String](class_string.md)) |
| \|void\| | [add_apple_embedded_platform_embedded_framework](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_apple_embedded_platform_framework](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_apple_embedded_platform_linker_flags](class_editorexportplugin.md)(flags\: [String](class_string.md)) |
| \|void\| | [add_apple_embedded_platform_plist_content](class_editorexportplugin.md)(plist_content\: [String](class_string.md)) |
| \|void\| | [add_apple_embedded_platform_project_static_lib](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_apple_embedded_platform_spm_package](class_editorexportplugin.md)(url\: [String](class_string.md), version\: [String](class_string.md), products\: [PackedStringArray](class_packedstringarray.md)) |
| \|void\| | [add_file](class_editorexportplugin.md)(path\: [String](class_string.md), file\: [PackedByteArray](class_packedbytearray.md), remap\: [bool](class_bool.md)) |
| \|void\| | [add_ios_bundle_file](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_ios_cpp_code](class_editorexportplugin.md)(code\: [String](class_string.md)) |
| \|void\| | [add_ios_embedded_framework](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_ios_framework](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_ios_linker_flags](class_editorexportplugin.md)(flags\: [String](class_string.md)) |
| \|void\| | [add_ios_plist_content](class_editorexportplugin.md)(plist_content\: [String](class_string.md)) |
| \|void\| | [add_ios_project_static_lib](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_macos_plugin_file](class_editorexportplugin.md)(path\: [String](class_string.md)) |
| \|void\| | [add_shared_object](class_editorexportplugin.md)(path\: [String](class_string.md), tags\: [PackedStringArray](class_packedstringarray.md), target\: [String](class_string.md)) |
| [EditorExportPlatform](class_editorexportplatform.md) | [get_export_platform](class_editorexportplugin.md)() \|const\| |
| [EditorExportPreset](class_editorexportpreset.md) | [get_export_preset](class_editorexportplugin.md)() \|const\| |
| [Variant](class_variant.md) | [get_option](class_editorexportplugin.md)(name\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [skip](class_editorexportplugin.md)() |

----

## Method Descriptions

[bool](class_bool.md) **_begin_customize_resources**(platform\: [EditorExportPlatform](class_editorexportplatform.md), features\: [PackedStringArray](class_packedstringarray.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Return `true` if this plugin will customize resources based on the platform and features used.

When enabled, [_get_customization_configuration_hash()](class_editorexportplugin.md) and [_customize_resource()](class_editorexportplugin.md) will be called and must be implemented.

----

[bool](class_bool.md) **_begin_customize_scenes**(platform\: [EditorExportPlatform](class_editorexportplatform.md), features\: [PackedStringArray](class_packedstringarray.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Return `true` if this plugin will customize scenes based on the platform and features used.

When enabled, [_get_customization_configuration_hash()](class_editorexportplugin.md) and [_customize_scene()](class_editorexportplugin.md) will be called and must be implemented.

**Note:** [_customize_scene()](class_editorexportplugin.md) will only be called for scenes that have been modified since the last export.

----

[Resource](class_resource.md) **_customize_resource**(resource\: [Resource](class_resource.md), path\: [String](class_string.md)) |virtual| |required| [🔗](class_editorexportplugin.md)

Customize a resource. If changes are made to it, return the same or a new resource. Otherwise, return `null`. When a new resource is returned, `resource` will be replaced by a copy of the new resource.

The `path` argument is only used when customizing an actual file, otherwise this means that this resource is part of another one and it will be empty.

Implementing this method is required if [_begin_customize_resources()](class_editorexportplugin.md) returns `true`.

**Note:** When customizing any of the following types and returning another resource, the other resource should not be skipped using [skip()](class_editorexportplugin.md) in [_export_file()](class_editorexportplugin.md):

- [AtlasTexture](class_atlastexture.md)

- [CompressedCubemap](class_compressedcubemap.md)

- [CompressedCubemapArray](class_compressedcubemaparray.md)

- [CompressedTexture2D](class_compressedtexture2d.md)

- [CompressedTexture2DArray](class_compressedtexture2darray.md)

- [CompressedTexture3D](class_compressedtexture3d.md)

----

[Node](class_node.md) **_customize_scene**(scene\: [Node](class_node.md), path\: [String](class_string.md)) |virtual| |required| [🔗](class_editorexportplugin.md)

Customize a scene. If changes are made to it, return the same or a new scene. Otherwise, return `null`. If a new scene is returned, it is up to you to dispose of the old one.

Implementing this method is required if [_begin_customize_scenes()](class_editorexportplugin.md) returns `true`.

**Note:** To change a variable in your scene, use the `@export` annotation when declaring it.

----

|void| **_end_customize_resources**() |virtual| [🔗](class_editorexportplugin.md)

This is called when the customization process for resources ends.

----

|void| **_end_customize_scenes**() |virtual| [🔗](class_editorexportplugin.md)

This is called when the customization process for scenes ends.

----

|void| **_end_generate_apple_embedded_project**(path\: [String](class_string.md), will_build_archive\: [bool](class_bool.md)) |virtual| [🔗](class_editorexportplugin.md)

This is called after Xcode project generation, but before it is built.

**Note:** Only supported on iOS and visionOS.

----

|void| **_export_begin**(features\: [PackedStringArray](class_packedstringarray.md), is_debug\: [bool](class_bool.md), path\: [String](class_string.md), flags\: [int](class_int.md)) |virtual| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. It is called when the export starts and provides all information about the export. `features` is the list of features for the export, `is_debug` is `true` for debug builds, `path` is the target path for the exported project. `flags` is only used when running a runnable profile, e.g. when using native run on Android.

----

|void| **_export_end**() |virtual| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. Called when the export is finished.

----

|void| **_export_file**(path\: [String](class_string.md), type\: [String](class_string.md), features\: [PackedStringArray](class_packedstringarray.md)) |virtual| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. Called for each exported file before [_customize_resource()](class_editorexportplugin.md) and [_customize_scene()](class_editorexportplugin.md). The arguments can be used to identify the file. `path` is the path of the file, `type` is the [Resource](class_resource.md) represented by the file (e.g. [PackedScene](class_packedscene.md)), and `features` is the list of features for the export.

Calling [skip()](class_editorexportplugin.md) inside this callback will make the file not included in the export.

----

[PackedStringArray](class_packedstringarray.md) **_get_android_dependencies**(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. This is called to retrieve the set of Android dependencies provided by this plugin. Each returned Android dependency should have the format of an Android remote binary dependency: `org.godot.example:my-plugin:0.0.0`

For more information see [Android documentation on dependencies](https://developer.android.com/build/dependencies?agpversion=4.1#dependency-types).

**Note:** Only supported on Android and requires [EditorExportPlatformAndroid.gradle_build/use_gradle_build](class_editorexportplatformandroid.md) to be enabled.

----

[PackedStringArray](class_packedstringarray.md) **_get_android_dependencies_maven_repos**(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. This is called to retrieve the URLs of Maven repositories for the set of Android dependencies provided by this plugin.

For more information see [Gradle documentation on dependency management](https://docs.gradle.org/current/userguide/dependency_management.html#sec:maven_repo).

**Note:** Google's Maven repo and the Maven Central repo are already included by default.

**Note:** Only supported on Android and requires [EditorExportPlatformAndroid.gradle_build/use_gradle_build](class_editorexportplatformandroid.md) to be enabled.

----

[PackedStringArray](class_packedstringarray.md) **_get_android_libraries**(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. This is called to retrieve the local paths of the Android libraries archive (AAR) files provided by this plugin.

**Note:** Relative paths **must** be relative to Godot's `res://addons/` directory. For example, an AAR file located under `res://addons/hello_world_plugin/HelloWorld.release.aar` can be returned as an absolute path using `res://addons/hello_world_plugin/HelloWorld.release.aar` or a relative path using `hello_world_plugin/HelloWorld.release.aar`.

**Note:** Only supported on Android and requires [EditorExportPlatformAndroid.gradle_build/use_gradle_build](class_editorexportplatformandroid.md) to be enabled.

----

[String](class_string.md) **_get_android_manifest_activity_element_contents**(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. This is used at export time to update the contents of the `activity` element in the generated Android manifest.

**Note:** Only supported on Android and requires [EditorExportPlatformAndroid.gradle_build/use_gradle_build](class_editorexportplatformandroid.md) to be enabled.

----

[String](class_string.md) **_get_android_manifest_application_element_contents**(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. This is used at export time to update the contents of the `application` element in the generated Android manifest.

**Note:** Only supported on Android and requires [EditorExportPlatformAndroid.gradle_build/use_gradle_build](class_editorexportplatformandroid.md) to be enabled.

----

[String](class_string.md) **_get_android_manifest_element_contents**(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Virtual method to be overridden by the user. This is used at export time to update the contents of the `manifest` element in the generated Android manifest.

**Note:** Only supported on Android and requires [EditorExportPlatformAndroid.gradle_build/use_gradle_build](class_editorexportplatformandroid.md) to be enabled.

----

[int](class_int.md) **_get_customization_configuration_hash**() |virtual| |required| |const| [🔗](class_editorexportplugin.md)

Return a hash based on the configuration passed (for both scenes and resources). This helps keep separate caches for separate export configurations.

Implementing this method is required if [_begin_customize_resources()](class_editorexportplugin.md) returns `true`.

**Note:** [_customize_resource()](class_editorexportplugin.md) and [_customize_scene()](class_editorexportplugin.md) will not be called when the **EditorExportPlugin** script is modified unless this hash changes too.

----

[PackedStringArray](class_packedstringarray.md) **_get_export_features**(platform\: [EditorExportPlatform](class_editorexportplatform.md), debug\: [bool](class_bool.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Return a [PackedStringArray](class_packedstringarray.md) of additional features this preset, for the given `platform`, should have.

----

[bool](class_bool.md) **_get_export_option_visibility**(platform\: [EditorExportPlatform](class_editorexportplatform.md), option\: [String](class_string.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Validates `option` and returns the visibility for the specified `platform`. The default implementation returns `true` for all options.

----

[String](class_string.md) **_get_export_option_warning**(platform\: [EditorExportPlatform](class_editorexportplatform.md), option\: [String](class_string.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Check the requirements for the given `option` and return a non-empty warning string if they are not met.

**Note:** Use [get_option()](class_editorexportplugin.md) to check the value of the export options.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_export_options**(platform\: [EditorExportPlatform](class_editorexportplatform.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Return a list of export options that can be configured for this export plugin.

Each element in the return value is a [Dictionary](class_dictionary.md) with the following keys:

- `option`: A dictionary with the structure documented by [Object.get_property_list()](class_object.md), but all keys are optional.

- `default_value`: The default value for this option.

- `update_visibility`: An optional boolean value. If set to `true`, the preset will emit [Object.property_list_changed](class_object.md) when the option is changed.

----

[Dictionary](class_dictionary.md) **_get_export_options_overrides**(platform\: [EditorExportPlatform](class_editorexportplatform.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Return a [Dictionary](class_dictionary.md) of override values for export options, that will be used instead of user-provided values. Overridden options will be hidden from the user interface.

```
class MyExportPlugin extends EditorExportPlugin:
    func _get_name() -> String:
        return "MyExportPlugin"

    func _supports_platform(platform) -> bool:
        if platform is EditorExportPlatformPC:
            # Run on all desktop platforms including Windows, MacOS and Linux.
            return true
        return false

    func _get_export_options_overrides(platform) -> Dictionary:
        # Override "Embed PCK" to always be enabled.
        return {
            "binary_format/embed_pck": true,
        }
```

----

[String](class_string.md) **_get_name**() |virtual| |required| |const| [🔗](class_editorexportplugin.md)

Return the name identifier of this plugin (for future identification by the exporter). The plugins are sorted by name before exporting.

Implementing this method is required.

----

[bool](class_bool.md) **_should_update_export_options**(platform\: [EditorExportPlatform](class_editorexportplatform.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Return `true` if the result of [_get_export_options()](class_editorexportplugin.md) has changed and the export options of the preset corresponding to `platform` should be updated.

----

[bool](class_bool.md) **_supports_platform**(platform\: [EditorExportPlatform](class_editorexportplatform.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Return `true` if the plugin supports the given `platform`.

----

[PackedByteArray](class_packedbytearray.md) **_update_android_prebuilt_manifest**(platform\: [EditorExportPlatform](class_editorexportplatform.md), manifest_data\: [PackedByteArray](class_packedbytearray.md)) |virtual| |const| [🔗](class_editorexportplugin.md)

Provide access to the Android prebuilt manifest and allows the plugin to modify it if needed.

Implementers of this virtual method should take the binary manifest data from `manifest_data`, copy it, modify it, and then return it with the modifications.

If no modifications are needed, then an empty [PackedByteArray](class_packedbytearray.md) should be returned.

----

|void| **add_apple_embedded_platform_bundle_file**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds an Apple embedded platform bundle file from the given `path` to the exported project.

----

|void| **add_apple_embedded_platform_cpp_code**(code\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds C++ code to the Apple embedded platform export. The final code is created from the code appended by each active export plugin.

----

|void| **add_apple_embedded_platform_embedded_framework**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds a dynamic library (*.dylib, *.framework) to the Linking Phase in the Apple embedded platform's Xcode project and embeds it into the resulting binary.

**Note:** For static libraries (*.a), this works in the same way as [add_apple_embedded_platform_framework()](class_editorexportplugin.md).

**Note:** This method should not be used for System libraries as they are already present on the device.

----

|void| **add_apple_embedded_platform_framework**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds a static library (*.a) or a dynamic library (*.dylib, *.framework) to the Linking Phase to the Apple embedded platform's Xcode project.

----

|void| **add_apple_embedded_platform_linker_flags**(flags\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds linker flags for the Apple embedded platform export.

----

|void| **add_apple_embedded_platform_plist_content**(plist_content\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds additional fields to the Apple embedded platform's project Info.plist file.

----

|void| **add_apple_embedded_platform_project_static_lib**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds a static library from the given `path` to the Apple embedded platform project.

----

|void| **add_apple_embedded_platform_spm_package**(url\: [String](class_string.md), version\: [String](class_string.md), products\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_editorexportplugin.md)

Adds a Swift Package Manager package to the Apple embedded platform's Xcode project. The `url` is the URL of the package, `version` is the version requirement (e.g. "1.0.0"), and `products` is an array of product names to include from the package.

**Note:** Only supported on iOS and visionOS.

----

|void| **add_file**(path\: [String](class_string.md), file\: [PackedByteArray](class_packedbytearray.md), remap\: [bool](class_bool.md)) [🔗](class_editorexportplugin.md)

Adds a custom file to be exported. `path` is the virtual path that can be used to load the file, `file` is the binary data of the file.

When called inside [_export_file()](class_editorexportplugin.md) and `remap` is `true`, the current file will not be exported, but instead remapped to this custom file. `remap` is ignored when called in other places.

`file` will not be imported, so consider using [_customize_resource()](class_editorexportplugin.md) to remap imported resources.

----

|void| **add_ios_bundle_file**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

**Deprecated:** Use [add_apple_embedded_platform_bundle_file()](class_editorexportplugin.md) instead.

Adds an iOS bundle file from the given `path` to the exported project.

----

|void| **add_ios_cpp_code**(code\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

**Deprecated:** Use [add_apple_embedded_platform_cpp_code()](class_editorexportplugin.md) instead.

Adds C++ code to the iOS export. The final code is created from the code appended by each active export plugin.

----

|void| **add_ios_embedded_framework**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

**Deprecated:** Use [add_apple_embedded_platform_embedded_framework()](class_editorexportplugin.md) instead.

Adds a dynamic library (*.dylib, *.framework) to Linking Phase in iOS's Xcode project and embeds it into resulting binary.

**Note:** For static libraries (*.a), this works the in same way as [add_apple_embedded_platform_framework()](class_editorexportplugin.md).

**Note:** This method should not be used for System libraries as they are already present on the device.

----

|void| **add_ios_framework**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

**Deprecated:** Use [add_apple_embedded_platform_framework()](class_editorexportplugin.md) instead.

Adds a static library (*.a) or a dynamic library (*.dylib, *.framework) to the Linking Phase to the iOS Xcode project.

----

|void| **add_ios_linker_flags**(flags\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

**Deprecated:** Use [add_apple_embedded_platform_linker_flags()](class_editorexportplugin.md) instead.

Adds linker flags for the iOS export.

----

|void| **add_ios_plist_content**(plist_content\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

**Deprecated:** Use [add_apple_embedded_platform_plist_content()](class_editorexportplugin.md) instead.

Adds additional fields to the iOS project Info.plist file.

----

|void| **add_ios_project_static_lib**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

**Deprecated:** Use [add_apple_embedded_platform_project_static_lib()](class_editorexportplugin.md) instead.

Adds a static library from the given `path` to the iOS project.

----

|void| **add_macos_plugin_file**(path\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds file or directory matching `path` to `PlugIns` directory of macOS app bundle.

**Note:** This is useful only for macOS exports.

----

|void| **add_shared_object**(path\: [String](class_string.md), tags\: [PackedStringArray](class_packedstringarray.md), target\: [String](class_string.md)) [🔗](class_editorexportplugin.md)

Adds a shared object or a directory containing only shared objects with the given `tags` and destination `path`.

**Note:** In case of macOS exports, those shared objects will be added to `Frameworks` directory of app bundle.

In case of a directory code-sign will error if you place non code object in directory.

----

[EditorExportPlatform](class_editorexportplatform.md) **get_export_platform**() |const| [🔗](class_editorexportplugin.md)

Returns currently used export platform.

----

[EditorExportPreset](class_editorexportpreset.md) **get_export_preset**() |const| [🔗](class_editorexportplugin.md)

Returns currently used export preset.

----

[Variant](class_variant.md) **get_option**(name\: [StringName](class_stringname.md)) |const| [🔗](class_editorexportplugin.md)

Returns the current value of an export option supplied by [_get_export_options()](class_editorexportplugin.md).

----

|void| **skip**() [🔗](class_editorexportplugin.md)

To be called inside [_export_file()](class_editorexportplugin.md). Skips the current file, so it's not included in the export.
