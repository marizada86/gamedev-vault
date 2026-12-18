---
title: "PropertyTweener"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_propertytweener.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_propertytweener.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_propertytweener.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 560323c9aa37e180b6bf0b2aa49058af521d64037d44992e92f6ebc9c3e0e34b
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# PropertyTweener

**Inherits:** [Tweener](class_tweener.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Interpolates an [Object](class_object.md)'s property over time.

## Description

**PropertyTweener** is used to interpolate a property in an object. See [Tween.tween_property()](class_tween.md) for more usage information.

The tweener will finish automatically if the target object is freed.

**Note:** [Tween.tween_property()](class_tween.md) is the only correct way to create **PropertyTweener**. Any **PropertyTweener** created manually will not function correctly.

## Methods

| [PropertyTweener](class_propertytweener.md) | [as_relative](class_propertytweener.md)() |
| --- | --- |
| [PropertyTweener](class_propertytweener.md) | [from](class_propertytweener.md)(value\: [Variant](class_variant.md)) |
| [PropertyTweener](class_propertytweener.md) | [from_current](class_propertytweener.md)() |
| [PropertyTweener](class_propertytweener.md) | [set_custom_interpolator](class_propertytweener.md)(interpolator_method\: [Callable](class_callable.md)) |
| [PropertyTweener](class_propertytweener.md) | [set_delay](class_propertytweener.md)(delay\: [float](class_float.md)) |
| [PropertyTweener](class_propertytweener.md) | [set_ease](class_propertytweener.md)(ease\: [EaseType](class_tween.md)) |
| [PropertyTweener](class_propertytweener.md) | [set_trans](class_propertytweener.md)(trans\: [TransitionType](class_tween.md)) |

----

## Method Descriptions

[PropertyTweener](class_propertytweener.md) **as_relative**() [🔗](class_propertytweener.md)

When called, the final value will be used as a relative value instead.

**Example:** Move the node by `100` pixels to the right.

```gdscript
var tween = get_tree().create_tween()
tween.tween_property(self, "position", Vector2.RIGHT * 100, 1).as_relative()
```

```csharp
Tween tween = GetTree().CreateTween();
tween.TweenProperty(this, "position", Vector2.Right * 100.0f, 1.0f).AsRelative();
```

----

[PropertyTweener](class_propertytweener.md) **from**(value\: [Variant](class_variant.md)) [🔗](class_propertytweener.md)

Sets a custom initial value to the **PropertyTweener**.

**Example:** Move the node from position `(100, 100)` to `(200, 100)`.

```gdscript
var tween = get_tree().create_tween()
tween.tween_property(self, "position", Vector2(200, 100), 1).from(Vector2(100, 100))
```

```csharp
Tween tween = GetTree().CreateTween();
tween.TweenProperty(this, "position", new Vector2(200.0f, 100.0f), 1.0f).From(new Vector2(100.0f, 100.0f));
```

----

[PropertyTweener](class_propertytweener.md) **from_current**() [🔗](class_propertytweener.md)

Makes the **PropertyTweener** use the current property value (i.e. at the time of creating this **PropertyTweener**) as a starting point. This is equivalent of using [from()](class_propertytweener.md) with the current value. These two calls will do the same:

```gdscript
tween.tween_property(self, "position", Vector2(200, 100), 1).from(position)
tween.tween_property(self, "position", Vector2(200, 100), 1).from_current()
```

```csharp
tween.TweenProperty(this, "position", new Vector2(200.0f, 100.0f), 1.0f).From(Position);
tween.TweenProperty(this, "position", new Vector2(200.0f, 100.0f), 1.0f).FromCurrent();
```

----

[PropertyTweener](class_propertytweener.md) **set_custom_interpolator**(interpolator_method\: [Callable](class_callable.md)) [🔗](class_propertytweener.md)

Allows interpolating the value with a custom easing function. The provided `interpolator_method` will be called with a value ranging from `0.0` to `1.0` and is expected to return a value within the same range (values outside the range can be used for overshoot). The return value of the method is then used for interpolation between initial and final value. Note that the parameter passed to the method is still subject to the tweener's own easing.

```gdscript
@export var curve: Curve

func _ready():
    var tween = create_tween()
    # Interpolate the value using a custom curve.
    tween.tween_property(self, "position:x", 300, 1).as_relative().set_custom_interpolator(tween_curve)

func tween_curve(v):
    return curve.sample_baked(v)
```

```csharp
[Export]
public Curve Curve { get; set; }

public override void _Ready()
{
    Tween tween = CreateTween();
    // Interpolate the value using a custom curve.
    Callable tweenCurveCallable = Callable.From<float, float>(TweenCurve);
    tween.TweenProperty(this, "position:x", 300.0f, 1.0f).AsRelative().SetCustomInterpolator(tweenCurveCallable);
}

private float TweenCurve(float value)
{
    return Curve.SampleBaked(value);
}
```

----

[PropertyTweener](class_propertytweener.md) **set_delay**(delay\: [float](class_float.md)) [🔗](class_propertytweener.md)

Sets the time in seconds after which the **PropertyTweener** will start interpolating. By default there's no delay.

----

[PropertyTweener](class_propertytweener.md) **set_ease**(ease\: [EaseType](class_tween.md)) [🔗](class_propertytweener.md)

Sets the type of used easing from [EaseType](class_tween.md). If not set, the default easing is used from the [Tween](class_tween.md) that contains this Tweener.

----

[PropertyTweener](class_propertytweener.md) **set_trans**(trans\: [TransitionType](class_tween.md)) [🔗](class_propertytweener.md)

Sets the type of used transition from [TransitionType](class_tween.md). If not set, the default transition is used from the [Tween](class_tween.md) that contains this Tweener.
