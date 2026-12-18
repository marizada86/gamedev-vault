---
title: "Beziers, curves and paths"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/math/beziers_and_curves.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/math/beziers_and_curves.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/math/beziers_and_curves.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 3ffc06dc2621064ad34de128b7d2008786674b4976f9a9e251c1f2559239e361
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Beziers, curves and paths

Bezier curves are a mathematical approximation of natural geometric shapes. We
use them to represent a curve with as little information as possible and with a
high level of flexibility.

Unlike more abstract mathematical concepts, Bezier curves were created for
industrial design. They are a popular tool in the graphics software industry.

They rely on [interpolation](interpolation.md), which we saw in the
previous article, combining multiple steps to create smooth curves. To better
understand how Bezier curves work, let's start from its simplest form: Quadratic
Bezier.

## Quadratic Bezier

Take three points, the minimum required for Quadratic Bezier to work:

*[image not included]*

To draw a curve between them, we first interpolate gradually over the two
vertices of each of the two segments formed by the three points, using values
ranging from 0 to 1. This gives us two points that move along the segments as we
change the value of `t` from 0 to 1.

```gdscript
func _quadratic_bezier(p0: Vector2, p1: Vector2, p2: Vector2, t: float):
    var q0 = p0.lerp(p1, t)
    var q1 = p1.lerp(p2, t)
```

```csharp
private Vector2 QuadraticBezier(Vector2 p0, Vector2 p1, Vector2 p2, float t)
{
    Vector2 q0 = p0.Lerp(p1, t);
    Vector2 q1 = p1.Lerp(p2, t);
}
```

We then interpolate `q0` and `q1` to obtain a single point `r` that moves
along a curve.

```gdscript
var r = q0.lerp(q1, t)
return r
```

```csharp
Vector2 r = q0.Lerp(q1, t);
return r;
```

This type of curve is called a *Quadratic Bezier* curve.

*[image not included]*

*(Image credit: Wikipedia)*

## Cubic Bezier

Building upon the previous example, we can get more control by interpolating
between four points.

*[image not included]*

We first use a function with four parameters to take four points as an input,
`p0`, `p1`, `p2` and `p3`:

```gdscript
func _cubic_bezier(p0: Vector2, p1: Vector2, p2: Vector2, p3: Vector2, t: float):
```

```csharp
public Vector2 CubicBezier(Vector2 p0, Vector2 p1, Vector2 p2, Vector2 p3, float t)
{

}
```

We apply a linear interpolation to each couple of points to reduce them to
three:

```gdscript
var q0 = p0.lerp(p1, t)
var q1 = p1.lerp(p2, t)
var q2 = p2.lerp(p3, t)
```

```csharp
Vector2 q0 = p0.Lerp(p1, t);
Vector2 q1 = p1.Lerp(p2, t);
Vector2 q2 = p2.Lerp(p3, t);
```

We then take our three points and reduce them to two:

```gdscript
var r0 = q0.lerp(q1, t)
var r1 = q1.lerp(q2, t)
```

```csharp
Vector2 r0 = q0.Lerp(q1, t);
Vector2 r1 = q1.Lerp(q2, t);
```

And to one:

```gdscript
var s = r0.lerp(r1, t)
return s
```

```csharp
Vector2 s = r0.Lerp(r1, t);
return s;
```

Here is the full function:

```gdscript
func _cubic_bezier(p0: Vector2, p1: Vector2, p2: Vector2, p3: Vector2, t: float):
    var q0 = p0.lerp(p1, t)
    var q1 = p1.lerp(p2, t)
    var q2 = p2.lerp(p3, t)

    var r0 = q0.lerp(q1, t)
    var r1 = q1.lerp(q2, t)

    var s = r0.lerp(r1, t)
    return s
```

```csharp
private Vector2 CubicBezier(Vector2 p0, Vector2 p1, Vector2 p2, Vector2 p3, float t)
{
    Vector2 q0 = p0.Lerp(p1, t);
    Vector2 q1 = p1.Lerp(p2, t);
    Vector2 q2 = p2.Lerp(p3, t);

    Vector2 r0 = q0.Lerp(q1, t);
    Vector2 r1 = q1.Lerp(q2, t);

    Vector2 s = r0.Lerp(r1, t);
    return s;
}
```

