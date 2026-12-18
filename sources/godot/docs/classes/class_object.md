---
title: "Object"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_object.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_object.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_object.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8127d84e05f5e5db742a37708cbe2eec40c673f85496f69a3364e4e9c92cd6f3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Object

**Inherited By:** [AccessibilityServer](class_accessibilityserver.md), [AudioServer](class_audioserver.md), [CameraServer](class_cameraserver.md), [ClassDB](class_classdb.md), [DisplayServer](class_displayserver.md), [EditorFileSystemDirectory](class_editorfilesystemdirectory.md), [EditorInterface](class_editorinterface.md), [EditorPaths](class_editorpaths.md), [EditorSelection](class_editorselection.md), [EditorUndoRedoManager](class_editorundoredomanager.md), [EditorVCSInterface](class_editorvcsinterface.md), [Engine](class_engine.md), [EngineDebugger](class_enginedebugger.md), [FramebufferCacheRD](class_framebuffercacherd.md), [GDExtensionManager](class_gdextensionmanager.md), [Geometry2D](class_geometry2d.md), [Geometry3D](class_geometry3d.md), [GodotInstance](class_godotinstance.md), [Input](class_input.md), [InputMap](class_inputmap.md), [IP](class_ip.md), [JavaClassWrapper](class_javaclasswrapper.md), [JavaScriptBridge](class_javascriptbridge.md), [JNISingleton](class_jnisingleton.md), [JSONRPC](class_jsonrpc.md), [MainLoop](class_mainloop.md), [Marshalls](class_marshalls.md), [MovieWriter](class_moviewriter.md), [NativeMenu](class_nativemenu.md), [NavigationMeshGenerator](class_navigationmeshgenerator.md), [NavigationServer2D](class_navigationserver2d.md), [NavigationServer2DManager](class_navigationserver2dmanager.md), [NavigationServer3D](class_navigationserver3d.md), [NavigationServer3DManager](class_navigationserver3dmanager.md), [Node](class_node.md), [OpenXRExtensionWrapper](class_openxrextensionwrapper.md), [OpenXRInteractionProfileMetadata](class_openxrinteractionprofilemetadata.md), [OS](class_os.md), [Performance](class_performance.md), [PhysicsDirectBodyState2D](class_physicsdirectbodystate2d.md), [PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.md), [PhysicsDirectSpaceState2D](class_physicsdirectspacestate2d.md), [PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.md), [PhysicsServer2D](class_physicsserver2d.md), [PhysicsServer2DManager](class_physicsserver2dmanager.md), [PhysicsServer3D](class_physicsserver3d.md), [PhysicsServer3DManager](class_physicsserver3dmanager.md), [PhysicsServer3DRenderingServerHandler](class_physicsserver3drenderingserverhandler.md), [ProjectSettings](class_projectsettings.md), [RefCounted](class_refcounted.md), [RenderData](class_renderdata.md), [RenderingDevice](class_renderingdevice.md), [RenderingServer](class_renderingserver.md), [RenderSceneData](class_renderscenedata.md), [ResourceLoader](class_resourceloader.md), [ResourceSaver](class_resourcesaver.md), [ResourceUID](class_resourceuid.md), [ScriptLanguage](class_scriptlanguage.md), [ShaderIncludeDB](class_shaderincludedb.md), [TextServerManager](class_textservermanager.md), [TextureStreaming](class_texturestreaming.md), [ThemeDB](class_themedb.md), [TileData](class_tiledata.md), [Time](class_time.md), [TranslationServer](class_translationserver.md), [TreeItem](class_treeitem.md), [UndoRedo](class_undoredo.md), [UniformSetCacheRD](class_uniformsetcacherd.md), [WorkerThreadPool](class_workerthreadpool.md), [XRServer](class_xrserver.md), [XRVRS](class_xrvrs.md)

Base class for all other classes in the engine.

## Description

An advanced [Variant](class_variant.md) type. All classes in the engine inherit from Object. Each class may define new properties, methods or signals, which are available to all inheriting classes. For example, a [Sprite2D](class_sprite2d.md) instance is able to call [Node.add_child()](class_node.md) because it inherits from [Node](class_node.md).

You can create new instances, using `Object.new()` in GDScript, or `new GodotObject` in C#.

To delete an Object instance, call [free()](class_object.md). This is necessary for most classes inheriting Object, because they do not manage memory on their own, and will otherwise cause memory leaks when no longer in use. There are a few classes that perform memory management. For example, [RefCounted](class_refcounted.md) (and by extension [Resource](class_resource.md)) deletes itself when no longer referenced, and [Node](class_node.md) deletes its children when freed.

Objects can have a [Script](class_script.md) attached to them. Once the [Script](class_script.md) is instantiated, it effectively acts as an extension to the base class, allowing it to define and inherit new properties, methods and signals.

Inside a [Script](class_script.md), [_get_property_list()](class_object.md) may be overridden to customize properties in several ways. This allows them to be available to the editor, display as lists of options, sub-divide into groups, save on disk, etc. Scripting languages offer easier ways to customize properties, such as with the [@GDScript.@export](class_@gdscript.md) annotation.

Godot is very dynamic. An object's script, and therefore its properties, methods and signals, can be changed at run-time. Because of this, there can be occasions where, for example, a property required by a method may not exist. To prevent run-time errors, see methods such as [set()](class_object.md), [get()](class_object.md), [call()](class_object.md), [has_method()](class_object.md), [has_signal()](class_object.md), etc. Note that these methods are **much** slower than direct references.

In GDScript, you can also check if a given property, method, or signal name exists in an object with the `in` operator:

```
var node = Node.new()
print("name" in node)         # Prints true
print("get_parent" in node)   # Prints true
print("tree_entered" in node) # Prints true
print("unknown" in node)      # Prints false
```

Notifications are [int](class_int.md) constants commonly sent and received by objects. For example, on every rendered frame, the [SceneTree](class_scenetree.md) notifies nodes inside the tree with a [Node.NOTIFICATION_PROCESS](class_node.md). The nodes receive it and may call [Node._process()](class_node.md) to update. To make use of notifications, see [notification()](class_object.md) and [_notification()](class_object.md).

Lastly, every object can also contain metadata (data about data). [set_meta()](class_object.md) can be useful to store information that the object itself does not depend on. To keep your code clean, making excessive use of metadata is discouraged.

**Note:** Unlike references to a [RefCounted](class_refcounted.md), references to an object stored in a variable can become invalid without being set to `null`. To check if an object has been deleted, do *not* compare it against `null`. Instead, use [@GlobalScope.is_instance_valid()](class_@globalscope.md). It's also recommended to inherit from [RefCounted](class_refcounted.md) for classes storing data instead of **Object**.

**Note:** The `script` is not exposed like most properties. To set or get an object's [Script](class_script.md) in code, use [set_script()](class_object.md) and [get_script()](class_object.md), respectively.

