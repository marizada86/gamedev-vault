---
title: "Thread-safe APIs"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/performance/thread_safe_apis.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/performance/thread_safe_apis.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/performance/thread_safe_apis.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 578eaed11c56a2ae5ca5b82e54f078d906c6dd169a6c15f04252ef0822ba2c54
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Thread-safe APIs

## Threads

Threads are used to balance processing power across CPUs and cores.
Godot supports multithreading, but not in the whole engine.

Below is a list of ways multithreading can be used in different areas of Godot.

## Global scope

Most [Global Scope](../../classes/class_@globalscope.md) singletons are thread-safe by default.
Accessing servers from threads is supported. However, for the
[rendering](thread_safe_apis.md) and
[physics](thread_safe_apis.md) servers,
thread-safe operation must be enabled in the project settings first.

This makes singletons ideal for code that creates dozens of thousands of instances
in servers and controls them from threads. Of course, it requires a bit more
code, as this is used directly and not within the scene tree.

## Scene tree

Interacting with the active scene tree is **not** thread-safe. Make sure
to use mutexes when sending data between threads. If you want to call
functions or set properties from a thread, you may use
[call_deferred](../../classes/class_object.md) or [set_deferred](../../classes/class_object.md):

```gdscript
# Unsafe:
node.add_child(child_node)
# Safe:
node.add_child.call_deferred(child_node)
```

```csharp
// Unsafe:
node.AddChild(childNode);
// Safe:
node.CallDeferred(Node.MethodName.AddChild, childNode);
```

However, creating scene chunks (nodes in tree arrangement) outside the active
tree is fine. This way, parts of a scene can be built or instantiated
in a thread, then added in the main thread:

```gdscript
var enemy_scene = load("res://enemy_scene.scn")
var enemy = enemy_scene.instantiate()
enemy.add_child(weapon) # Set a weapon.
world.add_child.call_deferred(enemy)
```

```csharp
PackedScene enemyScene = GD.Load<PackedScene>("res://EnemyScene.scn");
Node enemy = enemyScene.Instantiate<Node>();
enemy.AddChild(weapon);
world.CallDeferred(Node.MethodName.AddChild, enemy);
```

Still, this is only really useful if you have **one** thread loading data.
Attempting to load or create scene chunks from multiple threads may work,
but you risk resources (which are only loaded once in Godot) being tweaked
by the multiple threads, resulting in unexpected behaviors or crashes.

Only use more than one thread to generate scene data if you *really* know what
you are doing and you are sure that a single resource is not being used or
set in multiple ones. Otherwise, you are safer just using the servers API
(which is fully thread-safe) directly and not touching scene or resources.

## Rendering

Instantiating nodes that render anything in 2D or 3D (such as [Sprite2D](../../classes/class_sprite2d.md)
or [MeshInstance3D](../../classes/class_meshinstance3d.md)) is *not* thread-safe by default. To run the
rendering driver on a separate thread, set the
[Rendering > Driver > Thread Model](../../classes/class_projectsettings.md)
project setting to **Separate**.

Note that the **Separate** thread model has several known bugs, so it may not be usable
in all scenarios.

> **Warning**
> You should avoid calling functions involving direct interaction with the GPU
> on other threads, such as creating new textures or modifying and retrieving
> image data. These operations can lead to performance stalls because they require
> synchronization with the [RenderingServer](../../classes/class_renderingserver.md),
> as data needs to be transmitted to or updated on the GPU.

## Physics

Physics simulation is *not* thread-safe by default. To run the physics servers
on separate threads (making them thread-safe), enable the following project settings:

- **PhysicsServer2D:** [Physics > 2D > Run on Separate Thread](../../classes/class_projectsettings.md).
- **PhysicsServer3D:** [Physics > 3D > Run on Separate Thread](../../classes/class_projectsettings.md).

## Navigation

[NavigationServer2D](../../classes/class_navigationserver2d.md) and [NavigationServer3D](../../classes/class_navigationserver3d.md) are both thread-safe and thread-friendly.

The navigation-related query functions can be called by threads and run in true parallel.

By default, a conservative number of threads is supported running in true parallel on navigation maps before
additional threads have to wait for map data access at a semaphore.
To increase the number of threads that can run simultaneously on map data,
set [Navigation > Pathfinding > Max Threads](../../classes/class_projectsettings.md).

The navigation server-related resources like NavigationSourceGeometryData, NavigationMesh, and NavigationPolygon are all thread-safe but not necessarily thread-friendly.
They use internal read-write locks for thread-safety so editing the same resource (e.g. a single big navmesh) on multiple threads at the same time can cause thread congestion.

The navigation-related helper classes like [AStar2D](../../classes/class_astar2d.md), [AStar3D](../../classes/class_astar3d.md), and [AStarGrid2D](../../classes/class_astargrid2d.md) are **not** thread-safe.
They can be used with threads to some limited capacity, but using two or more threads on the same AStar object causes corruption.
For example, using a dedicated background thread per AStar object to populate points or do queries works,
but two threads using the same AStar object would corrupt each other's data.

## GDScript arrays and dictionaries

In GDScript, reading and writing elements from multiple threads is OK, but anything
that changes the container size (resizing, adding, or removing elements) requires
locking a [mutex](using_multiple_threads.md).

## Resources

Modifying a unique resource from multiple threads is not supported. However,
handling references on multiple threads *is* supported. Hence loading resources
on a thread is, as well. Scenes, textures, meshes, etc. can be loaded and manipulated
on a thread and then added to the active scene on the main thread. The limitation here
is as described above: one must be careful not to load the same resource from
multiple threads at once. Therefore, it's easiest to use **one** thread for loading
and modifying resources, and then the main thread for adding them.
