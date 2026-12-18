---
title: "ScriptExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scriptextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scriptextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scriptextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: b58c82bbc3aa6e2179e725b18f3eb66d91d1fbf6b58a6b781d45a3163e709c21
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScriptExtension

**Inherits:** [Script](class_script.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Methods

| [bool](class_bool.md) | [_can_instantiate](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| --- | --- |
| [bool](class_bool.md) | [_editor_can_reload_from_file](class_scriptextension.md)() \|virtual\| \|required\| |
| [Script](class_script.md) | [_get_base_script](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_class_icon_path](class_scriptextension.md)() \|virtual\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_constants](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [StringName](class_stringname.md) | [_get_doc_class_name](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_documentation](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [StringName](class_stringname.md) | [_get_global_name](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [StringName](class_stringname.md) | [_get_instance_base_type](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [ScriptLanguage](class_scriptlanguage.md) | [_get_language](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [int](class_int.md) | [_get_member_line](class_scriptextension.md)(member\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [_get_members](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_method_info](class_scriptextension.md)(method\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_get_property_default_value](class_scriptextension.md)(property\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_get_rpc_config](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [Variant](class_variant.md) | [_get_script_method_argument_count](class_scriptextension.md)(method\: [StringName](class_stringname.md)) \|virtual\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_script_method_list](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_script_property_list](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_script_signal_list](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_source_code](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_method](class_scriptextension.md)(method\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_property_default_value](class_scriptextension.md)(property\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_script_signal](class_scriptextension.md)(signal\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_source_code](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_static_method](class_scriptextension.md)(method\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_inherits_script](class_scriptextension.md)(script\: [Script](class_script.md)) \|virtual\| \|required\| \|const\| |
| `void*` | [_instance_create](class_scriptextension.md)(for_object\: [Object](class_object.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_instance_has](class_scriptextension.md)(object\: [Object](class_object.md)) \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_abstract](class_scriptextension.md)() \|virtual\| \|const\| |
| [bool](class_bool.md) | [_is_placeholder_fallback_enabled](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_tool](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_valid](class_scriptextension.md)() \|virtual\| \|required\| \|const\| |
| \|void\| | [_placeholder_erased](class_scriptextension.md)(placeholder\: `void*`) \|virtual\| |
| `void*` | [_placeholder_instance_create](class_scriptextension.md)(for_object\: [Object](class_object.md)) \|virtual\| \|required\| \|const\| |
| [Error](class_@globalscope.md) | [_reload](class_scriptextension.md)(keep_state\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_set_source_code](class_scriptextension.md)(code\: [String](class_string.md)) \|virtual\| \|required\| |
| \|void\| | [_update_exports](class_scriptextension.md)() \|virtual\| \|required\| |

----

## Method Descriptions

[bool](class_bool.md) **_can_instantiate**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_editor_can_reload_from_file**() |virtual| |required| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Script](class_script.md) **_get_base_script**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_get_class_icon_path**() |virtual| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_get_constants**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[StringName](class_stringname.md) **_get_doc_class_name**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_documentation**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[StringName](class_stringname.md) **_get_global_name**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[StringName](class_stringname.md) **_get_instance_base_type**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[ScriptLanguage](class_scriptlanguage.md) **_get_language**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_get_member_line**(member\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **_get_members**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_get_method_info**(method\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_get_property_default_value**(property\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_get_rpc_config**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Variant](class_variant.md) **_get_script_method_argument_count**(method\: [StringName](class_stringname.md)) |virtual| |const| [🔗](class_scriptextension.md)

Return the expected argument count for the given `method`, or `null` if it can't be determined (which will then fall back to the default behavior).

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_script_method_list**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_script_property_list**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_script_signal_list**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_get_source_code**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_has_method**(method\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_has_property_default_value**(property\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_has_script_signal**(signal\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_has_source_code**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_has_static_method**(method\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_inherits_script**(script\: [Script](class_script.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

`void*` **_instance_create**(for_object\: [Object](class_object.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_instance_has**(object\: [Object](class_object.md)) |virtual| |const| [🔗](class_scriptextension.md)

**Deprecated:** This method is not called by the engine.

----

[bool](class_bool.md) **_is_abstract**() |virtual| |const| [🔗](class_scriptextension.md)

Returns `true` if the script is an abstract script. Abstract scripts cannot be instantiated directly, instead other scripts should inherit them. Abstract scripts will be either unselectable or hidden in the Create New Node dialog (unselectable if there are non-abstract classes inheriting it, otherwise hidden).

----

[bool](class_bool.md) **_is_placeholder_fallback_enabled**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_tool**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_valid**() |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_placeholder_erased**(placeholder\: `void*`) |virtual| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

`void*` **_placeholder_instance_create**(for_object\: [Object](class_object.md)) |virtual| |required| |const| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Error](class_@globalscope.md) **_reload**(keep_state\: [bool](class_bool.md)) |virtual| |required| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_set_source_code**(code\: [String](class_string.md)) |virtual| |required| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_update_exports**() |virtual| |required| [🔗](class_scriptextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