**Note:** In a boolean context, an **Object** will evaluate to `false` if it is equal to `null` or it has been freed. Otherwise, an **Object** will always evaluate to `true`. See also [@GlobalScope.is_instance_valid()](class_@globalscope.md).

## Tutorials

- [Object class introduction](../engine_details/architecture/object_class.md)

- [When and how to avoid using nodes for everything](../tutorials/best_practices/node_alternatives.md)

- [Object notifications](../tutorials/best_practices/godot_notifications.md)

## Methods

| [Variant](class_variant.md) | [_get](class_object.md)(property\: [StringName](class_stringname.md)) \|virtual\| |
| --- | --- |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [_get_property_list](class_object.md)() \|virtual\| |
| \|void\| | [_init](class_object.md)() \|virtual\| |
| [Variant](class_variant.md) | [_iter_get](class_object.md)(iter\: [Variant](class_variant.md)) \|virtual\| |
| [bool](class_bool.md) | [_iter_init](class_object.md)(iter\: [Array](class_array.md)) \|virtual\| |
| [bool](class_bool.md) | [_iter_next](class_object.md)(iter\: [Array](class_array.md)) \|virtual\| |
| \|void\| | [_notification](class_object.md)(what\: [int](class_int.md)) \|virtual\| |
| [bool](class_bool.md) | [_property_can_revert](class_object.md)(property\: [StringName](class_stringname.md)) \|virtual\| |
| [Variant](class_variant.md) | [_property_get_revert](class_object.md)(property\: [StringName](class_stringname.md)) \|virtual\| |
| [bool](class_bool.md) | [_set](class_object.md)(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) \|virtual\| |
| [String](class_string.md) | [_to_string](class_object.md)() \|virtual\| |
| \|void\| | [_validate_property](class_object.md)(property\: [Dictionary](class_dictionary.md)) \|virtual\| |
| \|void\| | [add_user_signal](class_object.md)(signal\: [String](class_string.md), arguments\: [Array](class_array.md) = []) |
| [Variant](class_variant.md) | [call](class_object.md)(method\: [StringName](class_stringname.md), ...) \|vararg\| |
| [Variant](class_variant.md) | [call_deferred](class_object.md)(method\: [StringName](class_stringname.md), ...) \|vararg\| |
| [Variant](class_variant.md) | [callv](class_object.md)(method\: [StringName](class_stringname.md), arg_array\: [Array](class_array.md)) |
| [bool](class_bool.md) | [can_translate_messages](class_object.md)() \|const\| |
| \|void\| | [cancel_free](class_object.md)() |
| [Error](class_@globalscope.md) | [connect](class_object.md)(signal\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md), flags\: [int](class_int.md) = 0) |
| \|void\| | [disconnect](class_object.md)(signal\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md)) |
| [Error](class_@globalscope.md) | [emit_signal](class_object.md)(signal\: [StringName](class_stringname.md), ...) \|vararg\| |
| \|void\| | [free](class_object.md)() |
| [Variant](class_variant.md) | [get](class_object.md)(property\: [StringName](class_stringname.md)) \|const\| |
| [String](class_string.md) | [get_class](class_object.md)() \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_incoming_connections](class_object.md)() \|const\| |
| [Variant](class_variant.md) | [get_indexed](class_object.md)(property_path\: [NodePath](class_nodepath.md)) \|const\| |
| [int](class_int.md) | [get_instance_id](class_object.md)() \|const\| |
| [Variant](class_variant.md) | [get_meta](class_object.md)(name\: [StringName](class_stringname.md), default\: [Variant](class_variant.md) = null) \|const\| |
| [Array](class_array.md)\[[StringName](class_stringname.md)\] | [get_meta_list](class_object.md)() \|const\| |
| [int](class_int.md) | [get_method_argument_count](class_object.md)(method\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_method_list](class_object.md)() \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_property_list](class_object.md)() \|const\| |
| [Variant](class_variant.md) | [get_script](class_object.md)() \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_signal_connection_list](class_object.md)(signal\: [StringName](class_stringname.md)) \|const\| |
| [Array](class_array.md)\[[Dictionary](class_dictionary.md)\] | [get_signal_list](class_object.md)() \|const\| |
| [StringName](class_stringname.md) | [get_translation_domain](class_object.md)() \|const\| |
| [bool](class_bool.md) | [has_connections](class_object.md)(signal\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_meta](class_object.md)(name\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_method](class_object.md)(method\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_signal](class_object.md)(signal\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [has_user_signal](class_object.md)(signal\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_blocking_signals](class_object.md)() \|const\| |
| [bool](class_bool.md) | [is_class](class_object.md)(class\: [StringName](class_stringname.md)) \|const\| |
| [bool](class_bool.md) | [is_connected](class_object.md)(signal\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md)) \|const\| |
| [bool](class_bool.md) | [is_queued_for_deletion](class_object.md)() \|const\| |
| \|void\| | [notification](class_object.md)(what\: [int](class_int.md), reversed\: [bool](class_bool.md) = false) |
| \|void\| | [notify_property_list_changed](class_object.md)() |
| [bool](class_bool.md) | [property_can_revert](class_object.md)(property\: [StringName](class_stringname.md)) \|const\| |
| [Variant](class_variant.md) | [property_get_revert](class_object.md)(property\: [StringName](class_stringname.md)) \|const\| |
| \|void\| | [remove_meta](class_object.md)(name\: [StringName](class_stringname.md)) |
| \|void\| | [remove_user_signal](class_object.md)(signal\: [StringName](class_stringname.md)) |
| \|void\| | [set](class_object.md)(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_block_signals](class_object.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_deferred](class_object.md)(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_indexed](class_object.md)(property_path\: [NodePath](class_nodepath.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_message_translation](class_object.md)(enable\: [bool](class_bool.md)) |
| \|void\| | [set_meta](class_object.md)(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |
| \|void\| | [set_script](class_object.md)(script\: [Variant](class_variant.md)) |
| \|void\| | [set_translation_domain](class_object.md)(domain\: [StringName](class_stringname.md)) |
| [String](class_string.md) | [to_string](class_object.md)() |
| [String](class_string.md) | [tr](class_object.md)(message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") \|const\| |
| [String](class_string.md) | [tr_n](class_object.md)(message\: [StringName](class_stringname.md), plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") \|const\| |

----

## Signals

**property_list_changed**() [🔗](class_object.md)

Emitted when [notify_property_list_changed()](class_object.md) is called.

----

**script_changed**() [🔗](class_object.md)

Emitted when the object's script is changed.

**Note:** When this signal is emitted, the new script is not initialized yet. If you need to access the new script, defer connections to this signal with [CONNECT_DEFERRED](class_object.md).

----

## Enumerations

flags **ConnectFlags**: [🔗](class_object.md)

[ConnectFlags](class_object.md) **CONNECT_DEFERRED** = `1`

Deferred connections trigger their [Callable](class_callable.md)s on idle time (at the end of the frame), rather than instantly.

[ConnectFlags](class_object.md) **CONNECT_PERSIST** = `2`

Persisting connections are stored when the object is serialized (such as when using [PackedScene.pack()](class_packedscene.md)). In the editor, connections created through the Signals dock are always persisting.

**Note:** Connections to lambda functions (that is, when the function code is embedded in the [connect()](class_object.md) call) cannot be made persistent.

[ConnectFlags](class_object.md) **CONNECT_ONE_SHOT** = `4`

One-shot connections disconnect themselves after emission.

[ConnectFlags](class_object.md) **CONNECT_REFERENCE_COUNTED** = `8`

Reference-counted connections can be assigned to the same [Callable](class_callable.md) multiple times. Each disconnection decreases the internal counter. The signal fully disconnects only when the counter reaches 0.

[ConnectFlags](class_object.md) **CONNECT_APPEND_SOURCE_OBJECT** = `16`

On signal emission, the source object is automatically appended after the original arguments of the signal, regardless of the connected [Callable](class_callable.md)'s unbinds which affect only the original arguments of the signal (see [Callable.unbind()](class_callable.md), [Callable.get_unbound_arguments_count()](class_callable.md)).

```
extends Object

signal test_signal

func test():
    print(self) # Prints e.g. <Object#35332818393>
    test_signal.connect(prints.unbind(1), CONNECT_APPEND_SOURCE_OBJECT)
    test_signal.emit("emit_arg_1", "emit_arg_2") # Prints emit_arg_1 <Object#35332818393>
```

----

## Constants

**NOTIFICATION_POSTINITIALIZE** = `0` [🔗](class_object.md)

Notification received when the object is initialized, before its script is attached. Used internally.

**NOTIFICATION_PREDELETE** = `1` [🔗](class_object.md)

Notification received when the object is about to be deleted. Can be used like destructors in object-oriented programming languages.

This notification is sent in reversed order.

**NOTIFICATION_EXTENSION_RELOADED** = `2` [🔗](class_object.md)

Notification received when the object finishes hot reloading. This notification is only sent for extensions classes and derived.

----

## Method Descriptions

[Variant](class_variant.md) **_get**(property\: [StringName](class_stringname.md)) |virtual| [🔗](class_object.md)

Override this method to customize the behavior of [get()](class_object.md). Should return the given `property`'s value, or `null` if the `property` should be handled normally.

Combined with [_set()](class_object.md) and [_get_property_list()](class_object.md), this method allows defining custom properties, which is particularly useful for editor plugins.

**Note:** This method is not called when getting built-in properties of an object, including properties defined with [@GDScript.@export](class_@gdscript.md).

```gdscript
func _get(property):
    if property == "fake_property":
        print("Getting my property!")
        return 4
    return null

func _get_property_list():
    return [
        { "name": "fake_property", "type": TYPE_INT }
    ]
```

```csharp
public override Variant _Get(StringName property)
{
    if (property == "FakeProperty")
    {
        GD.Print("Getting my property!");
        return 4;
    }
    return default;
}

public override Godot.Collections.Array<Godot.Collections.Dictionary> _GetPropertyList()
{
    return
    [
        new Godot.Collections.Dictionary()
        {
            { "name", "FakeProperty" },
            { "type", (int)Variant.Type.Int },
        },
    ];
}
```

**Note:** Unlike other virtual methods, this method is called automatically for every script that overrides it. This means that the base implementation should not be called via `super` in GDScript or its equivalents in other languages. The bottom-most sub-class will be called first, with subsequent calls ascending the class hierarchy. The call chain will stop on the first class that returns a non-`null` value.

**Warning:** This method must be [thread-safe](../tutorials/performance/thread_safe_apis.md) if overridden. Otherwise, the engine may crash when trying to save a resource containing the object.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **_get_property_list**() |virtual| [🔗](class_object.md)

Override this method to provide a custom list of additional properties to handle by the engine.

Should return a property list, as an [Array](class_array.md) of dictionaries. The result is added to the array of [get_property_list()](class_object.md), and should be formatted in the same way. Each [Dictionary](class_dictionary.md) must at least contain the `name` and `type` entries.

You can use [_property_can_revert()](class_object.md) and [_property_get_revert()](class_object.md) to customize the default values of the properties added by this method.

The example below displays a list of numbers shown as words going from `ZERO` to `FIVE`, with `number_count` controlling the size of the list:

```gdscript
@tool
extends Node

@export var number_count = 3:
    set(nc):
        number_count = nc
        numbers.resize(number_count)
        notify_property_list_changed()

var numbers = PackedInt32Array([0, 0, 0])

func _get_property_list():
    var properties: Array[Dictionary] = []

    for i in range(number_count):
        properties.append({
            "name": "number_%d" % i,
            "type": TYPE_INT,
            "hint": PROPERTY_HINT_ENUM,
            "hint_string": "ZERO,ONE,TWO,THREE,FOUR,FIVE",
        })

    return properties

func _get(property):
    if property.begins_with("number_"):
        var index = property.get_slice("_", 1).to_int()
        return numbers[index]
    return null

func _set(property, value):
    if property.begins_with("number_"):
        var index = property.get_slice("_", 1).to_int()
        numbers[index] = value
        return true
    return false
```

```csharp
[Tool]
public partial class MyNode : Node
{
    private int _numberCount;

    [Export]
    public int NumberCount
    {
        get => _numberCount;
        set
        {
            _numberCount = value;
            _numbers.Resize(_numberCount);
            NotifyPropertyListChanged();
        }
    }

    private Godot.Collections.Array<int> _numbers = [];

    public override Godot.Collections.Array<Godot.Collections.Dictionary> _GetPropertyList()
    {
        Godot.Collections.Array<Godot.Collections.Dictionary> properties = [];

        for (int i = 0; i < _numberCount; i++)
        {
            properties.Add(new Godot.Collections.Dictionary()
            {
                { "name", $"number_{i}" },
                { "type", (int)Variant.Type.Int },
                { "hint", (int)PropertyHint.Enum },
                { "hint_string", "Zero,One,Two,Three,Four,Five" },
            });
        }

        return properties;
    }

    public override Variant _Get(StringName property)
    {
        string propertyName = property.ToString();
        if (propertyName.StartsWith("number_"))
        {
            int index = int.Parse(propertyName.Substring("number_".Length));
            return _numbers[index];
        }
        return default;
    }

    public override bool _Set(StringName property, Variant value)
    {
        string propertyName = property.ToString();
        if (propertyName.StartsWith("number_"))
        {
            int index = int.Parse(propertyName.Substring("number_".Length));
            _numbers[index] = value.As<int>();
            return true;
        }
        return false;
    }
}
```

**Note:** This method is intended for advanced purposes. For most common use cases, the scripting languages offer easier ways to handle properties. See [@GDScript.@export](class_@gdscript.md), [@GDScript.@export_enum](class_@gdscript.md), [@GDScript.@export_group](class_@gdscript.md), etc. If you want to customize exported properties, use [_validate_property()](class_object.md).

**Note:** If the object's script is not [@GDScript.@tool](class_@gdscript.md), this method will not be called in the editor.

**Note:** Unlike other virtual methods, this method is called automatically for every script that overrides it. This means that the base implementation should not be called via `super` in GDScript or its equivalents in other languages. The bottom-most sub-class will be called first, with subsequent calls ascending the class hierarchy.

**Warning:** This method must be [thread-safe](../tutorials/performance/thread_safe_apis.md) if overridden. Otherwise, the engine may crash when trying to save a resource containing the object.

----

|void| **_init**() |virtual| [🔗](class_object.md)

Called when the object's script is instantiated, oftentimes after the object is initialized in memory (through `Object.new()` in GDScript, or `new GodotObject` in C#). It can be also defined to take in parameters. This method is similar to a constructor in most programming languages.

**Note:** If [_init()](class_object.md) is defined with *required* parameters, the Object with script may only be created directly. If any other means (such as [PackedScene.instantiate()](class_packedscene.md) or [Node.duplicate()](class_node.md)) are used, the script's initialization will fail.

----

[Variant](class_variant.md) **_iter_get**(iter\: [Variant](class_variant.md)) |virtual| [🔗](class_object.md)

Returns the current iterable value. `iter` stores the iteration state, but unlike [_iter_init()](class_object.md) and [_iter_next()](class_object.md) the state is supposed to be read-only, so there is no [Array](class_array.md) wrapper.

**Tip:** In GDScript, you can use a subtype of [Variant](class_variant.md) as the return type for [_iter_get()](class_object.md). The specified type will be used to set the type of the iterator variable in `for` loops, enhancing type safety.

----

[bool](class_bool.md) **_iter_init**(iter\: [Array](class_array.md)) |virtual| [🔗](class_object.md)

Initializes the iterator. `iter` stores the iteration state. Since GDScript does not support passing arguments by reference, a single-element array is used as a wrapper. This array should not be resized. Returns `true` so long as the iterator has not reached the end.

```
class MyRange:
    var _from
    var _to

    func _init(from, to):
        assert(from <= to)
        _from = from
        _to = to

    func _iter_init(iter):
        iter[0] = _from
        return iter[0] < _to

    func _iter_next(iter):
        iter[0] += 1
        return iter[0] < _to

    func _iter_get(iter):
        return iter

func _ready():
    var my_range = MyRange.new(2, 5)
    for x in my_range:
        print(x) # Prints 2, 3, 4.
```

**Note:** Avoid storing iterator state in a member variable, use the `iter` parameter instead. Otherwise, you won't be able to reuse the same iterator instance in nested loops.

See also [online docs](../tutorials/scripting/gdscript/gdscript_advanced.html#custom-iterators).

----

[bool](class_bool.md) **_iter_next**(iter\: [Array](class_array.md)) |virtual| [🔗](class_object.md)

Moves the iterator to the next iteration. `iter` stores the iteration state. Since GDScript does not support passing arguments by reference, a single-element array is used as a wrapper. This array should not be resized. Returns `true` so long as the iterator has not reached the end.

----

|void| **_notification**(what\: [int](class_int.md)) |virtual| [🔗](class_object.md)

Called when the object receives a notification, which can be identified in `what` by comparing it with a constant. See also [notification()](class_object.md).

```gdscript
func _notification(what):
    if what == NOTIFICATION_PREDELETE:
        print("Goodbye!")
```

```csharp
public override void _Notification(int what)
{
    if (what == NotificationPredelete)
    {
        GD.Print("Goodbye!");
    }
}
```

**Note:** The base **Object** defines a few notifications ([NOTIFICATION_POSTINITIALIZE](class_object.md) and [NOTIFICATION_PREDELETE](class_object.md)). Inheriting classes such as [Node](class_node.md) define a lot more notifications, which are also received by this method.

**Note:** Unlike other virtual methods, this method is called automatically for every script that overrides it. This means that the base implementation should not be called via `super` in GDScript or its equivalents in other languages. Call order depends on the `reversed` argument of [notification()](class_object.md) and varies between different notifications. Most notifications are sent in the forward order (i.e. Object class first, most derived class last).

----

[bool](class_bool.md) **_property_can_revert**(property\: [StringName](class_stringname.md)) |virtual| [🔗](class_object.md)

Override this method to customize the given `property`'s revert behavior. Should return `true` if the `property` has a custom default value and is revertible in the Inspector dock. Use [_property_get_revert()](class_object.md) to specify the `property`'s default value.

**Note:** This method must return consistently, regardless of the current value of the `property`.

**Note:** Unlike other virtual methods, this method is called automatically for every script that overrides it. This means that the base implementation should not be called via `super` in GDScript or its equivalents in other languages. The bottom-most sub-class will be called first, with subsequent calls ascending the class hierarchy. The call chain will stop on the first class that returns `true`.

----

[Variant](class_variant.md) **_property_get_revert**(property\: [StringName](class_stringname.md)) |virtual| [🔗](class_object.md)

Override this method to customize the given `property`'s revert behavior. Should return the default value for the `property`. If the default value differs from the `property`'s current value, a revert icon is displayed in the Inspector dock.

**Note:** [_property_can_revert()](class_object.md) must also be overridden for this method to be called.

**Note:** Unlike other virtual methods, this method is called automatically for every script that overrides it. This means that the base implementation should not be called via `super` in GDScript or its equivalents in other languages. The bottom-most sub-class will be called first, with subsequent calls ascending the class hierarchy. The call chain will stop on the first class that returns a non-`null` value.

----

[bool](class_bool.md) **_set**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) |virtual| [🔗](class_object.md)

Override this method to customize the behavior of [set()](class_object.md). Should set the `property` to `value` and return `true`, or `false` if the `property` should be handled normally. The *exact* way to set the `property` is up to this method's implementation.

Combined with [_get()](class_object.md) and [_get_property_list()](class_object.md), this method allows defining custom properties, which is particularly useful for editor plugins.

**Note:** This method is not called when setting built-in properties of an object, including properties defined with [@GDScript.@export](class_@gdscript.md).

```gdscript
var internal_data = {}

func _set(property, value):
    if property == "fake_property":
        # Storing the value in the fake property.
        internal_data["fake_property"] = value
        return true
    return false

func _get_property_list():
    return [
        { "name": "fake_property", "type": TYPE_INT }
    ]
```

```csharp
private Godot.Collections.Dictionary _internalData = new Godot.Collections.Dictionary();

public override bool _Set(StringName property, Variant value)
{
    if (property == "FakeProperty")
    {
        // Storing the value in the fake property.
        _internalData["FakeProperty"] = value;
        return true;
    }

    return false;
}

public override Godot.Collections.Array<Godot.Collections.Dictionary> _GetPropertyList()
{
    return
    [
        new Godot.Collections.Dictionary()
        {
            { "name", "FakeProperty" },
            { "type", (int)Variant.Type.Int },
        },
    ];
}
```

**Note:** Unlike other virtual methods, this method is called automatically for every script that overrides it. This means that the base implementation should not be called via `super` in GDScript or its equivalents in other languages. The bottom-most sub-class will be called first, with subsequent calls ascending the class hierarchy. The call chain will stop on the first class that returns `true`.

----

[String](class_string.md) **_to_string**() |virtual| [🔗](class_object.md)

Override this method to customize the return value of [to_string()](class_object.md), and therefore the object's representation as a [String](class_string.md).

```
func _to_string():
    return "Welcome to Godot 4!"

func _init():
    print(self)       # Prints "Welcome to Godot 4!"
    var a = str(self) # a is "Welcome to Godot 4!"
```

----

|void| **_validate_property**(property\: [Dictionary](class_dictionary.md)) |virtual| [🔗](class_object.md)

Override this method to customize existing properties. Every property info goes through this method, except properties added with [_get_property_list()](class_object.md). The dictionary contents is the same as in [_get_property_list()](class_object.md).

```gdscript
@tool
extends Node

@export var is_number_editable: bool:
    set(value):
        is_number_editable = value
        notify_property_list_changed()
@export var number: int

func _validate_property(property: Dictionary):
    if property.name == "number" and not is_number_editable:
        property.usage |= PROPERTY_USAGE_READ_ONLY
```

```csharp
[Tool]
public partial class MyNode : Node
{
    private bool _isNumberEditable;

    [Export]
    public bool IsNumberEditable
    {
        get => _isNumberEditable;
        set
        {
            _isNumberEditable = value;
            NotifyPropertyListChanged();
        }
    }

    [Export]
    public int Number { get; set; }

    public override void _ValidateProperty(Godot.Collections.Dictionary property)
    {
        if (property["name"].AsStringName() == PropertyName.Number && !IsNumberEditable)
        {
            var usage = property["usage"].As<PropertyUsageFlags>() | PropertyUsageFlags.ReadOnly;
            property["usage"] = (int)usage;
        }
    }
}
```

----

|void| **add_user_signal**(signal\: [String](class_string.md), arguments\: [Array](class_array.md) = []) [🔗](class_object.md)

Adds a user-defined signal named `signal`. Optional arguments for the signal can be added as an [Array](class_array.md) of dictionaries, each defining a `name` [String](class_string.md) and a `type` [int](class_int.md) (see [Variant.Type](class_@globalscope.md)). See also [has_user_signal()](class_object.md) and [remove_user_signal()](class_object.md).

```gdscript
add_user_signal("hurt", [
    { "name": "damage", "type": TYPE_INT },
    { "name": "source", "type": TYPE_OBJECT }
])
```

```csharp
AddUserSignal("Hurt",
[
    new Godot.Collections.Dictionary()
    {
        { "name", "damage" },
        { "type", (int)Variant.Type.Int },
    },
    new Godot.Collections.Dictionary()
    {
        { "name", "source" },
        { "type", (int)Variant.Type.Object },
    },
]);
```

----

[Variant](class_variant.md) **call**(method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_object.md)

Calls the `method` on the object and returns the result. This method supports a variable number of arguments, so parameters can be passed as a comma separated list.

```gdscript
var node = Node3D.new()
node.call("rotate", Vector3(1.0, 0.0, 0.0), 1.571)
```

```csharp
var node = new Node3D();
node.Call(Node3D.MethodName.Rotate, new Vector3(1f, 0f, 0f), 1.571f);
```

**Note:** In C#, `method` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `MethodName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[Variant](class_variant.md) **call_deferred**(method\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_object.md)

Calls the `method` on the object during idle time. Always returns `null`, **not** the method's result.

Idle time happens mainly at the end of process and physics frames. In it, deferred calls will be run until there are none left, which means you can defer calls from other deferred calls and they'll still be run in the current idle time cycle. This means you should not call a method deferred from itself (or from a method called by it), as this causes infinite recursion the same way as if you had called the method directly.

This method supports a variable number of arguments, so parameters can be passed as a comma separated list.

```gdscript
var node = Node3D.new()
node.call_deferred("rotate", Vector3(1.0, 0.0, 0.0), 1.571)
```

```csharp
var node = new Node3D();
node.CallDeferred(Node3D.MethodName.Rotate, new Vector3(1f, 0f, 0f), 1.571f);
```

For methods that are deferred from the same thread, the order of execution at idle time is identical to the order in which `call_deferred` was called.

See also [Callable.call_deferred()](class_callable.md).

**Note:** In C#, `method` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `MethodName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

**Note:** If you're looking to delay the function call by a frame, refer to the [SceneTree.process_frame](class_scenetree.md) and [SceneTree.physics_frame](class_scenetree.md) signals.

```
var node = Node3D.new()
# Make a Callable and bind the arguments to the node's rotate() call.
var callable = node.rotate.bind(Vector3(1.0, 0.0, 0.0), 1.571)
# Connect the callable to the process_frame signal, so it gets called in the next process frame.
# CONNECT_ONE_SHOT makes sure it only gets called once instead of every frame.
get_tree().process_frame.connect(callable, CONNECT_ONE_SHOT)
```

----

[Variant](class_variant.md) **callv**(method\: [StringName](class_stringname.md), arg_array\: [Array](class_array.md)) [🔗](class_object.md)

Calls the `method` on the object and returns the result. Unlike [call()](class_object.md), this method expects all parameters to be contained inside `arg_array`.

```gdscript
var node = Node3D.new()
node.callv("rotate", [Vector3(1.0, 0.0, 0.0), 1.571])
```

```csharp
var node = new Node3D();
node.Callv(Node3D.MethodName.Rotate, [new Vector3(1f, 0f, 0f), 1.571f]);
```

**Note:** In C#, `method` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `MethodName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[bool](class_bool.md) **can_translate_messages**() |const| [🔗](class_object.md)

Returns `true` if the object is allowed to translate messages with [tr()](class_object.md) and [tr_n()](class_object.md). See also [set_message_translation()](class_object.md).

----

|void| **cancel_free**() [🔗](class_object.md)

If this method is called during [NOTIFICATION_PREDELETE](class_object.md), this object will reject being freed and will remain allocated. This is mostly an internal function used for error handling to avoid the user from freeing objects when they are not intended to.

----

[Error](class_@globalscope.md) **connect**(signal\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md), flags\: [int](class_int.md) = 0) [🔗](class_object.md)

Connects a `signal` by name to a `callable`. Optional `flags` can be also added to configure the connection's behavior (see [ConnectFlags](class_object.md) constants). Returns [@GlobalScope.OK](class_@globalscope.md) if the signal was successfully connected, or [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) if the [Callable](class_callable.md) is null, invalid, or if the signal doesn't exist on the object.

A signal can only be connected once to the same [Callable](class_callable.md). If the signal is already connected, this method returns [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) and prints an error, unless the signal is connected with [CONNECT_REFERENCE_COUNTED](class_object.md). To prevent this, use [is_connected()](class_object.md) first to check for existing connections.

**Note:** If the `callable`'s object is freed, the connection will be lost.

**Note:** In GDScript, it is generally recommended to connect signals with [Signal.connect()](class_signal.md) instead.

**Note:** This method, and all other signal-related methods, are thread-safe.

----

|void| **disconnect**(signal\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md)) [🔗](class_object.md)

Disconnects a `signal` by name from a given `callable`. If the connection does not exist, prints an error. Use [is_connected()](class_object.md) to make sure that the connection exists.

----

[Error](class_@globalscope.md) **emit_signal**(signal\: [StringName](class_stringname.md), ...) |vararg| [🔗](class_object.md)

Emits the given `signal` by name. The signal must exist, so it should be a built-in signal of this class or one of its inherited classes, or a user-defined signal (see [add_user_signal()](class_object.md)). This method supports a variable number of arguments, so parameters can be passed as a comma separated list.

Returns [@GlobalScope.ERR_UNAVAILABLE](class_@globalscope.md) if `signal` does not exist or the parameters are invalid.

```gdscript
emit_signal("hit", "sword", 100)
emit_signal("game_over")
```

```csharp
EmitSignal(SignalName.Hit, "sword", 100);
EmitSignal(SignalName.GameOver);
```

**Note:** In C#, `signal` must be in snake_case when referring to built-in Godot signals. Prefer using the names exposed in the `SignalName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

|void| **free**() [🔗](class_object.md)

Deletes the object from memory. Pre-existing references to the object become invalid, and any attempt to access them will result in a runtime error. Checking the references with [@GlobalScope.is_instance_valid()](class_@globalscope.md) will return `false`. This is equivalent to the `memdelete` function in GDExtension C++.

----

[Variant](class_variant.md) **get**(property\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns the [Variant](class_variant.md) value of the given `property`. If the `property` does not exist, this method returns `null`.

```gdscript
var node = Node2D.new()
node.rotation = 1.5
var a = node.get("rotation") # a is 1.5
```

```csharp
var node = new Node2D();
node.Rotation = 1.5f;
var a = node.Get(Node2D.PropertyName.Rotation); // a is 1.5
```

**Note:** In C#, `property` must be in snake_case when referring to built-in Godot properties. Prefer using the names exposed in the `PropertyName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[String](class_string.md) **get_class**() |const| [🔗](class_object.md)

Returns the object's built-in class name, as a [String](class_string.md). See also [is_class()](class_object.md).

**Note:** This method ignores `class_name` declarations. If this object's script has defined a `class_name`, the base, built-in class name is returned instead.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_incoming_connections**() |const| [🔗](class_object.md)

Returns an [Array](class_array.md) of signal connections received by this object. Each connection is represented as a [Dictionary](class_dictionary.md) that contains three entries:

- `signal` is a reference to the [Signal](class_signal.md);

- `callable` is a reference to the [Callable](class_callable.md);

- `flags` is a combination of [ConnectFlags](class_object.md).

----

[Variant](class_variant.md) **get_indexed**(property_path\: [NodePath](class_nodepath.md)) |const| [🔗](class_object.md)

Gets the object's property indexed by the given `property_path`. The path should be a [NodePath](class_nodepath.md) relative to the current object and can use the colon character (`:`) to access nested properties.

**Examples:** `"position:x"` or `"material:next_pass:blend_mode"`.

```gdscript
var node = Node2D.new()
node.position = Vector2(5, -10)
var a = node.get_indexed("position")   # a is Vector2(5, -10)
var b = node.get_indexed("position:y") # b is -10
```

```csharp
var node = new Node2D();
node.Position = new Vector2(5, -10);
var a = node.GetIndexed("position");   // a is Vector2(5, -10)
var b = node.GetIndexed("position:y"); // b is -10
```

**Note:** In C#, `property_path` must be in snake_case when referring to built-in Godot properties. Prefer using the names exposed in the `PropertyName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

**Note:** This method does not support actual paths to nodes in the [SceneTree](class_scenetree.md), only sub-property paths. In the context of nodes, use [Node.get_node_and_resource()](class_node.md) instead.

----

[int](class_int.md) **get_instance_id**() |const| [🔗](class_object.md)

Returns the object's unique instance ID. This ID can be saved in [EncodedObjectAsID](class_encodedobjectasid.md), and can be used to retrieve this object instance with [@GlobalScope.instance_from_id()](class_@globalscope.md).

**Note:** This ID is only useful during the current session. It won't correspond to a similar object if the ID is sent over a network, or loaded from a file at a later time.

----

[Variant](class_variant.md) **get_meta**(name\: [StringName](class_stringname.md), default\: [Variant](class_variant.md) = null) |const| [🔗](class_object.md)

Returns the object's metadata value for the given entry `name`. If the entry does not exist, returns `default`. If `default` is `null`, an error is also generated.

**Note:** A metadata's name must be a valid identifier as per [StringName.is_valid_unicode_identifier()](class_stringname.md) method.

**Note:** Metadata that has a name starting with an underscore (`_`) is considered editor-only. Editor-only metadata is not displayed in the Inspector and should not be edited, although it can still be found by this method.

----

[Array](class_array.md)\[[StringName](class_stringname.md)\] **get_meta_list**() |const| [🔗](class_object.md)

Returns the object's metadata entry names as an [Array](class_array.md) of [StringName](class_stringname.md)s.

----

[int](class_int.md) **get_method_argument_count**(method\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns the number of arguments of the given `method` by name.

**Note:** In C#, `method` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `MethodName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_method_list**() |const| [🔗](class_object.md)

Returns this object's methods and their signatures as an [Array](class_array.md) of dictionaries. Each [Dictionary](class_dictionary.md) contains the following entries:

- `name` is the name of the method, as a [String](class_string.md);

- `args` is an [Array](class_array.md) of dictionaries representing the arguments;

- `default_args` is the default arguments as an [Array](class_array.md) of variants;

- `flags` is a combination of [MethodFlags](class_@globalscope.md);

- `id` is the method's internal identifier [int](class_int.md);

- `return` is the returned value, as a [Dictionary](class_dictionary.md);

**Note:** The dictionaries of `args` and `return` are formatted identically to the results of [get_property_list()](class_object.md), although not all entries are used.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_property_list**() |const| [🔗](class_object.md)

Returns the object's property list as an [Array](class_array.md) of dictionaries. Each [Dictionary](class_dictionary.md) contains the following entries:

- `name` is the property's name, as a [String](class_string.md);

- `class_name` is an empty [StringName](class_stringname.md), unless the property is [@GlobalScope.TYPE_OBJECT](class_@globalscope.md) and it inherits from a class;

- `type` is the property's type, as an [int](class_int.md) (see [Variant.Type](class_@globalscope.md));

- `hint` is *how* the property is meant to be edited (see [PropertyHint](class_@globalscope.md));

- `hint_string` depends on the hint (see [PropertyHint](class_@globalscope.md));

- `usage` is a combination of [PropertyUsageFlags](class_@globalscope.md).

**Note:** In GDScript, all class members are treated as properties. In C# and GDExtension, it may be necessary to explicitly mark class members as Godot properties using decorators or attributes.

----

[Variant](class_variant.md) **get_script**() |const| [🔗](class_object.md)

Returns the object's [Script](class_script.md) instance, or `null` if no script is attached.

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_signal_connection_list**(signal\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns an [Array](class_array.md) of connections for the given `signal` name. Each connection is represented as a [Dictionary](class_dictionary.md) that contains three entries:

- `signal` is a reference to the [Signal](class_signal.md);

- `callable` is a reference to the connected [Callable](class_callable.md);

- `flags` is a combination of [ConnectFlags](class_object.md).

----

[Array](class_array.md)\[[Dictionary](class_dictionary.md)\] **get_signal_list**() |const| [🔗](class_object.md)

Returns the list of existing signals as an [Array](class_array.md) of dictionaries.

**Note:** Due to the implementation, each [Dictionary](class_dictionary.md) is formatted very similarly to the returned values of [get_method_list()](class_object.md).

----

[StringName](class_stringname.md) **get_translation_domain**() |const| [🔗](class_object.md)

Returns the name of the translation domain used by [tr()](class_object.md) and [tr_n()](class_object.md). See also [TranslationServer](class_translationserver.md).

----

[bool](class_bool.md) **has_connections**(signal\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns `true` if any connection exists on the given `signal` name.

**Note:** In C#, `signal` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `SignalName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[bool](class_bool.md) **has_meta**(name\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns `true` if a metadata entry is found with the given `name`. See also [get_meta()](class_object.md), [set_meta()](class_object.md) and [remove_meta()](class_object.md).

**Note:** A metadata's name must be a valid identifier as per [StringName.is_valid_unicode_identifier()](class_stringname.md) method.

**Note:** Metadata that has a name starting with an underscore (`_`) is considered editor-only. Editor-only metadata is not displayed in the Inspector and should not be edited, although it can still be found by this method.

----

[bool](class_bool.md) **has_method**(method\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns `true` if the given `method` name exists in the object.

**Note:** In C#, `method` must be in snake_case when referring to built-in Godot methods. Prefer using the names exposed in the `MethodName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[bool](class_bool.md) **has_signal**(signal\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns `true` if the given `signal` name exists in the object.

**Note:** In C#, `signal` must be in snake_case when referring to built-in Godot signals. Prefer using the names exposed in the `SignalName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[bool](class_bool.md) **has_user_signal**(signal\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns `true` if the given user-defined `signal` name exists. Only signals added with [add_user_signal()](class_object.md) are included. See also [remove_user_signal()](class_object.md).

----

[bool](class_bool.md) **is_blocking_signals**() |const| [🔗](class_object.md)

Returns `true` if the object is blocking its signals from being emitted. See [set_block_signals()](class_object.md).

----

[bool](class_bool.md) **is_class**(class\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns `true` if the object inherits from the given `class`. See also [get_class()](class_object.md).

```gdscript
var sprite2d = Sprite2D.new()
sprite2d.is_class("Sprite2D") # Returns true
sprite2d.is_class("Node")     # Returns true
sprite2d.is_class("Node3D")   # Returns false
```

```csharp
var sprite2D = new Sprite2D();
sprite2D.IsClass("Sprite2D"); // Returns true
sprite2D.IsClass("Node");     // Returns true
sprite2D.IsClass("Node3D");   // Returns false
```

**Note:** This method ignores `class_name` declarations in the object's script.

----

[bool](class_bool.md) **is_connected**(signal\: [StringName](class_stringname.md), callable\: [Callable](class_callable.md)) |const| [🔗](class_object.md)

Returns `true` if a connection exists between the given `signal` name and `callable`.

**Note:** In C#, `signal` must be in snake_case when referring to built-in Godot signals. Prefer using the names exposed in the `SignalName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

[bool](class_bool.md) **is_queued_for_deletion**() |const| [🔗](class_object.md)

Returns `true` if the methods [Node.queue_free()](class_node.md) or [SceneTree.queue_delete()](class_scenetree.md) was called for the object.

**Note:** This method does not return `true` on children of the node that [Node.queue_free()](class_node.md) has been called on, even though they will be freed together with the parent.

----

|void| **notification**(what\: [int](class_int.md), reversed\: [bool](class_bool.md) = false) [🔗](class_object.md)

Sends the given `what` notification to all classes inherited by the object, triggering calls to [_notification()](class_object.md), starting from the highest ancestor (the **Object** class) and going down to the object's script.

If `reversed` is `true`, the call order is reversed.

```gdscript
var player = Node2D.new()
player.set_script(load("res://player.gd"))

player.notification(NOTIFICATION_ENTER_TREE)
# The call order is Object -> Node -> Node2D -> player.gd.

player.notification(NOTIFICATION_ENTER_TREE, true)
# The call order is player.gd -> Node2D -> Node -> Object.
```

```csharp
var player = new Node2D();
player.SetScript(GD.Load("res://player.gd"));

player.Notification(NotificationEnterTree);
// The call order is GodotObject -> Node -> Node2D -> player.gd.

player.Notification(NotificationEnterTree, true);
// The call order is player.gd -> Node2D -> Node -> GodotObject.
```

----

|void| **notify_property_list_changed**() [🔗](class_object.md)

Emits the [property_list_changed](class_object.md) signal. This is mainly used to refresh the editor, so that the Inspector and editor plugins are properly updated.

----

[bool](class_bool.md) **property_can_revert**(property\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns `true` if the given `property` has a custom default value. Use [property_get_revert()](class_object.md) to get the `property`'s default value.

**Note:** This method is used by the Inspector dock to display a revert icon. The object must implement [_property_can_revert()](class_object.md) to customize the default value. If [_property_can_revert()](class_object.md) is not implemented, this method returns `false`.

----

[Variant](class_variant.md) **property_get_revert**(property\: [StringName](class_stringname.md)) |const| [🔗](class_object.md)

Returns the custom default value of the given `property`. Use [property_can_revert()](class_object.md) to check if the `property` has a custom default value.

**Note:** This method is used by the Inspector dock to display a revert icon. The object must implement [_property_get_revert()](class_object.md) to customize the default value. If [_property_get_revert()](class_object.md) is not implemented, this method returns `null`.

----

|void| **remove_meta**(name\: [StringName](class_stringname.md)) [🔗](class_object.md)

Removes the given entry `name` from the object's metadata. See also [has_meta()](class_object.md), [get_meta()](class_object.md) and [set_meta()](class_object.md).

**Note:** A metadata's name must be a valid identifier as per [StringName.is_valid_unicode_identifier()](class_stringname.md) method.

**Note:** Metadata that has a name starting with an underscore (`_`) is considered editor-only. Editor-only metadata is not displayed in the Inspector and should not be edited, although it can still be found by this method.

----

|void| **remove_user_signal**(signal\: [StringName](class_stringname.md)) [🔗](class_object.md)

Removes the given user signal `signal` from the object. See also [add_user_signal()](class_object.md) and [has_user_signal()](class_object.md).

----

|void| **set**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_object.md)

Assigns `value` to the given `property`. If the property does not exist or the given `value`'s type doesn't match, nothing happens.

```gdscript
var node = Node2D.new()
node.set("global_scale", Vector2(8, 2.5))
print(node.global_scale) # Prints (8.0, 2.5)
```

```csharp
var node = new Node2D();
node.Set(Node2D.PropertyName.GlobalScale, new Vector2(8, 2.5f));
GD.Print(node.GlobalScale); // Prints (8, 2.5)
```

**Note:** In C#, `property` must be in snake_case when referring to built-in Godot properties. Prefer using the names exposed in the `PropertyName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

|void| **set_block_signals**(enable\: [bool](class_bool.md)) [🔗](class_object.md)

If set to `true`, the object becomes unable to emit signals. As such, [emit_signal()](class_object.md) and signal connections will not work, until it is set to `false`.

----

|void| **set_deferred**(property\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_object.md)

Assigns `value` to the given `property`, at the end of the current frame. This is equivalent to calling [set()](class_object.md) through [call_deferred()](class_object.md).

```gdscript
var node = Node2D.new()
add_child(node)

node.rotation = 1.5
node.set_deferred("rotation", 3.0)
print(node.rotation) # Prints 1.5

await get_tree().process_frame
print(node.rotation) # Prints 3.0
```

```csharp
var node = new Node2D();
node.Rotation = 1.5f;
node.SetDeferred(Node2D.PropertyName.Rotation, 3f);
GD.Print(node.Rotation); // Prints 1.5

await ToSignal(GetTree(), SceneTree.SignalName.ProcessFrame);
GD.Print(node.Rotation); // Prints 3.0
```

**Note:** In C#, `property` must be in snake_case when referring to built-in Godot properties. Prefer using the names exposed in the `PropertyName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

|void| **set_indexed**(property_path\: [NodePath](class_nodepath.md), value\: [Variant](class_variant.md)) [🔗](class_object.md)

Assigns a new `value` to the property identified by the `property_path`. The path should be a [NodePath](class_nodepath.md) relative to this object, and can use the colon character (`:`) to access nested properties.

```gdscript
var node = Node2D.new()
node.set_indexed("position", Vector2(42, 0))
node.set_indexed("position:y", -10)
print(node.position) # Prints (42.0, -10.0)
```

```csharp
var node = new Node2D();
node.SetIndexed("position", new Vector2(42, 0));
node.SetIndexed("position:y", -10);
GD.Print(node.Position); // Prints (42, -10)
```

**Note:** In C#, `property_path` must be in snake_case when referring to built-in Godot properties. Prefer using the names exposed in the `PropertyName` class to avoid allocating a new [StringName](class_stringname.md) on each call.

----

|void| **set_message_translation**(enable\: [bool](class_bool.md)) [🔗](class_object.md)

If set to `true`, allows the object to translate messages with [tr()](class_object.md) and [tr_n()](class_object.md). Enabled by default. See also [can_translate_messages()](class_object.md).

----

|void| **set_meta**(name\: [StringName](class_stringname.md), value\: [Variant](class_variant.md)) [🔗](class_object.md)

Adds or changes the entry `name` inside the object's metadata. The metadata `value` can be any [Variant](class_variant.md), although some types cannot be serialized correctly.

If `value` is `null`, the entry is removed. This is the equivalent of using [remove_meta()](class_object.md). See also [has_meta()](class_object.md) and [get_meta()](class_object.md).

**Note:** A metadata's name must be a valid identifier as per [StringName.is_valid_unicode_identifier()](class_stringname.md) method.

**Note:** Metadata that has a name starting with an underscore (`_`) is considered editor-only. Editor-only metadata is not displayed in the Inspector and should not be edited, although it can still be found by this method.

----

|void| **set_script**(script\: [Variant](class_variant.md)) [🔗](class_object.md)

Attaches `script` to the object, and instantiates it. As a result, the script's [_init()](class_object.md) is called. A [Script](class_script.md) is used to extend the object's functionality.

If a script already exists, its instance is detached, and its property values and state are lost. Built-in property values are still kept.

----

|void| **set_translation_domain**(domain\: [StringName](class_stringname.md)) [🔗](class_object.md)

Sets the name of the translation domain used by [tr()](class_object.md) and [tr_n()](class_object.md). See also [TranslationServer](class_translationserver.md).

----

[String](class_string.md) **to_string**() [🔗](class_object.md)

Returns a [String](class_string.md) representing the object. Defaults to `"<ClassName#RID>"`. Override [_to_string()](class_object.md) to customize the string representation of the object.

----

[String](class_string.md) **tr**(message\: [StringName](class_stringname.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_object.md)

Translates a `message`, using the translation catalogs configured in the Project Settings. Further `context` can be specified to help with the translation. Note that most [Control](class_control.md) nodes automatically translate their strings, so this method is mostly useful for formatted strings or custom drawn text.

If [can_translate_messages()](class_object.md) is `false`, or no translation is available, this method returns the `message` without changes. See [set_message_translation()](class_object.md).

For detailed examples, see [Internationalizing games](../tutorials/i18n/internationalizing_games.md).

**Note:** This method can't be used without an **Object** instance, as it requires the [can_translate_messages()](class_object.md) method. To translate strings in a static context, use [TranslationServer.translate()](class_translationserver.md).

----

[String](class_string.md) **tr_n**(message\: [StringName](class_stringname.md), plural_message\: [StringName](class_stringname.md), n\: [int](class_int.md), context\: [StringName](class_stringname.md) = &"") |const| [🔗](class_object.md)

Translates a `message` or `plural_message`, using the translation catalogs configured in the Project Settings. Further `context` can be specified to help with the translation.

If [can_translate_messages()](class_object.md) is `false`, or no translation is available, this method returns `message` or `plural_message`, without changes. See [set_message_translation()](class_object.md).

The `n` is the number, or amount, of the message's subject. It is used by the translation system to fetch the correct plural form for the current language.

For detailed examples, see [Localization using gettext](../tutorials/i18n/localization_using_gettext.md).

**Note:** Negative and [float](class_float.md) numbers may not properly apply to some countable subjects. It's recommended to handle these cases with [tr()](class_object.md).

**Note:** This method can't be used without an **Object** instance, as it requires the [can_translate_messages()](class_object.md) method. To translate strings in a static context, use [TranslationServer.translate_plural()](class_translationserver.md).
