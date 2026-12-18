---
title: "EditorFeatureProfile"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_editorfeatureprofile.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_editorfeatureprofile.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_editorfeatureprofile.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cab36ffbed2fe79860b2a071921183508795e5949d2b8b785b8b44b805d0eba0
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# EditorFeatureProfile

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An editor feature profile which can be used to disable specific features.

## Description

An editor feature profile can be used to disable specific features of the Godot editor. When disabled, the features won't appear in the editor, which makes the editor less cluttered. This is useful in education settings to reduce confusion or when working in a team. For example, artists and level designers could use a feature profile that disables the script editor to avoid accidentally making changes to files they aren't supposed to edit.

To manage editor feature profiles visually, use **Editor > Manage Feature Profiles...** at the top of the editor window.

## Methods

| [String](class_string.md) | [get_feature_name](class_editorfeatureprofile.md)(feature\: [Feature](class_editorfeatureprofile.md)) |
| --- | --- |
| [bool](class_bool.md) | [is_class_disabled](class_editorfeatureprofile.md)(class_name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_class_editor_disabled](class_editorfeatureprofile.md)(class_name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_class_property_disabled](class_editorfeatureprofile.md)(class_name\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_feature_disabled](class_editorfeatureprofile.md)(feature\: [Feature](class_editorfeatureprofile.md)) \|const\| |
| [Error](class_@globalscope.md) | [load_from_file](class_editorfeatureprofile.md)(path\: [String](class_string.md)) |
| [Error](class_@globalscope.md) | [save_to_file](class_editorfeatureprofile.md)(path\: [String](class_string.md)) |
| \|void\| | [set_disable_class](class_editorfeatureprofile.md)(class_name\: [StringName](class_stringname.md), disable\: [bool](class_bool.md)) |
| \|void\| | [set_disable_class_editor](class_editorfeatureprofile.md)(class_name\: [StringName](class_stringname.md), disable\: [bool](class_bool.md)) |
| \|void\| | [set_disable_class_property](class_editorfeatureprofile.md)(class_name\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md), disable\: [bool](class_bool.md)) |
| \|void\| | [set_disable_feature](class_editorfeatureprofile.md)(feature\: [Feature](class_editorfeatureprofile.md), disable\: [bool](class_bool.md)) |

----

## Enumerations

enum **Feature**: [🔗](class_editorfeatureprofile.md)

[Feature](class_editorfeatureprofile.md) **FEATURE_3D** = `0`

The 3D editor. If this feature is disabled, the 3D editor won't display but 3D nodes will still display in the Create New Node dialog.

[Feature](class_editorfeatureprofile.md) **FEATURE_SCRIPT** = `1`

The Script tab, which contains the script editor and class reference browser. If this feature is disabled, the Script tab won't display.

[Feature](class_editorfeatureprofile.md) **FEATURE_ASSET_LIB** = `2`

The Asset Store tab. If this feature is disabled, the Asset Store tab won't display.

[Feature](class_editorfeatureprofile.md) **FEATURE_SCENE_TREE** = `3`

Scene tree editing. If this feature is disabled, the Scene tree dock will still be visible but will be read-only.

[Feature](class_editorfeatureprofile.md) **FEATURE_NODE_DOCK** = `4`

**Deprecated:** Replaced by the Signals and Groups docks.

The Node dock. If this feature is disabled, signals and groups won't be visible and modifiable from the editor.

[Feature](class_editorfeatureprofile.md) **FEATURE_FILESYSTEM_DOCK** = `5`

The FileSystem dock. If this feature is disabled, the FileSystem dock won't be visible.

[Feature](class_editorfeatureprofile.md) **FEATURE_IMPORT_DOCK** = `6`

The Import dock. If this feature is disabled, the Import dock won't be visible.

[Feature](class_editorfeatureprofile.md) **FEATURE_HISTORY_DOCK** = `7`

The History dock. If this feature is disabled, the History dock won't be visible.

[Feature](class_editorfeatureprofile.md) **FEATURE_GAME** = `8`

The Game tab, which allows embedding the game window and selecting nodes by clicking inside of it. If this feature is disabled, the Game tab won't display.

[Feature](class_editorfeatureprofile.md) **FEATURE_SIGNALS_DOCK** = `9`

