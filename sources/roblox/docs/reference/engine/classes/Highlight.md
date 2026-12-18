---
title: "Highlight"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/Highlight.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/Highlight.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/Highlight
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: f97a847a1b1b7fd00eb04efe486dd4a44b2649ab512862fa98f186c29a63461c
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# Highlight

A visual effect which you can use to call attention to a specific object
within an experience.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance

## Description

The [`Class.Highlight`](Highlight.md) instance is a visual effect which you can use to call
attention to a specific object within an experience. Every highlight effect
has a silhouette **outline** that surrounds the object and a solid overlay
**interior** that displays over the object. You can customize both of these
components independently to modify the highlight's visual appearance.

<table size="small">
  <tbody>
    <tr>
      <td width="30%">
        <figure>
        *[image not included]*
        <figcaption>Base object</figcaption>
        </figure>
      </td>
      <td width="30%">
        <figure>
        *[image not included]*
        <figcaption>White outline, 50% red interior</figcaption>
        </figure>
      </td>
      <td width="30%">
        <figure>
        *[image not included]*
        <figcaption>Yellow outline, black interior</figcaption>
        </figure>
      </td>
    </tr>
  </tbody>
</table>

Useful applications of the highlight effect include:

- Providing visual feedback that an object is important and/or interactable.
- Making distant objects visible through objects that are closer to the user.
- Indicating the current position and status of other characters.

###### Limitations

As a performance limit, Studio only displays 255 simultaneous
[`Class.Highlight`](Highlight.md) instances on the client at a time. If you exceed this limit,
the additional instances are silently ignored. Note that while a
[`Class.Highlight`](Highlight.md) with [`Enabled`](Highlight.md) set to `false`
doesn't display, it still takes one of the 255 available slots, so if you plan
to permanently disable a [`Class.Highlight`](Highlight.md) instance, it's best to delete it
rather than disable it.

## Properties

### Highlight.Adornee

The [`Class.Instance`](Instance.md) that the [`Class.Highlight`](Highlight.md) is applied to.

The [`Class.Instance`](Instance.md) for which to apply the [`Class.Highlight`](Highlight.md), used to
apply the effect to an [`Class.Instance`](Instance.md) outside of a child/parent
relationship.

- **Type:** `Instance`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Highlight.DepthMode

Controls how the [`Class.Highlight`](Highlight.md) effect displays with respect to other
objects in the world.

Controls how the [`Class.Highlight`](Highlight.md) effect displays with respect to other
objects in the world. You can set this property to one of the following
options:

- [`AlwaysOnTop`](../enums/HighlightDepthMode.md) — Allows the highlight
  to display regardless if there are objects between the camera and the
  highlighted object. This means the viewer is always able to see the
  highlight regardless of what is between the highlighted object and the
  camera.

- [`Occluded`](../enums/HighlightDepthMode.md) — Hides the highlight if
  there are objects between the camera and the highlighted object. This
  means the viewer is only able to see the object if there are no
  obstructing objects between the highlighted object and the camera's
  view.

<table size="small">
<tbody>
  <tr>
    <td width="50%">
      <figure>
      *[image not included]*
      <figcaption>DepthMode = AlwaysOnTop</figcaption>
      </figure>
    </td>
    <td width="50%">
      <figure>
      *[image not included]*
      <figcaption>DepthMode = Occluded</figcaption>
      </figure>
    </td>
  </tr>
</tbody>
</table>

- **Type:** `HighlightDepthMode`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Highlight.Enabled

Sets whether or not the highlight is enabled.

Sets whether or not the highlight is enabled. This does not impact
performance, but disabled [`Class.Highlight`](Highlight.md) instances will still take one
of the 255 available slots. If you plan to permanently disable a
[`Class.Highlight`](Highlight.md) instance, it's best to delete it rather than disable it.

- **Type:** `boolean`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Highlight.FillColor

Sets the [`Datatype.Color3`](../datatypes/Color3.md) value of the highlight's interior.

Sets the [`Datatype.Color3`](../datatypes/Color3.md) value of the highlight's interior.

<table size="small">
<tbody>
  <tr>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>FillColor = [255, 100, 50]</figcaption>
      </figure>
    </td>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>FillColor = [0, 255, 125]</figcaption>
      </figure>
    </td>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>FillColor = [75, 150, 255]</figcaption>
      </figure>
    </td>
  </tr>
</tbody>
</table>

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Highlight.FillTransparency

Sets the transparency of the highlight's interior.

Sets the visibility of the highlight's interior to any value between the
default value of **0** (opaque) and **1** (invisible). You can use this
property to determine how much of the object's existing color you want
viewers to see.

<table size="small">
<tbody>
  <tr>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>FillTransparency = 0</figcaption>
      </figure>
    </td>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>FillTransparency = 0.5</figcaption>
      </figure>
    </td>
    <td width="30%">
      <figure>
       *[image not included]*
      <figcaption>FillTransparency = 1</figcaption>
      </figure>
    </td>
  </tr>
</tbody>
</table>

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Highlight.OutlineColor

Sets the [`Datatype.Color3`](../datatypes/Color3.md) value of the highlight's outline.

Sets the [`Datatype.Color3`](../datatypes/Color3.md) value of the highlight's outline.

<table size="small">
<tbody>
  <tr>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>OutlineColor = [255, 100, 50]</figcaption>
      </figure>
    </td>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>OutlineColor = [0, 255, 125]</figcaption>
      </figure>
    </td>
    <td width="30%">
      <figure>
       *[image not included]*
      <figcaption>OutlineColor = [75, 150, 255]</figcaption>
      </figure>
    </td>
  </tr>
</tbody>
</table>

- **Type:** `Color3`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic

### Highlight.OutlineTransparency

Sets the transparency of the highlight's outline.

Sets the visibility of the highlight's outline to a value between **0**
(opaque) and **1** (transparent).

<table size="small">
<tbody>
  <tr>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>OutlineTransparency = 0</figcaption>
      </figure>
    </td>
    <td width="30%">
      <figure>
      *[image not included]*
      <figcaption>OutlineTransparency = 1</figcaption>
      </figure>
    </td>
    <td width="30%">
    </td>
  </tr>
</tbody>
</table>

- **Type:** `float`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Basic
