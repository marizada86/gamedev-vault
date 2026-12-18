---
title: "Callable"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_callable.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_callable.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_callable.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 56a82e3acd2fd42060b1c176d76103ec58e9eb4ceb9f6b25c169bdc11a3a4ce3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Callable

A built-in type representing a method or a standalone function.

## Description

**Callable** is a built-in [Variant](class_variant.md) type that represents a function. It can either be a method within an [Object](class_object.md) instance, or a custom callable used for different purposes (see [is_custom()](class_callable.md)). Like all [Variant](class_variant.md) types, it can be stored in variables and passed to other functions. It is most commonly used for signal callbacks.

```gdscript
func print_args(arg1, arg2, arg3 = ""):
    prints(arg1, arg2, arg3)

func test():
    var callable = Callable(self, "print_args")
    callable.call("hello", "world")  # Prints "hello world ".
    callable.call(Vector2.UP, 42, callable)  # Prints "(0.0, -1.0) 42 Node(node.gd)::print_args"
    callable.call("invalid")  # Invalid call, should have at least 2 arguments.
```

```csharp
// Default parameter values are not supported.
public void PrintArgs(Variant arg1, Variant arg2, Variant arg3 = default)
{
    GD.PrintS(arg1, arg2, arg3);
}

public void Test()
{
    // Invalid calls fail silently.
    Callable callable = new Callable(this, MethodName.PrintArgs);
    callable.Call("hello", "world"); // Default parameter values are not supported, should have 3 arguments.
    callable.Call(Vector2.Up, 42, callable); // Prints "(0, -1) 42 Node(Node.cs)::PrintArgs"
    callable.Call("invalid"); // Invalid call, should have 3 arguments.
}
```

In GDScript, it's possible to create lambda functions within a method. Lambda functions are custom callables that are not associated with an [Object](class_object.md) instance. Optionally, lambda functions can also be named. The name will be displayed in the debugger, or when calling [get_method()](class_callable.md).

```
func _init():
    var my_lambda = func (message):
        print(message)

    # Prints "Hello everyone!"
    my_lambda.call("Hello everyone!")

    # Prints "Attack!", when the button_pressed signal is emitted.
    button_pressed.connect(func(): print("Attack!"))
```

In GDScript, you can access methods and global functions as **Callable**s:

```
tween.tween_callback(node.queue_free)  # Object methods.
tween.tween_callback(array.clear)  # Methods of built-in types.
tween.tween_callback(print.bind("Test"))  # Global functions.
```

**Note:** [Dictionary](class_dictionary.md) does not support the above due to ambiguity with keys.

```
var dictionary = { "hello": "world" }

# This will not work, `clear` is treated as a key.
tween.tween_callback(dictionary.clear)

# This will work.
tween.tween_callback(Callable.create(dictionary, "clear"))
```

**Note:** In a boolean context, a callable will evaluate to `false` if it's null (see [is_null()](class_callable.md)). Otherwise, a callable will always evaluate to `true`.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Constructors

| [Callable](class_callable.md) | [Callable](class_callable.md)() |
| --- | --- |
| [Callable](class_callable.md) | [Callable](class_callable.md)(from\: [Callable](class_callable.md)) |
| [Callable](class_callable.md) | [Callable](class_callable.md)(object\: [Object](class_object.md), method\: [StringName](class_stringname.md)) |

## Methods

| [Callable](class_callable.md) | [bind](class_callable.md)(...) \|vararg\| \|const\| |
| --- | --- |
| [Callable](class_callable.md) | [bindv](class_callable.md)(arguments\: [Array](class_array.md)) |
| [Variant](class_variant.md) | [call](class_callable.md)(...) \|vararg\| \|const\| |
| \|void\| | [call_deferred](class_callable.md)(...) \|vararg\| \|const\| |
| [Variant](class_variant.md) | [callv](class_callable.md)(arguments\: [Array](class_array.md)) \|const\| |
| [Callable](class_callable.md) | [create](class_callable.md)(variant\: [Variant](class_variant.md), method\: [StringName](class_stringname.md)) \|static\| |
| [int](class_int.md) | [get_argument_count](class_callable.md)() \|const\| |
| [Array](class_array.md) | [get_bound_arguments](class_callable.md)() \|const\| |
| [int](class_int.md) | [get_bound_arguments_count](class_callable.md)() \|const\| |
| [StringName](class_stringname.md) | [get_method](class_callable.md)() \|const\| |
| [Object](class_object.md) | [get_object](class_callable.md)() \|const\| |
| [int](class_int.md) | [get_object_id](class_callable.md)() \|const\| |
| [int](class_int.md) | [get_unbound_arguments_count](class_callable.md)() \|const\| |
| [int](class_int.md) | [hash](class_callable.md)() \|const\| |
| [bool](class_bool.md) | [is_custom](class_callable.md)() \|const\| |
| [bool](class_bool.md) | [is_null](class_callable.md)() \|const\| |
| [bool](class_bool.md) | [is_standard](class_callable.md)() \|const\| |
| [bool](class_bool.md) | [is_valid](class_callable.md)() \|const\| |
| \|void\| | [rpc](class_callable.md)(...) \|vararg\| \|const\| |
| \|void\| | [rpc_id](class_callable.md)(peer_id\: [int](class_int.md), ...) \|vararg\| \|const\| |
| [Callable](class_callable.md) | [unbind](class_callable.md)(argcount\: [int](class_int.md)) \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_callable.md)(right\: [Callable](class_callable.md)) |
| --- | --- |
| [bool](class_bool.md) | [operator ==](class_callable.md)(right\: [Callable](class_callable.md)) |

