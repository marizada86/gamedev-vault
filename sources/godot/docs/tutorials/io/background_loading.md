---
title: "Background loading"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/io/background_loading.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/io/background_loading.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/io/background_loading.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: cddd158492d056d9b5d4d020cbba1999568cc2cc7445579269f98a7bd2ed5d8f
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Background loading

Commonly, games need to load resources asynchronously.
When switching the main scene of your game (e.g. going to a new
level), you might want to show a loading screen with some indication
that progress is being made, or you may want to load additional resources
during gameplay.

The standard load method
([ResourceLoader.load](../../classes/class_resourceloader.md) or GDScript's simpler
[load](../../classes/class_@gdscript.md)) blocks your
thread, making your game appear unresponsive while the resource is being loaded.

One way around this is using `ResourceLoader` to load resources asynchronously
in background threads.

## Using ResourceLoader

Generally, you queue requests to load resources for a path using
[ResourceLoader.load_threaded_request](../../classes/class_resourceloader.md),
which will then be loaded in threads in the background.

You can check the status with
[ResourceLoader.load_threaded_get_status](../../classes/class_resourceloader.md).
Progress can be obtained by passing an array variable via progress which will return
a one element array containing the percentage.

Finally, you retrieve loaded resources by calling
[ResourceLoader.load_threaded_get](../../classes/class_resourceloader.md).

Once you call `load_threaded_get()`, either the resource finished loading in
the background and will be returned instantly or the load will block at this point like
`load()` would. If you want to guarantee this does not block,
you either need to ensure there is enough time between requesting the load and
retrieving the resource or you need to check the status manually.

## Example

This example demonstrates how to load a scene in the background.
We will have a button spawn an enemy when pressed.
The enemy will be `Enemy.tscn` which we will load on `_ready` and instantiate when pressed.
The path will be `"Enemy.tscn"` which is located at `res://Enemy.tscn`.

First, we will start a request to load the resource and connect the button:

```gdscript
const ENEMY_SCENE_PATH : String = "Enemy.tscn"

func _ready():
    ResourceLoader.load_threaded_request(ENEMY_SCENE_PATH)
    self.pressed.connect(_on_button_pressed)
```

```csharp
using Godot;

public partial class MyButton : Button
{
    private const string EnemyScenePath = "Enemy.tscn";

    public override void _Ready()
    {
        ResourceLoader.LoadThreadedRequest(EnemyScenePath);
        Pressed += OnButtonPressed;
    }
}
```

Now `_on_button_pressed` will be called when the button is pressed.
This method will be used to spawn an enemy.

```gdscript
func _on_button_pressed(): # Button was pressed.
    # Obtain the resource now that we need it.
    var enemy_scene = ResourceLoader.load_threaded_get(ENEMY_SCENE_PATH)
    # Instantiate the enemy scene and add it to the current scene.
    var enemy = enemy_scene.instantiate()
    add_child(enemy)
```

```csharp
private void OnButtonPressed() // Button was pressed.
{
    // Obtain the resource now that we need it.
    var enemyScene = (PackedScene)ResourceLoader.LoadThreadedGet(EnemyScenePath);
    // Instantiate the enemy scene and add it to the current scene.
    var enemy = enemyScene.Instantiate();
    AddChild(enemy);
}
```
