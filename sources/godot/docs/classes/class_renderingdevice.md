---
title: "RenderingDevice"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_renderingdevice.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_renderingdevice.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_renderingdevice.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ac18ea35ac070d9fdbe326b383b19e84eaa932fd20ac0a9b700ef94fcb85e81d
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# RenderingDevice

**Inherits:** [Object](class_object.md)

Abstraction for working with modern low-level graphics APIs.

## Description

**RenderingDevice** is an abstraction for working with modern low-level graphics APIs such as Vulkan. Compared to [RenderingServer](class_renderingserver.md) (which works with Godot's own rendering subsystems), **RenderingDevice** is much lower-level and allows working more directly with the underlying graphics APIs. **RenderingDevice** is used in Godot to provide support for several modern low-level graphics APIs while reducing the amount of code duplication required. **RenderingDevice** can also be used in your own projects to perform things that are not exposed by [RenderingServer](class_renderingserver.md) or high-level nodes, such as using compute shaders.

On startup, Godot creates a global **RenderingDevice** which can be retrieved using [RenderingServer.get_rendering_device()](class_renderingserver.md). This global **RenderingDevice** performs drawing to the screen.

**Local RenderingDevices:** Using [RenderingServer.create_local_rendering_device()](class_renderingserver.md), you can create "secondary" rendering devices to perform drawing and GPU compute operations on separate threads.

**Note:** **RenderingDevice** assumes intermediate knowledge of modern graphics APIs such as Vulkan, Direct3D 12, Metal or WebGPU. These graphics APIs are lower-level than OpenGL or Direct3D 11, requiring you to perform what was previously done by the graphics driver itself. If you have difficulty understanding the concepts used in this class, follow the [Vulkan Tutorial](https://vulkan-tutorial.com/) or [Vulkan Guide](https://vkguide.dev/). It's recommended to have existing modern OpenGL or Direct3D 11 knowledge before attempting to learn a low-level graphics API.

**Note:** **RenderingDevice** is not available when running in headless mode or when using the Compatibility rendering method.

## Tutorials

- [Using compute shaders](../tutorials/shaders/compute_shaders.md)

## Methods

| \|void\| | [barrier](class_renderingdevice.md)(from\: \|bitfield\|\[[BarrierMask](class_renderingdevice.md)\] = 32767, to\: \|bitfield\|\[[BarrierMask](class_renderingdevice.md)\] = 32767) |
| --- | --- |
| [Error](class_@globalscope.md) | [blas_build](class_renderingdevice.md)(blas\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [blas_create](class_renderingdevice.md)(geometries\: [Array](class_array.md)\[[RDAccelerationStructureGeometry](class_rdaccelerationstructuregeometry.md)\], flags\: \|bitfield\|\[[AccelerationStructureFlagBits](class_renderingdevice.md)\]) |
| [Error](class_@globalscope.md) | [buffer_clear](class_renderingdevice.md)(buffer\: [RID](class_rid.md), offset\: [int](class_int.md), size_bytes\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [buffer_copy](class_renderingdevice.md)(src_buffer\: [RID](class_rid.md), dst_buffer\: [RID](class_rid.md), src_offset\: [int](class_int.md), dst_offset\: [int](class_int.md), size\: [int](class_int.md)) |
| [PackedByteArray](class_packedbytearray.md) | [buffer_get_data](class_renderingdevice.md)(buffer\: [RID](class_rid.md), offset_bytes\: [int](class_int.md) = 0, size_bytes\: [int](class_int.md) = 0) |
| [Error](class_@globalscope.md) | [buffer_get_data_async](class_renderingdevice.md)(buffer\: [RID](class_rid.md), callback\: [Callable](class_callable.md), offset_bytes\: [int](class_int.md) = 0, size_bytes\: [int](class_int.md) = 0) |
| [int](class_int.md) | [buffer_get_device_address](class_renderingdevice.md)(buffer\: [RID](class_rid.md)) |
| [Error](class_@globalscope.md) | [buffer_update](class_renderingdevice.md)(buffer\: [RID](class_rid.md), offset\: [int](class_int.md), size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) |
| \|void\| | [capture_timestamp](class_renderingdevice.md)(name\: [String](class_string.md)) |
| \|void\| | [compute_list_add_barrier](class_renderingdevice.md)(compute_list\: [int](class_int.md)) |
| [int](class_int.md) | [compute_list_begin](class_renderingdevice.md)() |
| \|void\| | [compute_list_bind_compute_pipeline](class_renderingdevice.md)(compute_list\: [int](class_int.md), compute_pipeline\: [RID](class_rid.md)) |
| \|void\| | [compute_list_bind_uniform_set](class_renderingdevice.md)(compute_list\: [int](class_int.md), uniform_set\: [RID](class_rid.md), set_index\: [int](class_int.md)) |
| \|void\| | [compute_list_dispatch](class_renderingdevice.md)(compute_list\: [int](class_int.md), x_groups\: [int](class_int.md), y_groups\: [int](class_int.md), z_groups\: [int](class_int.md)) |
| \|void\| | [compute_list_dispatch_indirect](class_renderingdevice.md)(compute_list\: [int](class_int.md), buffer\: [RID](class_rid.md), offset\: [int](class_int.md)) |
| \|void\| | [compute_list_end](class_renderingdevice.md)() |
| \|void\| | [compute_list_set_push_constant](class_renderingdevice.md)(compute_list\: [int](class_int.md), buffer\: [PackedByteArray](class_packedbytearray.md), size_bytes\: [int](class_int.md)) |
| [RID](class_rid.md) | [compute_pipeline_create](class_renderingdevice.md)(shader\: [RID](class_rid.md), specialization_constants\: [Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\] = []) |
| [bool](class_bool.md) | [compute_pipeline_is_valid](class_renderingdevice.md)(compute_pipeline\: [RID](class_rid.md)) |
| [RenderingDevice](class_renderingdevice.md) | [create_local_device](class_renderingdevice.md)() |
| \|void\| | [draw_command_begin_label](class_renderingdevice.md)(name\: [String](class_string.md), color\: [Color](class_color.md)) |
| \|void\| | [draw_command_end_label](class_renderingdevice.md)() |
| \|void\| | [draw_command_insert_label](class_renderingdevice.md)(name\: [String](class_string.md), color\: [Color](class_color.md)) |
| [int](class_int.md) | [draw_list_begin](class_renderingdevice.md)(framebuffer\: [RID](class_rid.md), draw_flags\: \|bitfield\|\[[DrawFlags](class_renderingdevice.md)\] = 0, clear_color_values\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray(), clear_depth_value\: [float](class_float.md) = 1.0, clear_stencil_value\: [int](class_int.md) = 0, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), breadcrumb\: [int](class_int.md) = 0) |
| [int](class_int.md) | [draw_list_begin_for_screen](class_renderingdevice.md)(screen\: [int](class_int.md) = 0, clear_color\: [Color](class_color.md) = Color(0, 0, 0, 1)) |
| [PackedInt64Array](class_packedint64array.md) | [draw_list_begin_split](class_renderingdevice.md)(framebuffer\: [RID](class_rid.md), splits\: [int](class_int.md), initial_color_action\: [InitialAction](class_renderingdevice.md), final_color_action\: [FinalAction](class_renderingdevice.md), initial_depth_action\: [InitialAction](class_renderingdevice.md), final_depth_action\: [FinalAction](class_renderingdevice.md), clear_color_values\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray(), clear_depth\: [float](class_float.md) = 1.0, clear_stencil\: [int](class_int.md) = 0, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), storage_textures\: [Array](class_array.md)\[[RID](class_rid.md)\] = []) |
| \|void\| | [draw_list_bind_index_array](class_renderingdevice.md)(draw_list\: [int](class_int.md), index_array\: [RID](class_rid.md)) |
| \|void\| | [draw_list_bind_render_pipeline](class_renderingdevice.md)(draw_list\: [int](class_int.md), render_pipeline\: [RID](class_rid.md)) |
| \|void\| | [draw_list_bind_uniform_set](class_renderingdevice.md)(draw_list\: [int](class_int.md), uniform_set\: [RID](class_rid.md), set_index\: [int](class_int.md)) |
| \|void\| | [draw_list_bind_vertex_array](class_renderingdevice.md)(draw_list\: [int](class_int.md), vertex_array\: [RID](class_rid.md)) |
| \|void\| | [draw_list_bind_vertex_buffers_format](class_renderingdevice.md)(draw_list\: [int](class_int.md), vertex_format\: [int](class_int.md), vertex_count\: [int](class_int.md), vertex_buffers\: [Array](class_array.md)\[[RID](class_rid.md)\], offsets\: [PackedInt64Array](class_packedint64array.md) = PackedInt64Array()) |
| \|void\| | [draw_list_disable_scissor](class_renderingdevice.md)(draw_list\: [int](class_int.md)) |
| \|void\| | [draw_list_draw](class_renderingdevice.md)(draw_list\: [int](class_int.md), use_indices\: [bool](class_bool.md), instances\: [int](class_int.md), procedural_vertex_count\: [int](class_int.md) = 0) |
| \|void\| | [draw_list_draw_indirect](class_renderingdevice.md)(draw_list\: [int](class_int.md), use_indices\: [bool](class_bool.md), buffer\: [RID](class_rid.md), offset\: [int](class_int.md) = 0, draw_count\: [int](class_int.md) = 1, stride\: [int](class_int.md) = 0) |
| \|void\| | [draw_list_enable_scissor](class_renderingdevice.md)(draw_list\: [int](class_int.md), rect\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0)) |
| \|void\| | [draw_list_end](class_renderingdevice.md)() |
| \|void\| | [draw_list_set_blend_constants](class_renderingdevice.md)(draw_list\: [int](class_int.md), color\: [Color](class_color.md)) |
| \|void\| | [draw_list_set_push_constant](class_renderingdevice.md)(draw_list\: [int](class_int.md), buffer\: [PackedByteArray](class_packedbytearray.md), size_bytes\: [int](class_int.md)) |
| [int](class_int.md) | [draw_list_switch_to_next_pass](class_renderingdevice.md)() |
| [PackedInt64Array](class_packedint64array.md) | [draw_list_switch_to_next_pass_split](class_renderingdevice.md)(splits\: [int](class_int.md)) |
| [RID](class_rid.md) | [framebuffer_create](class_renderingdevice.md)(textures\: [Array](class_array.md)\[[RID](class_rid.md)\], validate_with_format\: [int](class_int.md) = -1, view_count\: [int](class_int.md) = 1) |
| [RID](class_rid.md) | [framebuffer_create_empty](class_renderingdevice.md)(size\: [Vector2i](class_vector2i.md), samples\: [TextureSamples](class_renderingdevice.md) = 0, validate_with_format\: [int](class_int.md) = -1) |
| [RID](class_rid.md) | [framebuffer_create_multipass](class_renderingdevice.md)(textures\: [Array](class_array.md)\[[RID](class_rid.md)\], passes\: [Array](class_array.md)\[[RDFramebufferPass](class_rdframebufferpass.md)\], validate_with_format\: [int](class_int.md) = -1, view_count\: [int](class_int.md) = 1) |
| [int](class_int.md) | [framebuffer_format_create](class_renderingdevice.md)(attachments\: [Array](class_array.md)\[[RDAttachmentFormat](class_rdattachmentformat.md)\], view_count\: [int](class_int.md) = 1) |
| [int](class_int.md) | [framebuffer_format_create_empty](class_renderingdevice.md)(samples\: [TextureSamples](class_renderingdevice.md) = 0) |
| [int](class_int.md) | [framebuffer_format_create_multipass](class_renderingdevice.md)(attachments\: [Array](class_array.md)\[[RDAttachmentFormat](class_rdattachmentformat.md)\], passes\: [Array](class_array.md)\[[RDFramebufferPass](class_rdframebufferpass.md)\], view_count\: [int](class_int.md) = 1) |
| [TextureSamples](class_renderingdevice.md) | [framebuffer_format_get_texture_samples](class_renderingdevice.md)(format\: [int](class_int.md), render_pass\: [int](class_int.md) = 0) |
| [int](class_int.md) | [framebuffer_get_format](class_renderingdevice.md)(framebuffer\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [framebuffer_is_valid](class_renderingdevice.md)(framebuffer\: [RID](class_rid.md)) \|const\| |
| \|void\| | [free_rid](class_renderingdevice.md)(rid\: [RID](class_rid.md)) |
| \|void\| | [full_barrier](class_renderingdevice.md)() |
| [int](class_int.md) | [get_captured_timestamp_cpu_time](class_renderingdevice.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_captured_timestamp_gpu_time](class_renderingdevice.md)(index\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_captured_timestamp_name](class_renderingdevice.md)(index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_captured_timestamps_count](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_captured_timestamps_frame](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_device_allocation_count](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_device_allocs_by_object_type](class_renderingdevice.md)(type\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_device_memory_by_object_type](class_renderingdevice.md)(type\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_device_name](class_renderingdevice.md)() \|const\| |
| [String](class_string.md) | [get_device_pipeline_cache_uuid](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_device_total_memory](class_renderingdevice.md)() \|const\| |
| [String](class_string.md) | [get_device_vendor_name](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_driver_allocation_count](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_driver_allocs_by_object_type](class_renderingdevice.md)(type\: [int](class_int.md)) \|const\| |
| [String](class_string.md) | [get_driver_and_device_memory_report](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_driver_memory_by_object_type](class_renderingdevice.md)(type\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_driver_resource](class_renderingdevice.md)(resource\: [DriverResource](class_renderingdevice.md), rid\: [RID](class_rid.md), index\: [int](class_int.md)) |
| [int](class_int.md) | [get_driver_total_memory](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_frame_delay](class_renderingdevice.md)() \|const\| |
| [int](class_int.md) | [get_memory_usage](class_renderingdevice.md)(type\: [MemoryType](class_renderingdevice.md)) \|const\| |
| [String](class_string.md) | [get_perf_report](class_renderingdevice.md)() \|const\| |
| [String](class_string.md) | [get_tracked_object_name](class_renderingdevice.md)(type_index\: [int](class_int.md)) \|const\| |
| [int](class_int.md) | [get_tracked_object_type_count](class_renderingdevice.md)() \|const\| |
| [bool](class_bool.md) | [has_feature](class_renderingdevice.md)(feature\: [Features](class_renderingdevice.md)) \|const\| |
| [RID](class_rid.md) | [hit_sbt_create](class_renderingdevice.md)(raytracing_pipeline\: [RID](class_rid.md), initial_hit_group_capacity\: [int](class_int.md)) |
| [int](class_int.md) | [hit_sbt_range_alloc](class_renderingdevice.md)(hit_sbt\: [RID](class_rid.md), hit_group_count\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [hit_sbt_range_free](class_renderingdevice.md)(hit_sbt\: [RID](class_rid.md), range\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [hit_sbt_range_update](class_renderingdevice.md)(hit_sbt\: [RID](class_rid.md), range\: [int](class_int.md), offset\: [int](class_int.md), hit_group_indices\: [PackedInt32Array](class_packedint32array.md)) |
| [Error](class_@globalscope.md) | [hit_sbt_set_pipeline](class_renderingdevice.md)(hit_sbt\: [RID](class_rid.md), raytracing_pipeline\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [index_array_create](class_renderingdevice.md)(index_buffer\: [RID](class_rid.md), index_offset\: [int](class_int.md), index_count\: [int](class_int.md)) |
| [RID](class_rid.md) | [index_buffer_create](class_renderingdevice.md)(size_indices\: [int](class_int.md), format\: [IndexBufferFormat](class_renderingdevice.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), use_restart_indices\: [bool](class_bool.md) = false, creation_bits\: \|bitfield\|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) |
| [int](class_int.md) | [limit_get](class_renderingdevice.md)(limit\: [Limit](class_renderingdevice.md)) \|const\| |
| [int](class_int.md) | [raytracing_list_begin](class_renderingdevice.md)() |
| \|void\| | [raytracing_list_bind_raytracing_pipeline](class_renderingdevice.md)(raytracing_list\: [int](class_int.md), raytracing_pipeline\: [RID](class_rid.md)) |
| \|void\| | [raytracing_list_bind_uniform_set](class_renderingdevice.md)(raytracing_list\: [int](class_int.md), uniform_set\: [RID](class_rid.md), set_index\: [int](class_int.md)) |
| \|void\| | [raytracing_list_end](class_renderingdevice.md)() |
| \|void\| | [raytracing_list_set_push_constant](class_renderingdevice.md)(raytracing_list\: [int](class_int.md), buffer\: [PackedByteArray](class_packedbytearray.md), size_bytes\: [int](class_int.md)) |
| \|void\| | [raytracing_list_trace_rays](class_renderingdevice.md)(raytracing_list\: [int](class_int.md), raygen_shader_index\: [int](class_int.md), hit_sbt\: [RID](class_rid.md), width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md)) |
| [RID](class_rid.md) | [raytracing_pipeline_create](class_renderingdevice.md)(raygen_shaders\: [Array](class_array.md)\[[RDPipelineShader](class_rdpipelineshader.md)\], miss_shaders\: [Array](class_array.md)\[[RDPipelineShader](class_rdpipelineshader.md)\], hit_groups\: [Array](class_array.md)\[[RDHitGroup](class_rdhitgroup.md)\], max_trace_recursion_depth\: [int](class_int.md)) |
| [bool](class_bool.md) | [raytracing_pipeline_is_valid](class_renderingdevice.md)(raytracing_pipeline\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [render_pipeline_create](class_renderingdevice.md)(shader\: [RID](class_rid.md), framebuffer_format\: [int](class_int.md), vertex_format\: [int](class_int.md), primitive\: [RenderPrimitive](class_renderingdevice.md), rasterization_state\: [RDPipelineRasterizationState](class_rdpipelinerasterizationstate.md), multisample_state\: [RDPipelineMultisampleState](class_rdpipelinemultisamplestate.md), stencil_state\: [RDPipelineDepthStencilState](class_rdpipelinedepthstencilstate.md), color_blend_state\: [RDPipelineColorBlendState](class_rdpipelinecolorblendstate.md), dynamic_state_flags\: \|bitfield\|\[[PipelineDynamicStateFlags](class_renderingdevice.md)\] = 0, for_render_pass\: [int](class_int.md) = 0, specialization_constants\: [Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\] = []) |
| [bool](class_bool.md) | [render_pipeline_is_valid](class_renderingdevice.md)(render_pipeline\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [sampler_create](class_renderingdevice.md)(state\: [RDSamplerState](class_rdsamplerstate.md)) |
| [bool](class_bool.md) | [sampler_is_format_supported_for_filter](class_renderingdevice.md)(format\: [DataFormat](class_renderingdevice.md), sampler_filter\: [SamplerFilter](class_renderingdevice.md)) \|const\| |
| [int](class_int.md) | [screen_get_framebuffer_format](class_renderingdevice.md)(screen\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [screen_get_height](class_renderingdevice.md)(screen\: [int](class_int.md) = 0) \|const\| |
| [int](class_int.md) | [screen_get_width](class_renderingdevice.md)(screen\: [int](class_int.md) = 0) \|const\| |
| \|void\| | [set_resource_name](class_renderingdevice.md)(id\: [RID](class_rid.md), name\: [String](class_string.md)) |
| [PackedByteArray](class_packedbytearray.md) | [shader_compile_binary_from_spirv](class_renderingdevice.md)(spirv_data\: [RDShaderSPIRV](class_rdshaderspirv.md), name\: [String](class_string.md) = "") |
| [RDShaderSPIRV](class_rdshaderspirv.md) | [shader_compile_spirv_from_source](class_renderingdevice.md)(shader_source\: [RDShaderSource](class_rdshadersource.md), allow_cache\: [bool](class_bool.md) = true) |
| [RID](class_rid.md) | [shader_create_from_bytecode](class_renderingdevice.md)(binary_data\: [PackedByteArray](class_packedbytearray.md), placeholder_rid\: [RID](class_rid.md) = RID()) |
| [RID](class_rid.md) | [shader_create_from_spirv](class_renderingdevice.md)(spirv_data\: [RDShaderSPIRV](class_rdshaderspirv.md), name\: [String](class_string.md) = "") |
| [RID](class_rid.md) | [shader_create_placeholder](class_renderingdevice.md)() |
| [int](class_int.md) | [shader_get_vertex_input_attribute_mask](class_renderingdevice.md)(shader\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [storage_buffer_create](class_renderingdevice.md)(size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), usage\: \|bitfield\|\[[StorageBufferUsage](class_renderingdevice.md)\] = 0, creation_bits\: \|bitfield\|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) |
| \|void\| | [submit](class_renderingdevice.md)() |
| \|void\| | [sync](class_renderingdevice.md)() |
| [RID](class_rid.md) | [texture_buffer_create](class_renderingdevice.md)(size_bytes\: [int](class_int.md), format\: [DataFormat](class_renderingdevice.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) |
| [Error](class_@globalscope.md) | [texture_clear](class_renderingdevice.md)(texture\: [RID](class_rid.md), color\: [Color](class_color.md), base_mipmap\: [int](class_int.md), mipmap_count\: [int](class_int.md), base_layer\: [int](class_int.md), layer_count\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [texture_copy](class_renderingdevice.md)(from_texture\: [RID](class_rid.md), to_texture\: [RID](class_rid.md), from_pos\: [Vector3](class_vector3.md), to_pos\: [Vector3](class_vector3.md), size\: [Vector3](class_vector3.md), src_mipmap\: [int](class_int.md), dst_mipmap\: [int](class_int.md), src_layer\: [int](class_int.md), dst_layer\: [int](class_int.md)) |
| [RID](class_rid.md) | [texture_create](class_renderingdevice.md)(format\: [RDTextureFormat](class_rdtextureformat.md), view\: [RDTextureView](class_rdtextureview.md), data\: [Array](class_array.md)\[[PackedByteArray](class_packedbytearray.md)\] = []) |
| [RID](class_rid.md) | [texture_create_from_extension](class_renderingdevice.md)(type\: [TextureType](class_renderingdevice.md), format\: [DataFormat](class_renderingdevice.md), samples\: [TextureSamples](class_renderingdevice.md), usage_flags\: \|bitfield\|\[[TextureUsageBits](class_renderingdevice.md)\], image\: [int](class_int.md), width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md) = 1) |
| [RID](class_rid.md) | [texture_create_shared](class_renderingdevice.md)(view\: [RDTextureView](class_rdtextureview.md), with_texture\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [texture_create_shared_from_slice](class_renderingdevice.md)(view\: [RDTextureView](class_rdtextureview.md), with_texture\: [RID](class_rid.md), layer\: [int](class_int.md), mipmap\: [int](class_int.md), mipmaps\: [int](class_int.md) = 1, slice_type\: [TextureSliceType](class_renderingdevice.md) = 0, layers\: [int](class_int.md) = 0) |
| [PackedByteArray](class_packedbytearray.md) | [texture_get_data](class_renderingdevice.md)(texture\: [RID](class_rid.md), layer\: [int](class_int.md)) |
| [Error](class_@globalscope.md) | [texture_get_data_async](class_renderingdevice.md)(texture\: [RID](class_rid.md), layer\: [int](class_int.md), callback\: [Callable](class_callable.md)) |
| [RDTextureFormat](class_rdtextureformat.md) | [texture_get_format](class_renderingdevice.md)(texture\: [RID](class_rid.md)) |
| [int](class_int.md) | [texture_get_native_handle](class_renderingdevice.md)(texture\: [RID](class_rid.md)) |
| [TextureSamples](class_renderingdevice.md) | [texture_get_nearest_supported_samples](class_renderingdevice.md)(format\: [RDTextureFormat](class_rdtextureformat.md)) |
| [bool](class_bool.md) | [texture_is_discardable](class_renderingdevice.md)(texture\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [texture_is_format_supported_for_usage](class_renderingdevice.md)(format\: [DataFormat](class_renderingdevice.md), usage_flags\: \|bitfield\|\[[TextureUsageBits](class_renderingdevice.md)\]) \|const\| |
| [bool](class_bool.md) | [texture_is_shared](class_renderingdevice.md)(texture\: [RID](class_rid.md)) |
| [bool](class_bool.md) | [texture_is_valid](class_renderingdevice.md)(texture\: [RID](class_rid.md)) |
| [Error](class_@globalscope.md) | [texture_resolve_multisample](class_renderingdevice.md)(from_texture\: [RID](class_rid.md), to_texture\: [RID](class_rid.md)) |
| \|void\| | [texture_set_discardable](class_renderingdevice.md)(texture\: [RID](class_rid.md), discardable\: [bool](class_bool.md)) |
| [Error](class_@globalscope.md) | [texture_update](class_renderingdevice.md)(texture\: [RID](class_rid.md), layer\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) |
| [Error](class_@globalscope.md) | [tlas_build](class_renderingdevice.md)(tlas\: [RID](class_rid.md), instances\: [Array](class_array.md)\[[RDAccelerationStructureInstance](class_rdaccelerationstructureinstance.md)\]) |
| [RID](class_rid.md) | [tlas_create](class_renderingdevice.md)(max_instance_count\: [int](class_int.md), flags\: \|bitfield\|\[[AccelerationStructureFlagBits](class_renderingdevice.md)\]) |
| [RID](class_rid.md) | [uniform_buffer_create](class_renderingdevice.md)(size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), creation_bits\: \|bitfield\|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) |
| [RID](class_rid.md) | [uniform_set_create](class_renderingdevice.md)(uniforms\: [Array](class_array.md)\[[RDUniform](class_rduniform.md)\], shader\: [RID](class_rid.md), shader_set\: [int](class_int.md)) |
| [bool](class_bool.md) | [uniform_set_is_valid](class_renderingdevice.md)(uniform_set\: [RID](class_rid.md)) |
| [RID](class_rid.md) | [vertex_array_create](class_renderingdevice.md)(vertex_count\: [int](class_int.md), vertex_format\: [int](class_int.md), src_buffers\: [Array](class_array.md)\[[RID](class_rid.md)\], offsets\: [PackedInt64Array](class_packedint64array.md) = PackedInt64Array()) |
| [RID](class_rid.md) | [vertex_buffer_create](class_renderingdevice.md)(size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), creation_bits\: \|bitfield\|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) |
| [int](class_int.md) | [vertex_format_create](class_renderingdevice.md)(vertex_descriptions\: [Array](class_array.md)\[[RDVertexAttribute](class_rdvertexattribute.md)\]) |

----

## Enumerations

enum **DeviceType**: [🔗](class_renderingdevice.md)

[DeviceType](class_renderingdevice.md) **DEVICE_TYPE_OTHER** = `0`

Rendering device type does not match any of the other enum values or is unknown.

[DeviceType](class_renderingdevice.md) **DEVICE_TYPE_INTEGRATED_GPU** = `1`

Rendering device is an integrated GPU, which is typically *(but not always)* slower than dedicated GPUs ([DEVICE_TYPE_DISCRETE_GPU](class_renderingdevice.md)). On Android and iOS, the rendering device type is always considered to be [DEVICE_TYPE_INTEGRATED_GPU](class_renderingdevice.md).

[DeviceType](class_renderingdevice.md) **DEVICE_TYPE_DISCRETE_GPU** = `2`

Rendering device is a dedicated GPU, which is typically *(but not always)* faster than integrated GPUs ([DEVICE_TYPE_INTEGRATED_GPU](class_renderingdevice.md)).

[DeviceType](class_renderingdevice.md) **DEVICE_TYPE_VIRTUAL_GPU** = `3`

Rendering device is an emulated GPU in a virtual environment. This is typically much slower than the host GPU, which means the expected performance level on a dedicated GPU will be roughly equivalent to [DEVICE_TYPE_INTEGRATED_GPU](class_renderingdevice.md). Virtual machine GPU passthrough (such as VFIO) will not report the device type as [DEVICE_TYPE_VIRTUAL_GPU](class_renderingdevice.md). Instead, the host GPU's device type will be reported as if the GPU was not emulated.

[DeviceType](class_renderingdevice.md) **DEVICE_TYPE_CPU** = `4`

Rendering device is provided by software emulation (such as Lavapipe or [SwiftShader](https://github.com/google/swiftshader)). This is the slowest kind of rendering device available; it's typically much slower than [DEVICE_TYPE_INTEGRATED_GPU](class_renderingdevice.md).

[DeviceType](class_renderingdevice.md) **DEVICE_TYPE_MAX** = `5`

Represents the size of the [DeviceType](class_renderingdevice.md) enum.

----

enum **DriverResource**: [🔗](class_renderingdevice.md)

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_LOGICAL_DEVICE** = `0`

Specific device object based on a physical device (`rid` parameter is ignored).

- Vulkan: Vulkan device driver resource (`VkDevice`).

- D3D12: D3D12 device driver resource (`ID3D12Device`).

- Metal: Metal device driver resource (`MTLDevice`).

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_PHYSICAL_DEVICE** = `1`

Physical device the specific logical device is based on (`rid` parameter is ignored).

- Vulkan: `VkPhysicalDevice`.

- D3D12: `IDXGIAdapter`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_TOPMOST_OBJECT** = `2`

Top-most graphics API entry object (`rid` parameter is ignored).

- Vulkan: `VkInstance`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_COMMAND_QUEUE** = `3`

The main graphics-compute command queue (`rid` parameter is ignored).

- Vulkan: `VkQueue`.

- D3D12: `ID3D12CommandQueue`.

- Metal: `MTLCommandQueue`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_QUEUE_FAMILY** = `4`

The specific family the main queue belongs to (`rid` parameter is ignored).

- Vulkan: The queue family index, a `uint32_t`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_TEXTURE** = `5`

- Vulkan: `VkImage`.

- D3D12: `ID3D12Resource`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_TEXTURE_VIEW** = `6`

The view of an owned or shared texture.

- Vulkan: `VkImageView`.

- D3D12: `ID3D12Resource`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_TEXTURE_DATA_FORMAT** = `7`

The native id of the data format of the texture.

- Vulkan: `VkFormat`.

- D3D12: `DXGI_FORMAT`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_SAMPLER** = `8`

- Vulkan: `VkSampler`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_UNIFORM_SET** = `9`

- Vulkan: `VkDescriptorSet`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_BUFFER** = `10`

Buffer of any kind of (storage, vertex, etc.).

- Vulkan: `VkBuffer`.

- D3D12: `ID3D12Resource`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_COMPUTE_PIPELINE** = `11`

- Vulkan: `VkPipeline`.

- Metal: `MTLComputePipelineState`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_RENDER_PIPELINE** = `12`

- Vulkan: `VkPipeline`.

- Metal: `MTLRenderPipelineState`.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_DEVICE** = `0`

**Deprecated:** Use [DRIVER_RESOURCE_LOGICAL_DEVICE](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_PHYSICAL_DEVICE** = `1`

**Deprecated:** Use [DRIVER_RESOURCE_PHYSICAL_DEVICE](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_INSTANCE** = `2`

**Deprecated:** Use [DRIVER_RESOURCE_TOPMOST_OBJECT](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_QUEUE** = `3`

**Deprecated:** Use [DRIVER_RESOURCE_COMMAND_QUEUE](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_QUEUE_FAMILY_INDEX** = `4`

**Deprecated:** Use [DRIVER_RESOURCE_QUEUE_FAMILY](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_IMAGE** = `5`

**Deprecated:** Use [DRIVER_RESOURCE_TEXTURE](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_IMAGE_VIEW** = `6`

**Deprecated:** Use [DRIVER_RESOURCE_TEXTURE_VIEW](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_IMAGE_NATIVE_TEXTURE_FORMAT** = `7`

**Deprecated:** Use [DRIVER_RESOURCE_TEXTURE_DATA_FORMAT](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_SAMPLER** = `8`

**Deprecated:** Use [DRIVER_RESOURCE_SAMPLER](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_DESCRIPTOR_SET** = `9`

**Deprecated:** Use [DRIVER_RESOURCE_UNIFORM_SET](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_BUFFER** = `10`

**Deprecated:** Use [DRIVER_RESOURCE_BUFFER](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_COMPUTE_PIPELINE** = `11`

**Deprecated:** Use [DRIVER_RESOURCE_COMPUTE_PIPELINE](class_renderingdevice.md) instead.

[DriverResource](class_renderingdevice.md) **DRIVER_RESOURCE_VULKAN_RENDER_PIPELINE** = `12`

**Deprecated:** Use [DRIVER_RESOURCE_RENDER_PIPELINE](class_renderingdevice.md) instead.

----

enum **DataFormat**: [🔗](class_renderingdevice.md)

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R4G4_UNORM_PACK8** = `0`

4-bit-per-channel red/green channel data format, packed into 8 bits. Values are in the `[0.0, 1.0]` range.

**Note:** More information on all data formats can be found on the [Identification of formats](https://registry.khronos.org/vulkan/specs/1.1/html/vkspec.html#_identification_of_formats) section of the Vulkan specification, as well as the [VkFormat](https://registry.khronos.org/vulkan/specs/1.3-extensions/man/html/VkFormat.html) enum.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R4G4B4A4_UNORM_PACK16** = `1`

4-bit-per-channel red/green/blue/alpha channel data format, packed into 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B4G4R4A4_UNORM_PACK16** = `2`

4-bit-per-channel blue/green/red/alpha channel data format, packed into 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R5G6B5_UNORM_PACK16** = `3`

Red/green/blue channel data format with 5 bits of red, 6 bits of green and 5 bits of blue, packed into 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B5G6R5_UNORM_PACK16** = `4`

Blue/green/red channel data format with 5 bits of blue, 6 bits of green and 5 bits of red, packed into 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R5G5B5A1_UNORM_PACK16** = `5`

Red/green/blue/alpha channel data format with 5 bits of red, 6 bits of green, 5 bits of blue and 1 bit of alpha, packed into 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B5G5R5A1_UNORM_PACK16** = `6`

Blue/green/red/alpha channel data format with 5 bits of blue, 6 bits of green, 5 bits of red and 1 bit of alpha, packed into 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A1R5G5B5_UNORM_PACK16** = `7`

Alpha/red/green/blue channel data format with 1 bit of alpha, 5 bits of red, 6 bits of green and 5 bits of blue, packed into 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8_UNORM** = `8`

8-bit-per-channel unsigned floating-point red channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8_SNORM** = `9`

8-bit-per-channel signed floating-point red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8_USCALED** = `10`

8-bit-per-channel unsigned floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8_SSCALED** = `11`

8-bit-per-channel signed floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8_UINT** = `12`

8-bit-per-channel unsigned integer red channel data format. Values are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8_SINT** = `13`

8-bit-per-channel signed integer red channel data format. Values are in the `[-127, 127]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8_SRGB** = `14`

8-bit-per-channel unsigned floating-point red channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8_UNORM** = `15`

8-bit-per-channel unsigned floating-point red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8_SNORM** = `16`

8-bit-per-channel signed floating-point red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8_USCALED** = `17`

8-bit-per-channel unsigned floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8_SSCALED** = `18`

8-bit-per-channel signed floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8_UINT** = `19`

8-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8_SINT** = `20`

8-bit-per-channel signed integer red/green channel data format. Values are in the `[-127, 127]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8_SRGB** = `21`

8-bit-per-channel unsigned floating-point red/green channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8_UNORM** = `22`

8-bit-per-channel unsigned floating-point red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8_SNORM** = `23`

8-bit-per-channel signed floating-point red/green/blue channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8_USCALED** = `24`

8-bit-per-channel unsigned floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8_SSCALED** = `25`

8-bit-per-channel signed floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8_UINT** = `26`

8-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8_SINT** = `27`

8-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[-127, 127]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8_SRGB** = `28`

8-bit-per-channel unsigned floating-point red/green/blue channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8_UNORM** = `29`

8-bit-per-channel unsigned floating-point blue/green/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8_SNORM** = `30`

8-bit-per-channel signed floating-point blue/green/red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8_USCALED** = `31`

8-bit-per-channel unsigned floating-point blue/green/red channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8_SSCALED** = `32`

8-bit-per-channel signed floating-point blue/green/red channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8_UINT** = `33`

8-bit-per-channel unsigned integer blue/green/red channel data format. Values are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8_SINT** = `34`

8-bit-per-channel signed integer blue/green/red channel data format. Values are in the `[-127, 127]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8_SRGB** = `35`

8-bit-per-channel unsigned floating-point blue/green/red data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8A8_UNORM** = `36`

8-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8A8_SNORM** = `37`

8-bit-per-channel signed floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8A8_USCALED** = `38`

8-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8A8_SSCALED** = `39`

8-bit-per-channel signed floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8A8_UINT** = `40`

8-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8A8_SINT** = `41`

8-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[-127, 127]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R8G8B8A8_SRGB** = `42`

8-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8A8_UNORM** = `43`

8-bit-per-channel unsigned floating-point blue/green/red/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8A8_SNORM** = `44`

8-bit-per-channel signed floating-point blue/green/red/alpha channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8A8_USCALED** = `45`

8-bit-per-channel unsigned floating-point blue/green/red/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 255.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8A8_SSCALED** = `46`

8-bit-per-channel signed floating-point blue/green/red/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[-127.0, 127.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8A8_UINT** = `47`

8-bit-per-channel unsigned integer blue/green/red/alpha channel data format. Values are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8A8_SINT** = `48`

8-bit-per-channel signed integer blue/green/red/alpha channel data format. Values are in the `[-127, 127]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8A8_SRGB** = `49`

8-bit-per-channel unsigned floating-point blue/green/red/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A8B8G8R8_UNORM_PACK32** = `50`

8-bit-per-channel unsigned floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A8B8G8R8_SNORM_PACK32** = `51`

8-bit-per-channel signed floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A8B8G8R8_USCALED_PACK32** = `52`

8-bit-per-channel unsigned floating-point alpha/red/green/blue channel data format with scaled value (value is converted from integer to float), packed in 32 bits. Values are in the `[0.0, 255.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A8B8G8R8_SSCALED_PACK32** = `53`

8-bit-per-channel signed floating-point alpha/red/green/blue channel data format with scaled value (value is converted from integer to float), packed in 32 bits. Values are in the `[-127.0, 127.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A8B8G8R8_UINT_PACK32** = `54`

8-bit-per-channel unsigned integer alpha/red/green/blue channel data format, packed in 32 bits. Values are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A8B8G8R8_SINT_PACK32** = `55`

8-bit-per-channel signed integer alpha/red/green/blue channel data format, packed in 32 bits. Values are in the `[-127, 127]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A8B8G8R8_SRGB_PACK32** = `56`

8-bit-per-channel unsigned floating-point alpha/red/green/blue channel data format with normalized value and nonlinear sRGB encoding, packed in 32 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2R10G10B10_UNORM_PACK32** = `57`

Unsigned floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2R10G10B10_SNORM_PACK32** = `58`

Signed floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2R10G10B10_USCALED_PACK32** = `59`

Unsigned floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[0.0, 1023.0]` range for red/green/blue and `[0.0, 3.0]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2R10G10B10_SSCALED_PACK32** = `60`

Signed floating-point alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[-511.0, 511.0]` range for red/green/blue and `[-1.0, 1.0]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2R10G10B10_UINT_PACK32** = `61`

Unsigned integer alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[0, 1023]` range for red/green/blue and `[0, 3]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2R10G10B10_SINT_PACK32** = `62`

Signed integer alpha/red/green/blue channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of red, 10 bits of green and 10 bits of blue. Values are in the `[-511, 511]` range for red/green/blue and `[-1, 1]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2B10G10R10_UNORM_PACK32** = `63`

Unsigned floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2B10G10R10_SNORM_PACK32** = `64`

Signed floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2B10G10R10_USCALED_PACK32** = `65`

Unsigned floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[0.0, 1023.0]` range for blue/green/red and `[0.0, 3.0]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2B10G10R10_SSCALED_PACK32** = `66`

Signed floating-point alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[-511.0, 511.0]` range for blue/green/red and `[-1.0, 1.0]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2B10G10R10_UINT_PACK32** = `67`

Unsigned integer alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[0, 1023]` range for blue/green/red and `[0, 3]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_A2B10G10R10_SINT_PACK32** = `68`

Signed integer alpha/blue/green/red channel data format with normalized value, packed in 32 bits. Format contains 2 bits of alpha, 10 bits of blue, 10 bits of green and 10 bits of red. Values are in the `[-511, 511]` range for blue/green/red and `[-1, 1]` for alpha.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16_UNORM** = `69`

16-bit-per-channel unsigned floating-point red channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16_SNORM** = `70`

16-bit-per-channel signed floating-point red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16_USCALED** = `71`

16-bit-per-channel unsigned floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16_SSCALED** = `72`

16-bit-per-channel signed floating-point red channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16_UINT** = `73`

16-bit-per-channel unsigned integer red channel data format. Values are in the `[0.0, 65535]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16_SINT** = `74`

16-bit-per-channel signed integer red channel data format. Values are in the `[-32767, 32767]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16_SFLOAT** = `75`

16-bit-per-channel signed floating-point red channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16_UNORM** = `76`

16-bit-per-channel unsigned floating-point red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16_SNORM** = `77`

16-bit-per-channel signed floating-point red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16_USCALED** = `78`

16-bit-per-channel unsigned floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16_SSCALED** = `79`

16-bit-per-channel signed floating-point red/green channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16_UINT** = `80`

16-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0.0, 65535]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16_SINT** = `81`

16-bit-per-channel signed integer red/green channel data format. Values are in the `[-32767, 32767]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16_SFLOAT** = `82`

16-bit-per-channel signed floating-point red/green channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16_UNORM** = `83`

16-bit-per-channel unsigned floating-point red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16_SNORM** = `84`

16-bit-per-channel signed floating-point red/green/blue channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16_USCALED** = `85`

16-bit-per-channel unsigned floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16_SSCALED** = `86`

16-bit-per-channel signed floating-point red/green/blue channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16_UINT** = `87`

16-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0.0, 65535]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16_SINT** = `88`

16-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[-32767, 32767]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16_SFLOAT** = `89`

16-bit-per-channel signed floating-point red/green/blue channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16A16_UNORM** = `90`

16-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16A16_SNORM** = `91`

16-bit-per-channel signed floating-point red/green/blue/alpha channel data format with normalized value. Values are in the `[-1.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16A16_USCALED** = `92`

16-bit-per-channel unsigned floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[0.0, 65535.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16A16_SSCALED** = `93`

16-bit-per-channel signed floating-point red/green/blue/alpha channel data format with scaled value (value is converted from integer to float). Values are in the `[-32767.0, 32767.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16A16_UINT** = `94`

16-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0.0, 65535]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16A16_SINT** = `95`

16-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[-32767, 32767]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R16G16B16A16_SFLOAT** = `96`

16-bit-per-channel signed floating-point red/green/blue/alpha channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32_UINT** = `97`

32-bit-per-channel unsigned integer red channel data format. Values are in the `[0, 2^32 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32_SINT** = `98`

32-bit-per-channel signed integer red channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32_SFLOAT** = `99`

32-bit-per-channel signed floating-point red channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32_UINT** = `100`

32-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0, 2^32 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32_SINT** = `101`

32-bit-per-channel signed integer red/green channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32_SFLOAT** = `102`

32-bit-per-channel signed floating-point red/green channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32B32_UINT** = `103`

32-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0, 2^32 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32B32_SINT** = `104`

32-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32B32_SFLOAT** = `105`

32-bit-per-channel signed floating-point red/green/blue channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32B32A32_UINT** = `106`

32-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0, 2^32 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32B32A32_SINT** = `107`

32-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[2^31 + 1, 2^31 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R32G32B32A32_SFLOAT** = `108`

32-bit-per-channel signed floating-point red/green/blue/alpha channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64_UINT** = `109`

64-bit-per-channel unsigned integer red channel data format. Values are in the `[0, 2^64 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64_SINT** = `110`

64-bit-per-channel signed integer red channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64_SFLOAT** = `111`

64-bit-per-channel signed floating-point red channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64_UINT** = `112`

64-bit-per-channel unsigned integer red/green channel data format. Values are in the `[0, 2^64 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64_SINT** = `113`

64-bit-per-channel signed integer red/green channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64_SFLOAT** = `114`

64-bit-per-channel signed floating-point red/green channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64B64_UINT** = `115`

64-bit-per-channel unsigned integer red/green/blue channel data format. Values are in the `[0, 2^64 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64B64_SINT** = `116`

64-bit-per-channel signed integer red/green/blue channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64B64_SFLOAT** = `117`

64-bit-per-channel signed floating-point red/green/blue channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64B64A64_UINT** = `118`

64-bit-per-channel unsigned integer red/green/blue/alpha channel data format. Values are in the `[0, 2^64 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64B64A64_SINT** = `119`

64-bit-per-channel signed integer red/green/blue/alpha channel data format. Values are in the `[2^63 + 1, 2^63 - 1]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R64G64B64A64_SFLOAT** = `120`

64-bit-per-channel signed floating-point red/green/blue/alpha channel data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B10G11R11_UFLOAT_PACK32** = `121`

Unsigned floating-point blue/green/red data format with the value stored as-is, packed in 32 bits. The format's precision is 10 bits of blue channel, 11 bits of green channel and 11 bits of red channel.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_E5B9G9R9_UFLOAT_PACK32** = `122`

Unsigned floating-point exposure/blue/green/red data format with the value stored as-is, packed in 32 bits. The format's precision is 5 bits of exposure, 9 bits of blue channel, 9 bits of green channel and 9 bits of red channel.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_D16_UNORM** = `123`

16-bit unsigned floating-point depth data format with normalized value. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_X8_D24_UNORM_PACK32** = `124`

24-bit unsigned floating-point depth data format with normalized value, plus 8 unused bits, packed in 32 bits. Values for depth are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_D32_SFLOAT** = `125`

32-bit signed floating-point depth data format with the value stored as-is.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_S8_UINT** = `126`

8-bit unsigned integer stencil data format.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_D16_UNORM_S8_UINT** = `127`

16-bit unsigned floating-point depth data format with normalized value, plus 8 bits of stencil in unsigned integer format. Values for depth are in the `[0.0, 1.0]` range. Values for stencil are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_D24_UNORM_S8_UINT** = `128`

24-bit unsigned floating-point depth data format with normalized value, plus 8 bits of stencil in unsigned integer format. Values for depth are in the `[0.0, 1.0]` range. Values for stencil are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_D32_SFLOAT_S8_UINT** = `129`

32-bit signed floating-point depth data format with the value stored as-is, plus 8 bits of stencil in unsigned integer format. Values for stencil are in the `[0, 255]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC1_RGB_UNORM_BLOCK** = `130`

VRAM-compressed unsigned red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel and 5 bits of blue channel. Using BC1 texture compression (also known as S3TC DXT1).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC1_RGB_SRGB_BLOCK** = `131`

VRAM-compressed unsigned red/green/blue channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, and 5 bits of blue channel. Using BC1 texture compression (also known as S3TC DXT1).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC1_RGBA_UNORM_BLOCK** = `132`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel and 1 bit of alpha channel. Using BC1 texture compression (also known as S3TC DXT1).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC1_RGBA_SRGB_BLOCK** = `133`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel, and 1 bit of alpha channel. Using BC1 texture compression (also known as S3TC DXT1).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC2_UNORM_BLOCK** = `134`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel and 4 bits of alpha channel. Using BC2 texture compression (also known as S3TC DXT3).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC2_SRGB_BLOCK** = `135`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel, and 4 bits of alpha channel. Using BC2 texture compression (also known as S3TC DXT3).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC3_UNORM_BLOCK** = `136`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel and 8 bits of alpha channel. Using BC3 texture compression (also known as S3TC DXT5).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC3_SRGB_BLOCK** = `137`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is 5 bits of red channel, 6 bits of green channel, 5 bits of blue channel, and 8 bits of alpha channel. Using BC3 texture compression (also known as S3TC DXT5).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC4_UNORM_BLOCK** = `138`

VRAM-compressed unsigned red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 8 bits of red channel. Using BC4 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC4_SNORM_BLOCK** = `139`

VRAM-compressed signed red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. The format's precision is 8 bits of red channel. Using BC4 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC5_UNORM_BLOCK** = `140`

VRAM-compressed unsigned red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is 8 bits of red channel and 8 bits of green channel. Using BC5 texture compression (also known as S3TC RGTC).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC5_SNORM_BLOCK** = `141`

VRAM-compressed signed red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. The format's precision is 8 bits of red channel and 8 bits of green channel. Using BC5 texture compression (also known as S3TC RGTC).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC6H_UFLOAT_BLOCK** = `142`

VRAM-compressed unsigned red/green/blue channel data format with the floating-point value stored as-is. The format's precision is between 10 and 13 bits for the red/green/blue channels. Using BC6H texture compression (also known as BPTC HDR).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC6H_SFLOAT_BLOCK** = `143`

VRAM-compressed signed red/green/blue channel data format with the floating-point value stored as-is. The format's precision is between 10 and 13 bits for the red/green/blue channels. Using BC6H texture compression (also known as BPTC HDR).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC7_UNORM_BLOCK** = `144`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. The format's precision is between 4 and 7 bits for the red/green/blue channels and between 0 and 8 bits for the alpha channel. Also known as BPTC LDR.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_BC7_SRGB_BLOCK** = `145`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. The format's precision is between 4 and 7 bits for the red/green/blue channels and between 0 and 8 bits for the alpha channel. Also known as BPTC LDR.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ETC2_R8G8B8_UNORM_BLOCK** = `146`

VRAM-compressed unsigned red/green/blue channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ETC2_R8G8B8_SRGB_BLOCK** = `147`

VRAM-compressed unsigned red/green/blue channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ETC2_R8G8B8A1_UNORM_BLOCK** = `148`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bit of precision each, with alpha using 1 bit of precision. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ETC2_R8G8B8A1_SRGB_BLOCK** = `149`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bit of precision each, with alpha using 1 bit of precision. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ETC2_R8G8B8A8_UNORM_BLOCK** = `150`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bits of precision each, with alpha using 8 bits of precision. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ETC2_R8G8B8A8_SRGB_BLOCK** = `151`

VRAM-compressed unsigned red/green/blue/alpha channel data format with normalized value and nonlinear sRGB encoding. Values are in the `[0.0, 1.0]` range. Red/green/blue use 8 bits of precision each, with alpha using 8 bits of precision. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_EAC_R11_UNORM_BLOCK** = `152`

11-bit VRAM-compressed unsigned red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_EAC_R11_SNORM_BLOCK** = `153`

11-bit VRAM-compressed signed red channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_EAC_R11G11_UNORM_BLOCK** = `154`

11-bit VRAM-compressed unsigned red/green channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_EAC_R11G11_SNORM_BLOCK** = `155`

11-bit VRAM-compressed signed red/green channel data format with normalized value. Values are in the `[-1.0, 1.0]` range. Using ETC2 texture compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_4x4_UNORM_BLOCK** = `156`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 4×4 blocks (highest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_4x4_SRGB_BLOCK** = `157`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 4×4 blocks (highest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_5x4_UNORM_BLOCK** = `158`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 5×4 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_5x4_SRGB_BLOCK** = `159`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 5×4 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_5x5_UNORM_BLOCK** = `160`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 5×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_5x5_SRGB_BLOCK** = `161`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 5×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_6x5_UNORM_BLOCK** = `162`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 6×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_6x5_SRGB_BLOCK** = `163`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 6×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_6x6_UNORM_BLOCK** = `164`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 6×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_6x6_SRGB_BLOCK** = `165`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 6×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x5_UNORM_BLOCK** = `166`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 8×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x5_SRGB_BLOCK** = `167`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 8×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x6_UNORM_BLOCK** = `168`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 8×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x6_SRGB_BLOCK** = `169`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 8×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x8_UNORM_BLOCK** = `170`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 8×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x8_SRGB_BLOCK** = `171`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 8×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x5_UNORM_BLOCK** = `172`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x5_SRGB_BLOCK** = `173`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×5 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x6_UNORM_BLOCK** = `174`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x6_SRGB_BLOCK** = `175`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×6 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x8_UNORM_BLOCK** = `176`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x8_SRGB_BLOCK** = `177`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×8 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x10_UNORM_BLOCK** = `178`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 10×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x10_SRGB_BLOCK** = `179`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 10×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_12x10_UNORM_BLOCK** = `180`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 12×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_12x10_SRGB_BLOCK** = `181`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 12×10 blocks. Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_12x12_UNORM_BLOCK** = `182`

VRAM-compressed unsigned floating-point data format with normalized value, packed in 12 blocks (lowest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_12x12_SRGB_BLOCK** = `183`

VRAM-compressed unsigned floating-point data format with normalized value and nonlinear sRGB encoding, packed in 12 blocks (lowest quality). Values are in the `[0.0, 1.0]` range. Using ASTC compression.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G8B8G8R8_422_UNORM** = `184`

8-bit-per-channel unsigned floating-point green/blue/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B8G8R8G8_422_UNORM** = `185`

8-bit-per-channel unsigned floating-point blue/green/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G8_B8_R8_3PLANE_420_UNORM** = `186`

8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G8_B8R8_2PLANE_420_UNORM** = `187`

8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G8_B8_R8_3PLANE_422_UNORM** = `188`

8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G8_B8R8_2PLANE_422_UNORM** = `189`

8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G8_B8_R8_3PLANE_444_UNORM** = `190`

8-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, stored across 3 separate planes. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R10X6_UNORM_PACK16** = `191`

10-bit-per-channel unsigned floating-point red channel data with normalized value, plus 6 unused bits, packed in 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R10X6G10X6_UNORM_2PACK16** = `192`

10-bit-per-channel unsigned floating-point red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 2×16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R10X6G10X6B10X6A10X6_UNORM_4PACK16** = `193`

10-bit-per-channel unsigned floating-point red/green/blue/alpha channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G10X6B10X6G10X6R10X6_422_UNORM_4PACK16** = `194`

10-bit-per-channel unsigned floating-point green/blue/green/red channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B10X6G10X6R10X6G10X6_422_UNORM_4PACK16** = `195`

10-bit-per-channel unsigned floating-point blue/green/red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_420_UNORM_3PACK16** = `196`

10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G10X6_B10X6R10X6_2PLANE_420_UNORM_3PACK16** = `197`

10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_422_UNORM_3PACK16** = `198`

10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G10X6_B10X6R10X6_2PLANE_422_UNORM_3PACK16** = `199`

10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G10X6_B10X6_R10X6_3PLANE_444_UNORM_3PACK16** = `200`

10-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R12X4_UNORM_PACK16** = `201`

12-bit-per-channel unsigned floating-point red channel data with normalized value, plus 6 unused bits, packed in 16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R12X4G12X4_UNORM_2PACK16** = `202`

12-bit-per-channel unsigned floating-point red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 2×16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_R12X4G12X4B12X4A12X4_UNORM_4PACK16** = `203`

12-bit-per-channel unsigned floating-point red/green/blue/alpha channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G12X4B12X4G12X4R12X4_422_UNORM_4PACK16** = `204`

12-bit-per-channel unsigned floating-point green/blue/green/red channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B12X4G12X4R12X4G12X4_422_UNORM_4PACK16** = `205`

12-bit-per-channel unsigned floating-point blue/green/red/green channel data with normalized value, plus 6 unused bits after each channel, packed in 4×16 bits. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel). The green channel is listed twice, but contains different values to allow it to be represented at full resolution.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_420_UNORM_3PACK16** = `206`

12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G12X4_B12X4R12X4_2PLANE_420_UNORM_3PACK16** = `207`

12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_422_UNORM_3PACK16** = `208`

12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G12X4_B12X4R12X4_2PLANE_422_UNORM_3PACK16** = `209`

12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G12X4_B12X4_R12X4_3PLANE_444_UNORM_3PACK16** = `210`

12-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Packed in 3×16 bits and stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G16B16G16R16_422_UNORM** = `211`

16-bit-per-channel unsigned floating-point green/blue/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_B16G16R16G16_422_UNORM** = `212`

16-bit-per-channel unsigned floating-point blue/green/red channel data format with normalized value. Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G16_B16_R16_3PLANE_420_UNORM** = `213`

16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 2 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G16_B16R16_2PLANE_420_UNORM** = `214`

16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 2 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal and vertical resolution (i.e. 2×2 adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G16_B16_R16_3PLANE_422_UNORM** = `215`

16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G16_B16R16_2PLANE_422_UNORM** = `216`

16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 3 separate planes (green + blue/red). Values are in the `[0.0, 1.0]` range. Blue and red channel data is stored at halved horizontal resolution (i.e. 2 horizontally adjacent pixels will share the same value for the blue/red channel).

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_G16_B16_R16_3PLANE_444_UNORM** = `217`

16-bit-per-channel unsigned floating-point green/blue/red channel data with normalized value, plus 6 unused bits after each channel. Stored across 3 separate planes (green + blue + red). Values are in the `[0.0, 1.0]` range.

[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_4x4_SFLOAT_BLOCK** = `218`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_5x4_SFLOAT_BLOCK** = `219`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_5x5_SFLOAT_BLOCK** = `220`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_6x5_SFLOAT_BLOCK** = `221`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_6x6_SFLOAT_BLOCK** = `222`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x5_SFLOAT_BLOCK** = `223`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x6_SFLOAT_BLOCK** = `224`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_8x8_SFLOAT_BLOCK** = `225`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x5_SFLOAT_BLOCK** = `226`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x6_SFLOAT_BLOCK** = `227`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x8_SFLOAT_BLOCK** = `228`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_10x10_SFLOAT_BLOCK** = `229`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_12x10_SFLOAT_BLOCK** = `230`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_ASTC_12x12_SFLOAT_BLOCK** = `231`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[DataFormat](class_renderingdevice.md) **DATA_FORMAT_MAX** = `232`

Represents the size of the [DataFormat](class_renderingdevice.md) enum.

----

flags **BarrierMask**: [🔗](class_renderingdevice.md)

[BarrierMask](class_renderingdevice.md) **BARRIER_MASK_VERTEX** = `1`

Vertex shader barrier mask.

[BarrierMask](class_renderingdevice.md) **BARRIER_MASK_FRAGMENT** = `8`

Fragment shader barrier mask.

[BarrierMask](class_renderingdevice.md) **BARRIER_MASK_COMPUTE** = `2`

Compute barrier mask.

[BarrierMask](class_renderingdevice.md) **BARRIER_MASK_TRANSFER** = `4`

Transfer barrier mask.

[BarrierMask](class_renderingdevice.md) **BARRIER_MASK_RASTER** = `9`

Raster barrier mask (vertex and fragment). Equivalent to `BARRIER_MASK_VERTEX | BARRIER_MASK_FRAGMENT`.

[BarrierMask](class_renderingdevice.md) **BARRIER_MASK_ALL_BARRIERS** = `32767`

Barrier mask for all types (vertex, fragment, compute, transfer).

[BarrierMask](class_renderingdevice.md) **BARRIER_MASK_NO_BARRIER** = `32768`

No barrier for any type.

----

enum **TextureType**: [🔗](class_renderingdevice.md)

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_1D** = `0`

1-dimensional texture.

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_2D** = `1`

2-dimensional texture.

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_3D** = `2`

3-dimensional texture.

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_CUBE** = `3`

[Cubemap](class_cubemap.md) texture.

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_1D_ARRAY** = `4`

Array of 1-dimensional textures.

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_2D_ARRAY** = `5`

Array of 2-dimensional textures.

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_CUBE_ARRAY** = `6`

Array of [Cubemap](class_cubemap.md) textures.

[TextureType](class_renderingdevice.md) **TEXTURE_TYPE_MAX** = `7`

Represents the size of the [TextureType](class_renderingdevice.md) enum.

----

enum **TextureSamples**: [🔗](class_renderingdevice.md)

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_1** = `0`

Perform 1 texture sample (this is the fastest but lowest-quality for antialiasing).

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_2** = `1`

Perform 2 texture samples.

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_4** = `2`

Perform 4 texture samples.

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_8** = `3`

Perform 8 texture samples. Not supported on mobile GPUs (including Apple Silicon).

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_16** = `4`

Perform 16 texture samples. Not supported on mobile GPUs and many desktop GPUs.

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_32** = `5`

Perform 32 texture samples. Not supported on most GPUs.

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_64** = `6`

Perform 64 texture samples (this is the slowest but highest-quality for antialiasing). Not supported on most GPUs.

[TextureSamples](class_renderingdevice.md) **TEXTURE_SAMPLES_MAX** = `7`

Represents the size of the [TextureSamples](class_renderingdevice.md) enum.

----

flags **TextureUsageBits**: [🔗](class_renderingdevice.md)

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_SAMPLING_BIT** = `1`

Texture can be sampled.

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_COLOR_ATTACHMENT_BIT** = `2`

Texture can be used as a color attachment in a framebuffer.

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_DEPTH_STENCIL_ATTACHMENT_BIT** = `4`

Texture can be used as a depth/stencil attachment in a framebuffer.

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_DEPTH_RESOLVE_ATTACHMENT_BIT** = `4096`

Texture can be used as a depth/stencil resolve attachment in a framebuffer.

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_STORAGE_BIT** = `8`

Texture can be used as a [storage image](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#descriptorsets-storageimage).

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_STORAGE_ATOMIC_BIT** = `16`

Texture can be used as a [storage image](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#descriptorsets-storageimage) with support for atomic operations.

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_CPU_READ_BIT** = `32`

Texture can be read back on the CPU using [texture_get_data()](class_renderingdevice.md) faster than without this bit, since it is always kept in the system memory.

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_CAN_UPDATE_BIT** = `64`

Texture can be updated using [texture_update()](class_renderingdevice.md).

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_CAN_COPY_FROM_BIT** = `128`

Texture can be a source for [texture_copy()](class_renderingdevice.md).

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_CAN_COPY_TO_BIT** = `256`

Texture can be a destination for [texture_copy()](class_renderingdevice.md).

[TextureUsageBits](class_renderingdevice.md) **TEXTURE_USAGE_INPUT_ATTACHMENT_BIT** = `512`

Texture can be used as a [input attachment](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#descriptorsets-inputattachment) in a framebuffer.

----

enum **TextureSwizzle**: [🔗](class_renderingdevice.md)

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_IDENTITY** = `0`

Return the sampled value as-is.

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_ZERO** = `1`

Always return `0.0` when sampling.

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_ONE** = `2`

Always return `1.0` when sampling.

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_R** = `3`

Sample the red color channel.

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_G** = `4`

Sample the green color channel.

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_B** = `5`

Sample the blue color channel.

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_A** = `6`

Sample the alpha channel.

[TextureSwizzle](class_renderingdevice.md) **TEXTURE_SWIZZLE_MAX** = `7`

Represents the size of the [TextureSwizzle](class_renderingdevice.md) enum.

----

enum **TextureSliceType**: [🔗](class_renderingdevice.md)

[TextureSliceType](class_renderingdevice.md) **TEXTURE_SLICE_2D** = `0`

2-dimensional texture slice.

[TextureSliceType](class_renderingdevice.md) **TEXTURE_SLICE_CUBEMAP** = `1`

Cubemap texture slice.

[TextureSliceType](class_renderingdevice.md) **TEXTURE_SLICE_3D** = `2`

3-dimensional texture slice.

[TextureSliceType](class_renderingdevice.md) **TEXTURE_SLICE_2D_ARRAY** = `3`

2-dimensional texture array slice.

----

enum **SamplerFilter**: [🔗](class_renderingdevice.md)

[SamplerFilter](class_renderingdevice.md) **SAMPLER_FILTER_NEAREST** = `0`

Nearest-neighbor sampler filtering. Sampling at higher resolutions than the source will result in a pixelated look.

[SamplerFilter](class_renderingdevice.md) **SAMPLER_FILTER_LINEAR** = `1`

Bilinear sampler filtering. Sampling at higher resolutions than the source will result in a blurry look.

----

enum **SamplerRepeatMode**: [🔗](class_renderingdevice.md)

[SamplerRepeatMode](class_renderingdevice.md) **SAMPLER_REPEAT_MODE_REPEAT** = `0`

Sample with repeating enabled.

[SamplerRepeatMode](class_renderingdevice.md) **SAMPLER_REPEAT_MODE_MIRRORED_REPEAT** = `1`

Sample with mirrored repeating enabled. When sampling outside the `[0.0, 1.0]` range, return a mirrored version of the sampler. This mirrored version is mirrored again if sampling further away, with the pattern repeating indefinitely.

[SamplerRepeatMode](class_renderingdevice.md) **SAMPLER_REPEAT_MODE_CLAMP_TO_EDGE** = `2`

Sample with repeating disabled. When sampling outside the `[0.0, 1.0]` range, return the color of the last pixel on the edge.

[SamplerRepeatMode](class_renderingdevice.md) **SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER** = `3`

Sample with repeating disabled. When sampling outside the `[0.0, 1.0]` range, return the specified [RDSamplerState.border_color](class_rdsamplerstate.md).

[SamplerRepeatMode](class_renderingdevice.md) **SAMPLER_REPEAT_MODE_MIRROR_CLAMP_TO_EDGE** = `4`

Sample with mirrored repeating enabled, but only once. When sampling in the `[-1.0, 0.0]` range, return a mirrored version of the sampler. When sampling outside the `[-1.0, 1.0]` range, return the color of the last pixel on the edge.

[SamplerRepeatMode](class_renderingdevice.md) **SAMPLER_REPEAT_MODE_MAX** = `5`

Represents the size of the [SamplerRepeatMode](class_renderingdevice.md) enum.

----

enum **SamplerBorderColor**: [🔗](class_renderingdevice.md)

[SamplerBorderColor](class_renderingdevice.md) **SAMPLER_BORDER_COLOR_FLOAT_TRANSPARENT_BLACK** = `0`

Return a floating-point transparent black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is [SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER](class_renderingdevice.md).

[SamplerBorderColor](class_renderingdevice.md) **SAMPLER_BORDER_COLOR_INT_TRANSPARENT_BLACK** = `1`

Return an integer transparent black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is [SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER](class_renderingdevice.md).

[SamplerBorderColor](class_renderingdevice.md) **SAMPLER_BORDER_COLOR_FLOAT_OPAQUE_BLACK** = `2`

Return a floating-point opaque black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is [SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER](class_renderingdevice.md).

[SamplerBorderColor](class_renderingdevice.md) **SAMPLER_BORDER_COLOR_INT_OPAQUE_BLACK** = `3`

Return an integer opaque black color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is [SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER](class_renderingdevice.md).

[SamplerBorderColor](class_renderingdevice.md) **SAMPLER_BORDER_COLOR_FLOAT_OPAQUE_WHITE** = `4`

Return a floating-point opaque white color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is [SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER](class_renderingdevice.md).

[SamplerBorderColor](class_renderingdevice.md) **SAMPLER_BORDER_COLOR_INT_OPAQUE_WHITE** = `5`

Return an integer opaque white color when sampling outside the `[0.0, 1.0]` range. Only effective if the sampler repeat mode is [SAMPLER_REPEAT_MODE_CLAMP_TO_BORDER](class_renderingdevice.md).

[SamplerBorderColor](class_renderingdevice.md) **SAMPLER_BORDER_COLOR_MAX** = `6`

Represents the size of the [SamplerBorderColor](class_renderingdevice.md) enum.

----

enum **VertexFrequency**: [🔗](class_renderingdevice.md)

[VertexFrequency](class_renderingdevice.md) **VERTEX_FREQUENCY_VERTEX** = `0`

Vertex attribute addressing is a function of the vertex. This is used to specify the rate at which vertex attributes are pulled from buffers.

[VertexFrequency](class_renderingdevice.md) **VERTEX_FREQUENCY_INSTANCE** = `1`

Vertex attribute addressing is a function of the instance index. This is used to specify the rate at which vertex attributes are pulled from buffers.

----

enum **IndexBufferFormat**: [🔗](class_renderingdevice.md)

[IndexBufferFormat](class_renderingdevice.md) **INDEX_BUFFER_FORMAT_UINT16** = `0`

Index buffer in 16-bit unsigned integer format. This limits the maximum index that can be specified to `65535`.

[IndexBufferFormat](class_renderingdevice.md) **INDEX_BUFFER_FORMAT_UINT32** = `1`

Index buffer in 32-bit unsigned integer format. This limits the maximum index that can be specified to `4294967295`.

----

flags **StorageBufferUsage**: [🔗](class_renderingdevice.md)

[StorageBufferUsage](class_renderingdevice.md) **STORAGE_BUFFER_USAGE_DISPATCH_INDIRECT** = `1`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

flags **BufferCreationBits**: [🔗](class_renderingdevice.md)

[BufferCreationBits](class_renderingdevice.md) **BUFFER_CREATION_DEVICE_ADDRESS_BIT** = `1`

Optionally, set this flag if you wish to use [buffer_get_device_address()](class_renderingdevice.md) functionality. You must first check the GPU supports it:

```gdscript
rd = RenderingServer.get_rendering_device()

if rd.has_feature(RenderingDevice.SUPPORTS_BUFFER_DEVICE_ADDRESS):
    storage_buffer = rd.storage_buffer_create(bytes.size(), bytes, RenderingDevice.STORAGE_BUFFER_USAGE_SHADER_DEVICE_ADDRESS)
    storage_buffer_address = rd.buffer_get_device_address(storage_buffer)
```

[BufferCreationBits](class_renderingdevice.md) **BUFFER_CREATION_AS_STORAGE_BIT** = `2`

Set this flag so that it is created as storage. This is useful if Compute Shaders need access (for reading or writing) to the buffer, e.g. skeletal animations are processed in Compute Shaders which need access to vertex buffers, to be later consumed by vertex shaders as part of the regular rasterization pipeline.

[BufferCreationBits](class_renderingdevice.md) **BUFFER_CREATION_ACCELERATION_STRUCTURE_BUILD_INPUT_READ_ONLY_BIT** = `8`

**Experimental:** This constant may be changed or removed in future versions.

Allows usage of this buffer as input data for an acceleration structure build operation. You must first check that the GPU supports it:

```gdscript
rd = RenderingServer.get_rendering_device()

if rd.has_feature(RenderingDevice.SUPPORTS_RAYTRACING_PIPELINE):
    storage_buffer = rd.storage_buffer_create(bytes.size(), bytes, RenderingDevice.BUFFER_CREATION_ACCELERATION_STRUCTURE_BUILD_INPUT_READ_ONLY_BIT)
```

----

flags **AccelerationStructureFlagBits**: [🔗](class_renderingdevice.md)

[AccelerationStructureFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_ALLOW_UPDATE_BIT** = `1`

**Experimental:** This constant may be changed or removed in future versions.

Allows the acceleration structure to be updated after it has been built.

[AccelerationStructureFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_ALLOW_COMPACTION_BIT** = `2`

**Experimental:** This constant may be changed or removed in future versions.

Allows the acceleration structure to be compacted to reduce memory usage after it has been built.

[AccelerationStructureFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_PREFER_FAST_TRACE_BIT** = `4`

**Experimental:** This constant may be changed or removed in future versions.

Prioritizes ray traversal performance over build performance when building the acceleration structure.

[AccelerationStructureFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_PREFER_FAST_BUILD_BIT** = `8`

**Experimental:** This constant may be changed or removed in future versions.

Prioritizes build performance over ray traversal performance when building the acceleration structure.

[AccelerationStructureFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_LOW_MEMORY_BIT** = `16`

**Experimental:** This constant may be changed or removed in future versions.

Reduces the memory usage of the acceleration structure, potentially at the cost of reduced ray traversal performance.

----

flags **AccelerationStructureGeometryFlagBits**: [🔗](class_renderingdevice.md)

[AccelerationStructureGeometryFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_GEOMETRY_OPAQUE_BIT** = `1`

**Experimental:** This constant may be changed or removed in future versions.

An opaque geometry does not invoke the any hit shaders.

[AccelerationStructureGeometryFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_GEOMETRY_NO_DUPLICATE_ANY_HIT_INVOCATION_BIT** = `2`

**Experimental:** This constant may be changed or removed in future versions.

This geometry only calls the any hit shader a single time for each primitive.

----

flags **AccelerationStructureInstanceFlagBits**: [🔗](class_renderingdevice.md)

[AccelerationStructureInstanceFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_INSTANCE_TRIANGLE_FACING_CULL_DISABLE_BIT** = `1`

**Experimental:** This constant may be changed or removed in future versions.

Disables triangle face culling for this instance during ray traversal.

[AccelerationStructureInstanceFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_INSTANCE_TRIANGLE_FLIP_FACING_BIT** = `2`

**Experimental:** This constant may be changed or removed in future versions.

Flips the triangle facing direction for this instance during ray traversal.

[AccelerationStructureInstanceFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_INSTANCE_FORCE_OPAQUE_BIT** = `4`

**Experimental:** This constant may be changed or removed in future versions.

Forces all geometries in this instance to be treated as opaque, preventing any hit shaders from being invoked.

[AccelerationStructureInstanceFlagBits](class_renderingdevice.md) **ACCELERATION_STRUCTURE_INSTANCE_FORCE_NO_OPAQUE_BIT** = `8`

**Experimental:** This constant may be changed or removed in future versions.

Forces all geometries in this instance to be treated as non-opaque, allowing any hit shaders to be invoked.

----

enum **UniformType**: [🔗](class_renderingdevice.md)

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_SAMPLER** = `0`

Sampler uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_SAMPLER_WITH_TEXTURE** = `1`

Sampler uniform with a texture.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_TEXTURE** = `2`

Texture uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_IMAGE** = `3`

Image uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_TEXTURE_BUFFER** = `4`

Texture buffer uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_SAMPLER_WITH_TEXTURE_BUFFER** = `5`

Sampler uniform with a texture buffer.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_IMAGE_BUFFER** = `6`

Image buffer uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_UNIFORM_BUFFER** = `7`

Uniform buffer uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_STORAGE_BUFFER** = `8`

[Storage buffer](https://vkguide.dev/docs/chapter-4/storage_buffers/) uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_INPUT_ATTACHMENT** = `9`

Input attachment uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_UNIFORM_BUFFER_DYNAMIC** = `10`

Same as UNIFORM_TYPE_UNIFORM_BUFFER but for buffers created with BUFFER_CREATION_DYNAMIC_PERSISTENT_BIT.

**Note:** This flag is not available to GD users due to being too dangerous (i.e. wrong usage can result in visual glitches).

It's exposed in case GD users receive a buffer created with such flag from Godot.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_STORAGE_BUFFER_DYNAMIC** = `11`

Same as UNIFORM_TYPE_STORAGE_BUFFER but for buffers created with BUFFER_CREATION_DYNAMIC_PERSISTENT_BIT.

**Note:** This flag is not available to GD users due to being too dangerous (i.e. wrong usage can result in visual glitches).

It's exposed in case GD users receive a buffer created with such flag from Godot.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_ACCELERATION_STRUCTURE** = `12`

Acceleration structure uniform.

[UniformType](class_renderingdevice.md) **UNIFORM_TYPE_MAX** = `13`

Represents the size of the [UniformType](class_renderingdevice.md) enum.

----

enum **RenderPrimitive**: [🔗](class_renderingdevice.md)

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_POINTS** = `0`

Point rendering primitive (with constant size, regardless of distance from camera).

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_LINES** = `1`

Line list rendering primitive. Lines are drawn separated from each other.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_LINES_WITH_ADJACENCY** = `2`

[Line list rendering primitive with adjacency.](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-line-lists-with-adjacency)

**Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_LINESTRIPS** = `3`

Line strip rendering primitive. Lines drawn are connected to the previous vertex.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_LINESTRIPS_WITH_ADJACENCY** = `4`

[Line strip rendering primitive with adjacency.](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-line-strips-with-adjacency)

**Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_TRIANGLES** = `5`

Triangle list rendering primitive. Triangles are drawn separated from each other.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_TRIANGLES_WITH_ADJACENCY** = `6`

[Triangle list rendering primitive with adjacency.](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-triangle-lists-with-adjacency)

**Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_TRIANGLE_STRIPS** = `7`

Triangle strip rendering primitive. Triangles drawn are connected to the previous triangle.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_TRIANGLE_STRIPS_WITH_AJACENCY** = `8`

[Triangle strip rendering primitive with adjacency.](https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html#drawing-triangle-strips-with-adjacency)

**Note:** Adjacency is only useful with geometry shaders, which Godot does not expose.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_TRIANGLE_STRIPS_WITH_RESTART_INDEX** = `9`

Triangle strip rendering primitive with *primitive restart* enabled. Triangles drawn are connected to the previous triangle, but a primitive restart index can be specified before drawing to create a second triangle strip after the specified index.

**Note:** Only compatible with indexed draws.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_TESSELATION_PATCH** = `10`

Tessellation patch rendering primitive. Only useful with tessellation shaders, which can be used to deform these patches.

[RenderPrimitive](class_renderingdevice.md) **RENDER_PRIMITIVE_MAX** = `11`

Represents the size of the [RenderPrimitive](class_renderingdevice.md) enum.

----

enum **PolygonCullMode**: [🔗](class_renderingdevice.md)

[PolygonCullMode](class_renderingdevice.md) **POLYGON_CULL_DISABLED** = `0`

Do not use polygon front face or backface culling.

[PolygonCullMode](class_renderingdevice.md) **POLYGON_CULL_FRONT** = `1`

Use polygon frontface culling (faces pointing towards the camera are hidden).

[PolygonCullMode](class_renderingdevice.md) **POLYGON_CULL_BACK** = `2`

Use polygon backface culling (faces pointing away from the camera are hidden).

----

enum **PolygonFrontFace**: [🔗](class_renderingdevice.md)

[PolygonFrontFace](class_renderingdevice.md) **POLYGON_FRONT_FACE_CLOCKWISE** = `0`

Clockwise winding order to determine which face of a polygon is its front face.

[PolygonFrontFace](class_renderingdevice.md) **POLYGON_FRONT_FACE_COUNTER_CLOCKWISE** = `1`

Counter-clockwise winding order to determine which face of a polygon is its front face.

----

enum **StencilOperation**: [🔗](class_renderingdevice.md)

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_KEEP** = `0`

Keep the current stencil value.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_ZERO** = `1`

Set the stencil value to `0`.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_REPLACE** = `2`

Replace the existing stencil value with the new one.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_INCREMENT_AND_CLAMP** = `3`

Increment the existing stencil value and clamp to the maximum representable unsigned value if reached. Stencil bits are considered as an unsigned integer.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_DECREMENT_AND_CLAMP** = `4`

Decrement the existing stencil value and clamp to the minimum value if reached. Stencil bits are considered as an unsigned integer.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_INVERT** = `5`

Bitwise-invert the existing stencil value.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_INCREMENT_AND_WRAP** = `6`

Increment the stencil value and wrap around to `0` if reaching the maximum representable unsigned. Stencil bits are considered as an unsigned integer.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_DECREMENT_AND_WRAP** = `7`

Decrement the stencil value and wrap around to the maximum representable unsigned if reaching the minimum. Stencil bits are considered as an unsigned integer.

[StencilOperation](class_renderingdevice.md) **STENCIL_OP_MAX** = `8`

Represents the size of the [StencilOperation](class_renderingdevice.md) enum.

----

enum **CompareOperator**: [🔗](class_renderingdevice.md)

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_NEVER** = `0`

"Never" comparison (opposite of [COMPARE_OP_ALWAYS](class_renderingdevice.md)).

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_LESS** = `1`

"Less than" comparison.

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_EQUAL** = `2`

"Equal" comparison.

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_LESS_OR_EQUAL** = `3`

"Less than or equal" comparison.

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_GREATER** = `4`

"Greater than" comparison.

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_NOT_EQUAL** = `5`

"Not equal" comparison.

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_GREATER_OR_EQUAL** = `6`

"Greater than or equal" comparison.

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_ALWAYS** = `7`

"Always" comparison (opposite of [COMPARE_OP_NEVER](class_renderingdevice.md)).

[CompareOperator](class_renderingdevice.md) **COMPARE_OP_MAX** = `8`

Represents the size of the [CompareOperator](class_renderingdevice.md) enum.

----

enum **LogicOperation**: [🔗](class_renderingdevice.md)

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_CLEAR** = `0`

Clear logic operation (result is always `0`). See also [LOGIC_OP_SET](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_AND** = `1`

AND logic operation.

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_AND_REVERSE** = `2`

AND logic operation with the *destination* operand being inverted. See also [LOGIC_OP_AND_INVERTED](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_COPY** = `3`

Copy logic operation (keeps the *source* value as-is). See also [LOGIC_OP_COPY_INVERTED](class_renderingdevice.md) and [LOGIC_OP_NO_OP](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_AND_INVERTED** = `4`

AND logic operation with the *source* operand being inverted. See also [LOGIC_OP_AND_REVERSE](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_NO_OP** = `5`

No-op logic operation (keeps the *destination* value as-is). See also [LOGIC_OP_COPY](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_XOR** = `6`

Exclusive or (XOR) logic operation.

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_OR** = `7`

OR logic operation.

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_NOR** = `8`

Not-OR (NOR) logic operation.

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_EQUIVALENT** = `9`

Not-XOR (XNOR) logic operation.

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_INVERT** = `10`

Invert logic operation.

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_OR_REVERSE** = `11`

OR logic operation with the *destination* operand being inverted. See also [LOGIC_OP_OR_REVERSE](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_COPY_INVERTED** = `12`

NOT logic operation (inverts the value). See also [LOGIC_OP_COPY](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_OR_INVERTED** = `13`

OR logic operation with the *source* operand being inverted. See also [LOGIC_OP_OR_REVERSE](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_NAND** = `14`

Not-AND (NAND) logic operation.

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_SET** = `15`

SET logic operation (result is always `1`). See also [LOGIC_OP_CLEAR](class_renderingdevice.md).

[LogicOperation](class_renderingdevice.md) **LOGIC_OP_MAX** = `16`

Represents the size of the [LogicOperation](class_renderingdevice.md) enum.

----

enum **BlendFactor**: [🔗](class_renderingdevice.md)

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ZERO** = `0`

Constant `0.0` blend factor.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE** = `1`

Constant `1.0` blend factor.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_SRC_COLOR** = `2`

Color blend factor is `source color`. Alpha blend factor is `source alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_SRC_COLOR** = `3`

Color blend factor is `1.0 - source color`. Alpha blend factor is `1.0 - source alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_DST_COLOR** = `4`

Color blend factor is `destination color`. Alpha blend factor is `destination alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_DST_COLOR** = `5`

Color blend factor is `1.0 - destination color`. Alpha blend factor is `1.0 - destination alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_SRC_ALPHA** = `6`

Color and alpha blend factor is `source alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_SRC_ALPHA** = `7`

Color and alpha blend factor is `1.0 - source alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_DST_ALPHA** = `8`

Color and alpha blend factor is `destination alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_DST_ALPHA** = `9`

Color and alpha blend factor is `1.0 - destination alpha`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_CONSTANT_COLOR** = `10`

Color blend factor is `blend constant color`. Alpha blend factor is `blend constant alpha` (see [draw_list_set_blend_constants()](class_renderingdevice.md)).

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_CONSTANT_COLOR** = `11`

Color blend factor is `1.0 - blend constant color`. Alpha blend factor is `1.0 - blend constant alpha` (see [draw_list_set_blend_constants()](class_renderingdevice.md)).

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_CONSTANT_ALPHA** = `12`

Color and alpha blend factor is `blend constant alpha` (see [draw_list_set_blend_constants()](class_renderingdevice.md)).

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_CONSTANT_ALPHA** = `13`

Color and alpha blend factor is `1.0 - blend constant alpha` (see [draw_list_set_blend_constants()](class_renderingdevice.md)).

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_SRC_ALPHA_SATURATE** = `14`

Color blend factor is `min(source alpha, 1.0 - destination alpha)`. Alpha blend factor is `1.0`.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_SRC1_COLOR** = `15`

Color blend factor is `second source color`. Alpha blend factor is `second source alpha`. Only relevant for dual-source blending.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_SRC1_COLOR** = `16`

Color blend factor is `1.0 - second source color`. Alpha blend factor is `1.0 - second source alpha`. Only relevant for dual-source blending.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_SRC1_ALPHA** = `17`

Color and alpha blend factor is `second source alpha`. Only relevant for dual-source blending.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_ONE_MINUS_SRC1_ALPHA** = `18`

Color and alpha blend factor is `1.0 - second source alpha`. Only relevant for dual-source blending.

[BlendFactor](class_renderingdevice.md) **BLEND_FACTOR_MAX** = `19`

Represents the size of the [BlendFactor](class_renderingdevice.md) enum.

----

enum **BlendOperation**: [🔗](class_renderingdevice.md)

[BlendOperation](class_renderingdevice.md) **BLEND_OP_ADD** = `0`

Additive blending operation (`source + destination`).

[BlendOperation](class_renderingdevice.md) **BLEND_OP_SUBTRACT** = `1`

Subtractive blending operation (`source - destination`).

[BlendOperation](class_renderingdevice.md) **BLEND_OP_REVERSE_SUBTRACT** = `2`

Reverse subtractive blending operation (`destination - source`).

[BlendOperation](class_renderingdevice.md) **BLEND_OP_MINIMUM** = `3`

Minimum blending operation (keep the lowest value of the two).

[BlendOperation](class_renderingdevice.md) **BLEND_OP_MAXIMUM** = `4`

Maximum blending operation (keep the highest value of the two).

[BlendOperation](class_renderingdevice.md) **BLEND_OP_MAX** = `5`

Represents the size of the [BlendOperation](class_renderingdevice.md) enum.

----

flags **PipelineDynamicStateFlags**: [🔗](class_renderingdevice.md)

[PipelineDynamicStateFlags](class_renderingdevice.md) **DYNAMIC_STATE_LINE_WIDTH** = `1`

Allows dynamically changing the width of rendering lines.

[PipelineDynamicStateFlags](class_renderingdevice.md) **DYNAMIC_STATE_DEPTH_BIAS** = `2`

Allows dynamically changing the depth bias.

[PipelineDynamicStateFlags](class_renderingdevice.md) **DYNAMIC_STATE_BLEND_CONSTANTS** = `4`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[PipelineDynamicStateFlags](class_renderingdevice.md) **DYNAMIC_STATE_DEPTH_BOUNDS** = `8`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[PipelineDynamicStateFlags](class_renderingdevice.md) **DYNAMIC_STATE_STENCIL_COMPARE_MASK** = `16`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[PipelineDynamicStateFlags](class_renderingdevice.md) **DYNAMIC_STATE_STENCIL_WRITE_MASK** = `32`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
[PipelineDynamicStateFlags](class_renderingdevice.md) **DYNAMIC_STATE_STENCIL_REFERENCE** = `64`

contribute

There is currently no description for this enum. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/development/documentation/class_reference.html)!
----

enum **InitialAction**: [🔗](class_renderingdevice.md)

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_LOAD** = `0`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

Load the previous contents of the framebuffer.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_CLEAR** = `1`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

Clear the whole framebuffer or its specified region.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_DISCARD** = `2`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

Ignore the previous contents of the framebuffer. This is the fastest option if you'll overwrite all of the pixels and don't need to read any of them.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_MAX** = `3`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

Represents the size of the [InitialAction](class_renderingdevice.md) enum.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_CLEAR_REGION** = `1`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_CLEAR_REGION_CONTINUE** = `1`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_KEEP** = `0`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_DROP** = `2`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

[InitialAction](class_renderingdevice.md) **INITIAL_ACTION_CONTINUE** = `0`

**Deprecated:** Initial actions are solved automatically by RenderingDevice.

----

enum **FinalAction**: [🔗](class_renderingdevice.md)

[FinalAction](class_renderingdevice.md) **FINAL_ACTION_STORE** = `0`

**Deprecated:** Final actions are solved automatically by RenderingDevice.

Store the result of the draw list in the framebuffer. This is generally what you want to do.

[FinalAction](class_renderingdevice.md) **FINAL_ACTION_DISCARD** = `1`

**Deprecated:** Final actions are solved automatically by RenderingDevice.

Discard the contents of the framebuffer. This is the fastest option if you don't need to use the results of the draw list.

[FinalAction](class_renderingdevice.md) **FINAL_ACTION_MAX** = `2`

**Deprecated:** Final actions are solved automatically by RenderingDevice.

Represents the size of the [FinalAction](class_renderingdevice.md) enum.

[FinalAction](class_renderingdevice.md) **FINAL_ACTION_READ** = `0`

**Deprecated:** Final actions are solved automatically by RenderingDevice.

[FinalAction](class_renderingdevice.md) **FINAL_ACTION_CONTINUE** = `0`

**Deprecated:** Final actions are solved automatically by RenderingDevice.

----

enum **ShaderStage**: [🔗](class_renderingdevice.md)

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_VERTEX** = `0`

Vertex shader stage. This can be used to manipulate vertices from a shader (but not create new vertices).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_FRAGMENT** = `1`

Fragment shader stage (called "pixel shader" in Direct3D). This can be used to manipulate pixels from a shader.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_TESSELATION_CONTROL** = `2`

Tessellation control shader stage. This can be used to create additional geometry from a shader.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_TESSELATION_EVALUATION** = `3`

Tessellation evaluation shader stage. This can be used to create additional geometry from a shader.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_COMPUTE** = `4`

Compute shader stage. This can be used to run arbitrary computing tasks in a shader, performing them on the GPU instead of the CPU.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_RAYGEN** = `5`

Ray generation shader stage. This can be used to generate primary rays.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_ANY_HIT** = `6`

Any hit shader stage. Invoked when ray intersections are not opaque. This can be used to specify what happens when a ray hits any of the geometry in the scene.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_CLOSEST_HIT** = `7`

Closest hit shader stage. This can be used to specify what happens when a ray hits the closest geometry in the scene.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_MISS** = `8`

Miss shader stage. This can be used to specify what happens if a ray does not hit anything in the scene.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_INTERSECTION** = `9`

Intersection shader stage. The intersection shader for triangles is built-in. This can be used to compute ray intersections with primitives that are not triangles.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_MAX** = `10`

Represents the size of the [ShaderStage](class_renderingdevice.md) enum.

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_VERTEX_BIT** = `1`

Vertex shader stage bit (see also [SHADER_STAGE_VERTEX](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_FRAGMENT_BIT** = `2`

Fragment shader stage bit (see also [SHADER_STAGE_FRAGMENT](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_TESSELATION_CONTROL_BIT** = `4`

Tessellation control shader stage bit (see also [SHADER_STAGE_TESSELATION_CONTROL](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_TESSELATION_EVALUATION_BIT** = `8`

Tessellation evaluation shader stage bit (see also [SHADER_STAGE_TESSELATION_EVALUATION](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_COMPUTE_BIT** = `16`

Compute shader stage bit (see also [SHADER_STAGE_COMPUTE](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_RAYGEN_BIT** = `32`

Ray generation shader stage bit (see also [SHADER_STAGE_RAYGEN](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_ANY_HIT_BIT** = `64`

Any hit shader stage bit (see also [SHADER_STAGE_ANY_HIT](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_CLOSEST_HIT_BIT** = `128`

Closest hit shader stage bit (see also [SHADER_STAGE_CLOSEST_HIT](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_MISS_BIT** = `256`

Miss shader stage bit (see also [SHADER_STAGE_MISS](class_renderingdevice.md)).

[ShaderStage](class_renderingdevice.md) **SHADER_STAGE_INTERSECTION_BIT** = `512`

Intersection shader stage bit (see also [SHADER_STAGE_INTERSECTION](class_renderingdevice.md)).

----

enum **ShaderLanguage**: [🔗](class_renderingdevice.md)

[ShaderLanguage](class_renderingdevice.md) **SHADER_LANGUAGE_GLSL** = `0`

Khronos' GLSL shading language (used natively by OpenGL and Vulkan). This is the language used for core Godot shaders.

[ShaderLanguage](class_renderingdevice.md) **SHADER_LANGUAGE_HLSL** = `1`

Microsoft's High-Level Shading Language (used natively by Direct3D, but can also be used in Vulkan).

----

enum **PipelineSpecializationConstantType**: [🔗](class_renderingdevice.md)

[PipelineSpecializationConstantType](class_renderingdevice.md) **PIPELINE_SPECIALIZATION_CONSTANT_TYPE_BOOL** = `0`

Boolean specialization constant.

[PipelineSpecializationConstantType](class_renderingdevice.md) **PIPELINE_SPECIALIZATION_CONSTANT_TYPE_INT** = `1`

Integer specialization constant.

[PipelineSpecializationConstantType](class_renderingdevice.md) **PIPELINE_SPECIALIZATION_CONSTANT_TYPE_FLOAT** = `2`

Floating-point specialization constant.

----

enum **Features**: [🔗](class_renderingdevice.md)

[Features](class_renderingdevice.md) **SUPPORTS_METALFX_SPATIAL** = `3`

Support for MetalFX spatial upscaling.

[Features](class_renderingdevice.md) **SUPPORTS_METALFX_TEMPORAL** = `4`

Support for MetalFX temporal upscaling.

[Features](class_renderingdevice.md) **SUPPORTS_BUFFER_DEVICE_ADDRESS** = `6`

Features support for buffer device address extension.

[Features](class_renderingdevice.md) **SUPPORTS_IMAGE_ATOMIC_32_BIT** = `7`

Support for 32-bit image atomic operations.

[Features](class_renderingdevice.md) **SUPPORTS_RAY_QUERY** = `11`

Support for ray query extension.

**Note:** This is currently only supported when using Vulkan. This is not supported on macOS and iOS (even on hardware supporting raytracing) due to MoltenVK limitations.

[Features](class_renderingdevice.md) **SUPPORTS_RAYTRACING_PIPELINE** = `12`

Support for raytracing pipeline extension.

**Note:** This is currently only supported when using Vulkan. This is not supported on macOS and iOS (even on hardware supporting raytracing) due to MoltenVK limitations.

[Features](class_renderingdevice.md) **SUPPORTS_HDR_OUTPUT** = `13`

Support for high dynamic range (HDR) output.

[Features](class_renderingdevice.md) **SUPPORTS_RASTERIZATION_RATE_MAP** = `14`

Support for rasterization rate maps. The current implementation targets Metal on Apple platforms. This allows for foveated rendering, which is used by the visionOS XR module.

----

enum **Limit**: [🔗](class_renderingdevice.md)

[Limit](class_renderingdevice.md) **LIMIT_MAX_BOUND_UNIFORM_SETS** = `0`

Maximum number of uniform sets that can be bound at a given time.

[Limit](class_renderingdevice.md) **LIMIT_MAX_FRAMEBUFFER_COLOR_ATTACHMENTS** = `1`

Maximum number of color framebuffer attachments that can be used at a given time.

[Limit](class_renderingdevice.md) **LIMIT_MAX_TEXTURES_PER_UNIFORM_SET** = `2`

Maximum number of textures that can be used per uniform set.

[Limit](class_renderingdevice.md) **LIMIT_MAX_SAMPLERS_PER_UNIFORM_SET** = `3`

Maximum number of samplers that can be used per uniform set.

[Limit](class_renderingdevice.md) **LIMIT_MAX_STORAGE_BUFFERS_PER_UNIFORM_SET** = `4`

Maximum number of [storage buffers](https://vkguide.dev/docs/chapter-4/storage_buffers/) per uniform set.

[Limit](class_renderingdevice.md) **LIMIT_MAX_STORAGE_IMAGES_PER_UNIFORM_SET** = `5`

Maximum number of storage images per uniform set.

[Limit](class_renderingdevice.md) **LIMIT_MAX_UNIFORM_BUFFERS_PER_UNIFORM_SET** = `6`

Maximum number of uniform buffers per uniform set.

[Limit](class_renderingdevice.md) **LIMIT_MAX_DRAW_INDEXED_INDEX** = `7`

Maximum index for an indexed draw command.

[Limit](class_renderingdevice.md) **LIMIT_MAX_FRAMEBUFFER_HEIGHT** = `8`

Maximum height of a framebuffer (in pixels).

[Limit](class_renderingdevice.md) **LIMIT_MAX_FRAMEBUFFER_WIDTH** = `9`

Maximum width of a framebuffer (in pixels).

[Limit](class_renderingdevice.md) **LIMIT_MAX_TEXTURE_ARRAY_LAYERS** = `10`

Maximum number of texture array layers.

[Limit](class_renderingdevice.md) **LIMIT_MAX_TEXTURE_SIZE_1D** = `11`

Maximum supported 1-dimensional texture size (in pixels on a single axis).

[Limit](class_renderingdevice.md) **LIMIT_MAX_TEXTURE_SIZE_2D** = `12`

Maximum supported 2-dimensional texture size (in pixels on a single axis).

[Limit](class_renderingdevice.md) **LIMIT_MAX_TEXTURE_SIZE_3D** = `13`

Maximum supported 3-dimensional texture size (in pixels on a single axis).

[Limit](class_renderingdevice.md) **LIMIT_MAX_TEXTURE_SIZE_CUBE** = `14`

Maximum supported cubemap texture size (in pixels on a single axis of a single face).

[Limit](class_renderingdevice.md) **LIMIT_MAX_TEXTURES_PER_SHADER_STAGE** = `15`

Maximum number of textures per shader stage.

[Limit](class_renderingdevice.md) **LIMIT_MAX_SAMPLERS_PER_SHADER_STAGE** = `16`

Maximum number of samplers per shader stage.

[Limit](class_renderingdevice.md) **LIMIT_MAX_STORAGE_BUFFERS_PER_SHADER_STAGE** = `17`

Maximum number of [storage buffers](https://vkguide.dev/docs/chapter-4/storage_buffers/) per shader stage.

[Limit](class_renderingdevice.md) **LIMIT_MAX_STORAGE_IMAGES_PER_SHADER_STAGE** = `18`

Maximum number of storage images per shader stage.

[Limit](class_renderingdevice.md) **LIMIT_MAX_UNIFORM_BUFFERS_PER_SHADER_STAGE** = `19`

Maximum number of uniform buffers per uniform set.

[Limit](class_renderingdevice.md) **LIMIT_MAX_PUSH_CONSTANT_SIZE** = `20`

Maximum size of a push constant. A lot of devices are limited to 128 bytes, so try to avoid exceeding 128 bytes in push constants to ensure compatibility even if your GPU is reporting a higher value.

[Limit](class_renderingdevice.md) **LIMIT_MAX_UNIFORM_BUFFER_SIZE** = `21`

Maximum size of a uniform buffer.

[Limit](class_renderingdevice.md) **LIMIT_MAX_VERTEX_INPUT_ATTRIBUTE_OFFSET** = `22`

Maximum vertex input attribute offset.

[Limit](class_renderingdevice.md) **LIMIT_MAX_VERTEX_INPUT_ATTRIBUTES** = `23`

Maximum number of vertex input attributes.

[Limit](class_renderingdevice.md) **LIMIT_MAX_VERTEX_INPUT_BINDINGS** = `24`

Maximum number of vertex input bindings.

[Limit](class_renderingdevice.md) **LIMIT_MAX_VERTEX_INPUT_BINDING_STRIDE** = `25`

Maximum vertex input binding stride.

[Limit](class_renderingdevice.md) **LIMIT_MIN_UNIFORM_BUFFER_OFFSET_ALIGNMENT** = `26`

Minimum uniform buffer offset alignment.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_SHARED_MEMORY_SIZE** = `27`

Maximum shared memory size for compute shaders.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_X** = `28`

Maximum number of workgroups for compute shaders on the X axis.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_Y** = `29`

Maximum number of workgroups for compute shaders on the Y axis.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_WORKGROUP_COUNT_Z** = `30`

Maximum number of workgroups for compute shaders on the Z axis.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_WORKGROUP_INVOCATIONS** = `31`

Maximum number of workgroup invocations for compute shaders.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_X** = `32`

Maximum workgroup size for compute shaders on the X axis.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_Y** = `33`

Maximum workgroup size for compute shaders on the Y axis.

[Limit](class_renderingdevice.md) **LIMIT_MAX_COMPUTE_WORKGROUP_SIZE_Z** = `34`

Maximum workgroup size for compute shaders on the Z axis.

[Limit](class_renderingdevice.md) **LIMIT_MAX_VIEWPORT_DIMENSIONS_X** = `35`

Maximum viewport width (in pixels).

[Limit](class_renderingdevice.md) **LIMIT_MAX_VIEWPORT_DIMENSIONS_Y** = `36`

Maximum viewport height (in pixels).

[Limit](class_renderingdevice.md) **LIMIT_METALFX_TEMPORAL_SCALER_MIN_SCALE** = `46`

Returns the smallest value for [ProjectSettings.rendering/scaling_3d/scale](class_projectsettings.md) when using the MetalFX temporal upscaler.

**Note:** The returned value is multiplied by a factor of `1000000` to preserve 6 digits of precision. It must be divided by `1000000.0` to convert the value to a floating point number.

[Limit](class_renderingdevice.md) **LIMIT_METALFX_TEMPORAL_SCALER_MAX_SCALE** = `47`

Returns the largest value for [ProjectSettings.rendering/scaling_3d/scale](class_projectsettings.md) when using the MetalFX temporal upscaler.

**Note:** The returned value is multiplied by a factor of `1000000` to preserve 6 digits of precision. It must be divided by `1000000.0` to convert the value to a floating point number.

----

enum **MemoryType**: [🔗](class_renderingdevice.md)

[MemoryType](class_renderingdevice.md) **MEMORY_TEXTURES** = `0`

Memory taken by textures.

[MemoryType](class_renderingdevice.md) **MEMORY_BUFFERS** = `1`

Memory taken by buffers.

[MemoryType](class_renderingdevice.md) **MEMORY_TOTAL** = `2`

Total memory taken. This is greater than the sum of [MEMORY_TEXTURES](class_renderingdevice.md) and [MEMORY_BUFFERS](class_renderingdevice.md), as it also includes miscellaneous memory usage.

----

enum **BreadcrumbMarker**: [🔗](class_renderingdevice.md)

[BreadcrumbMarker](class_renderingdevice.md) **NONE** = `0`

No breadcrumb marker will be added.

[BreadcrumbMarker](class_renderingdevice.md) **REFLECTION_PROBES** = `65536`

During a GPU crash in dev or debug mode, Godot's error message will include `"REFLECTION_PROBES"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **SKY_PASS** = `131072`

During a GPU crash in dev or debug mode, Godot's error message will include `"SKY_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **LIGHTMAPPER_PASS** = `196608`

During a GPU crash in dev or debug mode, Godot's error message will include `"LIGHTMAPPER_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **SHADOW_PASS_DIRECTIONAL** = `262144`

During a GPU crash in dev or debug mode, Godot's error message will include `"SHADOW_PASS_DIRECTIONAL"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **SHADOW_PASS_CUBE** = `327680`

During a GPU crash in dev or debug mode, Godot's error message will include `"SHADOW_PASS_CUBE"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **OPAQUE_PASS** = `393216`

During a GPU crash in dev or debug mode, Godot's error message will include `"OPAQUE_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **ALPHA_PASS** = `458752`

During a GPU crash in dev or debug mode, Godot's error message will include `"ALPHA_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **TRANSPARENT_PASS** = `524288`

During a GPU crash in dev or debug mode, Godot's error message will include `"TRANSPARENT_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **POST_PROCESSING_PASS** = `589824`

During a GPU crash in dev or debug mode, Godot's error message will include `"POST_PROCESSING_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **BLIT_PASS** = `655360`

During a GPU crash in dev or debug mode, Godot's error message will include `"BLIT_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **UI_PASS** = `720896`

During a GPU crash in dev or debug mode, Godot's error message will include `"UI_PASS"` for added context as to when the crash occurred.

[BreadcrumbMarker](class_renderingdevice.md) **DEBUG_PASS** = `786432`

During a GPU crash in dev or debug mode, Godot's error message will include `"DEBUG_PASS"` for added context as to when the crash occurred.

----

flags **DrawFlags**: [🔗](class_renderingdevice.md)

[DrawFlags](class_renderingdevice.md) **DRAW_DEFAULT_ALL** = `0`

Do not clear or ignore any attachments.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_0** = `1`

Clear the first color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_1** = `2`

Clear the second color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_2** = `4`

Clear the third color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_3** = `8`

Clear the fourth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_4** = `16`

Clear the fifth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_5** = `32`

Clear the sixth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_6** = `64`

Clear the seventh color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_7** = `128`

Clear the eighth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_MASK** = `255`

Mask for clearing all color attachments.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_COLOR_ALL** = `255`

Clear all color attachments.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_0** = `256`

Ignore the previous contents of the first color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_1** = `512`

Ignore the previous contents of the second color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_2** = `1024`

Ignore the previous contents of the third color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_3** = `2048`

Ignore the previous contents of the fourth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_4** = `4096`

Ignore the previous contents of the fifth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_5** = `8192`

Ignore the previous contents of the sixth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_6** = `16384`

Ignore the previous contents of the seventh color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_7** = `32768`

Ignore the previous contents of the eighth color attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_MASK** = `65280`

Mask for ignoring all the previous contents of the color attachments.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_COLOR_ALL** = `65280`

Ignore the previous contents of all color attachments.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_DEPTH** = `65536`

Clear the depth attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_DEPTH** = `131072`

Ignore the previous contents of the depth attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_STENCIL** = `262144`

Clear the stencil attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_STENCIL** = `524288`

Ignore the previous contents of the stencil attachment.

[DrawFlags](class_renderingdevice.md) **DRAW_CLEAR_ALL** = `327935`

Clear all attachments.

[DrawFlags](class_renderingdevice.md) **DRAW_IGNORE_ALL** = `720640`

Ignore the previous contents of all attachments.

----

## Constants

**INVALID_ID** = `-1` [🔗](class_renderingdevice.md)

Returned by functions that return an ID if a value is invalid.

**INVALID_FORMAT_ID** = `-1` [🔗](class_renderingdevice.md)

Returned by functions that return a format ID if a value is invalid.

----

## Method Descriptions

|void| **barrier**(from\: |bitfield|\[[BarrierMask](class_renderingdevice.md)\] = 32767, to\: |bitfield|\[[BarrierMask](class_renderingdevice.md)\] = 32767) [🔗](class_renderingdevice.md)

**Deprecated:** Barriers are automatically inserted by RenderingDevice.

This method does nothing.

----

[Error](class_@globalscope.md) **blas_build**(blas\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Builds the `blas`.

----

[RID](class_rid.md) **blas_create**(geometries\: [Array](class_array.md)\[[RDAccelerationStructureGeometry](class_rdaccelerationstructuregeometry.md)\], flags\: |bitfield|\[[AccelerationStructureFlagBits](class_renderingdevice.md)\]) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Creates a new Bottom-Level Acceleration Structure (BLAS). It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[Error](class_@globalscope.md) **buffer_clear**(buffer\: [RID](class_rid.md), offset\: [int](class_int.md), size_bytes\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Clears the contents of the `buffer`, clearing `size_bytes` bytes, starting at `offset`.

Prints an error if:

- the size isn't a multiple of four

- the region specified by `offset` + `size_bytes` exceeds the buffer

- a draw list is currently active (created by [draw_list_begin()](class_renderingdevice.md))

- a compute list is currently active (created by [compute_list_begin()](class_renderingdevice.md))

----

[Error](class_@globalscope.md) **buffer_copy**(src_buffer\: [RID](class_rid.md), dst_buffer\: [RID](class_rid.md), src_offset\: [int](class_int.md), dst_offset\: [int](class_int.md), size\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Copies `size` bytes from the `src_buffer` at `src_offset` into `dst_buffer` at `dst_offset`.

Prints an error if:

- `size` exceeds the size of either `src_buffer` or `dst_buffer` at their corresponding offsets

- a draw list is currently active (created by [draw_list_begin()](class_renderingdevice.md))

- a compute list is currently active (created by [compute_list_begin()](class_renderingdevice.md))

----

[PackedByteArray](class_packedbytearray.md) **buffer_get_data**(buffer\: [RID](class_rid.md), offset_bytes\: [int](class_int.md) = 0, size_bytes\: [int](class_int.md) = 0) [🔗](class_renderingdevice.md)

Returns a copy of the data of the specified `buffer`, optionally `offset_bytes` and `size_bytes` can be set to copy only a portion of the buffer.

**Note:** This method will block the GPU from working until the data is retrieved. Refer to [buffer_get_data_async()](class_renderingdevice.md) for an alternative that returns the data in more performant way.

----

[Error](class_@globalscope.md) **buffer_get_data_async**(buffer\: [RID](class_rid.md), callback\: [Callable](class_callable.md), offset_bytes\: [int](class_int.md) = 0, size_bytes\: [int](class_int.md) = 0) [🔗](class_renderingdevice.md)

Asynchronous version of [buffer_get_data()](class_renderingdevice.md). RenderingDevice will call `callback` in a certain amount of frames with the data the buffer had at the time of the request.

**Note:** At the moment, the delay corresponds to the amount of frames specified by [ProjectSettings.rendering/rendering_device/vsync/frame_queue_size](class_projectsettings.md).

**Note:** Downloading large buffers can have a prohibitive cost for real-time even when using the asynchronous method due to hardware bandwidth limitations. When dealing with large resources, you can adjust settings such as [ProjectSettings.rendering/rendering_device/staging_buffer/block_size_kb](class_projectsettings.md) to improve the transfer speed at the cost of extra memory.

```
func _buffer_get_data_callback(array):
    value = array.decode_u32(0)

...

rd.buffer_get_data_async(buffer, _buffer_get_data_callback)
```

----

[int](class_int.md) **buffer_get_device_address**(buffer\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns the address of the given `buffer` which can be passed to shaders in any way to access underlying data. Buffer must have been created with this feature enabled.

**Note:** You must check that the GPU supports this functionality by calling [has_feature()](class_renderingdevice.md) with [SUPPORTS_BUFFER_DEVICE_ADDRESS](class_renderingdevice.md) as a parameter.

----

[Error](class_@globalscope.md) **buffer_update**(buffer\: [RID](class_rid.md), offset\: [int](class_int.md), size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_renderingdevice.md)

Updates a region of `size_bytes` bytes, starting at `offset`, in the buffer, with the specified `data`.

Prints an error if:

- the region specified by `offset` + `size_bytes` exceeds the buffer

- a draw list is currently active (created by [draw_list_begin()](class_renderingdevice.md))

- a compute list is currently active (created by [compute_list_begin()](class_renderingdevice.md))

----

|void| **capture_timestamp**(name\: [String](class_string.md)) [🔗](class_renderingdevice.md)

Creates a timestamp marker with the specified `name`. This is used for performance reporting with the [get_captured_timestamp_cpu_time()](class_renderingdevice.md), [get_captured_timestamp_gpu_time()](class_renderingdevice.md) and [get_captured_timestamp_name()](class_renderingdevice.md) methods.

----

|void| **compute_list_add_barrier**(compute_list\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Raises a Vulkan compute barrier in the specified `compute_list`.

----

[int](class_int.md) **compute_list_begin**() [🔗](class_renderingdevice.md)

Starts a list of compute commands created with the `compute_*` methods. The returned value should be passed to other `compute_list_*` functions.

Multiple compute lists cannot be created at the same time; you must finish the previous compute list first using [compute_list_end()](class_renderingdevice.md).

A simple compute operation might look like this (code is not a complete example):

```
var rd = RenderingDevice.new()
var compute_list = rd.compute_list_begin()

rd.compute_list_bind_compute_pipeline(compute_list, compute_shader_dilate_pipeline)
rd.compute_list_bind_uniform_set(compute_list, compute_base_uniform_set, 0)
rd.compute_list_bind_uniform_set(compute_list, dilate_uniform_set, 1)

for i in atlas_slices:
    rd.compute_list_set_push_constant(compute_list, push_constant, push_constant.size())
    rd.compute_list_dispatch(compute_list, group_size.x, group_size.y, group_size.z)
    # No barrier, let them run all together.

rd.compute_list_end()
```

----

|void| **compute_list_bind_compute_pipeline**(compute_list\: [int](class_int.md), compute_pipeline\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Tells the GPU what compute pipeline to use when processing the compute list. If the shader has changed since the last time this function was called, Godot will unbind all descriptor sets and will re-bind them inside [compute_list_dispatch()](class_renderingdevice.md).

----

|void| **compute_list_bind_uniform_set**(compute_list\: [int](class_int.md), uniform_set\: [RID](class_rid.md), set_index\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Binds the `uniform_set` to this `compute_list`. Godot ensures that all textures in the uniform set have the correct Vulkan access masks. If Godot had to change access masks of textures, it will raise a Vulkan image memory barrier.

----

|void| **compute_list_dispatch**(compute_list\: [int](class_int.md), x_groups\: [int](class_int.md), y_groups\: [int](class_int.md), z_groups\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Submits the compute list for processing on the GPU. This is the compute equivalent to [draw_list_draw()](class_renderingdevice.md).

----

|void| **compute_list_dispatch_indirect**(compute_list\: [int](class_int.md), buffer\: [RID](class_rid.md), offset\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Submits the compute list for processing on the GPU with the given group counts stored in the `buffer` at `offset`. Buffer must have been created with [STORAGE_BUFFER_USAGE_DISPATCH_INDIRECT](class_renderingdevice.md) flag.

----

|void| **compute_list_end**() [🔗](class_renderingdevice.md)

Finishes a list of compute commands created with the `compute_*` methods.

----

|void| **compute_list_set_push_constant**(compute_list\: [int](class_int.md), buffer\: [PackedByteArray](class_packedbytearray.md), size_bytes\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Sets the push constant data to `buffer` for the specified `compute_list`. The shader determines how this binary data is used. The buffer's size in bytes must also be specified in `size_bytes` (this can be obtained by calling the [PackedByteArray.size()](class_packedbytearray.md) method on the passed `buffer`).

----

[RID](class_rid.md) **compute_pipeline_create**(shader\: [RID](class_rid.md), specialization_constants\: [Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\] = []) [🔗](class_renderingdevice.md)

Creates a new compute pipeline. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when the `shader` is freed.

----

[bool](class_bool.md) **compute_pipeline_is_valid**(compute_pipeline\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns `true` if the compute pipeline specified by the `compute_pipeline` RID is valid, `false` otherwise.

----

[RenderingDevice](class_renderingdevice.md) **create_local_device**() [🔗](class_renderingdevice.md)

Create a new local **RenderingDevice**. This is most useful for performing compute operations on the GPU independently from the rest of the engine.

----

|void| **draw_command_begin_label**(name\: [String](class_string.md), color\: [Color](class_color.md)) [🔗](class_renderingdevice.md)

Create a command buffer debug label region that can be displayed in third-party tools such as [RenderDoc](https://renderdoc.org/). All regions must be ended with a [draw_command_end_label()](class_renderingdevice.md) call. When viewed from the linear series of submissions to a single queue, calls to [draw_command_begin_label()](class_renderingdevice.md) and [draw_command_end_label()](class_renderingdevice.md) must be matched and balanced.

The `VK_EXT_DEBUG_UTILS_EXTENSION_NAME` Vulkan extension must be available and enabled for command buffer debug label region to work. See also [draw_command_end_label()](class_renderingdevice.md).

----

|void| **draw_command_end_label**() [🔗](class_renderingdevice.md)

Ends the command buffer debug label region started by a [draw_command_begin_label()](class_renderingdevice.md) call.

----

|void| **draw_command_insert_label**(name\: [String](class_string.md), color\: [Color](class_color.md)) [🔗](class_renderingdevice.md)

**Deprecated:** Inserting labels no longer applies due to command reordering.

This method does nothing.

----

[int](class_int.md) **draw_list_begin**(framebuffer\: [RID](class_rid.md), draw_flags\: |bitfield|\[[DrawFlags](class_renderingdevice.md)\] = 0, clear_color_values\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray(), clear_depth_value\: [float](class_float.md) = 1.0, clear_stencil_value\: [int](class_int.md) = 0, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), breadcrumb\: [int](class_int.md) = 0) [🔗](class_renderingdevice.md)

Starts a list of raster drawing commands created with the `draw_*` methods. The returned value should be passed to other `draw_list_*` functions.

Multiple draw lists cannot be created at the same time; you must finish the previous draw list first using [draw_list_end()](class_renderingdevice.md).

A simple drawing operation might look like this (code is not a complete example):

```
var rd = RenderingDevice.new()
var clear_colors = PackedColorArray([Color(0, 0, 0, 0), Color(0, 0, 0, 0), Color(0, 0, 0, 0)])
var draw_list = rd.draw_list_begin(framebuffers[i], RenderingDevice.CLEAR_COLOR_ALL, clear_colors, true, 1.0f, true, 0, Rect2(), RenderingDevice.OPAQUE_PASS)

# Draw opaque.
rd.draw_list_bind_render_pipeline(draw_list, raster_pipeline)
rd.draw_list_bind_uniform_set(draw_list, raster_base_uniform, 0)
rd.draw_list_set_push_constant(draw_list, raster_push_constant, raster_push_constant.size())
rd.draw_list_draw(draw_list, false, 1, slice_triangle_count[i] * 3)
# Draw wire.
rd.draw_list_bind_render_pipeline(draw_list, raster_pipeline_wire)
rd.draw_list_bind_uniform_set(draw_list, raster_base_uniform, 0)
rd.draw_list_set_push_constant(draw_list, raster_push_constant, raster_push_constant.size())
rd.draw_list_draw(draw_list, false, 1, slice_triangle_count[i] * 3)

rd.draw_list_end()
```

The `draw_flags` indicates if the texture attachments of the framebuffer should be cleared or ignored. Only one of the two flags can be used for each individual attachment. Ignoring an attachment means that any contents that existed before the draw list will be completely discarded, reducing the memory bandwidth used by the render pass but producing garbage results if the pixels aren't replaced. The default behavior allows the engine to figure out the right operation to use if the texture is discardable, which can result in increased performance. See [RDTextureFormat](class_rdtextureformat.md) or [texture_set_discardable()](class_renderingdevice.md).

The `breadcrumb` parameter can be an arbitrary 32-bit integer that is useful to diagnose GPU crashes. If Godot is built in dev or debug mode; when the GPU crashes Godot will dump all shaders that were being executed at the time of the crash and the breadcrumb is useful to diagnose what passes did those shaders belong to.

It does not affect rendering behavior and can be set to 0. It is recommended to use [BreadcrumbMarker](class_renderingdevice.md) enumerations for consistency but it's not required. It is also possible to use bitwise operations to add extra data. e.g.

```
rd.draw_list_begin(fb[i], RenderingDevice.CLEAR_COLOR_ALL, clear_colors, true, 1.0f, true, 0, Rect2(), RenderingDevice.OPAQUE_PASS | 5)
```

----

[int](class_int.md) **draw_list_begin_for_screen**(screen\: [int](class_int.md) = 0, clear_color\: [Color](class_color.md) = Color(0, 0, 0, 1)) [🔗](class_renderingdevice.md)

High-level variant of [draw_list_begin()](class_renderingdevice.md), with the parameters automatically being adjusted for drawing onto the window specified by the `screen` ID.

**Note:** Cannot be used with local RenderingDevices, as these don't have a screen. If called on a local RenderingDevice, [draw_list_begin_for_screen()](class_renderingdevice.md) returns [INVALID_ID](class_renderingdevice.md).

----

[PackedInt64Array](class_packedint64array.md) **draw_list_begin_split**(framebuffer\: [RID](class_rid.md), splits\: [int](class_int.md), initial_color_action\: [InitialAction](class_renderingdevice.md), final_color_action\: [FinalAction](class_renderingdevice.md), initial_depth_action\: [InitialAction](class_renderingdevice.md), final_depth_action\: [FinalAction](class_renderingdevice.md), clear_color_values\: [PackedColorArray](class_packedcolorarray.md) = PackedColorArray(), clear_depth\: [float](class_float.md) = 1.0, clear_stencil\: [int](class_int.md) = 0, region\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0), storage_textures\: [Array](class_array.md)\[[RID](class_rid.md)\] = []) [🔗](class_renderingdevice.md)

**Deprecated:** Split draw lists are used automatically by RenderingDevice.

This method does nothing and always returns an empty [PackedInt64Array](class_packedint64array.md).

----

|void| **draw_list_bind_index_array**(draw_list\: [int](class_int.md), index_array\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Binds `index_array` to the specified `draw_list`.

----

|void| **draw_list_bind_render_pipeline**(draw_list\: [int](class_int.md), render_pipeline\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Binds `render_pipeline` to the specified `draw_list`.

----

|void| **draw_list_bind_uniform_set**(draw_list\: [int](class_int.md), uniform_set\: [RID](class_rid.md), set_index\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Binds `uniform_set` to the specified `draw_list`. A `set_index` must also be specified, which is an identifier starting from `0` that must match the one expected by the draw list.

----

|void| **draw_list_bind_vertex_array**(draw_list\: [int](class_int.md), vertex_array\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Binds `vertex_array` to the specified `draw_list`.

----

|void| **draw_list_bind_vertex_buffers_format**(draw_list\: [int](class_int.md), vertex_format\: [int](class_int.md), vertex_count\: [int](class_int.md), vertex_buffers\: [Array](class_array.md)\[[RID](class_rid.md)\], offsets\: [PackedInt64Array](class_packedint64array.md) = PackedInt64Array()) [🔗](class_renderingdevice.md)

Binds a set of `vertex_buffers` directly to the specified `draw_list` using `vertex_format` without creating a vertex array RID. Provide the number of vertices in `vertex_count`; optional per-buffer byte `offsets` may also be supplied.

----

|void| **draw_list_disable_scissor**(draw_list\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Removes and disables the scissor rectangle for the specified `draw_list`. See also [draw_list_enable_scissor()](class_renderingdevice.md).

----

|void| **draw_list_draw**(draw_list\: [int](class_int.md), use_indices\: [bool](class_bool.md), instances\: [int](class_int.md), procedural_vertex_count\: [int](class_int.md) = 0) [🔗](class_renderingdevice.md)

Submits `draw_list` for rendering on the GPU. This is the raster equivalent to [compute_list_dispatch()](class_renderingdevice.md).

----

|void| **draw_list_draw_indirect**(draw_list\: [int](class_int.md), use_indices\: [bool](class_bool.md), buffer\: [RID](class_rid.md), offset\: [int](class_int.md) = 0, draw_count\: [int](class_int.md) = 1, stride\: [int](class_int.md) = 0) [🔗](class_renderingdevice.md)

Submits `draw_list` for rendering on the GPU with the given parameters stored in the `buffer` at `offset`. Parameters being integers: vertex count, instance count, first vertex, first instance. And when using indices: index count, instance count, first index, vertex offset, first instance. Buffer must have been created with [STORAGE_BUFFER_USAGE_DISPATCH_INDIRECT](class_renderingdevice.md) flag.

----

|void| **draw_list_enable_scissor**(draw_list\: [int](class_int.md), rect\: [Rect2](class_rect2.md) = Rect2(0, 0, 0, 0)) [🔗](class_renderingdevice.md)

Creates a scissor rectangle and enables it for the specified `draw_list`. Scissor rectangles are used for clipping by discarding fragments that fall outside a specified rectangular portion of the screen. See also [draw_list_disable_scissor()](class_renderingdevice.md).

**Note:** The specified `rect` is automatically intersected with the screen's dimensions, which means it cannot exceed the screen's dimensions.

----

|void| **draw_list_end**() [🔗](class_renderingdevice.md)

Finishes a list of raster drawing commands created with the `draw_*` methods.

----

|void| **draw_list_set_blend_constants**(draw_list\: [int](class_int.md), color\: [Color](class_color.md)) [🔗](class_renderingdevice.md)

Sets blend constants for the specified `draw_list` to `color`. Blend constants are used only if the graphics pipeline is created with [DYNAMIC_STATE_BLEND_CONSTANTS](class_renderingdevice.md) flag set.

----

|void| **draw_list_set_push_constant**(draw_list\: [int](class_int.md), buffer\: [PackedByteArray](class_packedbytearray.md), size_bytes\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Sets the push constant data to `buffer` for the specified `draw_list`. The shader determines how this binary data is used. The buffer's size in bytes must also be specified in `size_bytes` (this can be obtained by calling the [PackedByteArray.size()](class_packedbytearray.md) method on the passed `buffer`).

----

[int](class_int.md) **draw_list_switch_to_next_pass**() [🔗](class_renderingdevice.md)

Switches to the next draw pass.

----

[PackedInt64Array](class_packedint64array.md) **draw_list_switch_to_next_pass_split**(splits\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Deprecated:** Split draw lists are used automatically by RenderingDevice.

This method does nothing and always returns an empty [PackedInt64Array](class_packedint64array.md).

----

[RID](class_rid.md) **framebuffer_create**(textures\: [Array](class_array.md)\[[RID](class_rid.md)\], validate_with_format\: [int](class_int.md) = -1, view_count\: [int](class_int.md) = 1) [🔗](class_renderingdevice.md)

Creates a new framebuffer. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when any of the `textures` is freed.

----

[RID](class_rid.md) **framebuffer_create_empty**(size\: [Vector2i](class_vector2i.md), samples\: [TextureSamples](class_renderingdevice.md) = 0, validate_with_format\: [int](class_int.md) = -1) [🔗](class_renderingdevice.md)

Creates a new empty framebuffer. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[RID](class_rid.md) **framebuffer_create_multipass**(textures\: [Array](class_array.md)\[[RID](class_rid.md)\], passes\: [Array](class_array.md)\[[RDFramebufferPass](class_rdframebufferpass.md)\], validate_with_format\: [int](class_int.md) = -1, view_count\: [int](class_int.md) = 1) [🔗](class_renderingdevice.md)

Creates a new multipass framebuffer. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when any of the `textures` is freed.

----

[int](class_int.md) **framebuffer_format_create**(attachments\: [Array](class_array.md)\[[RDAttachmentFormat](class_rdattachmentformat.md)\], view_count\: [int](class_int.md) = 1) [🔗](class_renderingdevice.md)

Creates a new framebuffer format with the specified `attachments` and `view_count`. Returns the new framebuffer's unique framebuffer format ID.

If `view_count` is greater than or equal to `2`, enables multiview which is used for VR rendering. This requires support for the Vulkan multiview extension.

----

[int](class_int.md) **framebuffer_format_create_empty**(samples\: [TextureSamples](class_renderingdevice.md) = 0) [🔗](class_renderingdevice.md)

Creates a new empty framebuffer format with the specified number of `samples` and returns its ID.

----

[int](class_int.md) **framebuffer_format_create_multipass**(attachments\: [Array](class_array.md)\[[RDAttachmentFormat](class_rdattachmentformat.md)\], passes\: [Array](class_array.md)\[[RDFramebufferPass](class_rdframebufferpass.md)\], view_count\: [int](class_int.md) = 1) [🔗](class_renderingdevice.md)

Creates a multipass framebuffer format with the specified `attachments`, `passes` and `view_count` and returns its ID. If `view_count` is greater than or equal to `2`, enables multiview which is used for VR rendering. This requires support for the Vulkan multiview extension.

----

[TextureSamples](class_renderingdevice.md) **framebuffer_format_get_texture_samples**(format\: [int](class_int.md), render_pass\: [int](class_int.md) = 0) [🔗](class_renderingdevice.md)

Returns the number of texture samples used for the given framebuffer `format` ID (returned by [framebuffer_get_format()](class_renderingdevice.md)).

----

[int](class_int.md) **framebuffer_get_format**(framebuffer\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns the format ID of the framebuffer specified by the `framebuffer` RID. This ID is guaranteed to be unique for the same formats and does not need to be freed.

----

[bool](class_bool.md) **framebuffer_is_valid**(framebuffer\: [RID](class_rid.md)) |const| [🔗](class_renderingdevice.md)

Returns `true` if the framebuffer specified by the `framebuffer` RID is valid, `false` otherwise.

----

|void| **free_rid**(rid\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Tries to free an object in the RenderingDevice. To avoid memory leaks, this should be called after using an object as memory management does not occur automatically when using RenderingDevice directly.

----

|void| **full_barrier**() [🔗](class_renderingdevice.md)

**Deprecated:** Barriers are automatically inserted by RenderingDevice.

This method does nothing.

----

[int](class_int.md) **get_captured_timestamp_cpu_time**(index\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Returns the timestamp in CPU time for the rendering step specified by `index` (in microseconds since the engine started). See also [get_captured_timestamp_gpu_time()](class_renderingdevice.md) and [capture_timestamp()](class_renderingdevice.md).

----

[int](class_int.md) **get_captured_timestamp_gpu_time**(index\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Returns the timestamp in GPU time for the rendering step specified by `index` (in nanoseconds since the engine started). See also [get_captured_timestamp_cpu_time()](class_renderingdevice.md) and [capture_timestamp()](class_renderingdevice.md).

----

[String](class_string.md) **get_captured_timestamp_name**(index\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Returns the timestamp's name for the rendering step specified by `index`. See also [capture_timestamp()](class_renderingdevice.md).

----

[int](class_int.md) **get_captured_timestamps_count**() |const| [🔗](class_renderingdevice.md)

Returns the total number of timestamps (rendering steps) available for profiling.

----

[int](class_int.md) **get_captured_timestamps_frame**() |const| [🔗](class_renderingdevice.md)

Returns the index of the last frame rendered that has rendering timestamps available for querying.

----

[int](class_int.md) **get_device_allocation_count**() |const| [🔗](class_renderingdevice.md)

Returns how many allocations the GPU has performed for internal driver structures.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[int](class_int.md) **get_device_allocs_by_object_type**(type\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Same as [get_device_allocation_count()](class_renderingdevice.md) but filtered for a given object type.

The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If [get_tracked_object_type_count()](class_renderingdevice.md) is 0, then type argument is ignored and always returns 0.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[int](class_int.md) **get_device_memory_by_object_type**(type\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Same as [get_device_total_memory()](class_renderingdevice.md) but filtered for a given object type.

The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If [get_tracked_object_type_count()](class_renderingdevice.md) is 0, then type argument is ignored and always returns 0.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[String](class_string.md) **get_device_name**() |const| [🔗](class_renderingdevice.md)

Returns the name of the video adapter (e.g. "GeForce GTX 1080/PCIe/SSE2"). Equivalent to [RenderingServer.get_video_adapter_name()](class_renderingserver.md). See also [get_device_vendor_name()](class_renderingdevice.md).

----

[String](class_string.md) **get_device_pipeline_cache_uuid**() |const| [🔗](class_renderingdevice.md)

Returns the universally unique identifier for the pipeline cache. This is used to cache shader files on disk, which avoids shader recompilations on subsequent engine runs. This UUID varies depending on the graphics card model, but also the driver version. Therefore, updating graphics drivers will invalidate the shader cache.

----

[int](class_int.md) **get_device_total_memory**() |const| [🔗](class_renderingdevice.md)

Returns how much bytes the GPU is using.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[String](class_string.md) **get_device_vendor_name**() |const| [🔗](class_renderingdevice.md)

Returns the vendor of the video adapter (e.g. "NVIDIA Corporation"). Equivalent to [RenderingServer.get_video_adapter_vendor()](class_renderingserver.md). See also [get_device_name()](class_renderingdevice.md).

----

[int](class_int.md) **get_driver_allocation_count**() |const| [🔗](class_renderingdevice.md)

Returns how many allocations the GPU driver has performed for internal driver structures.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[int](class_int.md) **get_driver_allocs_by_object_type**(type\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Same as [get_driver_allocation_count()](class_renderingdevice.md) but filtered for a given object type.

The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If [get_tracked_object_type_count()](class_renderingdevice.md) is 0, then type argument is ignored and always returns 0.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[String](class_string.md) **get_driver_and_device_memory_report**() |const| [🔗](class_renderingdevice.md)

Returns string report in CSV format using the following methods:

- [get_tracked_object_name()](class_renderingdevice.md)

- [get_tracked_object_type_count()](class_renderingdevice.md)

- [get_driver_total_memory()](class_renderingdevice.md)

- [get_driver_allocation_count()](class_renderingdevice.md)

- [get_driver_memory_by_object_type()](class_renderingdevice.md)

- [get_driver_allocs_by_object_type()](class_renderingdevice.md)

- [get_device_total_memory()](class_renderingdevice.md)

- [get_device_allocation_count()](class_renderingdevice.md)

- [get_device_memory_by_object_type()](class_renderingdevice.md)

- [get_device_allocs_by_object_type()](class_renderingdevice.md)

This is only used by Vulkan in debug builds. Godot must also be started with the `--extra-gpu-memory-tracking` [command line argument](../tutorials/editor/command_line_tutorial.md).

----

[int](class_int.md) **get_driver_memory_by_object_type**(type\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Same as [get_driver_total_memory()](class_renderingdevice.md) but filtered for a given object type.

The type argument must be in range `[0; get_tracked_object_type_count - 1]`. If [get_tracked_object_type_count()](class_renderingdevice.md) is 0, then type argument is ignored and always returns 0.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[int](class_int.md) **get_driver_resource**(resource\: [DriverResource](class_renderingdevice.md), rid\: [RID](class_rid.md), index\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Returns the unique identifier of the driver `resource` for the specified `rid`. Some driver resource types ignore the specified `rid`. `index` is always ignored but must be specified anyway.

----

[int](class_int.md) **get_driver_total_memory**() |const| [🔗](class_renderingdevice.md)

Returns how much bytes the GPU driver is using for internal driver structures.

This is only used by Vulkan in debug builds and can return 0 when this information is not tracked or unknown.

----

[int](class_int.md) **get_frame_delay**() |const| [🔗](class_renderingdevice.md)

Returns the frame count kept by the graphics API. Higher values result in higher input lag, but with more consistent throughput. For the main **RenderingDevice**, frames are cycled (usually 3 with triple-buffered V-Sync enabled). However, local **RenderingDevice**s only have 1 frame.

----

[int](class_int.md) **get_memory_usage**(type\: [MemoryType](class_renderingdevice.md)) |const| [🔗](class_renderingdevice.md)

Returns the memory usage in bytes corresponding to the given `type`. When using Vulkan, these statistics are calculated by [Vulkan Memory Allocator](https://github.com/GPUOpen-LibrariesAndSDKs/VulkanMemoryAllocator).

----

[String](class_string.md) **get_perf_report**() |const| [🔗](class_renderingdevice.md)

Returns a string with a performance report from the past frame. Updates every frame.

----

[String](class_string.md) **get_tracked_object_name**(type_index\: [int](class_int.md)) |const| [🔗](class_renderingdevice.md)

Returns the name of the type of object for the given `type_index`. This value must be in range `[0; get_tracked_object_type_count - 1]`. If [get_tracked_object_type_count()](class_renderingdevice.md) is 0, then type argument is ignored and always returns the same string.

The return value is important because it gives meaning to the types passed to [get_driver_memory_by_object_type()](class_renderingdevice.md), [get_driver_allocs_by_object_type()](class_renderingdevice.md), [get_device_memory_by_object_type()](class_renderingdevice.md), and [get_device_allocs_by_object_type()](class_renderingdevice.md). Examples of strings it can return (not exhaustive):

- DEVICE_MEMORY

- PIPELINE_CACHE

- SWAPCHAIN_KHR

- COMMAND_POOL

Thus if e.g. `get_tracked_object_name(5)` returns "COMMAND_POOL", then `get_device_memory_by_object_type(5)` returns the bytes used by the GPU for command pools.

This is only used by Vulkan in debug builds. Godot must also be started with the `--extra-gpu-memory-tracking` [command line argument](../tutorials/editor/command_line_tutorial.md).

----

[int](class_int.md) **get_tracked_object_type_count**() |const| [🔗](class_renderingdevice.md)

Returns how many types of trackable objects there are.

This is only used by Vulkan in debug builds. Godot must also be started with the `--extra-gpu-memory-tracking` [command line argument](../tutorials/editor/command_line_tutorial.md).

----

[bool](class_bool.md) **has_feature**(feature\: [Features](class_renderingdevice.md)) |const| [🔗](class_renderingdevice.md)

Returns `true` if the `feature` is supported by the GPU.

----

[RID](class_rid.md) **hit_sbt_create**(raytracing_pipeline\: [RID](class_rid.md), initial_hit_group_capacity\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Creates a new hit shader binding table (SBT). It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when the `raytracing_pipeline` is freed.

The hit SBT resizes itself as needed. `initial_hit_group_capacity` is used to allocate the initial backing memory.

----

[int](class_int.md) **hit_sbt_range_alloc**(hit_sbt\: [RID](class_rid.md), hit_group_count\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Allocates a contiguous range of SBT entries from `hit_sbt`.

The returned value should be assigned to [RDAccelerationStructureInstance.hit_sbt_range](class_rdaccelerationstructureinstance.md).

During ray traversal, hit group index is computed as:

(geometry index in [RDAccelerationStructureInstance.blas](class_rdaccelerationstructureinstance.md))

× (SBT stride used in `traceRayEXT`)

+ (SBT offset used in `traceRayEXT`)

+ (range offset)

`hit_group_count` must be large enough to cover all SBT entries that may be indexed by this equation. This typically corresponds to:

(geometry count in [RDAccelerationStructureInstance.blas](class_rdaccelerationstructureinstance.md))

× (SBT stride used in `traceRayEXT`)

The allocated range is uninitialized and must be filled using [hit_sbt_range_update()](class_renderingdevice.md).

----

[Error](class_@globalscope.md) **hit_sbt_range_free**(hit_sbt\: [RID](class_rid.md), range\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Frees a hit SBT range previously allocated with [hit_sbt_range_alloc()](class_renderingdevice.md).

The range must not be in use by any acceleration structure after being freed.

----

[Error](class_@globalscope.md) **hit_sbt_range_update**(hit_sbt\: [RID](class_rid.md), range\: [int](class_int.md), offset\: [int](class_int.md), hit_group_indices\: [PackedInt32Array](class_packedint32array.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Updates the contents of a hit SBT range.

`hit_group_indices` specifies indices into the hit group array provided in [raytracing_pipeline_create()](class_renderingdevice.md).

The `offset` parameter specifies where within the allocated range the writing begins. This allows partial updates of a range. However, the complete range must be fully initialized before it is used in a raytracing dispatch.

----

[Error](class_@globalscope.md) **hit_sbt_set_pipeline**(hit_sbt\: [RID](class_rid.md), raytracing_pipeline\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Sets a new `raytracing_pipeline` for `hit_sbt`.

The new pipeline must be a superset of the previous one. Existing hit groups must keep the same order and new hit groups should be appended to the end. This preserves existing SBT entries.

The previous pipeline must remain valid during the call.

----

[RID](class_rid.md) **index_array_create**(index_buffer\: [RID](class_rid.md), index_offset\: [int](class_int.md), index_count\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Creates a new index array. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when the `index_buffer` is freed.

----

[RID](class_rid.md) **index_buffer_create**(size_indices\: [int](class_int.md), format\: [IndexBufferFormat](class_renderingdevice.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), use_restart_indices\: [bool](class_bool.md) = false, creation_bits\: |bitfield|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) [🔗](class_renderingdevice.md)

Creates a new index buffer. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[int](class_int.md) **limit_get**(limit\: [Limit](class_renderingdevice.md)) |const| [🔗](class_renderingdevice.md)

Returns the value of the specified `limit`. This limit varies depending on the current graphics hardware (and sometimes the driver version). If the given limit is exceeded, rendering errors will occur.

Limits for various graphics hardware can be found in the [Vulkan Hardware Database](https://vulkan.gpuinfo.org/).

----

[int](class_int.md) **raytracing_list_begin**() [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Starts a list of raytracing commands. The returned value should be passed to other `raytracing_list_*` functions.

Multiple raytracing lists cannot be created at the same time; you must finish the previous raytracing list first using [raytracing_list_end()](class_renderingdevice.md).

A simple raytracing operation might look like this (code is not a complete example):

```gdscript
var rd = RenderingDevice.new()
assert(rd.has_feature(RenderingDevice.SUPPORTS_RAYTRACING_PIPELINE))

# Create a BLAS for a mesh.
var geometry = RDAccelerationStructureGeometry.new()
geometry.flags = RenderingDevice.ACCELERATION_STRUCTURE_GEOMETRY_OPAQUE_BIT
geometry.vertex_buffer = vertex_buffer
geometry.vertex_stride = 12
geometry.vertex_format = RenderingDevice.DATA_FORMAT_R32G32B32_SFLOAT
geometry.vertex_count = 3
geometry.index_buffer = index_buffer
geometry.index_count = 3
geometries.push_back(geometry)

blas = rd.blas_create([geometry], 0)

# Create TLAS.
tlas = rd.tlas_create(1, 0)

# Build acceleration structures.
rd.blas_build(blas)

var instance = RDAccelerationStructureInstance.new()
instance.blas = blas

instance.hit_sbt_range = rd.hit_sbt_range_alloc(hit_sbt, 1)
rd.hit_sbt_range_update(hit_sbt, instance.hit_sbt_range, 0, [0])

rd.tlas_build(tlas, [instance])

var raylist = rd.raytracing_list_begin()

# Bind pipeline and uniforms.
rd.raytracing_list_bind_raytracing_pipeline(raylist, raytracing_pipeline)
rd.raytracing_list_bind_uniform_set(raylist, uniform_set, 0)

# Trace rays.
var width = get_viewport().size.x
var height = get_viewport().size.y
rd.raytracing_list_trace_rays(raylist, 0, hit_sbt, width, height, 1)

rd.raytracing_list_end()
```

----

|void| **raytracing_list_bind_raytracing_pipeline**(raytracing_list\: [int](class_int.md), raytracing_pipeline\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Binds `raytracing_pipeline` to the specified `raytracing_list`.

----

|void| **raytracing_list_bind_uniform_set**(raytracing_list\: [int](class_int.md), uniform_set\: [RID](class_rid.md), set_index\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Binds the `uniform_set` to this `raytracing_list`.

----

|void| **raytracing_list_end**() [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Finishes a list of raytracing commands created with the `raytracing_*` methods.

----

|void| **raytracing_list_set_push_constant**(raytracing_list\: [int](class_int.md), buffer\: [PackedByteArray](class_packedbytearray.md), size_bytes\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Sets the push constant data to `buffer` for the specified `raytracing_list`. The shader determines how this binary data is used. The buffer's size in bytes must also be specified in `size_bytes` (this can be obtained by calling the [PackedByteArray.size()](class_packedbytearray.md) method on the passed `buffer`).

----

|void| **raytracing_list_trace_rays**(raytracing_list\: [int](class_int.md), raygen_shader_index\: [int](class_int.md), hit_sbt\: [RID](class_rid.md), width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Initializes a raytracing dispatch for `raytracing_list`, launching `width` × `height` × `depth` rays.

`raygen_shader_index` selects the ray generation shader from the pipeline bound with [raytracing_list_bind_raytracing_pipeline()](class_renderingdevice.md).

`hit_sbt` must use the same pipeline bound to `raytracing_list`.

----

[RID](class_rid.md) **raytracing_pipeline_create**(raygen_shaders\: [Array](class_array.md)\[[RDPipelineShader](class_rdpipelineshader.md)\], miss_shaders\: [Array](class_array.md)\[[RDPipelineShader](class_rdpipelineshader.md)\], hit_groups\: [Array](class_array.md)\[[RDHitGroup](class_rdhitgroup.md)\], max_trace_recursion_depth\: [int](class_int.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Creates a new raytracing pipeline. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

Each shader must provide the required stage. All stages must use compatible pipeline layouts. The pipeline selects the required stage from each shader.

Input order defines stable indices used by the API:

- `raygen_shaders` is indexed in [raytracing_list_trace_rays()](class_renderingdevice.md).

- `miss_shaders` is indexed in `traceRayEXT`.

- `hit_groups` is indexed in [hit_sbt_range_update()](class_renderingdevice.md).

----

[bool](class_bool.md) **raytracing_pipeline_is_valid**(raytracing_pipeline\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Returns `true` if the raytracing pipeline specified by the `raytracing_pipeline` RID is valid, `false` otherwise.

----

[RID](class_rid.md) **render_pipeline_create**(shader\: [RID](class_rid.md), framebuffer_format\: [int](class_int.md), vertex_format\: [int](class_int.md), primitive\: [RenderPrimitive](class_renderingdevice.md), rasterization_state\: [RDPipelineRasterizationState](class_rdpipelinerasterizationstate.md), multisample_state\: [RDPipelineMultisampleState](class_rdpipelinemultisamplestate.md), stencil_state\: [RDPipelineDepthStencilState](class_rdpipelinedepthstencilstate.md), color_blend_state\: [RDPipelineColorBlendState](class_rdpipelinecolorblendstate.md), dynamic_state_flags\: |bitfield|\[[PipelineDynamicStateFlags](class_renderingdevice.md)\] = 0, for_render_pass\: [int](class_int.md) = 0, specialization_constants\: [Array](class_array.md)\[[RDPipelineSpecializationConstant](class_rdpipelinespecializationconstant.md)\] = []) [🔗](class_renderingdevice.md)

Creates a new render pipeline. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when the `shader` is freed.

----

[bool](class_bool.md) **render_pipeline_is_valid**(render_pipeline\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns `true` if the render pipeline specified by the `render_pipeline` RID is valid, `false` otherwise.

----

[RID](class_rid.md) **sampler_create**(state\: [RDSamplerState](class_rdsamplerstate.md)) [🔗](class_renderingdevice.md)

Creates a new sampler. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[bool](class_bool.md) **sampler_is_format_supported_for_filter**(format\: [DataFormat](class_renderingdevice.md), sampler_filter\: [SamplerFilter](class_renderingdevice.md)) |const| [🔗](class_renderingdevice.md)

Returns `true` if implementation supports using a texture of `format` with the given `sampler_filter`.

----

[int](class_int.md) **screen_get_framebuffer_format**(screen\: [int](class_int.md) = 0) |const| [🔗](class_renderingdevice.md)

Returns the framebuffer format of the given screen.

**Note:** Only the main **RenderingDevice** returned by [RenderingServer.get_rendering_device()](class_renderingserver.md) has a format. If called on a local **RenderingDevice**, this method prints an error and returns [INVALID_ID](class_renderingdevice.md).

----

[int](class_int.md) **screen_get_height**(screen\: [int](class_int.md) = 0) |const| [🔗](class_renderingdevice.md)

Returns the window height matching the graphics API context for the given window ID (in pixels). Despite the parameter being named `screen`, this returns the *window* size. See also [screen_get_width()](class_renderingdevice.md).

**Note:** Only the main **RenderingDevice** returned by [RenderingServer.get_rendering_device()](class_renderingserver.md) has a height. If called on a local **RenderingDevice**, this method prints an error and returns [INVALID_ID](class_renderingdevice.md).

----

[int](class_int.md) **screen_get_width**(screen\: [int](class_int.md) = 0) |const| [🔗](class_renderingdevice.md)

Returns the window width matching the graphics API context for the given window ID (in pixels). Despite the parameter being named `screen`, this returns the *window* size. See also [screen_get_height()](class_renderingdevice.md).

**Note:** Only the main **RenderingDevice** returned by [RenderingServer.get_rendering_device()](class_renderingserver.md) has a width. If called on a local **RenderingDevice**, this method prints an error and returns [INVALID_ID](class_renderingdevice.md).

----

|void| **set_resource_name**(id\: [RID](class_rid.md), name\: [String](class_string.md)) [🔗](class_renderingdevice.md)

Sets the resource name for `id` to `name`. This is used for debugging with third-party tools such as [RenderDoc](https://renderdoc.org/).

The following types of resources can be named: texture, sampler, vertex buffer, index buffer, uniform buffer, texture buffer, storage buffer, uniform set buffer, shader, render pipeline and compute pipeline. Framebuffers cannot be named. Attempting to name an incompatible resource type will print an error.

**Note:** Resource names are only set when the engine runs in verbose mode ([OS.is_stdout_verbose()](class_os.md) = `true`), or when using an engine build compiled with the `dev_mode=yes` SCons option. The graphics driver must also support the `VK_EXT_DEBUG_UTILS_EXTENSION_NAME` Vulkan extension for named resources to work.

----

[PackedByteArray](class_packedbytearray.md) **shader_compile_binary_from_spirv**(spirv_data\: [RDShaderSPIRV](class_rdshaderspirv.md), name\: [String](class_string.md) = "") [🔗](class_renderingdevice.md)

Compiles a binary shader from `spirv_data` and returns the compiled binary data as a [PackedByteArray](class_packedbytearray.md). This compiled shader is specific to the GPU model and driver version used; it will not work on different GPU models or even different driver versions. See also [shader_compile_spirv_from_source()](class_renderingdevice.md).

`name` is an optional human-readable name that can be given to the compiled shader for organizational purposes.

----

[RDShaderSPIRV](class_rdshaderspirv.md) **shader_compile_spirv_from_source**(shader_source\: [RDShaderSource](class_rdshadersource.md), allow_cache\: [bool](class_bool.md) = true) [🔗](class_renderingdevice.md)

Compiles a SPIR-V from the shader source code in `shader_source` and returns the SPIR-V as an [RDShaderSPIRV](class_rdshaderspirv.md). This intermediate language shader is portable across different GPU models and driver versions, but cannot be run directly by GPUs until compiled into a binary shader using [shader_compile_binary_from_spirv()](class_renderingdevice.md).

If `allow_cache` is `true`, make use of the shader cache generated by Godot. This avoids a potentially lengthy shader compilation step if the shader is already in cache. If `allow_cache` is `false`, Godot's shader cache is ignored and the shader will always be recompiled.

----

[RID](class_rid.md) **shader_create_from_bytecode**(binary_data\: [PackedByteArray](class_packedbytearray.md), placeholder_rid\: [RID](class_rid.md) = RID()) [🔗](class_renderingdevice.md)

Creates a new shader instance from a binary compiled shader. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method. See also [shader_compile_binary_from_spirv()](class_renderingdevice.md) and [shader_create_from_spirv()](class_renderingdevice.md).

----

[RID](class_rid.md) **shader_create_from_spirv**(spirv_data\: [RDShaderSPIRV](class_rdshaderspirv.md), name\: [String](class_string.md) = "") [🔗](class_renderingdevice.md)

Creates a new shader instance from SPIR-V intermediate code. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method. See also [shader_compile_spirv_from_source()](class_renderingdevice.md) and [shader_create_from_bytecode()](class_renderingdevice.md).

----

[RID](class_rid.md) **shader_create_placeholder**() [🔗](class_renderingdevice.md)

Create a placeholder RID by allocating an RID without initializing it for use in [shader_create_from_bytecode()](class_renderingdevice.md). This allows you to create an RID for a shader and pass it around, but defer compiling the shader to a later time.

----

[int](class_int.md) **shader_get_vertex_input_attribute_mask**(shader\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns the internal vertex input mask. Internally, the vertex input mask is an unsigned integer consisting of the locations (specified in GLSL via. `layout(location = ...)`) of the input variables (specified in GLSL by the `in` keyword).

----

[RID](class_rid.md) **storage_buffer_create**(size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), usage\: |bitfield|\[[StorageBufferUsage](class_renderingdevice.md)\] = 0, creation_bits\: |bitfield|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) [🔗](class_renderingdevice.md)

Creates a [storage buffer](https://vkguide.dev/docs/chapter-4/storage_buffers/) with the specified `data` and `usage`. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

|void| **submit**() [🔗](class_renderingdevice.md)

Pushes the frame setup and draw command buffers then marks the local device as currently processing (which allows calling [sync()](class_renderingdevice.md)).

**Note:** Only available in local RenderingDevices.

----

|void| **sync**() [🔗](class_renderingdevice.md)

Forces a synchronization between the CPU and GPU, which may be required in certain cases. Only call this when needed, as CPU-GPU synchronization has a performance cost.

**Note:** Only available in local RenderingDevices.

**Note:** [sync()](class_renderingdevice.md) can only be called after a [submit()](class_renderingdevice.md).

----

[RID](class_rid.md) **texture_buffer_create**(size_bytes\: [int](class_int.md), format\: [DataFormat](class_renderingdevice.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray()) [🔗](class_renderingdevice.md)

Creates a new texture buffer. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[Error](class_@globalscope.md) **texture_clear**(texture\: [RID](class_rid.md), color\: [Color](class_color.md), base_mipmap\: [int](class_int.md), mipmap_count\: [int](class_int.md), base_layer\: [int](class_int.md), layer_count\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Clears the specified `texture` by replacing all of its pixels with the specified `color`. `base_mipmap` and `mipmap_count` determine which mipmaps of the texture are affected by this clear operation, while `base_layer` and `layer_count` determine which layers of a 3D texture (or texture array) are affected by this clear operation. For 2D textures (which only have one layer by design), `base_layer` must be `0` and `layer_count` must be `1`.

**Note:** `texture` can't be cleared while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to [FINAL_ACTION_CONTINUE](class_renderingdevice.md)) to clear this texture.

----

[Error](class_@globalscope.md) **texture_copy**(from_texture\: [RID](class_rid.md), to_texture\: [RID](class_rid.md), from_pos\: [Vector3](class_vector3.md), to_pos\: [Vector3](class_vector3.md), size\: [Vector3](class_vector3.md), src_mipmap\: [int](class_int.md), dst_mipmap\: [int](class_int.md), src_layer\: [int](class_int.md), dst_layer\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Copies the `from_texture` to `to_texture` with the specified `from_pos`, `to_pos` and `size` coordinates. For 2-dimensional textures, `from_pos` and `to_pos` must have a Z axis of `0`, and `size` must have a Z axis of `1`. Source and destination mipmaps/layers must also be specified, with these parameters being `0` for textures without mipmaps or single-layer textures. Returns [@GlobalScope.OK](class_@globalscope.md) if the texture copy was successful or [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) otherwise.

**Note:** `from_texture` texture can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to [FINAL_ACTION_CONTINUE](class_renderingdevice.md)) to copy this texture.

**Note:** `from_texture` texture requires the [TEXTURE_USAGE_CAN_COPY_FROM_BIT](class_renderingdevice.md) to be retrieved.

**Note:** `to_texture` can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to [FINAL_ACTION_CONTINUE](class_renderingdevice.md)) to copy this texture.

**Note:** `to_texture` requires the [TEXTURE_USAGE_CAN_COPY_TO_BIT](class_renderingdevice.md) to be retrieved.

**Note:** `from_texture` and `to_texture` must be of the same type (color or depth).

----

[RID](class_rid.md) **texture_create**(format\: [RDTextureFormat](class_rdtextureformat.md), view\: [RDTextureView](class_rdtextureview.md), data\: [Array](class_array.md)\[[PackedByteArray](class_packedbytearray.md)\] = []) [🔗](class_renderingdevice.md)

Creates a new texture. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

**Note:** `data` takes an [Array](class_array.md) of [PackedByteArray](class_packedbytearray.md)s. For [TEXTURE_TYPE_1D](class_renderingdevice.md), [TEXTURE_TYPE_2D](class_renderingdevice.md), and [TEXTURE_TYPE_3D](class_renderingdevice.md) types, this array should only have one element, a [PackedByteArray](class_packedbytearray.md) containing all the data for the texture. For `_ARRAY` and `_CUBE` types, the length should be the same as the number of [RDTextureFormat.array_layers](class_rdtextureformat.md) in `format`.

**Note:** Not to be confused with [RenderingServer.texture_2d_create()](class_renderingserver.md), which creates the Godot-specific [Texture2D](class_texture2d.md) resource as opposed to the graphics API's own texture type.

----

[RID](class_rid.md) **texture_create_from_extension**(type\: [TextureType](class_renderingdevice.md), format\: [DataFormat](class_renderingdevice.md), samples\: [TextureSamples](class_renderingdevice.md), usage_flags\: |bitfield|\[[TextureUsageBits](class_renderingdevice.md)\], image\: [int](class_int.md), width\: [int](class_int.md), height\: [int](class_int.md), depth\: [int](class_int.md), layers\: [int](class_int.md), mipmaps\: [int](class_int.md) = 1) [🔗](class_renderingdevice.md)

Returns an RID for an existing `image` (`VkImage`) with the given `type`, `format`, `samples`, `usage_flags`, `width`, `height`, `depth`, `layers`, and `mipmaps`. This can be used to allow Godot to render onto foreign images.

----

[RID](class_rid.md) **texture_create_shared**(view\: [RDTextureView](class_rdtextureview.md), with_texture\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Creates a shared texture using the specified `view` and the texture information from `with_texture`.

This will be freed automatically when the `with_texture` is freed.

----

[RID](class_rid.md) **texture_create_shared_from_slice**(view\: [RDTextureView](class_rdtextureview.md), with_texture\: [RID](class_rid.md), layer\: [int](class_int.md), mipmap\: [int](class_int.md), mipmaps\: [int](class_int.md) = 1, slice_type\: [TextureSliceType](class_renderingdevice.md) = 0, layers\: [int](class_int.md) = 0) [🔗](class_renderingdevice.md)

Creates a shared texture using the specified `view` and the texture information from `with_texture`'s `layer` and `mipmap`. The number of included mipmaps from the original texture can be controlled using the `mipmaps` parameter. The `layers` parameter controls the number of included layers from the original texture for 2D texture arrays, and must be `0` for all other texture types. If `layers` is `0` for a 2D texture array, `layer` must also be `0`, and all available layers will be included. Only relevant for textures with multiple layers, such as 3D textures, texture arrays and cubemaps. For single-layer textures, use [texture_create_shared()](class_renderingdevice.md).

For 2D textures (which only have one layer), `layer` must be `0`.

This will be freed automatically when the `with_texture` is freed.

----

[PackedByteArray](class_packedbytearray.md) **texture_get_data**(texture\: [RID](class_rid.md), layer\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Returns the `texture` data for the specified `layer` as raw binary data. For 2D textures (which only have one layer), `layer` must be `0`.

**Note:** `texture` can't be retrieved while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to [FINAL_ACTION_CONTINUE](class_renderingdevice.md)) to retrieve this texture. Otherwise, an error is printed and an empty [PackedByteArray](class_packedbytearray.md) is returned.

**Note:** `texture` requires the [TEXTURE_USAGE_CAN_COPY_FROM_BIT](class_renderingdevice.md) to be retrieved. Otherwise, an error is printed and an empty [PackedByteArray](class_packedbytearray.md) is returned.

**Note:** This method will block the GPU from working until the data is retrieved. Refer to [texture_get_data_async()](class_renderingdevice.md) for an alternative that returns the data in more performant way.

----

[Error](class_@globalscope.md) **texture_get_data_async**(texture\: [RID](class_rid.md), layer\: [int](class_int.md), callback\: [Callable](class_callable.md)) [🔗](class_renderingdevice.md)

Asynchronous version of [texture_get_data()](class_renderingdevice.md). RenderingDevice will call `callback` in a certain amount of frames with the data the texture had at the time of the request.

**Note:** At the moment, the delay corresponds to the amount of frames specified by [ProjectSettings.rendering/rendering_device/vsync/frame_queue_size](class_projectsettings.md).

**Note:** Downloading large textures can have a prohibitive cost for real-time even when using the asynchronous method due to hardware bandwidth limitations. When dealing with large resources, you can adjust settings such as [ProjectSettings.rendering/rendering_device/staging_buffer/texture_download_region_size_px](class_projectsettings.md) and [ProjectSettings.rendering/rendering_device/staging_buffer/block_size_kb](class_projectsettings.md) to improve the transfer speed at the cost of extra memory.

```
func _texture_get_data_callback(array):
    value = array.decode_u32(0)

...

rd.texture_get_data_async(texture, 0, _texture_get_data_callback)
```

----

[RDTextureFormat](class_rdtextureformat.md) **texture_get_format**(texture\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns the data format used to create this texture.

----

[int](class_int.md) **texture_get_native_handle**(texture\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

**Deprecated:** Use [get_driver_resource()](class_renderingdevice.md) with [DRIVER_RESOURCE_TEXTURE](class_renderingdevice.md) instead.

Returns the internal graphics handle for this texture object. For use when communicating with third-party APIs mostly with GDExtension.

**Note:** This function returns a `uint64_t` which internally maps to a `GLuint` (OpenGL) or `VkImage` (Vulkan).

----

[TextureSamples](class_renderingdevice.md) **texture_get_nearest_supported_samples**(format\: [RDTextureFormat](class_rdtextureformat.md)) [🔗](class_renderingdevice.md)

Returns the sample count that [texture_create()](class_renderingdevice.md) will use for `format`. This is [RDTextureFormat.samples](class_rdtextureformat.md) if the driver supports that sample count for the format and usage, otherwise the nearest lower supported sample count. Use this to know the actual sample count in advance, for example when choosing a matching sample count for shaders or pipelines.

----

[bool](class_bool.md) **texture_is_discardable**(texture\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns `true` if the `texture` is discardable, `false` otherwise. See [RDTextureFormat](class_rdtextureformat.md) or [texture_set_discardable()](class_renderingdevice.md).

----

[bool](class_bool.md) **texture_is_format_supported_for_usage**(format\: [DataFormat](class_renderingdevice.md), usage_flags\: |bitfield|\[[TextureUsageBits](class_renderingdevice.md)\]) |const| [🔗](class_renderingdevice.md)

Returns `true` if the specified `format` is supported for the given `usage_flags`, `false` otherwise.

----

[bool](class_bool.md) **texture_is_shared**(texture\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns `true` if the `texture` is shared, `false` otherwise. See [RDTextureView](class_rdtextureview.md).

----

[bool](class_bool.md) **texture_is_valid**(texture\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Returns `true` if the `texture` is valid, `false` otherwise.

----

[Error](class_@globalscope.md) **texture_resolve_multisample**(from_texture\: [RID](class_rid.md), to_texture\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Resolves the `from_texture` texture onto `to_texture` with multisample antialiasing enabled. This must be used when rendering a framebuffer for MSAA to work. Returns [@GlobalScope.OK](class_@globalscope.md) if successful, [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) otherwise.

**Note:** `from_texture` and `to_texture` textures must have the same dimension, format and type (color or depth).

**Note:** `from_texture` can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to [FINAL_ACTION_CONTINUE](class_renderingdevice.md)) to resolve this texture.

**Note:** `from_texture` requires the [TEXTURE_USAGE_CAN_COPY_FROM_BIT](class_renderingdevice.md) to be retrieved.

**Note:** `from_texture` must be multisampled and must also be 2D (or a slice of a 3D/cubemap texture).

**Note:** `to_texture` can't be copied while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to [FINAL_ACTION_CONTINUE](class_renderingdevice.md)) to resolve this texture.

**Note:** `to_texture` texture requires the [TEXTURE_USAGE_CAN_COPY_TO_BIT](class_renderingdevice.md) to be retrieved.

**Note:** `to_texture` texture must **not** be multisampled and must also be 2D (or a slice of a 3D/cubemap texture).

----

|void| **texture_set_discardable**(texture\: [RID](class_rid.md), discardable\: [bool](class_bool.md)) [🔗](class_renderingdevice.md)

Updates the discardable property of `texture`.

If a texture is discardable, its contents do not need to be preserved between frames. This flag is only relevant when the texture is used as target in a draw list.

This information is used by **RenderingDevice** to figure out if a texture's contents can be discarded, eliminating unnecessary writes to memory and boosting performance.

----

[Error](class_@globalscope.md) **texture_update**(texture\: [RID](class_rid.md), layer\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md)) [🔗](class_renderingdevice.md)

Updates texture data with new data, replacing the previous data in place. The updated texture data must have the same dimensions and format. For 2D textures (which only have one layer), `layer` must be `0`. Returns [@GlobalScope.OK](class_@globalscope.md) if the update was successful, [@GlobalScope.ERR_INVALID_PARAMETER](class_@globalscope.md) otherwise.

**Note:** Updating textures is forbidden during creation of a draw or compute list.

**Note:** The existing `texture` can't be updated while a draw list that uses it as part of a framebuffer is being created. Ensure the draw list is finalized (and that the color/depth texture using it is not set to [FINAL_ACTION_CONTINUE](class_renderingdevice.md)) to update this texture.

**Note:** The existing `texture` requires the [TEXTURE_USAGE_CAN_UPDATE_BIT](class_renderingdevice.md) to be updatable.

----

[Error](class_@globalscope.md) **tlas_build**(tlas\: [RID](class_rid.md), instances\: [Array](class_array.md)\[[RDAccelerationStructureInstance](class_rdaccelerationstructureinstance.md)\]) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Builds the `tlas`. The contents of previous builds are discarded.

Any BLAS provided through the [RDAccelerationStructureInstance.blas](class_rdaccelerationstructureinstance.md) member must already have been built using the [blas_build()](class_renderingdevice.md) method.

The number of instances can be equal to or smaller than the maximum instance count provided in the [tlas_create()](class_renderingdevice.md) method.

**Note:** Freeing or rebuilding any of the provided BLASes after this method invalidates the TLAS and requires it to be rebuilt.

----

[RID](class_rid.md) **tlas_create**(max_instance_count\: [int](class_int.md), flags\: |bitfield|\[[AccelerationStructureFlagBits](class_renderingdevice.md)\]) [🔗](class_renderingdevice.md)

**Experimental:** This method may be changed or removed in future versions.

Creates a new Top-Level Acceleration Structure (TLAS). It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[RID](class_rid.md) **uniform_buffer_create**(size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), creation_bits\: |bitfield|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) [🔗](class_renderingdevice.md)

Creates a new uniform buffer. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[RID](class_rid.md) **uniform_set_create**(uniforms\: [Array](class_array.md)\[[RDUniform](class_rduniform.md)\], shader\: [RID](class_rid.md), shader_set\: [int](class_int.md)) [🔗](class_renderingdevice.md)

Creates a new uniform set. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when the `shader` or any of the RIDs in the `uniforms` is freed.

----

[bool](class_bool.md) **uniform_set_is_valid**(uniform_set\: [RID](class_rid.md)) [🔗](class_renderingdevice.md)

Checks if the `uniform_set` is valid, i.e. is owned.

----

[RID](class_rid.md) **vertex_array_create**(vertex_count\: [int](class_int.md), vertex_format\: [int](class_int.md), src_buffers\: [Array](class_array.md)\[[RID](class_rid.md)\], offsets\: [PackedInt64Array](class_packedint64array.md) = PackedInt64Array()) [🔗](class_renderingdevice.md)

Creates a vertex array based on the specified buffers. Optionally, `offsets` (in bytes) may be defined for each buffer.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

This will be freed automatically when any of the `src_buffers` is freed.

----

[RID](class_rid.md) **vertex_buffer_create**(size_bytes\: [int](class_int.md), data\: [PackedByteArray](class_packedbytearray.md) = PackedByteArray(), creation_bits\: |bitfield|\[[BufferCreationBits](class_renderingdevice.md)\] = 0) [🔗](class_renderingdevice.md)

Creates a new vertex buffer. It can be accessed with the RID that is returned.

Once finished with your RID, you will want to free the RID using the RenderingDevice's [free_rid()](class_renderingdevice.md) method.

----

[int](class_int.md) **vertex_format_create**(vertex_descriptions\: [Array](class_array.md)\[[RDVertexAttribute](class_rdvertexattribute.md)\]) [🔗](class_renderingdevice.md)

Creates a new vertex format with the specified `vertex_descriptions`. Returns a unique vertex format ID corresponding to the newly created vertex format.