----

## Constructor Descriptions

[Callable](class_callable.md) **Callable**() [🔗](class_callable.md)

Constructs an empty **Callable**, with no object nor method bound.

----

[Callable](class_callable.md) **Callable**(from\: [Callable](class_callable.md))

Constructs a **Callable** as a copy of the given **Callable**.

----

[Callable](class_callable.md) **Callable**(object\: [Object](class_object.md), method\: [StringName](class_stringname.md))

Creates a new **Callable** for the method named `method` in the specified `object`.

**Note:** For methods of built-in [Variant](class_variant.md) types, use [create()](class_callable.md) instead.

----

## Method Descriptions

[Callable](class_callable.md) **bind**(...) |vararg| |const| [🔗](class_callable.md)

Returns a copy of this **Callable** with one or more arguments bound. When called, the bound arguments are passed *after* the arguments supplied by [call()](class_callable.md). See also [unbind()](class_callable.md).

**Note:** When this method is chained with other similar methods, the order in which the argument list is modified is read from right to left.

----

[Callable](class_callable.md) **bindv**(arguments\: [Array](class_array.md)) [🔗](class_callable.md)

Returns a copy of this **Callable** with one or more arguments bound, reading them from an array. When called, the bound arguments are passed *after* the arguments supplied by [call()](class_callable.md). See also [unbind()](class_callable.md).

**Note:** When this method is chained with other similar methods, the order in which the argument list is modified is read from right to left.

----

[Variant](class_variant.md) **call**(...) |vararg| |const| [🔗](class_callable.md)

Calls the method represented by this **Callable**. Arguments can be passed and should match the method's signature.

----

|void| **call_deferred**(...) |vararg| |const| [🔗](class_callable.md)

Calls the method represented by this **Callable** in deferred mode, i.e. at the end of the current frame. Arguments can be passed and should match the method's signature.

```gdscript
func _ready():
    grab_focus.call_deferred()
```

```csharp
public override void _Ready()
{
    Callable.From(GrabFocus).CallDeferred();
}
```

**Note:** Deferred calls are processed at idle time. Idle time happens mainly at the end of process and physics frames. In it, deferred calls will be run until there are none left, which means you can defer calls from other deferred calls and they'll still be run in the current idle time cycle. This means you should not call a method deferred from itself (or from a method called by it), as this causes infinite recursion the same way as if you had called the method directly.

See also [Object.call_deferred()](class_object.md).

----

[Variant](class_variant.md) **callv**(arguments\: [Array](class_array.md)) |const| [🔗](class_callable.md)

Calls the method represented by this **Callable**. Unlike [call()](class_callable.md), this method expects all arguments to be contained inside the `arguments` [Array](class_array.md).

----

[Callable](class_callable.md) **create**(variant\: [Variant](class_variant.md), method\: [StringName](class_stringname.md)) |static| [🔗](class_callable.md)

Creates a new **Callable** for the method named `method` in the specified `variant`. To represent a method of a built-in [Variant](class_variant.md) type, a custom callable is used (see [is_custom()](class_callable.md)). If `variant` is [Object](class_object.md), then a standard callable will be created instead.

**Note:** This method is always necessary for the [Dictionary](class_dictionary.md) type, as property syntax is used to access its entries. You may also use this method when `variant`'s type is not known in advance (for polymorphism).

----

[int](class_int.md) **get_argument_count**() |const| [🔗](class_callable.md)

Returns the total number of arguments this **Callable** should take, including optional arguments. This means that any arguments bound with [bind()](class_callable.md) are *subtracted* from the result, and any arguments unbound with [unbind()](class_callable.md) are *added* to the result.

----

[Array](class_array.md) **get_bound_arguments**() |const| [🔗](class_callable.md)

Returns the array of arguments bound via successive [bind()](class_callable.md) or [unbind()](class_callable.md) calls. These arguments will be added *after* the arguments passed to the call, from which [get_unbound_arguments_count()](class_callable.md) arguments on the right have been previously excluded.

```
func get_effective_arguments(callable, call_args):
    assert(call_args.size() - callable.get_unbound_arguments_count() >= 0)
    var result = call_args.slice(0, call_args.size() - callable.get_unbound_arguments_count())
    result.append_array(callable.get_bound_arguments())
    return result
```

----

[int](class_int.md) **get_bound_arguments_count**() |const| [🔗](class_callable.md)

