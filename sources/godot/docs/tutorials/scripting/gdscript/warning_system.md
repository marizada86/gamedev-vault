---
title: "GDScript warning system"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/scripting/gdscript/warning_system.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/scripting/gdscript/warning_system.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/scripting/gdscript/warning_system.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 555f79b49182f04b1ae5dd79e276f96d77f248392fa19a6e2848243249d35bbb
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# GDScript warning system

The GDScript warning system complements [static typing](static_typing.md)
(but it can work without static typing too). It's here to help you avoid
mistakes that are hard to spot during development, and that may lead
to runtime errors.

You can configure warnings in the Project Settings under the section
called **GDScript**:

*[image not included]*

> **Note**
> You must enable **Advanced Settings** in order to see the
> GDScript section in the sidebar. You can also search for "GDScript" when
> Advanced Settings is off.

You can find a list of warnings for the active GDScript file in the
script editor's status bar. The example below has 2 warnings:

*[image not included]*

To ignore single warnings within a file, use the
[@warning_ignore](../../../classes/class_@gdscript.md) annotation.
You can click on the ignore link to the left of the warning's description.
Godot will add an annotation above the corresponding line and the code
won't trigger the corresponding warning anymore:

*[image not included]*

To ignore multiple warnings in a region within a file, use the
[@warning_ignore_start](../../../classes/class_@gdscript.md)
and [@warning_ignore_restore](../../../classes/class_@gdscript.md)
annotations. You can omit `@warning_ignore_restore` if you want to ignore
the specified warning types until the end of the file.

The names of the warnings to ignore match the names of the project settings.
For example, to ignore the warning configured by the
[debug/gdscript/warnings/unused_variable](../../../classes/class_projectsettings.md)
project setting, use `@warning_ignore("unused_variable")`.
An autocompletion dialog displays when entering a warning name in the
annotation, listing all available warnings.

Warnings won't prevent the game from running, but you can turn them into
errors if you'd like. This way your game won't compile unless you fix
all warnings. Head to the `GDScript` section of the Project Settings to
turn on this option to the warning that you want. Here's the same file as
the previous example with the warning `unused_variable` as an error turned on:

*[image not included]*
