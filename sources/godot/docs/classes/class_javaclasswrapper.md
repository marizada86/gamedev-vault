---
title: "JavaClassWrapper"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_javaclasswrapper.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_javaclasswrapper.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_javaclasswrapper.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c7fcd87cd8231cbdd591fa3999452e3c541ddf2389e2a1ea2660585a161dca03
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# JavaClassWrapper

**Inherits:** [Object](class_object.md)

Provides access to the Java Native Interface.

## Description

The JavaClassWrapper singleton provides a way for the Godot application to send and receive data through the [Java Native Interface](https://developer.android.com/training/articles/perf-jni) (JNI).

**Note:** This singleton is only available in Android builds.

```
var LocalDateTime = JavaClassWrapper.wrap("java.time.LocalDateTime")
var DateTimeFormatter = JavaClassWrapper.wrap("java.time.format.DateTimeFormatter")

var datetime = LocalDateTime.now()
var formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss")

print(datetime.format(formatter))
```

**Warning:** When calling Java methods, be sure to check [get_exception()](class_javaclasswrapper.md) to check if the method threw an exception.

## Tutorials

- [Integrating with Android APIs](../tutorials/platform/android/javaclasswrapper_and_androidruntimeplugin.md)

## Methods

| [JavaObject](class_javaobject.md) | [create_proxy](class_javaclasswrapper.md)(object\: [Object](class_object.md), interfaces\: [PackedStringArray](class_packedstringarray.md)) |
| --- | --- |
| [JavaObject](class_javaobject.md) | [create_sam_callback](class_javaclasswrapper.md)(sam_interface\: [String](class_string.md), callable\: [Callable](class_callable.md)) |
| [JavaObject](class_javaobject.md) | [get_exception](class_javaclasswrapper.md)() |
| [JavaClass](class_javaclass.md) | [wrap](class_javaclasswrapper.md)(name\: [String](class_string.md)) |

----

## Method Descriptions

[JavaObject](class_javaobject.md) **create_proxy**(object\: [Object](class_object.md), interfaces\: [PackedStringArray](class_packedstringarray.md)) [🔗](class_javaclasswrapper.md)

Creates a [JavaObject](class_javaobject.md) implementing the given Java interfaces using the given [Object](class_object.md) as the implementation.

The `object` must contain methods signatures matching the methods signatures from the passed Java `interfaces`. Invoking methods from the Java `interfaces` will route to the matching `object` method.

```
class PrintProxy:
    func println(content: String) -> void:
        print(content)

var print_proxy = PrintProxy.new()
var printer_object = JavaClassWrapper.create_proxy(print_proxy, ["android.util.Printer"])
printer_object.println("Hello Godot World!")
```

**Note:** This method only works on Android. On every other platform, this method will always return `null`.

----

[JavaObject](class_javaobject.md) **create_sam_callback**(sam_interface\: [String](class_string.md), callable\: [Callable](class_callable.md)) [🔗](class_javaclasswrapper.md)

Creates a [JavaObject](class_javaobject.md) implementing the Java Single Abstract Method (SAM) interface using the Godot [Callable](class_callable.md) as the implementation.

The `sam_interface` **must be** a Java SAM interface, meaning it must only have a single abstract method to implement.

The `callable` must be able to handle the same parameter types as the SAM interface method, and must provide the same return type. The `callable` will be invoked as a callback, passing the arguments from the Java SAM interface method.

```
var cb = func (content: String) -> void:
    print(content)
var callback = JavaClassWrapper.create_sam_callback("android.util.Printer", cb)
callback.println("Hello Godot World!")
```

**Note:** This method only works on Android. On every other platform, this method will always return `null`.

----

[JavaObject](class_javaobject.md) **get_exception**() [🔗](class_javaclasswrapper.md)

Returns the Java exception from the last call into a Java class. If there was no exception, it will return `null`.

**Note:** This method only works on Android. On every other platform, this method will always return `null`.

----

[JavaClass](class_javaclass.md) **wrap**(name\: [String](class_string.md)) [🔗](class_javaclasswrapper.md)

Wraps a class defined in Java, and returns it as a [JavaClass](class_javaclass.md) [Object](class_object.md) type that Godot can interact with.

When wrapping inner (nested) classes, use `$` instead of `.` to separate them. For example, `JavaClassWrapper.wrap("android.view.WindowManager$LayoutParams")` wraps the **WindowManager.LayoutParams** class.

**Note:** To invoke a constructor, call a method with the same name as the class. For example:

```
var Intent = JavaClassWrapper.wrap("android.content.Intent")
var intent = Intent.Intent()
```

**Note:** This method only works on Android. On every other platform, this method does nothing and returns an empty [JavaClass](class_javaclass.md).