Returns the total amount of arguments bound via successive [bind()](class_callable.md) or [unbind()](class_callable.md) calls. This is the same as the size of the array returned by [get_bound_arguments()](class_callable.md). See [get_bound_arguments()](class_callable.md) for details.

**Note:** The [get_bound_arguments_count()](class_callable.md) and [get_unbound_arguments_count()](class_callable.md) methods can both return positive values.

----

[StringName](class_stringname.md) **get_method**() |const| [🔗](class_callable.md)

Returns the name of the method represented by this **Callable**. If the callable is a GDScript lambda function, returns the function's name or `"<anonymous lambda>"`.

----

[Object](class_object.md) **get_object**() |const| [🔗](class_callable.md)

Returns the object on which this **Callable** is called.

----

[int](class_int.md) **get_object_id**() |const| [🔗](class_callable.md)

Returns the ID of this **Callable**'s object (see [Object.get_instance_id()](class_object.md)).

----

[int](class_int.md) **get_unbound_arguments_count**() |const| [🔗](class_callable.md)

Returns the total amount of arguments unbound via successive [bind()](class_callable.md) or [unbind()](class_callable.md) calls. See [get_bound_arguments()](class_callable.md) for details.

**Note:** The [get_bound_arguments_count()](class_callable.md) and [get_unbound_arguments_count()](class_callable.md) methods can both return positive values.

----

[int](class_int.md) **hash**() |const| [🔗](class_callable.md)

Returns the 32-bit hash value of this **Callable**'s object.

**Note:** **Callable**s with equal content will always produce identical hash values. However, the reverse is not true. Returning identical hash values does *not* imply the callables are equal, because different callables can have identical hash values due to hash collisions. The engine uses a 32-bit hash algorithm for [hash()](class_callable.md).

----

[bool](class_bool.md) **is_custom**() |const| [🔗](class_callable.md)

Returns `true` if this **Callable** is a custom callable. Custom callables are used:

- for binding/unbinding arguments (see [bind()](class_callable.md) and [unbind()](class_callable.md));

- for representing methods of built-in [Variant](class_variant.md) types (see [create()](class_callable.md));

- for representing global and lambda functions in GDScript;

- for other purposes in the core, GDExtension, and C#.

----

[bool](class_bool.md) **is_null**() |const| [🔗](class_callable.md)

Returns `true` if this **Callable** has no target to call the method on. Equivalent to `callable == Callable()`.

**Note:** This is *not* the same as `not is_valid()` and using `not is_null()` will *not* guarantee that this callable can be called. Use [is_valid()](class_callable.md) instead.

----

[bool](class_bool.md) **is_standard**() |const| [🔗](class_callable.md)

Returns `true` if this **Callable** is a standard callable. This method is the opposite of [is_custom()](class_callable.md). Returns `false` if this callable is a lambda function.

----

[bool](class_bool.md) **is_valid**() |const| [🔗](class_callable.md)

Returns `true` if the callable's object exists and has a valid method name assigned, or is a custom callable.

----

|void| **rpc**(...) |vararg| |const| [🔗](class_callable.md)

Perform an RPC (Remote Procedure Call) on all connected peers. This is used for multiplayer and is normally not available, unless the function being called has been marked as *RPC* (using [@GDScript.@rpc](class_@gdscript.md) or [Node.rpc_config()](class_node.md)). Calling this method on unsupported functions will result in an error. See [Node.rpc()](class_node.md).

----

|void| **rpc_id**(peer_id\: [int](class_int.md), ...) |vararg| |const| [🔗](class_callable.md)

Perform an RPC (Remote Procedure Call) on a specific peer ID (see multiplayer documentation for reference). This is used for multiplayer and is normally not available unless the function being called has been marked as *RPC* (using [@GDScript.@rpc](class_@gdscript.md) or [Node.rpc_config()](class_node.md)). Calling this method on unsupported functions will result in an error. See [Node.rpc_id()](class_node.md).

----

[Callable](class_callable.md) **unbind**(argcount\: [int](class_int.md)) |const| [🔗](class_callable.md)

Returns a copy of this **Callable** with a number of arguments unbound. In other words, when the new callable is called the last few arguments supplied by the user are ignored, according to `argcount`. The remaining arguments are passed to the callable. This allows to use the original callable in a context that attempts to pass more arguments than this callable can handle, e.g. a signal with a fixed number of arguments. See also [bind()](class_callable.md).

**Note:** When this method is chained with other similar methods, the order in which the argument list is modified is read from right to left.

```
func _ready():
    foo.unbind(1).call(1, 2) # Calls foo(1).
    foo.bind(3, 4).unbind(1).call(1, 2) # Calls foo(1, 3, 4), note that it does not change the arguments from bind.
```

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Callable](class_callable.md)) [🔗](class_callable.md)

Returns `true` if both **Callable**s invoke different targets.

----

[bool](class_bool.md) **operator ==**(right\: [Callable](class_callable.md)) [🔗](class_callable.md)

Returns `true` if both **Callable**s invoke the same custom target.
