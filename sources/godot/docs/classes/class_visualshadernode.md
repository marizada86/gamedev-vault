---
title: "VisualShaderNode"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_visualshadernode.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_visualshadernode.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_visualshadernode.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: e0919ab52a5ff410e4726d315bf00ae3534ee6933a0819d3e54d9e4636f00143
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# VisualShaderNode

**Inherits:** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

**Inherited By:** [VisualShaderNodeBillboard](class_visualshadernodebillboard.md), [VisualShaderNodeClamp](class_visualshadernodeclamp.md), [VisualShaderNodeColorFunc](class_visualshadernodecolorfunc.md), [VisualShaderNodeColorOp](class_visualshadernodecolorop.md), [VisualShaderNodeCompare](class_visualshadernodecompare.md), [VisualShaderNodeConstant](class_visualshadernodeconstant.md), [VisualShaderNodeCubemap](class_visualshadernodecubemap.md), [VisualShaderNodeCustom](class_visualshadernodecustom.md), [VisualShaderNodeDerivativeFunc](class_visualshadernodederivativefunc.md), [VisualShaderNodeDeterminant](class_visualshadernodedeterminant.md), [VisualShaderNodeDistanceFade](class_visualshadernodedistancefade.md), [VisualShaderNodeDotProduct](class_visualshadernodedotproduct.md), [VisualShaderNodeFloatFunc](class_visualshadernodefloatfunc.md), [VisualShaderNodeFloatOp](class_visualshadernodefloatop.md), [VisualShaderNodeFresnel](class_visualshadernodefresnel.md), [VisualShaderNodeGroup](class_visualshadernodegroup.md), [VisualShaderNodeGroupInput](class_visualshadernodegroupinput.md), [VisualShaderNodeGroupOutput](class_visualshadernodegroupoutput.md), [VisualShaderNodeIf](class_visualshadernodeif.md), [VisualShaderNodeInput](class_visualshadernodeinput.md), [VisualShaderNodeIntFunc](class_visualshadernodeintfunc.md), [VisualShaderNodeIntOp](class_visualshadernodeintop.md), [VisualShaderNodeIs](class_visualshadernodeis.md), [VisualShaderNodeLinearSceneDepth](class_visualshadernodelinearscenedepth.md), [VisualShaderNodeMix](class_visualshadernodemix.md), [VisualShaderNodeMultiplyAdd](class_visualshadernodemultiplyadd.md), [VisualShaderNodeOuterProduct](class_visualshadernodeouterproduct.md), [VisualShaderNodeOutput](class_visualshadernodeoutput.md), [VisualShaderNodeParameter](class_visualshadernodeparameter.md), [VisualShaderNodeParameterRef](class_visualshadernodeparameterref.md), [VisualShaderNodeParticleAccelerator](class_visualshadernodeparticleaccelerator.md), [VisualShaderNodeParticleConeVelocity](class_visualshadernodeparticleconevelocity.md), [VisualShaderNodeParticleEmit](class_visualshadernodeparticleemit.md), [VisualShaderNodeParticleEmitter](class_visualshadernodeparticleemitter.md), [VisualShaderNodeParticleMultiplyByAxisAngle](class_visualshadernodeparticlemultiplybyaxisangle.md), [VisualShaderNodeParticleRandomness](class_visualshadernodeparticlerandomness.md), [VisualShaderNodeProximityFade](class_visualshadernodeproximityfade.md), [VisualShaderNodeRandomRange](class_visualshadernoderandomrange.md), [VisualShaderNodeRemap](class_visualshadernoderemap.md), [VisualShaderNodeReroute](class_visualshadernodereroute.md), [VisualShaderNodeResizableBase](class_visualshadernoderesizablebase.md), [VisualShaderNodeRotationByAxis](class_visualshadernoderotationbyaxis.md), [VisualShaderNodeSample3D](class_visualshadernodesample3d.md), [VisualShaderNodeScreenNormalWorldSpace](class_visualshadernodescreennormalworldspace.md), [VisualShaderNodeScreenUVToSDF](class_visualshadernodescreenuvtosdf.md), [VisualShaderNodeSDFRaymarch](class_visualshadernodesdfraymarch.md), [VisualShaderNodeSDFToScreenUV](class_visualshadernodesdftoscreenuv.md), [VisualShaderNodeSmoothStep](class_visualshadernodesmoothstep.md), [VisualShaderNodeStep](class_visualshadernodestep.md), [VisualShaderNodeSwitch](class_visualshadernodeswitch.md), [VisualShaderNodeTexture](class_visualshadernodetexture.md), [VisualShaderNodeTextureSDF](class_visualshadernodetexturesdf.md), [VisualShaderNodeTextureSDFNormal](class_visualshadernodetexturesdfnormal.md), [VisualShaderNodeTransformCompose](class_visualshadernodetransformcompose.md), [VisualShaderNodeTransformDecompose](class_visualshadernodetransformdecompose.md), [VisualShaderNodeTransformFunc](class_visualshadernodetransformfunc.md), [VisualShaderNodeTransformOp](class_visualshadernodetransformop.md), [VisualShaderNodeTransformVecMult](class_visualshadernodetransformvecmult.md), [VisualShaderNodeUIntFunc](class_visualshadernodeuintfunc.md), [VisualShaderNodeUIntOp](class_visualshadernodeuintop.md), [VisualShaderNodeUVFunc](class_visualshadernodeuvfunc.md), [VisualShaderNodeUVPolarCoord](class_visualshadernodeuvpolarcoord.md), [VisualShaderNodeVarying](class_visualshadernodevarying.md), [VisualShaderNodeVectorBase](class_visualshadernodevectorbase.md), [VisualShaderNodeWorldPositionFromDepth](class_visualshadernodeworldpositionfromdepth.md)