The Signals dock. If this feature is disabled, signals won't be visible and modifiable from the editor.

[Feature](class_editorfeatureprofile.md) **FEATURE_GROUPS_DOCK** = `10`

The Groups dock. If this feature is disabled, groups won't be visible and modifiable from the editor.

[Feature](class_editorfeatureprofile.md) **FEATURE_MAX** = `11`

Represents the size of the [Feature](class_editorfeatureprofile.md) enum.

----

## Method Descriptions

[String](class_string.md) **get_feature_name**(feature\: [Feature](class_editorfeatureprofile.md)) [🔗](class_editorfeatureprofile.md)

Returns the specified `feature`'s human-readable name.

----

[bool](class_bool.md) **is_class_disabled**(class_name\: [StringName](class_stringname.md)) |const| [🔗](class_editorfeatureprofile.md)

Returns `true` if the class specified by `class_name` is disabled. When disabled, the class won't appear in the Create New Node dialog.

----

[bool](class_bool.md) **is_class_editor_disabled**(class_name\: [StringName](class_stringname.md)) |const| [🔗](class_editorfeatureprofile.md)

Returns `true` if editing for the class specified by `class_name` is disabled. When disabled, the class will still appear in the Create New Node dialog but the Inspector will be read-only when selecting a node that extends the class.

----

[bool](class_bool.md) **is_class_property_disabled**(class_name\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md)) |const| [🔗](class_editorfeatureprofile.md)

Returns `true` if `property` is disabled in the class specified by `class_name`. When a property is disabled, it won't appear in the Inspector when selecting a node that extends the class specified by `class_name`.

----

[bool](class_bool.md) **is_feature_disabled**(feature\: [Feature](class_editorfeatureprofile.md)) |const| [🔗](class_editorfeatureprofile.md)

Returns `true` if the `feature` is disabled. When a feature is disabled, it will disappear from the editor entirely.

----

[Error](class_@globalscope.md) **load_from_file**(path\: [String](class_string.md)) [🔗](class_editorfeatureprofile.md)

Loads an editor feature profile from a file. The file must follow the JSON format obtained by using the feature profile manager's **Export** button or the [save_to_file()](class_editorfeatureprofile.md) method.

**Note:** Feature profiles created via the user interface are loaded from the `feature_profiles` directory, as a file with the `.profile` extension. The editor configuration folder can be found by using [EditorPaths.get_config_dir()](class_editorpaths.md).

----

[Error](class_@globalscope.md) **save_to_file**(path\: [String](class_string.md)) [🔗](class_editorfeatureprofile.md)

Saves the editor feature profile to a file in JSON format. It can then be imported using the feature profile manager's **Import** button or the [load_from_file()](class_editorfeatureprofile.md) method.

**Note:** Feature profiles created via the user interface are saved in the `feature_profiles` directory, as a file with the `.profile` extension. The editor configuration folder can be found by using [EditorPaths.get_config_dir()](class_editorpaths.md).

----

|void| **set_disable_class**(class_name\: [StringName](class_stringname.md), disable\: [bool](class_bool.md)) [🔗](class_editorfeatureprofile.md)

If `disable` is `true`, disables the class specified by `class_name`. When disabled, the class won't appear in the Create New Node dialog.

----

|void| **set_disable_class_editor**(class_name\: [StringName](class_stringname.md), disable\: [bool](class_bool.md)) [🔗](class_editorfeatureprofile.md)

If `disable` is `true`, disables editing for the class specified by `class_name`. When disabled, the class will still appear in the Create New Node dialog but the Inspector will be read-only when selecting a node that extends the class.

----

|void| **set_disable_class_property**(class_name\: [StringName](class_stringname.md), property\: [StringName](class_stringname.md), disable\: [bool](class_bool.md)) [🔗](class_editorfeatureprofile.md)

If `disable` is `true`, disables editing for `property` in the class specified by `class_name`. When a property is disabled, it won't appear in the Inspector when selecting a node that extends the class specified by `class_name`.

----

|void| **set_disable_feature**(feature\: [Feature](class_editorfeatureprofile.md), disable\: [bool](class_bool.md)) [🔗](class_editorfeatureprofile.md)

If `disable` is `true`, disables the editor feature specified in `feature`. When a feature is disabled, it will disappear from the editor entirely.
