---
title: "Color"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_color.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_color.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_color.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 5960333340412eda8bc8994f7da45bac05396248cfd20d15f4ec3bb6923a477c
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Color

A color represented in RGBA format.

## Description

A color represented in RGBA format by a red ([r](class_color.md)), green ([g](class_color.md)), blue ([b](class_color.md)), and alpha ([a](class_color.md)) component. Each component is a 32-bit floating-point value, usually ranging from `0.0` to `1.0`. Some properties (such as [CanvasItem.modulate](class_canvasitem.md)) may support values greater than `1.0`, for overbright or HDR (High Dynamic Range) colors.

Colors can be created in a number of ways: By the various **Color** constructors, by static methods such as [from_hsv()](class_color.md), and by using a name from the set of standardized colors based on [X11 color names](https://en.wikipedia.org/wiki/X11_color_names) with the addition of [TRANSPARENT](class_color.md).

[Color constants cheatsheet](https://raw.githubusercontent.com/godotengine/godot-docs/master/img/color_constants.png)

Although **Color** may be used to store values of any encoding, the red ([r](class_color.md)), green ([g](class_color.md)), and blue ([b](class_color.md)) properties of **Color** are expected by Godot to be encoded using the [nonlinear sRGB transfer function](https://en.wikipedia.org/wiki/SRGB#Transfer_function_(%22gamma%22)) unless otherwise stated. This color encoding is used by many traditional art and web tools, making it easy to match colors between Godot and these tools. Godot uses [Rec. ITU-R BT.709](https://en.wikipedia.org/wiki/Rec._709) color primaries, which are used by the sRGB standard.

All physical simulation, such as lighting calculations, and colorimetry transformations, such as [get_luminance()](class_color.md), must be performed on linearly encoded values to produce correct results. When performing these calculations, convert **Color** to and from linear encoding using [srgb_to_linear()](class_color.md) and [linear_to_srgb()](class_color.md).

**Note:** In a boolean context, a Color will evaluate to `false` if it is equal to `Color(0, 0, 0, 1)` (opaque black). Otherwise, a Color will always evaluate to `true`.

**Note:** In C#, color constants are defined in the `Colors` static class instead of `Color`. Additionally, named colors use `PascalCase` syntax instead of `UPPER_SNAKE_CASE`. For example, `Color.ALICE_BLUE` in GDScript is `Colors.AliceBlue` in C#.

> **Note**
> There are notable differences when using this API with C#. See [C# API differences to GDScript](../tutorials/scripting/c_sharp/c_sharp_differences.md) for more information.

## Tutorials

- [2D GD Paint Demo](https://store.godotengine.org/asset/godot-foundation/gd-paint-demo/)

- [Tween Interpolation Demo](https://store.godotengine.org/asset/godot-foundation/tween-interpolation-demo/)

- [GUI Drag And Drop Demo](https://store.godotengine.org/asset/godot-foundation/drag-and-drop-gui-demo/)

## Properties

| [float](class_float.md) | [a](class_color.md) | `1.0` |
| --- | --- | --- |
| [int](class_int.md) | [a8](class_color.md) | `255` |
| [float](class_float.md) | [b](class_color.md) | `0.0` |
| [int](class_int.md) | [b8](class_color.md) | `0` |
| [float](class_float.md) | [g](class_color.md) | `0.0` |
| [int](class_int.md) | [g8](class_color.md) | `0` |
| [float](class_float.md) | [h](class_color.md) | `0.0` |
| [float](class_float.md) | [ok_hsl_h](class_color.md) | `0.0` |
| [float](class_float.md) | [ok_hsl_l](class_color.md) | `0.0` |
| [float](class_float.md) | [ok_hsl_s](class_color.md) | `0.0` |
| [float](class_float.md) | [r](class_color.md) | `0.0` |
| [int](class_int.md) | [r8](class_color.md) | `0` |
| [float](class_float.md) | [s](class_color.md) | `0.0` |
| [float](class_float.md) | [v](class_color.md) | `0.0` |

## Constructors

| [Color](class_color.md) | [Color](class_color.md)() |
| --- | --- |
| [Color](class_color.md) | [Color](class_color.md)(from\: [Color](class_color.md), alpha\: [float](class_float.md)) |
| [Color](class_color.md) | [Color](class_color.md)(from\: [Color](class_color.md)) |
| [Color](class_color.md) | [Color](class_color.md)(code\: [String](class_string.md)) |
| [Color](class_color.md) | [Color](class_color.md)(code\: [String](class_string.md), alpha\: [float](class_float.md)) |
| [Color](class_color.md) | [Color](class_color.md)(r\: [float](class_float.md), g\: [float](class_float.md), b\: [float](class_float.md)) |
| [Color](class_color.md) | [Color](class_color.md)(r\: [float](class_float.md), g\: [float](class_float.md), b\: [float](class_float.md), a\: [float](class_float.md)) |

## Methods

| [Color](class_color.md) | [blend](class_color.md)(over\: [Color](class_color.md)) \|const\| |
| --- | --- |
| [Color](class_color.md) | [clamp](class_color.md)(min\: [Color](class_color.md) = Color(0, 0, 0, 0), max\: [Color](class_color.md) = Color(1, 1, 1, 1)) \|const\| |
| [Color](class_color.md) | [darkened](class_color.md)(amount\: [float](class_float.md)) \|const\| |
| [Color](class_color.md) | [from_hsv](class_color.md)(h\: [float](class_float.md), s\: [float](class_float.md), v\: [float](class_float.md), alpha\: [float](class_float.md) = 1.0) \|static\| |
| [Color](class_color.md) | [from_ok_hsl](class_color.md)(h\: [float](class_float.md), s\: [float](class_float.md), l\: [float](class_float.md), alpha\: [float](class_float.md) = 1.0) \|static\| |
| [Color](class_color.md) | [from_rgba8](class_color.md)(r8\: [int](class_int.md), g8\: [int](class_int.md), b8\: [int](class_int.md), a8\: [int](class_int.md) = 255) \|static\| |
| [Color](class_color.md) | [from_rgbe9995](class_color.md)(rgbe\: [int](class_int.md)) \|static\| |
| [Color](class_color.md) | [from_string](class_color.md)(str\: [String](class_string.md), default\: [Color](class_color.md)) \|static\| |
| [float](class_float.md) | [get_luminance](class_color.md)() \|const\| |
| [Color](class_color.md) | [hex](class_color.md)(hex\: [int](class_int.md)) \|static\| |
| [Color](class_color.md) | [hex64](class_color.md)(hex\: [int](class_int.md)) \|static\| |
| [Color](class_color.md) | [html](class_color.md)(rgba\: [String](class_string.md)) \|static\| |
| [bool](class_bool.md) | [html_is_valid](class_color.md)(color\: [String](class_string.md)) \|static\| |
| [Color](class_color.md) | [inverted](class_color.md)() \|const\| |
| [bool](class_bool.md) | [is_equal_approx](class_color.md)(to\: [Color](class_color.md)) \|const\| |
| [Color](class_color.md) | [lerp](class_color.md)(to\: [Color](class_color.md), weight\: [float](class_float.md)) \|const\| |
| [Color](class_color.md) | [lightened](class_color.md)(amount\: [float](class_float.md)) \|const\| |
| [Color](class_color.md) | [linear_to_srgb](class_color.md)() \|const\| |
| [Color](class_color.md) | [srgb_to_linear](class_color.md)() \|const\| |
| [int](class_int.md) | [to_abgr32](class_color.md)() \|const\| |
| [int](class_int.md) | [to_abgr64](class_color.md)() \|const\| |
| [int](class_int.md) | [to_argb32](class_color.md)() \|const\| |
| [int](class_int.md) | [to_argb64](class_color.md)() \|const\| |
| [String](class_string.md) | [to_html](class_color.md)(with_alpha\: [bool](class_bool.md) = true) \|const\| |
| [int](class_int.md) | [to_rgba32](class_color.md)() \|const\| |
| [int](class_int.md) | [to_rgba64](class_color.md)() \|const\| |

## Operators

| [bool](class_bool.md) | [operator !=](class_color.md)(right\: [Color](class_color.md)) |
| --- | --- |
| [Color](class_color.md) | [operator *](class_color.md)(right\: [Color](class_color.md)) |
| [Color](class_color.md) | [operator *](class_color.md)(right\: [float](class_float.md)) |
| [Color](class_color.md) | [operator *](class_color.md)(right\: [int](class_int.md)) |
| [Color](class_color.md) | [operator +](class_color.md)(right\: [Color](class_color.md)) |
| [Color](class_color.md) | [operator -](class_color.md)(right\: [Color](class_color.md)) |
| [Color](class_color.md) | [operator /](class_color.md)(right\: [Color](class_color.md)) |
| [Color](class_color.md) | [operator /](class_color.md)(right\: [float](class_float.md)) |
| [Color](class_color.md) | [operator /](class_color.md)(right\: [int](class_int.md)) |
| [bool](class_bool.md) | [operator ==](class_color.md)(right\: [Color](class_color.md)) |
| [float](class_float.md) | [operator []](class_color.md)(index\: [int](class_int.md)) |
| [Color](class_color.md) | [operator unary+](class_color.md)() |
| [Color](class_color.md) | [operator unary-](class_color.md)() |

----

## Constants

**ALICE_BLUE** = `Color(0.9411765, 0.972549, 1, 1)` [🔗](class_color.md)

Alice blue color.

**ANTIQUE_WHITE** = `Color(0.98039216, 0.92156863, 0.84313726, 1)` [🔗](class_color.md)

Antique white color.

**AQUA** = `Color(0, 1, 1, 1)` [🔗](class_color.md)

Aqua color.

**AQUAMARINE** = `Color(0.49803922, 1, 0.83137256, 1)` [🔗](class_color.md)

Aquamarine color.

**AZURE** = `Color(0.9411765, 1, 1, 1)` [🔗](class_color.md)

Azure color.

**BEIGE** = `Color(0.9607843, 0.9607843, 0.8627451, 1)` [🔗](class_color.md)

Beige color.

**BISQUE** = `Color(1, 0.89411765, 0.76862746, 1)` [🔗](class_color.md)

Bisque color.

**BLACK** = `Color(0, 0, 0, 1)` [🔗](class_color.md)

Black color. In GDScript, this is the default value of any color.

**BLANCHED_ALMOND** = `Color(1, 0.92156863, 0.8039216, 1)` [🔗](class_color.md)

Blanched almond color.

**BLUE** = `Color(0, 0, 1, 1)` [🔗](class_color.md)

Blue color.

**BLUE_VIOLET** = `Color(0.5411765, 0.16862746, 0.8862745, 1)` [🔗](class_color.md)

Blue violet color.

**BROWN** = `Color(0.64705884, 0.16470589, 0.16470589, 1)` [🔗](class_color.md)

Brown color.

**BURLYWOOD** = `Color(0.87058824, 0.72156864, 0.5294118, 1)` [🔗](class_color.md)

Burlywood color.

**CADET_BLUE** = `Color(0.37254903, 0.61960787, 0.627451, 1)` [🔗](class_color.md)

Cadet blue color.

**CHARTREUSE** = `Color(0.49803922, 1, 0, 1)` [🔗](class_color.md)

Chartreuse color.

**CHOCOLATE** = `Color(0.8235294, 0.4117647, 0.11764706, 1)` [🔗](class_color.md)

Chocolate color.

**CORAL** = `Color(1, 0.49803922, 0.3137255, 1)` [🔗](class_color.md)

Coral color.

**CORNFLOWER_BLUE** = `Color(0.39215687, 0.58431375, 0.92941177, 1)` [🔗](class_color.md)

Cornflower blue color.

**CORNSILK** = `Color(1, 0.972549, 0.8627451, 1)` [🔗](class_color.md)

Cornsilk color.

**CRIMSON** = `Color(0.8627451, 0.078431375, 0.23529412, 1)` [🔗](class_color.md)

Crimson color.

**CYAN** = `Color(0, 1, 1, 1)` [🔗](class_color.md)

Cyan color.

**DARK_BLUE** = `Color(0, 0, 0.54509807, 1)` [🔗](class_color.md)

Dark blue color.

**DARK_CYAN** = `Color(0, 0.54509807, 0.54509807, 1)` [🔗](class_color.md)

Dark cyan color.

**DARK_GOLDENROD** = `Color(0.72156864, 0.5254902, 0.043137256, 1)` [🔗](class_color.md)

Dark goldenrod color.

**DARK_GRAY** = `Color(0.6627451, 0.6627451, 0.6627451, 1)` [🔗](class_color.md)

Dark gray color.

**DARK_GREEN** = `Color(0, 0.39215687, 0, 1)` [🔗](class_color.md)

Dark green color.

**DARK_KHAKI** = `Color(0.7411765, 0.7176471, 0.41960785, 1)` [🔗](class_color.md)

Dark khaki color.

**DARK_MAGENTA** = `Color(0.54509807, 0, 0.54509807, 1)` [🔗](class_color.md)

Dark magenta color.

**DARK_OLIVE_GREEN** = `Color(0.33333334, 0.41960785, 0.18431373, 1)` [🔗](class_color.md)

Dark olive green color.

**DARK_ORANGE** = `Color(1, 0.54901963, 0, 1)` [🔗](class_color.md)

Dark orange color.

**DARK_ORCHID** = `Color(0.6, 0.19607843, 0.8, 1)` [🔗](class_color.md)

Dark orchid color.

**DARK_RED** = `Color(0.54509807, 0, 0, 1)` [🔗](class_color.md)

Dark red color.

**DARK_SALMON** = `Color(0.9137255, 0.5882353, 0.47843137, 1)` [🔗](class_color.md)

Dark salmon color.

**DARK_SEA_GREEN** = `Color(0.56078434, 0.7372549, 0.56078434, 1)` [🔗](class_color.md)

Dark sea green color.

**DARK_SLATE_BLUE** = `Color(0.28235295, 0.23921569, 0.54509807, 1)` [🔗](class_color.md)

Dark slate blue color.

**DARK_SLATE_GRAY** = `Color(0.18431373, 0.30980393, 0.30980393, 1)` [🔗](class_color.md)

Dark slate gray color.

**DARK_TURQUOISE** = `Color(0, 0.80784315, 0.81960785, 1)` [🔗](class_color.md)

Dark turquoise color.

**DARK_VIOLET** = `Color(0.5803922, 0, 0.827451, 1)` [🔗](class_color.md)

Dark violet color.

**DEEP_PINK** = `Color(1, 0.078431375, 0.5764706, 1)` [🔗](class_color.md)

Deep pink color.

**DEEP_SKY_BLUE** = `Color(0, 0.7490196, 1, 1)` [🔗](class_color.md)

Deep sky blue color.

**DIM_GRAY** = `Color(0.4117647, 0.4117647, 0.4117647, 1)` [🔗](class_color.md)

Dim gray color.

**DODGER_BLUE** = `Color(0.11764706, 0.5647059, 1, 1)` [🔗](class_color.md)

Dodger blue color.

**FIREBRICK** = `Color(0.69803923, 0.13333334, 0.13333334, 1)` [🔗](class_color.md)

Firebrick color.

**FLORAL_WHITE** = `Color(1, 0.98039216, 0.9411765, 1)` [🔗](class_color.md)

Floral white color.

**FOREST_GREEN** = `Color(0.13333334, 0.54509807, 0.13333334, 1)` [🔗](class_color.md)

Forest green color.

**FUCHSIA** = `Color(1, 0, 1, 1)` [🔗](class_color.md)

Fuchsia color.

**GAINSBORO** = `Color(0.8627451, 0.8627451, 0.8627451, 1)` [🔗](class_color.md)

Gainsboro color.

**GHOST_WHITE** = `Color(0.972549, 0.972549, 1, 1)` [🔗](class_color.md)

Ghost white color.

**GOLD** = `Color(1, 0.84313726, 0, 1)` [🔗](class_color.md)

Gold color.

**GOLDENROD** = `Color(0.85490197, 0.64705884, 0.1254902, 1)` [🔗](class_color.md)

Goldenrod color.

**GRAY** = `Color(0.74509805, 0.74509805, 0.74509805, 1)` [🔗](class_color.md)

Gray color.

**GREEN** = `Color(0, 1, 0, 1)` [🔗](class_color.md)

Green color.

**GREEN_YELLOW** = `Color(0.6784314, 1, 0.18431373, 1)` [🔗](class_color.md)

Green yellow color.

**HONEYDEW** = `Color(0.9411765, 1, 0.9411765, 1)` [🔗](class_color.md)

Honeydew color.

**HOT_PINK** = `Color(1, 0.4117647, 0.7058824, 1)` [🔗](class_color.md)

Hot pink color.

**INDIAN_RED** = `Color(0.8039216, 0.36078432, 0.36078432, 1)` [🔗](class_color.md)

Indian red color.

**INDIGO** = `Color(0.29411766, 0, 0.50980395, 1)` [🔗](class_color.md)

Indigo color.

**IVORY** = `Color(1, 1, 0.9411765, 1)` [🔗](class_color.md)

Ivory color.

**KHAKI** = `Color(0.9411765, 0.9019608, 0.54901963, 1)` [🔗](class_color.md)

Khaki color.

**LAVENDER** = `Color(0.9019608, 0.9019608, 0.98039216, 1)` [🔗](class_color.md)

Lavender color.

**LAVENDER_BLUSH** = `Color(1, 0.9411765, 0.9607843, 1)` [🔗](class_color.md)

Lavender blush color.

**LAWN_GREEN** = `Color(0.4862745, 0.9882353, 0, 1)` [🔗](class_color.md)

Lawn green color.

**LEMON_CHIFFON** = `Color(1, 0.98039216, 0.8039216, 1)` [🔗](class_color.md)

Lemon chiffon color.

**LIGHT_BLUE** = `Color(0.6784314, 0.84705883, 0.9019608, 1)` [🔗](class_color.md)

Light blue color.

**LIGHT_CORAL** = `Color(0.9411765, 0.5019608, 0.5019608, 1)` [🔗](class_color.md)

Light coral color.

**LIGHT_CYAN** = `Color(0.8784314, 1, 1, 1)` [🔗](class_color.md)

Light cyan color.

**LIGHT_GOLDENROD** = `Color(0.98039216, 0.98039216, 0.8235294, 1)` [🔗](class_color.md)

Light goldenrod color.

**LIGHT_GRAY** = `Color(0.827451, 0.827451, 0.827451, 1)` [🔗](class_color.md)

Light gray color.

**LIGHT_GREEN** = `Color(0.5647059, 0.93333334, 0.5647059, 1)` [🔗](class_color.md)

Light green color.

**LIGHT_PINK** = `Color(1, 0.7137255, 0.75686276, 1)` [🔗](class_color.md)

Light pink color.

**LIGHT_SALMON** = `Color(1, 0.627451, 0.47843137, 1)` [🔗](class_color.md)

Light salmon color.

**LIGHT_SEA_GREEN** = `Color(0.1254902, 0.69803923, 0.6666667, 1)` [🔗](class_color.md)

Light sea green color.

**LIGHT_SKY_BLUE** = `Color(0.5294118, 0.80784315, 0.98039216, 1)` [🔗](class_color.md)

Light sky blue color.

**LIGHT_SLATE_GRAY** = `Color(0.46666667, 0.53333336, 0.6, 1)` [🔗](class_color.md)

Light slate gray color.

**LIGHT_STEEL_BLUE** = `Color(0.6901961, 0.76862746, 0.87058824, 1)` [🔗](class_color.md)

Light steel blue color.

**LIGHT_YELLOW** = `Color(1, 1, 0.8784314, 1)` [🔗](class_color.md)

Light yellow color.

**LIME** = `Color(0, 1, 0, 1)` [🔗](class_color.md)

Lime color.

**LIME_GREEN** = `Color(0.19607843, 0.8039216, 0.19607843, 1)` [🔗](class_color.md)

Lime green color.

**LINEN** = `Color(0.98039216, 0.9411765, 0.9019608, 1)` [🔗](class_color.md)

Linen color.

**MAGENTA** = `Color(1, 0, 1, 1)` [🔗](class_color.md)

Magenta color.

**MAROON** = `Color(0.6901961, 0.1882353, 0.3764706, 1)` [🔗](class_color.md)

Maroon color.

**MEDIUM_AQUAMARINE** = `Color(0.4, 0.8039216, 0.6666667, 1)` [🔗](class_color.md)

Medium aquamarine color.

**MEDIUM_BLUE** = `Color(0, 0, 0.8039216, 1)` [🔗](class_color.md)

Medium blue color.

**MEDIUM_ORCHID** = `Color(0.7294118, 0.33333334, 0.827451, 1)` [🔗](class_color.md)

Medium orchid color.

**MEDIUM_PURPLE** = `Color(0.5764706, 0.4392157, 0.85882354, 1)` [🔗](class_color.md)

Medium purple color.

**MEDIUM_SEA_GREEN** = `Color(0.23529412, 0.7019608, 0.44313726, 1)` [🔗](class_color.md)

Medium sea green color.

**MEDIUM_SLATE_BLUE** = `Color(0.48235294, 0.40784314, 0.93333334, 1)` [🔗](class_color.md)

Medium slate blue color.

**MEDIUM_SPRING_GREEN** = `Color(0, 0.98039216, 0.6039216, 1)` [🔗](class_color.md)

Medium spring green color.

**MEDIUM_TURQUOISE** = `Color(0.28235295, 0.81960785, 0.8, 1)` [🔗](class_color.md)

Medium turquoise color.

**MEDIUM_VIOLET_RED** = `Color(0.78039217, 0.08235294, 0.52156866, 1)` [🔗](class_color.md)

Medium violet red color.

**MIDNIGHT_BLUE** = `Color(0.09803922, 0.09803922, 0.4392157, 1)` [🔗](class_color.md)

Midnight blue color.

**MINT_CREAM** = `Color(0.9607843, 1, 0.98039216, 1)` [🔗](class_color.md)

Mint cream color.

**MISTY_ROSE** = `Color(1, 0.89411765, 0.88235295, 1)` [🔗](class_color.md)

Misty rose color.

**MOCCASIN** = `Color(1, 0.89411765, 0.70980394, 1)` [🔗](class_color.md)

Moccasin color.

**NAVAJO_WHITE** = `Color(1, 0.87058824, 0.6784314, 1)` [🔗](class_color.md)

Navajo white color.

**NAVY_BLUE** = `Color(0, 0, 0.5019608, 1)` [🔗](class_color.md)

Navy blue color.

**OLD_LACE** = `Color(0.99215686, 0.9607843, 0.9019608, 1)` [🔗](class_color.md)

Old lace color.

**OLIVE** = `Color(0.5019608, 0.5019608, 0, 1)` [🔗](class_color.md)

Olive color.

**OLIVE_DRAB** = `Color(0.41960785, 0.5568628, 0.13725491, 1)` [🔗](class_color.md)

Olive drab color.

**ORANGE** = `Color(1, 0.64705884, 0, 1)` [🔗](class_color.md)

Orange color.

**ORANGE_RED** = `Color(1, 0.27058825, 0, 1)` [🔗](class_color.md)

Orange red color.

**ORCHID** = `Color(0.85490197, 0.4392157, 0.8392157, 1)` [🔗](class_color.md)

Orchid color.

**PALE_GOLDENROD** = `Color(0.93333334, 0.9098039, 0.6666667, 1)` [🔗](class_color.md)

Pale goldenrod color.

**PALE_GREEN** = `Color(0.59607846, 0.9843137, 0.59607846, 1)` [🔗](class_color.md)

Pale green color.

**PALE_TURQUOISE** = `Color(0.6862745, 0.93333334, 0.93333334, 1)` [🔗](class_color.md)

Pale turquoise color.

**PALE_VIOLET_RED** = `Color(0.85882354, 0.4392157, 0.5764706, 1)` [🔗](class_color.md)

Pale violet red color.

**PAPAYA_WHIP** = `Color(1, 0.9372549, 0.8352941, 1)` [🔗](class_color.md)

Papaya whip color.

**PEACH_PUFF** = `Color(1, 0.85490197, 0.7254902, 1)` [🔗](class_color.md)

Peach puff color.

**PERU** = `Color(0.8039216, 0.52156866, 0.24705882, 1)` [🔗](class_color.md)

Peru color.

**PINK** = `Color(1, 0.7529412, 0.79607844, 1)` [🔗](class_color.md)

Pink color.

**PLUM** = `Color(0.8666667, 0.627451, 0.8666667, 1)` [🔗](class_color.md)

Plum color.

**POWDER_BLUE** = `Color(0.6901961, 0.8784314, 0.9019608, 1)` [🔗](class_color.md)

Powder blue color.

**PURPLE** = `Color(0.627451, 0.1254902, 0.9411765, 1)` [🔗](class_color.md)

Purple color.

**REBECCA_PURPLE** = `Color(0.4, 0.2, 0.6, 1)` [🔗](class_color.md)

Rebecca purple color.

**RED** = `Color(1, 0, 0, 1)` [🔗](class_color.md)

Red color.

**ROSY_BROWN** = `Color(0.7372549, 0.56078434, 0.56078434, 1)` [🔗](class_color.md)

Rosy brown color.

**ROYAL_BLUE** = `Color(0.25490198, 0.4117647, 0.88235295, 1)` [🔗](class_color.md)

Royal blue color.

**SADDLE_BROWN** = `Color(0.54509807, 0.27058825, 0.07450981, 1)` [🔗](class_color.md)

Saddle brown color.

**SALMON** = `Color(0.98039216, 0.5019608, 0.44705883, 1)` [🔗](class_color.md)

Salmon color.

**SANDY_BROWN** = `Color(0.95686275, 0.6431373, 0.3764706, 1)` [🔗](class_color.md)

Sandy brown color.

**SEA_GREEN** = `Color(0.18039216, 0.54509807, 0.34117648, 1)` [🔗](class_color.md)

Sea green color.

**SEASHELL** = `Color(1, 0.9607843, 0.93333334, 1)` [🔗](class_color.md)

Seashell color.

**SIENNA** = `Color(0.627451, 0.32156864, 0.1764706, 1)` [🔗](class_color.md)

Sienna color.

**SILVER** = `Color(0.7529412, 0.7529412, 0.7529412, 1)` [🔗](class_color.md)

Silver color.

**SKY_BLUE** = `Color(0.5294118, 0.80784315, 0.92156863, 1)` [🔗](class_color.md)

Sky blue color.

**SLATE_BLUE** = `Color(0.41568628, 0.3529412, 0.8039216, 1)` [🔗](class_color.md)

Slate blue color.

**SLATE_GRAY** = `Color(0.4392157, 0.5019608, 0.5647059, 1)` [🔗](class_color.md)

Slate gray color.

**SNOW** = `Color(1, 0.98039216, 0.98039216, 1)` [🔗](class_color.md)

Snow color.

**SPRING_GREEN** = `Color(0, 1, 0.49803922, 1)` [🔗](class_color.md)

Spring green color.

**STEEL_BLUE** = `Color(0.27450982, 0.50980395, 0.7058824, 1)` [🔗](class_color.md)

Steel blue color.

**TAN** = `Color(0.8235294, 0.7058824, 0.54901963, 1)` [🔗](class_color.md)

Tan color.

**TEAL** = `Color(0, 0.5019608, 0.5019608, 1)` [🔗](class_color.md)

Teal color.

**THISTLE** = `Color(0.84705883, 0.7490196, 0.84705883, 1)` [🔗](class_color.md)

Thistle color.

**TOMATO** = `Color(1, 0.3882353, 0.2784314, 1)` [🔗](class_color.md)

Tomato color.

**TRANSPARENT** = `Color(1, 1, 1, 0)` [🔗](class_color.md)

Transparent color (white with zero alpha).

**TURQUOISE** = `Color(0.2509804, 0.8784314, 0.8156863, 1)` [🔗](class_color.md)

Turquoise color.

**VIOLET** = `Color(0.93333334, 0.50980395, 0.93333334, 1)` [🔗](class_color.md)

Violet color.

**WEB_GRAY** = `Color(0.5019608, 0.5019608, 0.5019608, 1)` [🔗](class_color.md)

Web gray color.

**WEB_GREEN** = `Color(0, 0.5019608, 0, 1)` [🔗](class_color.md)

Web green color.

**WEB_MAROON** = `Color(0.5019608, 0, 0, 1)` [🔗](class_color.md)

Web maroon color.

**WEB_PURPLE** = `Color(0.5019608, 0, 0.5019608, 1)` [🔗](class_color.md)

Web purple color.

**WHEAT** = `Color(0.9607843, 0.87058824, 0.7019608, 1)` [🔗](class_color.md)

Wheat color.

**WHITE** = `Color(1, 1, 1, 1)` [🔗](class_color.md)

White color.

**WHITE_SMOKE** = `Color(0.9607843, 0.9607843, 0.9607843, 1)` [🔗](class_color.md)

White smoke color.

**YELLOW** = `Color(1, 1, 0, 1)` [🔗](class_color.md)

Yellow color.

**YELLOW_GREEN** = `Color(0.6039216, 0.8039216, 0.19607843, 1)` [🔗](class_color.md)

Yellow green color.

----

## Property Descriptions

[float](class_float.md) **a** = `1.0` [🔗](class_color.md)

The color's alpha component, typically on the range of 0 to 1. A value of 0 means that the color is fully transparent. A value of 1 means that the color is fully opaque.

**Note:** The alpha channel is always stored with linear encoding, regardless of the encoding of the other color channels. The [linear_to_srgb()](class_color.md) and [srgb_to_linear()](class_color.md) methods do not affect the alpha channel.

----

[int](class_int.md) **a8** = `255` [🔗](class_color.md)

Wrapper for [a](class_color.md) that uses the range 0 to 255, instead of 0 to 1.

----

[float](class_float.md) **b** = `0.0` [🔗](class_color.md)

The color's blue component, typically on the range of 0 to 1.

----

[int](class_int.md) **b8** = `0` [🔗](class_color.md)

Wrapper for [b](class_color.md) that uses the range 0 to 255, instead of 0 to 1.

----

[float](class_float.md) **g** = `0.0` [🔗](class_color.md)

The color's green component, typically on the range of 0 to 1.

----

[int](class_int.md) **g8** = `0` [🔗](class_color.md)

Wrapper for [g](class_color.md) that uses the range 0 to 255, instead of 0 to 1.

----

[float](class_float.md) **h** = `0.0` [🔗](class_color.md)

The HSV hue of this color, on the range 0 to 1.

----

[float](class_float.md) **ok_hsl_h** = `0.0` [🔗](class_color.md)

The OKHSL hue of this color, on the range 0 to 1.

----

[float](class_float.md) **ok_hsl_l** = `0.0` [🔗](class_color.md)

The OKHSL lightness of this color, on the range 0 to 1.

----

[float](class_float.md) **ok_hsl_s** = `0.0` [🔗](class_color.md)

The OKHSL saturation of this color, on the range 0 to 1.

----

[float](class_float.md) **r** = `0.0` [🔗](class_color.md)

The color's red component, typically on the range of 0 to 1.

----

[int](class_int.md) **r8** = `0` [🔗](class_color.md)

Wrapper for [r](class_color.md) that uses the range 0 to 255, instead of 0 to 1.

----

[float](class_float.md) **s** = `0.0` [🔗](class_color.md)

The HSV saturation of this color, on the range 0 to 1.

----

[float](class_float.md) **v** = `0.0` [🔗](class_color.md)

The HSV value (brightness) of this color, on the range 0 to 1.

----

## Constructor Descriptions

[Color](class_color.md) **Color**() [🔗](class_color.md)

Constructs a default **Color** from opaque black. This is the same as [BLACK](class_color.md).

**Note:** In C#, this constructs a **Color** with all of its components set to `0.0` (transparent black).

----

[Color](class_color.md) **Color**(from\: [Color](class_color.md), alpha\: [float](class_float.md))

Constructs a **Color** from the existing color, with [a](class_color.md) set to the given `alpha` value.

```gdscript
var red = Color(Color.RED, 0.2) # 20% opaque red.
```

```csharp
var red = new Color(Colors.Red, 0.2f); // 20% opaque red.
```

----

[Color](class_color.md) **Color**(from\: [Color](class_color.md))

Constructs a **Color** as a copy of the given **Color**.

----

[Color](class_color.md) **Color**(code\: [String](class_string.md))

Constructs a **Color** either from an HTML color code or from a standardized color name. The supported color names are the same as the constants.

----

[Color](class_color.md) **Color**(code\: [String](class_string.md), alpha\: [float](class_float.md))

Constructs a **Color** either from an HTML color code or from a standardized color name, with `alpha` on the range of 0.0 to 1.0. The supported color names are the same as the constants.

----

[Color](class_color.md) **Color**(r\: [float](class_float.md), g\: [float](class_float.md), b\: [float](class_float.md))

Constructs a **Color** from RGB values, typically between 0.0 and 1.0. [a](class_color.md) is set to 1.0.

```gdscript
var color = Color(0.2, 1.0, 0.7) # Similar to `Color.from_rgba8(51, 255, 178, 255)`
```

```csharp
var color = new Color(0.2f, 1.0f, 0.7f); // Similar to `Color.Color8(51, 255, 178, 255)`
```

----

[Color](class_color.md) **Color**(r\: [float](class_float.md), g\: [float](class_float.md), b\: [float](class_float.md), a\: [float](class_float.md))

Constructs a **Color** from RGBA values, typically between 0.0 and 1.0.

```gdscript
var color = Color(0.2, 1.0, 0.7, 0.8) # Similar to `Color.from_rgba8(51, 255, 178, 204)`
```

```csharp
var color = new Color(0.2f, 1.0f, 0.7f, 0.8f); // Similar to `Color.Color8(51, 255, 178, 255, 204)`
```

----

## Method Descriptions

[Color](class_color.md) **blend**(over\: [Color](class_color.md)) |const| [🔗](class_color.md)

Returns a new color resulting from overlaying this color over the given color. In a painting program, you can imagine it as the `over` color painted over this color (including alpha).

```gdscript
var bg = Color(0.0, 1.0, 0.0, 0.5) # Green with alpha of 50%
var fg = Color(1.0, 0.0, 0.0, 0.5) # Red with alpha of 50%
var blended_color = bg.blend(fg) # Brown with alpha of 75%
```

```csharp
var bg = new Color(0.0f, 1.0f, 0.0f, 0.5f); // Green with alpha of 50%
var fg = new Color(1.0f, 0.0f, 0.0f, 0.5f); // Red with alpha of 50%
Color blendedColor = bg.Blend(fg); // Brown with alpha of 75%
```

----

[Color](class_color.md) **clamp**(min\: [Color](class_color.md) = Color(0, 0, 0, 0), max\: [Color](class_color.md) = Color(1, 1, 1, 1)) |const| [🔗](class_color.md)

Returns a new color with all components clamped between the components of `min` and `max`, by running [@GlobalScope.clamp()](class_@globalscope.md) on each component.

----

[Color](class_color.md) **darkened**(amount\: [float](class_float.md)) |const| [🔗](class_color.md)

Returns a new color resulting from making this color darker by the specified `amount` (ratio from 0.0 to 1.0). See also [lightened()](class_color.md).

```gdscript
var green = Color(0.0, 1.0, 0.0)
var darkgreen = green.darkened(0.2) # 20% darker than regular green
```

```csharp
var green = new Color(0.0f, 1.0f, 0.0f);
Color darkgreen = green.Darkened(0.2f); // 20% darker than regular green
```

----

[Color](class_color.md) **from_hsv**(h\: [float](class_float.md), s\: [float](class_float.md), v\: [float](class_float.md), alpha\: [float](class_float.md) = 1.0) |static| [🔗](class_color.md)

Constructs a color from an [HSV profile](https://en.wikipedia.org/wiki/HSL_and_HSV). The hue (`h`), saturation (`s`), and value (`v`) are typically between 0.0 and 1.0.

```gdscript
var color = Color.from_hsv(0.58, 0.5, 0.79, 0.8)
```

```csharp
var color = Color.FromHsv(0.58f, 0.5f, 0.79f, 0.8f);
```

----

[Color](class_color.md) **from_ok_hsl**(h\: [float](class_float.md), s\: [float](class_float.md), l\: [float](class_float.md), alpha\: [float](class_float.md) = 1.0) |static| [🔗](class_color.md)

Constructs a color from an [OK HSL profile](https://bottosson.github.io/posts/colorpicker/). The hue (`h`), saturation (`s`), and lightness (`l`) are typically between 0.0 and 1.0.

```gdscript
var color = Color.from_ok_hsl(0.58, 0.5, 0.79, 0.8)
```

```csharp
var color = Color.FromOkHsl(0.58f, 0.5f, 0.79f, 0.8f);
```

----

[Color](class_color.md) **from_rgba8**(r8\: [int](class_int.md), g8\: [int](class_int.md), b8\: [int](class_int.md), a8\: [int](class_int.md) = 255) |static| [🔗](class_color.md)

Returns a **Color** constructed from red (`r8`), green (`g8`), blue (`b8`), and optionally alpha (`a8`) integer channels, each divided by `255.0` for their final value.

```
var red = Color.from_rgba8(255, 0, 0)             # Same as Color(1, 0, 0).
var dark_blue = Color.from_rgba8(0, 0, 51)        # Same as Color(0, 0, 0.2).
var my_color = Color.from_rgba8(306, 255, 0, 102) # Same as Color(1.2, 1, 0, 0.4).
```

**Note:** Due to the lower precision of [from_rgba8()](class_color.md) compared to the standard **Color** constructor, a color created with [from_rgba8()](class_color.md) will generally not be equal to the same color created with the standard **Color** constructor. Use [is_equal_approx()](class_color.md) for comparisons to avoid issues with floating-point precision error.

----

[Color](class_color.md) **from_rgbe9995**(rgbe\: [int](class_int.md)) |static| [🔗](class_color.md)

Decodes a **Color** from an RGBE9995 format integer. See [Image.FORMAT_RGBE9995](class_image.md).

----

[Color](class_color.md) **from_string**(str\: [String](class_string.md), default\: [Color](class_color.md)) |static| [🔗](class_color.md)

Creates a **Color** from the given string, which can be either an HTML color code or a named color (case-insensitive). Returns `default` if the color cannot be inferred from the string.

If you want to create a color from String in a constant expression, use the equivalent constructor instead (i.e. `Color("color string")`).

----

[float](class_float.md) **get_luminance**() |const| [🔗](class_color.md)

Returns the light intensity of the color, as a value between 0.0 and 1.0 (inclusive). This is useful when determining light or dark color. Colors with a luminance smaller than 0.5 can be generally considered dark.

**Note:** [get_luminance()](class_color.md) relies on the color using linear encoding to return an accurate relative luminance value. If the color uses the default nonlinear sRGB encoding, use [srgb_to_linear()](class_color.md) to convert it to linear encoding first.

----

[Color](class_color.md) **hex**(hex\: [int](class_int.md)) |static| [🔗](class_color.md)

Returns the **Color** associated with the provided `hex` integer in 32-bit RGBA format (8 bits per channel). This method is the inverse of [to_rgba32()](class_color.md).

In GDScript and C#, the [int](class_int.md) is best visualized with hexadecimal notation (`"0x"` prefix, making it `"0xRRGGBBAA"`).

```gdscript
var red = Color.hex(0xff0000ff)
var dark_cyan = Color.hex(0x008b8bff)
var my_color = Color.hex(0xbbefd2a4)
```

```csharp
var red = new Color(0xff0000ff);
var dark_cyan = new Color(0x008b8bff);
var my_color = new Color(0xbbefd2a4);
```

If you want to use hex notation in a constant expression, use the equivalent constructor instead (i.e. `Color(0xRRGGBBAA)`).

----

[Color](class_color.md) **hex64**(hex\: [int](class_int.md)) |static| [🔗](class_color.md)

Returns the **Color** associated with the provided `hex` integer in 64-bit RGBA format (16 bits per channel). This method is the inverse of [to_rgba64()](class_color.md).

In GDScript and C#, the [int](class_int.md) is best visualized with hexadecimal notation (`"0x"` prefix, making it `"0xRRRRGGGGBBBBAAAA"`).

----

[Color](class_color.md) **html**(rgba\: [String](class_string.md)) |static| [🔗](class_color.md)

Returns a new color from `rgba`, an HTML hexadecimal color string. `rgba` is not case-sensitive, and may be prefixed by a hash sign (`#`).

`rgba` must be a valid three-digit or six-digit hexadecimal color string, and may contain an alpha channel value. If `rgba` does not contain an alpha channel value, an alpha channel value of 1.0 is applied. If `rgba` is invalid, returns an empty color.

```gdscript
var blue = Color.html("#0000ff") # blue is Color(0.0, 0.0, 1.0, 1.0)
var green = Color.html("#0F0")   # green is Color(0.0, 1.0, 0.0, 1.0)
var col = Color.html("663399cc") # col is Color(0.4, 0.2, 0.6, 0.8)
```

```csharp
var blue = Color.FromHtml("#0000ff"); // blue is Color(0.0, 0.0, 1.0, 1.0)
var green = Color.FromHtml("#0F0");   // green is Color(0.0, 1.0, 0.0, 1.0)
var col = Color.FromHtml("663399cc"); // col is Color(0.4, 0.2, 0.6, 0.8)
```

----

[bool](class_bool.md) **html_is_valid**(color\: [String](class_string.md)) |static| [🔗](class_color.md)

Returns `true` if `color` is a valid HTML hexadecimal color string. The string must be a hexadecimal value (case-insensitive) of either 3, 4, 6 or 8 digits, and may be prefixed by a hash sign (`#`). This method is identical to [String.is_valid_html_color()](class_string.md).

```gdscript
Color.html_is_valid("#55aaFF")   # Returns true
Color.html_is_valid("#55AAFF20") # Returns true
Color.html_is_valid("55AAFF")    # Returns true
Color.html_is_valid("#F2C")      # Returns true

Color.html_is_valid("#AABBC")    # Returns false
Color.html_is_valid("#55aaFF5")  # Returns false
```

```csharp
Color.HtmlIsValid("#55AAFF");   // Returns true
Color.HtmlIsValid("#55AAFF20"); // Returns true
Color.HtmlIsValid("55AAFF");    // Returns true
Color.HtmlIsValid("#F2C");      // Returns true

Color.HtmlIsValid("#AABBC");    // Returns false
Color.HtmlIsValid("#55aaFF5");  // Returns false
```

----

[Color](class_color.md) **inverted**() |const| [🔗](class_color.md)

Returns the color with its [r](class_color.md), [g](class_color.md), and [b](class_color.md) components inverted (`(1 - r, 1 - g, 1 - b, a)`).

```gdscript
var black = Color.WHITE.inverted()
var color = Color(0.3, 0.4, 0.9)
var inverted_color = color.inverted() # Equivalent to `Color(0.7, 0.6, 0.1)`
```

```csharp
var black = Colors.White.Inverted();
var color = new Color(0.3f, 0.4f, 0.9f);
Color invertedColor = color.Inverted(); // Equivalent to `new Color(0.7f, 0.6f, 0.1f)`
```

----

[bool](class_bool.md) **is_equal_approx**(to\: [Color](class_color.md)) |const| [🔗](class_color.md)

Returns `true` if this color and `to` are approximately equal, by running [@GlobalScope.is_equal_approx()](class_@globalscope.md) on each component.

----

[Color](class_color.md) **lerp**(to\: [Color](class_color.md), weight\: [float](class_float.md)) |const| [🔗](class_color.md)

Returns the linear interpolation between this color's components and `to`'s components. The interpolation factor `weight` should be between 0.0 and 1.0 (inclusive). See also [@GlobalScope.lerp()](class_@globalscope.md).

```gdscript
var red = Color(1.0, 0.0, 0.0)
var aqua = Color(0.0, 1.0, 0.8)

red.lerp(aqua, 0.2) # Returns Color(0.8, 0.2, 0.16)
red.lerp(aqua, 0.5) # Returns Color(0.5, 0.5, 0.4)
red.lerp(aqua, 1.0) # Returns Color(0.0, 1.0, 0.8)
```

```csharp
var red = new Color(1.0f, 0.0f, 0.0f);
var aqua = new Color(0.0f, 1.0f, 0.8f);

red.Lerp(aqua, 0.2f); // Returns Color(0.8f, 0.2f, 0.16f)
red.Lerp(aqua, 0.5f); // Returns Color(0.5f, 0.5f, 0.4f)
red.Lerp(aqua, 1.0f); // Returns Color(0.0f, 1.0f, 0.8f)
```

----

[Color](class_color.md) **lightened**(amount\: [float](class_float.md)) |const| [🔗](class_color.md)

Returns a new color resulting from making this color lighter by the specified `amount`, which should be a ratio from 0.0 to 1.0. See also [darkened()](class_color.md).

```gdscript
var green = Color(0.0, 1.0, 0.0)
var light_green = green.lightened(0.2) # 20% lighter than regular green
```

```csharp
var green = new Color(0.0f, 1.0f, 0.0f);
Color lightGreen = green.Lightened(0.2f); // 20% lighter than regular green
```

----

[Color](class_color.md) **linear_to_srgb**() |const| [🔗](class_color.md)

Returns a copy of the color that is encoded using the [nonlinear sRGB transfer function](https://en.wikipedia.org/wiki/SRGB). This method requires the original color to use linear encoding. See also [srgb_to_linear()](class_color.md) which performs the opposite operation.

**Note:** The color's alpha channel ([a](class_color.md)) is not affected. The alpha channel is always stored with linear encoding, regardless of the color space of the other color channels.

----

[Color](class_color.md) **srgb_to_linear**() |const| [🔗](class_color.md)

Returns a copy of the color that uses linear encoding. This method requires the original color to be encoded using the [nonlinear sRGB transfer function](https://en.wikipedia.org/wiki/SRGB). See also [linear_to_srgb()](class_color.md) which performs the opposite operation.

**Note:** The color's alpha channel ([a](class_color.md)) is not affected. The alpha channel is always stored with linear encoding, regardless of the color space of the other color channels.

----

[int](class_int.md) **to_abgr32**() |const| [🔗](class_color.md)

Returns the color converted to a 32-bit integer in ABGR format (each component is 8 bits). ABGR is the reversed version of the default RGBA format.

```gdscript
var color = Color(1, 0.5, 0.2)
print(color.to_abgr32()) # Prints 4281565439
```

```csharp
var color = new Color(1.0f, 0.5f, 0.2f);
GD.Print(color.ToAbgr32()); // Prints 4281565439
```

----

[int](class_int.md) **to_abgr64**() |const| [🔗](class_color.md)

Returns the color converted to a 64-bit integer in ABGR format (each component is 16 bits). ABGR is the reversed version of the default RGBA format.

```gdscript
var color = Color(1, 0.5, 0.2)
print(color.to_abgr64()) # Prints -225178692812801
```

```csharp
var color = new Color(1.0f, 0.5f, 0.2f);
GD.Print(color.ToAbgr64()); // Prints -225178692812801
```

----

[int](class_int.md) **to_argb32**() |const| [🔗](class_color.md)

Returns the color converted to a 32-bit integer in ARGB format (each component is 8 bits). ARGB is more compatible with DirectX.

```gdscript
var color = Color(1, 0.5, 0.2)
print(color.to_argb32()) # Prints 4294934323
```

```csharp
var color = new Color(1.0f, 0.5f, 0.2f);
GD.Print(color.ToArgb32()); // Prints 4294934323
```

----

[int](class_int.md) **to_argb64**() |const| [🔗](class_color.md)

Returns the color converted to a 64-bit integer in ARGB format (each component is 16 bits). ARGB is more compatible with DirectX.

```gdscript
var color = Color(1, 0.5, 0.2)
print(color.to_argb64()) # Prints -2147470541
```

```csharp
var color = new Color(1.0f, 0.5f, 0.2f);
GD.Print(color.ToArgb64()); // Prints -2147470541
```

----

[String](class_string.md) **to_html**(with_alpha\: [bool](class_bool.md) = true) |const| [🔗](class_color.md)

Returns the color converted to an HTML hexadecimal color [String](class_string.md) in RGBA format, without the hash (`#`) prefix.

Setting `with_alpha` to `false`, excludes alpha from the hexadecimal string, using RGB format instead of RGBA format.

```gdscript
var white = Color(1, 1, 1, 0.5)
var with_alpha = white.to_html() # Returns "ffffff7f"
var without_alpha = white.to_html(false) # Returns "ffffff"
```

```csharp
var white = new Color(1, 1, 1, 0.5f);
string withAlpha = white.ToHtml(); // Returns "ffffff7f"
string withoutAlpha = white.ToHtml(false); // Returns "ffffff"
```

----

[int](class_int.md) **to_rgba32**() |const| [🔗](class_color.md)

Returns the color converted to a 32-bit integer in RGBA format (each component is 8 bits). RGBA is Godot's default format. This method is the inverse of [hex()](class_color.md).

```gdscript
var color = Color(1, 0.5, 0.2)
print(color.to_rgba32()) # Prints 4286526463
```

```csharp
var color = new Color(1, 0.5f, 0.2f);
GD.Print(color.ToRgba32()); // Prints 4286526463
```

----

[int](class_int.md) **to_rgba64**() |const| [🔗](class_color.md)

Returns the color converted to a 64-bit integer in RGBA format (each component is 16 bits). RGBA is Godot's default format. This method is the inverse of [hex64()](class_color.md).

```gdscript
var color = Color(1, 0.5, 0.2)
print(color.to_rgba64()) # Prints -140736629309441
```

```csharp
var color = new Color(1, 0.5f, 0.2f);
GD.Print(color.ToRgba64()); // Prints -140736629309441
```

----

## Operator Descriptions

[bool](class_bool.md) **operator !=**(right\: [Color](class_color.md)) [🔗](class_color.md)

Returns `true` if the colors are not exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_color.md) instead, which is more reliable.

----

[Color](class_color.md) **operator ***(right\: [Color](class_color.md)) [🔗](class_color.md)

Multiplies each component of the **Color** by the components of the given **Color**.

----

[Color](class_color.md) **operator ***(right\: [float](class_float.md)) [🔗](class_color.md)

Multiplies each component of the **Color** by the given [float](class_float.md).

----

[Color](class_color.md) **operator ***(right\: [int](class_int.md)) [🔗](class_color.md)

Multiplies each component of the **Color** by the given [int](class_int.md).

----

[Color](class_color.md) **operator +**(right\: [Color](class_color.md)) [🔗](class_color.md)

Adds each component of the **Color** with the components of the given **Color**.

----

[Color](class_color.md) **operator -**(right\: [Color](class_color.md)) [🔗](class_color.md)

Subtracts each component of the **Color** by the components of the given **Color**.

----

[Color](class_color.md) **operator /**(right\: [Color](class_color.md)) [🔗](class_color.md)

Divides each component of the **Color** by the components of the given **Color**.

----

[Color](class_color.md) **operator /**(right\: [float](class_float.md)) [🔗](class_color.md)

Divides each component of the **Color** by the given [float](class_float.md).

----

[Color](class_color.md) **operator /**(right\: [int](class_int.md)) [🔗](class_color.md)

Divides each component of the **Color** by the given [int](class_int.md).

----

[bool](class_bool.md) **operator ==**(right\: [Color](class_color.md)) [🔗](class_color.md)

Returns `true` if the colors are exactly equal.

**Note:** Due to floating-point precision errors, consider using [is_equal_approx()](class_color.md) instead, which is more reliable.

----

[float](class_float.md) **operator []**(index\: [int](class_int.md)) [🔗](class_color.md)

Access color components using their index. `[0]` is equivalent to [r](class_color.md), `[1]` is equivalent to [g](class_color.md), `[2]` is equivalent to [b](class_color.md), and `[3]` is equivalent to [a](class_color.md).

----

[Color](class_color.md) **operator unary+**() [🔗](class_color.md)

Returns the same value as if the `+` was not there. Unary `+` does nothing, but sometimes it can make your code more readable.

----

[Color](class_color.md) **operator unary-**() [🔗](class_color.md)

Inverts the given color. This is equivalent to `Color.WHITE - c` or `Color(1 - c.r, 1 - c.g, 1 - c.b, 1 - c.a)`. Unlike with [inverted()](class_color.md), the [a](class_color.md) component is inverted, too.
