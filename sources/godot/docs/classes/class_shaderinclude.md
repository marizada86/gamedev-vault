---
title: "ShaderInclude"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_shaderinclude.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_shaderinclude.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_shaderinclude.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 85e25377181519e37d9aacf7009933827cd1c3373bc33f9dd9915f414a6c0124
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# ShaderInclude

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A snippet of shader code to be included in a [Shader](class_shader.md) with `#include`.

## Description

A shader include file, saved with the `.gdshaderinc` extension. This class allows you to define a custom shader snippet that can be included in a [Shader](class_shader.md) by using the preprocessor directive `#include`, followed by the file path (e.g. `#include "res://shader_lib.gdshaderinc"`). The snippet doesn't have to be a valid shader on its own.

## Tutorials

- [Shader preprocessor](../tutorials/shaders/shader_reference/shader_preprocessor.md)

## Properties

| [String](class_string.md) | [code](class_shaderinclude.md) | `""` |
| --- | --- | --- |

----

## Property Descriptions

[String](class_string.md) **code** = `""` [🔗](class_shaderinclude.md)

- |void| **set_code**(value\: [String](class_string.md))
- [String](class_string.md) **get_code**()

Returns the code of the shader include file. The returned text is what the user has written, not the full generated code used internally.
