---
title: "Theme type variations"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/ui/gui_theme_type_variations.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/ui/gui_theme_type_variations.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/ui/gui_theme_type_variations.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ecf17e85d9ab21cbf807bb8f92aa076dad7ad28086f2bd041c9af0c0ee530b8c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Theme type variations

When designing a user interface there may be times when a [Control](../../classes/class_control.md) node
needs to have a different look than what is normally defined by a [Theme](../../classes/class_theme.md).
Every control node has theme property overrides, which allow you to redefine the styling for
each individual UI element.

*[image not included]*

This approach quickly becomes hard to manage, if you need to share the same custom look
between several controls. Imagine that you use gray, blue, and red variants of [Button](../../classes/class_button.md)
throughout your project. Setting it up every time you add a new button element to your interface
is a tedious task.

To help with the organization and to better utilize the [power of themes](gui_skinning.md)
you can use theme type variations. These work like normal theme types, but instead
of being self-sufficient and standalone they extend another, base type.

Following the previous example, your theme can have some styles, colors, and fonts
defined for the `Button` type, customizing the looks of every button element in your UI.
To then have a gray, red, or blue button you would create a new type, e.g. `GrayButton`, and
mark it as a variation of the base `Button` type.

Type variations can replace some aspects of the base type, but keep others.
They can also define properties that the base style hasn't defined. For example,
your `GrayButton` can override the `normal` style from the base `Button`
and add `font_color` that `Button` has never defined. The control will use
a combination of both types giving priority to the type variation.

> **Note**
> The way controls resolve what theme items they use from each type and each
> theme is better described in the [Customizing a project](gui_skinning.md)
> section of the "Introduction to GUI skinning" article.

## Creating a type variation

To create a type variation open the theme editor, then click the plus icon
next to the **Type** dropdown on the right side of the editor. Type in what
you want to name your theme type variation in the text box, then click **Add Type**.

Below the **Type** dropdown are the property tabs. Switch to the tab with a wrench
and screwdriver icon.

*[image not included]*

Click on the plus icon next to the **Base Type** field. You can select the base type
there, which would typically be the name of a control node class (e.g., `Button`, `Label`, etc).
Type variations can also chain and extend other type variations. This works in the
same way control nodes inherit styling of their base class. For example, `CheckButton`
inherits styles from `Button` because corresponding node types extend each other.

After you select the base type, you should now be able to see its properties on the other
tabs in the theme editor. You can edit them as usual.

## Using a type variation

Now that a type variation has been created you can apply it to your nodes.
In the inspector dock, under the **Theme** property of a control node,
you can find the **Theme Type Variation** property. It is empty by default,
which means that only the base type has an effect on this node.

You can either select a type variation from a dropdown list, or input its name
manually. Variations appear on the list only if the type variation belongs to
the project-wide theme, which you can configure in the project settings. For
any other case you have to input the name of the variation manually. Click on
the pencil icon to the right. Then type in the name of the type variation and click the
check mark icon or press enter. If a type variation with that name exists it
will now be used by the node.
