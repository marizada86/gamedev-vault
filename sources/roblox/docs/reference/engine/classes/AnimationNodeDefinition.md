---
title: "AnimationNodeDefinition"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationNodeDefinition.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationNodeDefinition.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationNodeDefinition
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 1ed87b91e758cb4896e0ead7273a8161ecd1b5314c28277e62116148c789d5ab
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationNodeDefinition

A single node within an animation graph that outputs an animation pose,
connected to other nodes through named input pins.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Code samples:** AnimationNodeDefinition-ConnectInputs

## Description

Represents one node in an animation graph, the node-based system that combines
animation clips and poses at runtime. Its
[`NodeType`](AnimationNodeDefinition.md) determines how the node
processes animation, such as playing a clip, blending or overlaying two
inputs, masking, or adjusting playback speed, while its
[`NodeId`](AnimationNodeDefinition.md) uniquely identifies it within
the graph. Nodes connect to one another through named input pins; changing a
node's type resets its input pins to the default set for that type. For a node
that outputs one or more values instead of a pose, see
[`Class.AnimationValueNodeDefinition`](AnimationValueNodeDefinition.md).

###### Connecting nodes

To connect the pose of another [`Class.AnimationNodeDefinition`](AnimationNodeDefinition.md) to an input of
this node, parent an [`Class.ObjectValue`](ObjectValue.md) to this node, set its
[`Value`](ObjectValue.md) to the source node, and name it after the
input pin. Every pose connection's pin name must also appear in this node's
ordered input pin list. Wires from value nodes don't use input pins; see
[`Class.AnimationValueOutputDefinition`](AnimationValueOutputDefinition.md).

- Node types with fixed inputs, such as [`Enum.AnimationNodeType.AddNode`](../enums/AnimationNodeType.md),
  [`Enum.AnimationNodeType.SubtractNode`](../enums/AnimationNodeType.md), and
  [`Enum.AnimationNodeType.GraphOutput`](../enums/AnimationNodeType.md), already have their pins in the list.
  Name the [`Class.ObjectValue`](ObjectValue.md) after one of them, for example `Base` or
  `Pose`.
- Node types with a variable number of inputs, such as
  [`Enum.AnimationNodeType.Blend1DNode`](../enums/AnimationNodeType.md), [`Enum.AnimationNodeType.Blend2DNode`](../enums/AnimationNodeType.md),
  [`Enum.AnimationNodeType.SelectNode`](../enums/AnimationNodeType.md), and
  [`Enum.AnimationNodeType.SequenceNode`](../enums/AnimationNodeType.md), start with an empty list. Call
  [`AddInputPin()`](AnimationNodeDefinition.md) for each
  connection, or
  [`SetOrderedInputPinNames()`](AnimationNodeDefinition.md)
  for all of them at once.

Set [`NodeType`](AnimationNodeDefinition.md) before adding pins,
since changing it resets the list. Give each node a
[`NodeId`](AnimationNodeDefinition.md) that is unique within the graph,
such as one from [`Class.HttpService:GenerateGUID()`](HttpService.md); a node without one logs a
warning when the graph is built.

A connection whose pin is missing from the list never plays on nodes that look
up their inputs by name, such as [`Enum.AnimationNodeType.AddNode`](../enums/AnimationNodeType.md) and
[`Enum.AnimationNodeType.SubtractNode`](../enums/AnimationNodeType.md). Other nodes still play it, but evaluate
it after all listed inputs, and Studio's animation graph editor doesn't
display it as an input of the node.

Node properties, such as a clip's `AnimationId`, are attributes on the node.
Properties of a single input, such as the `Position` of a
[`Enum.AnimationNodeType.Blend1DNode`](../enums/AnimationNodeType.md) input, are attributes on that input's
[`Class.ObjectValue`](ObjectValue.md).

## Properties

### AnimationNodeDefinition.NodeId

A string that uniquely identifies this node within its animation graph.

A unique identifier used to reference this node among the other nodes in
its graph. Defaults to an empty string.

- **Type:** `string`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

### AnimationNodeDefinition.NodeType

The kind of node this definition represents within its animation graph.

Determines how the node processes animation within the graph, for example
a clip source, an additive or overlay blend, a mask, or a speed adjustment
(see [`Enum.AnimationNodeType`](../enums/AnimationNodeType.md)). Defaults to
[`InvalidNode`](../enums/AnimationNodeType.md). Changing this value resets the
node's input pins to the default set defined for the new type.

- **Type:** `AnimationNodeType`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Animation
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation

## Methods

### AnimationNodeDefinition:AddInputPin

Appends a named input pin to the end of the ordered input pin list.

Appends a named input pin to the end of the ordered input pin list. Call
this for each [`Class.ObjectValue`](ObjectValue.md) connection you add to a node with a
variable number of inputs, such as [`Enum.AnimationNodeType.Blend2DNode`](../enums/AnimationNodeType.md).
Without a matching pin, the connection still plays but isn't displayed as
an input in Studio's animation graph editor. The order in which pins are
added is significant for nodes such as
[`Enum.AnimationNodeType.SequenceNode`](../enums/AnimationNodeType.md),
[`Enum.AnimationNodeType.RandomSequenceNode`](../enums/AnimationNodeType.md), and
[`Enum.AnimationNodeType.PrioritySelectNode`](../enums/AnimationNodeType.md).

- **Code samples:** AnimationNodeDefinition-ConnectInputs
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `pin` (`string`) — Name of the input pin to append. Should match the [`Name`](Instance.md) of the corresponding [`Class.ObjectValue`](ObjectValue.md) wiring child.

**Returns**

- `()`

### AnimationNodeDefinition:GetOrderedInputPinNames

Returns the current ordered list of input pin names.

Returns the current ordered list of input pin names.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `Array` — The ordered list of input pin names.

### AnimationNodeDefinition:RemoveInputPin

Removes the first input pin matching the given name from the ordered pin
list.

Removes the first input pin matching the given name from the ordered pin
list.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `pin` (`string`) — Name of the input pin to remove. Only the first pin matching this name is removed.

**Returns**

- `()`

### AnimationNodeDefinition:SetOrderedInputPinNames

Bulk-replaces the entire ordered input pin list.

Bulk-replaces the entire ordered input pin list. Use this to reorder pins
or apply batch updates in a single call, such as registering the pins of a
node whose [`Class.ObjectValue`](ObjectValue.md) connections were added without
[`AddInputPin()`](AnimationNodeDefinition.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `pins` (`Array`) — The new ordered list of input pin names, replacing the existing list. Each name should match the [`Name`](Instance.md) of a [`Class.ObjectValue`](ObjectValue.md) wiring child.

**Returns**

- `()`

## Events

### AnimationNodeDefinition.InputPinsChanged

Fires whenever the ordered input pin list is modified.

Fires whenever the ordered input pin list is modified.

- **security:** None
- **capabilities:** Animation
