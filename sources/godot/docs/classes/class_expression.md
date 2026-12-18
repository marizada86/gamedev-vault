---
title: "Expression"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_expression.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_expression.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_expression.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: bd6b6b430dd567e7df53206785267b81fac00391e760b3c6661c55a8dd053cbc
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Expression

**Inherits:** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

A class that stores an expression you can execute.

## Description

An expression can be made of any arithmetic operation, built-in math function call, method call of a passed instance, or built-in type construction call.

An example expression text using the built-in math functions could be `sqrt(pow(3, 2) + pow(4, 2))`.

In the following example we use a [LineEdit](class_lineedit.md) node to write our expression and show the result.

```gdscript
var expression = Expression.new()

func _ready():
    $LineEdit.text_submitted.connect(self._on_text_submitted)

func _on_text_submitted(command):
    var error = expression.parse(command)
    if error != OK:
        print(expression.get_error_text())
        return
    var result = expression.execute()
    if not expression.has_execute_failed():
        $LineEdit.text = str(result)
```

```csharp
private Expression _expression = new Expression();

public override void _Ready()
{
    GetNode<LineEdit>("LineEdit").TextSubmitted += OnTextEntered;
}

private void OnTextEntered(string command)
{
    Error error = _expression.Parse(command);
    if (error != Error.Ok)
    {
        GD.Print(_expression.GetErrorText());
        return;
    }
    Variant result = _expression.Execute();
    if (!_expression.HasExecuteFailed())
    {
        GetNode<LineEdit>("LineEdit").Text = result.ToString();
    }
}
```

## Tutorials

- [Evaluating Expressions](../tutorials/scripting/evaluating_expressions.md)

## Methods

| [Variant](class_variant.md) | [execute](class_expression.md)(inputs\: [Array](class_array.md) = [], base_instance\: [Object](class_object.md) = null, show_error\: [bool](class_bool.md) = true, const_calls_only\: [bool](class_bool.md) = false) |
| --- | --- |
| [String](class_string.md) | [get_error_text](class_expression.md)() \|const\| |
| [bool](class_bool.md) | [has_execute_failed](class_expression.md)() \|const\| |
| [Error](class_@globalscope.md) | [parse](class_expression.md)(expression\: [String](class_string.md), input_names\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray()) |

----

## Method Descriptions

[Variant](class_variant.md) **execute**(inputs\: [Array](class_array.md) = [], base_instance\: [Object](class_object.md) = null, show_error\: [bool](class_bool.md) = true, const_calls_only\: [bool](class_bool.md) = false) [🔗](class_expression.md)

Executes the expression that was previously parsed by [parse()](class_expression.md) and returns the result. Before you use the returned object, you should check if the method failed by calling [has_execute_failed()](class_expression.md).

If you defined input variables in [parse()](class_expression.md), you can specify their values in the inputs array, in the same order.

----

[String](class_string.md) **get_error_text**() |const| [🔗](class_expression.md)

Returns the error text if [parse()](class_expression.md) or [execute()](class_expression.md) has failed.

----

[bool](class_bool.md) **has_execute_failed**() |const| [🔗](class_expression.md)

Returns `true` if [execute()](class_expression.md) has failed.

----

[Error](class_@globalscope.md) **parse**(expression\: [String](class_string.md), input_names\: [PackedStringArray](class_packedstringarray.md) = PackedStringArray()) [🔗](class_expression.md)

Parses the expression and returns an [Error](class_@globalscope.md) code.

You can optionally specify names of variables that may appear in the expression with `input_names`, so that you can bind them when it gets executed.