Base class for [VisualShader](class_visualshader.md) nodes. Not related to scene nodes.

## Description

A visual shader graph consists of various nodes. Each node in a graph is an individual resource, represented as a rectangular box containing a title and several related properties. Each node can also be connected to other nodes through their connection ports in order to control the shader's flow.

## Tutorials

- [Using VisualShaders](../tutorials/shaders/visual_shaders.md)

## Properties

| [int](class_int.md) | [linked_parent_graph_frame](class_visualshadernode.md) | `-1` |
| --- | --- | --- |
| [int](class_int.md) | [output_port_for_preview](class_visualshadernode.md) | `-1` |

## Methods

| \|void\| | [clear_default_input_values](class_visualshadernode.md)() |
| --- | --- |
| [int](class_int.md) | [get_default_input_port](class_visualshadernode.md)(type\: [PortType](class_visualshadernode.md)) \|const\| |
| [Array](class_array.md) | [get_default_input_values](class_visualshadernode.md)() \|const\| |
| [Variant](class_variant.md) | [get_input_port_default_value](class_visualshadernode.md)(port\: [int](class_int.md)) \|const\| |
| \|void\| | [remove_input_port_default_value](class_visualshadernode.md)(port\: [int](class_int.md)) |
| \|void\| | [set_default_input_values](class_visualshadernode.md)(values\: [Array](class_array.md)) |
| \|void\| | [set_input_port_default_value](class_visualshadernode.md)(port\: [int](class_int.md), value\: [Variant](class_variant.md), prev_value\: [Variant](class_variant.md) = null) |

----

## Enumerations

enum **PortType**: [🔗](class_visualshadernode.md)

[PortType](class_visualshadernode.md) **PORT_TYPE_SCALAR** = `0`

Floating-point scalar. Translated to `float` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_SCALAR_INT** = `1`

Integer scalar. Translated to `int` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_SCALAR_UINT** = `2`

Unsigned integer scalar. Translated to `uint` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_VECTOR_2D** = `3`

2D vector of floating-point values. Translated to `vec2` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_VECTOR_3D** = `4`

3D vector of floating-point values. Translated to `vec3` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_VECTOR_4D** = `5`

4D vector of floating-point values. Translated to `vec4` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_BOOLEAN** = `6`

Boolean type. Translated to `bool` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_TRANSFORM** = `7`

Transform type. Translated to `mat4` type in shader code.

[PortType](class_visualshadernode.md) **PORT_TYPE_SAMPLER** = `8`

Sampler type. Translated to reference of sampler uniform in shader code. Can only be used for input ports in non-uniform nodes.

[PortType](class_visualshadernode.md) **PORT_TYPE_MAX** = `9`

Represents the size of the [PortType](class_visualshadernode.md) enum.

----

## Property Descriptions

[int](class_int.md) **linked_parent_graph_frame** = `-1` [🔗](class_visualshadernode.md)

- |void| **set_frame**(value\: [int](class_int.md))
- [int](class_int.md) **get_frame**()

Represents the index of the frame this node is linked to. If set to `-1` the node is not linked to any frame.

----

[int](class_int.md) **output_port_for_preview** = `-1` [🔗](class_visualshadernode.md)

- |void| **set_output_port_for_preview**(value\: [int](class_int.md))
- [int](class_int.md) **get_output_port_for_preview**()

Sets the output port index which will be showed for preview. If set to `-1` no port will be open for preview.

----

## Method Descriptions

|void| **clear_default_input_values**() [🔗](class_visualshadernode.md)

Clears the default input ports value.

----

[int](class_int.md) **get_default_input_port**(type\: [PortType](class_visualshadernode.md)) |const| [🔗](class_visualshadernode.md)

Returns the input port which should be connected by default when this node is created as a result of dragging a connection from an existing node to the empty space on the graph.

----

[Array](class_array.md) **get_default_input_values**() |const| [🔗](class_visualshadernode.md)

Returns an [Array](class_array.md) containing default values for all of the input ports of the node in the form `[index0, value0, index1, value1, ...]`.

----

[Variant](class_variant.md) **get_input_port_default_value**(port\: [int](class_int.md)) |const| [🔗](class_visualshadernode.md)

Returns the default value of the input `port`.

----

|void| **remove_input_port_default_value**(port\: [int](class_int.md)) [🔗](class_visualshadernode.md)

Removes the default value of the input `port`.

----

|void| **set_default_input_values**(values\: [Array](class_array.md)) [🔗](class_visualshadernode.md)

Sets the default input ports values using an [Array](class_array.md) of the form `[index0, value0, index1, value1, ...]`. For example: `[0, Vector3(0, 0, 0), 1, Vector3(0, 0, 0)]`.

----

|void| **set_input_port_default_value**(port\: [int](class_int.md), value\: [Variant](class_variant.md), prev_value\: [Variant](class_variant.md) = null) [🔗](class_visualshadernode.md)

Sets the default `value` for the selected input `port`.
