---
title: "Idle and Physics Processing"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/scripting/idle_and_physics_processing.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/scripting/idle_and_physics_processing.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/scripting/idle_and_physics_processing.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: d6dfcc13830579741db224c3330c81c769f8166bc62f196ee1bbf0960cfd9b53
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Idle and Physics Processing

Games run in a loop. Each frame, you need to update the state of your game world
before drawing it on screen. Godot provides two virtual methods in the Node
class to do so: [Node._process()](../../classes/class_node.md) and
[Node._physics_process()](../../classes/class_node.md). If you
define either or both in a script, the engine will call them automatically.

There are two types of processing available to you:

1. **Idle processing** allows you to run code that updates a node every frame,
   as often as possible.
2. **Physics processing** happens at a fixed rate, 60 times per second by
   default. This is independent of your game's actual framerate, and keeps physics
   running smoothly. You should use it for anything that involves the physics
   engine, like moving a body that collides with the environment.

You can activate idle processing by defining the `_process()` method in a
script. You can turn it off and back on by calling [Node.set_process()](../../classes/class_node.md).

The engine calls this method every time it draws a frame:

```gdscript
func _process(delta):
    # Do something...
    pass
```

```csharp
public override void _Process(double delta)
{
    // Do something...
}
```

Keep in mind that the frequency at which the engine calls `_process()` depends
on your application's framerate, which varies over time and across devices.

The function's `delta` parameter is the time elapsed in seconds since the
previous call to `_process()`. Use this parameter to make calculations
independent of the framerate. For example, you should always multiply a speed
value by `delta` to animate a moving object.

Physics processing works with a similar virtual function:
`_physics_process()`. Use it for calculations that must happen before each
physics step, like moving a character that collides with the game world. As
mentioned above, `_physics_process()` runs at fixed time intervals as much as
possible to keep the physics interactions stable. You can change the interval
between physics steps in the Project Settings, under Physics -> Common ->
Physics Fps. By default, it's set to run 60 times per second.

The engine calls this method before every physics step:

```gdscript
func _physics_process(delta):
    # Do something...
    pass
```

```csharp
public override void _PhysicsProcess(double delta)
{
    // Do something...
}
```

The function `_process()` is not synchronized with physics. Its rate depends on
hardware and game optimization. It also runs after the physics step in
single-threaded games.

You can see the `_process()` function at work by creating a scene with a
single Label node, with the following script attached to it:

```gdscript
extends Label

var time = 0

func _process(delta):
    time += delta
    text = str(time) # 'text' is a built-in Label property.
```

```csharp
using Godot;

public partial class CustomLabel : Label
{
    private double _time;

    public override void _Process(double delta)
    {
        _time += delta;
        Text = _time.ToString(); // 'Text' is a built-in Label property.
    }
}
```

When you run the scene, you should see a counter increasing each frame.
