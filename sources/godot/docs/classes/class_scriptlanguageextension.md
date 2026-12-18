---
title: "ScriptLanguageExtension"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_scriptlanguageextension.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_scriptlanguageextension.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_scriptlanguageextension.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ae1e88ab670b3c148eebf3a620e25a15bfaed7a0c40a5f5eedddfa1bb7c3876c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ScriptLanguageExtension

**Inherits:** [ScriptLanguage](class_scriptlanguage.md) **<** [Object](class_object.md)

contribute

There is currently no description for this class. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!

## Methods

| \|void\| | [_add_global_constant](class_scriptlanguageextension.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| --- | --- |
| \|void\| | [_add_named_global_constant](class_scriptlanguageextension.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) \|virtual\| \|required\| |
| [String](class_string.md) | [_auto_indent_code](class_scriptlanguageextension.md)(code\: [String](class_string.md), from_line\: [int](class_int.md), to_line\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_can_inherit_from_file](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_can_make_function](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_complete_code](class_scriptlanguageextension.md)(code\: [String](class_string.md), path\: [String](class_string.md), owner\: [Object](class_object.md)) \|virtual\| \|required\| \|const\| |
| [Object](class_object.md) | [_create_script](class_scriptlanguageextension.md)() \|virtual\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_debug_get_current_stack_info](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| [String](class_string.md) | [_debug_get_error](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_debug_get_globals](class_scriptlanguageextension.md)(max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_debug_get_stack_level_count](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_debug_get_stack_level_function](class_scriptlanguageextension.md)(level\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| `void*` | [_debug_get_stack_level_instance](class_scriptlanguageextension.md)(level\: [int](class_int.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_debug_get_stack_level_line](class_scriptlanguageextension.md)(level\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_debug_get_stack_level_locals](class_scriptlanguageextension.md)(level\: [int](class_int.md), max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) \|virtual\| \|required\| |
| [Dictionary](class_dictionary.md) | [_debug_get_stack_level_members](class_scriptlanguageextension.md)(level\: [int](class_int.md), max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) \|virtual\| \|required\| |
| [String](class_string.md) | [_debug_get_stack_level_source](class_scriptlanguageextension.md)(level\: [int](class_int.md)) \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_debug_parse_stack_level_expression](class_scriptlanguageextension.md)(level\: [int](class_int.md), expression\: [String](class_string.md), max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_find_function](class_scriptlanguageextension.md)(function\: [String](class_string.md), code\: [String](class_string.md)) \|virtual\| \|required\| \|const\| |
| \|void\| | [_finish](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| \|void\| | [_frame](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_built_in_templates](class_scriptlanguageextension.md)(object\: [StringName](class_stringname.md)) \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_comment_delimiters](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_doc_comment_delimiters](class_scriptlanguageextension.md)() \|virtual\| \|const\| |
| [String](class_string.md) | [_get_extension](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_global_class_name](class_scriptlanguageextension.md)(path\: [String](class_string.md)) \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_name](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_public_annotations](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [Dictionary](class_dictionary.md) | [_get_public_constants](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_public_functions](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_recognized_extensions](class_scriptlanguageextension.md)() \|virtual\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_reserved_words](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [PackedStringArray](class_packedstringarray.md) | [_get_string_delimiters](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_get_type](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_handles_global_class_type](class_scriptlanguageextension.md)(type\: [String](class_string.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_has_named_classes](class_scriptlanguageextension.md)() \|virtual\| \|const\| |
| \|void\| | [_init](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| [bool](class_bool.md) | [_is_control_flow_keyword](class_scriptlanguageextension.md)(keyword\: [String](class_string.md)) \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_is_using_templates](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| [Dictionary](class_dictionary.md) | [_lookup_code](class_scriptlanguageextension.md)(code\: [String](class_string.md), symbol\: [String](class_string.md), path\: [String](class_string.md), owner\: [Object](class_object.md)) \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_make_function](class_scriptlanguageextension.md)(class_name\: [String](class_string.md), function_name\: [String](class_string.md), function_args\: [PackedStringArray](class_packedstringarray.md)) \|virtual\| \|required\| \|const\| |
| [Script](class_script.md) | [_make_template](class_scriptlanguageextension.md)(template\: [String](class_string.md), class_name\: [String](class_string.md), base_class_name\: [String](class_string.md)) \|virtual\| \|required\| \|const\| |
| [Error](class_@globalscope.md) | [_open_in_external_editor](class_scriptlanguageextension.md)(script\: [Script](class_script.md), line\: [int](class_int.md), column\: [int](class_int.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_overrides_external_editor](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| [ScriptNameCasing](class_scriptlanguage.md) | [_preferred_file_name_casing](class_scriptlanguageextension.md)() \|virtual\| \|const\| |
| [int](class_int.md) | [_profiling_get_accumulated_data](class_scriptlanguageextension.md)(info_array\: `ScriptLanguageExtensionProfilingInfo*`, info_max\: [int](class_int.md)) \|virtual\| \|required\| |
| [int](class_int.md) | [_profiling_get_frame_data](class_scriptlanguageextension.md)(info_array\: `ScriptLanguageExtensionProfilingInfo*`, info_max\: [int](class_int.md)) \|virtual\| \|required\| |
| \|void\| | [_profiling_set_save_native_calls](class_scriptlanguageextension.md)(enable\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_profiling_start](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| \|void\| | [_profiling_stop](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| \|void\| | [_reload_all_scripts](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| \|void\| | [_reload_scripts](class_scriptlanguageextension.md)(scripts\: [Array](class_array.md), soft_reload\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_reload_tool_script](class_scriptlanguageextension.md)(script\: [Script](class_script.md), soft_reload\: [bool](class_bool.md)) \|virtual\| \|required\| |
| \|void\| | [_remove_named_global_constant](class_scriptlanguageextension.md)(name\: [StringName](class_stringname.md)) \|virtual\| \|required\| |
| [bool](class_bool.md) | [_supports_builtin_mode](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| [bool](class_bool.md) | [_supports_documentation](class_scriptlanguageextension.md)() \|virtual\| \|required\| \|const\| |
| \|void\| | [_thread_enter](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| \|void\| | [_thread_exit](class_scriptlanguageextension.md)() \|virtual\| \|required\| |
| [Dictionary](class_dictionary.md) | [_validate](class_scriptlanguageextension.md)(script\: [String](class_string.md), path\: [String](class_string.md), validate_functions\: [bool](class_bool.md), validate_errors\: [bool](class_bool.md), validate_warnings\: [bool](class_bool.md), validate_safe_lines\: [bool](class_bool.md)) \|virtual\| \|required\| \|const\| |
| [String](class_string.md) | [_validate_path](class_scriptlanguageextension.md)(path\: [String](class_string.md)) \|virtual\| \|required\| \|const\| |

----

## Enumerations

enum **LookupResultType**: [🔗](class_scriptlanguageextension.md)

[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_SCRIPT_LOCATION** = `0`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS_CONSTANT** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS_PROPERTY** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS_METHOD** = `4`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS_SIGNAL** = `5`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS_ENUM** = `6`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS_TBD_GLOBALSCOPE** = `7`

**Deprecated:** This constant may be changed or removed in future versions.

[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_CLASS_ANNOTATION** = `8`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_LOCAL_CONSTANT** = `9`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_LOCAL_VARIABLE** = `10`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[LookupResultType](class_scriptlanguageextension.md) **LOOKUP_RESULT_MAX** = `11`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

enum **CodeCompletionLocation**: [🔗](class_scriptlanguageextension.md)

[CodeCompletionLocation](class_scriptlanguageextension.md) **LOCATION_LOCAL** = `0`

The option is local to the location of the code completion query - e.g. a local variable. Subsequent value of location represent options from the outer class, the exact value represent how far they are (in terms of inner classes).

[CodeCompletionLocation](class_scriptlanguageextension.md) **LOCATION_PARENT_MASK** = `256`

The option is from the containing class or a parent class, relative to the location of the code completion query. Perform a bitwise OR with the class depth (e.g. `0` for the local class, `1` for the parent, `2` for the grandparent, etc.) to store the depth of an option in the class or a parent class.

[CodeCompletionLocation](class_scriptlanguageextension.md) **LOCATION_OTHER_USER_CODE** = `512`

The option is from user code which is not local and not in a derived class (e.g. Autoload Singletons).

[CodeCompletionLocation](class_scriptlanguageextension.md) **LOCATION_OTHER** = `1024`

The option is from other engine code, not covered by the other enum constants - e.g. built-in classes.

----

enum **CodeCompletionKind**: [🔗](class_scriptlanguageextension.md)

[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_CLASS** = `0`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_FUNCTION** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_SIGNAL** = `2`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_VARIABLE** = `3`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_MEMBER** = `4`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_ENUM** = `5`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_CONSTANT** = `6`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_NODE_PATH** = `7`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_FILE_PATH** = `8`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_PLAIN_TEXT** = `9`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_KEYWORD** = `10`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[CodeCompletionKind](class_scriptlanguageextension.md) **CODE_COMPLETION_KIND_MAX** = `11`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

## Method Descriptions

|void| **_add_global_constant**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_add_named_global_constant**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_auto_indent_code**(code\: [String](class_string.md), from_line\: [int](class_int.md), to_line\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_can_inherit_from_file**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_can_make_function**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_complete_code**(code\: [String](class_string.md), path\: [String](class_string.md), owner\: [Object](class_object.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Object](class_object.md) **_create_script**() |virtual| |const| [🔗](class_scriptlanguageextension.md)

**Deprecated:** This method is not called by the engine.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_debug_get_current_stack_info**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_debug_get_error**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_debug_get_globals**(max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_debug_get_stack_level_count**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_debug_get_stack_level_function**(level\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

`void*` **_debug_get_stack_level_instance**(level\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_debug_get_stack_level_line**(level\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_debug_get_stack_level_locals**(level\: [int](class_int.md), max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_debug_get_stack_level_members**(level\: [int](class_int.md), max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_debug_get_stack_level_source**(level\: [int](class_int.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

Returns the source associated with a given debug stack position.

----

[String](class_string.md) **_debug_parse_stack_level_expression**(level\: [int](class_int.md), expression\: [String](class_string.md), max_subitems\: [int](class_int.md), max_depth\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_find_function**(function\: [String](class_string.md), code\: [String](class_string.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

Returns the line where the function is defined in the code, or `-1` if the function is not present.

----

|void| **_finish**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_frame**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_built_in_templates**(object\: [StringName](class_stringname.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedStringArray](class_packedstringarray.md) **_get_comment_delimiters**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedStringArray](class_packedstringarray.md) **_get_doc_comment_delimiters**() |virtual| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_get_extension**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_get_global_class_name**(path\: [String](class_string.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_get_name**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_public_annotations**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_get_public_constants**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_public_functions**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedStringArray](class_packedstringarray.md) **_get_recognized_extensions**() |virtual| |const| [🔗](class_scriptlanguageextension.md)

**Deprecated:** This method is not called by the engine.

----

[PackedStringArray](class_packedstringarray.md) **_get_reserved_words**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[PackedStringArray](class_packedstringarray.md) **_get_string_delimiters**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_get_type**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_handles_global_class_type**(type\: [String](class_string.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_has_named_classes**() |virtual| |const| [🔗](class_scriptlanguageextension.md)

**Deprecated:** This method is not called by the engine.

----

|void| **_init**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_control_flow_keyword**(keyword\: [String](class_string.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_is_using_templates**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_lookup_code**(code\: [String](class_string.md), symbol\: [String](class_string.md), path\: [String](class_string.md), owner\: [Object](class_object.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_make_function**(class_name\: [String](class_string.md), function_name\: [String](class_string.md), function_args\: [PackedStringArray](class_packedstringarray.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Script](class_script.md) **_make_template**(template\: [String](class_string.md), class_name\: [String](class_string.md), base_class_name\: [String](class_string.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Error](class_@globalscope.md) **_open_in_external_editor**(script\: [Script](class_script.md), line\: [int](class_int.md), column\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_overrides_external_editor**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[ScriptNameCasing](class_scriptlanguage.md) **_preferred_file_name_casing**() |virtual| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_profiling_get_accumulated_data**(info_array\: `ScriptLanguageExtensionProfilingInfo*`, info_max\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[int](class_int.md) **_profiling_get_frame_data**(info_array\: `ScriptLanguageExtensionProfilingInfo*`, info_max\: [int](class_int.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_profiling_set_save_native_calls**(enable\: [bool](class_bool.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_profiling_start**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_profiling_stop**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_reload_all_scripts**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_reload_scripts**(scripts\: [Array](class_array.md), soft_reload\: [bool](class_bool.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

Reloads all `scripts` from disk and the specifics of how that happens is **ScriptLanguageExtension** specific.

`soft_reload` is always `true`.

----

|void| **_reload_tool_script**(script\: [Script](class_script.md), soft_reload\: [bool](class_bool.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

Reloads the given `script` from disk and the specifics of how that happens is **ScriptLanguageExtension** specific.

`soft_reload` is always `true`.

----

|void| **_remove_named_global_constant**(name\: [StringName](class_stringname.md)) |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_supports_builtin_mode**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[bool](class_bool.md) **_supports_documentation**() |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_thread_enter**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

|void| **_thread_exit**() |virtual| |required| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[Dictionary](class_dictionary.md) **_validate**(script\: [String](class_string.md), path\: [String](class_string.md), validate_functions\: [bool](class_bool.md), validate_errors\: [bool](class_bool.md), validate_warnings\: [bool](class_bool.md), validate_safe_lines\: [bool](class_bool.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

[String](class_string.md) **_validate_path**(path\: [String](class_string.md)) |virtual| |required| |const| [🔗](class_scriptlanguageextension.md)

contribute

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