The result will be a smooth curve interpolating between all four points:

*[image not included]*

*(Image credit: Wikipedia)*

> **Note**
> Cubic Bezier interpolation works the same in 3D, just use `Vector3`
>
> instead of `Vector2`.

## Adding control points

Building upon Cubic Bezier, we can change the way two of the points work to
control the shape of our curve freely. Instead of having `p0`, `p1`, `p2`
and `p3`, we will store them as:

* `point0 = p0`: Is the first point, the source
* `control0 = p1 - p0`: Is a vector relative to the first point
* `control1 = p2 - p3`: Is a vector relative to the second point
* `point1 = p3`: Is the second point, the destination

This way, we have two points and two control points which are relative vectors
to the respective points. If you've used graphics or animation software before,
this might look familiar:

*[image not included]*

This is how graphics software present Bezier curves to the users, and how they
work and look in Godot.

## Curve2D, Curve3D, Path2D, and Path3D

In Godot, there are two resources types to efficiently store curves of any length:
[Curve2D](../../classes/class_curve2d.md) and [Curve3D](../../classes/class_curve3d.md) (for 2D and 3D respectively).

They are often associated with their respective nodes: [Path2D](../../classes/class_path2d.md) and [Path3D](../../classes/class_path3d.md).

*[image not included]*

Using them, however, may not be completely obvious, so following is a description of the most common use cases for Bezier curves.

## Evaluating

Only evaluating them may be an option, but in most cases it's not very useful. The big drawback with Bezier curves is that if you traverse them at constant speed, from `t = 0` to `t = 1`, the actual interpolation will *not* move at constant speed. The speed is also an interpolation between the distances between points `p0`, `p1`, `p2` and `p3` and there is not a mathematically simple way to traverse the curve at constant speed.

Let's do an example with the following pseudocode:

```gdscript
var t = 0.0

func _process(delta):
    t += delta
    position = _cubic_bezier(p0, p1, p2, p3, t)
```

```csharp
private float _t = 0.0f;

public override void _Process(double delta)
{
    _t += (float)delta;
    Position = CubicBezier(p0, p1, p2, p3, _t);
}
```

*[image not included]*

As you can see, the speed (in pixels per second) of the circle varies, even though `t` is increased at constant speed. This makes beziers difficult to use for anything practical out of the box.

## Drawing

Drawing beziers (or objects based on the curve) is a very common use case, but it's also not easy. For pretty much any case, Bezier curves need to be converted to some sort of segments. This is normally difficult, however, without creating a very high amount of them.

The reason is that some sections of a curve (specifically, corners) may require considerable amounts of points, while other sections may not:

*[image not included]*

Additionally, if both control points were `0, 0` (remember they are relative vectors), the Bezier curve would just be a straight line (so drawing a high amount of points would be wasteful).

Before drawing Bezier curves, *tessellation* is required. This is often done with a recursive or divide and conquer function that splits the curve until the curvature amount becomes less than a certain threshold.

The *Curve* classes provide this via the
[Curve2D.tessellate()](../../classes/class_curve2d.md) function (which receives optional `stages` of recursion and angle `tolerance` arguments). This way, drawing something based on a curve is easier.

## Traversal

The last common use case for the curves is to traverse them. Because of what was mentioned before regarding constant speed, this is also difficult.

To make this easier, the curves need to be *baked* into equidistant points. This way, they can be approximated with regular interpolation (which can be improved further with a cubic option). To do this, just use the [Curve3D.sample_baked()](../../classes/class_curve3d.md) method together with
[Curve2D.get_baked_length()](../../classes/class_curve2d.md). The first call to either of them will bake the curve internally.

Traversal at constant speed, then, can be done with the following pseudo-code:

```gdscript
var t = 0.0

func _process(delta):
    t += delta
    position = curve.sample_baked(t * curve.get_baked_length(), true)
```

```csharp
private float _t = 0.0f;

public override void _Process(double delta)
{
    _t += (float)delta;
    Position = curve.SampleBaked(_t * curve.GetBakedLength(), true);
}
```

And the output will, then, move at constant speed:

*[image not included]*
