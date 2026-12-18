---
title: "Particle sub-emitters"
tags:
  - godot
  - godot/manual
roles:
  - miyazaki
  - indiano
vault_kind: guide
vault_source: godotengine/godot-docs
vault_source_path: tutorials/3d/particles/subemitters.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/tutorials/3d/particles/subemitters.rst
vault_page_url: https://docs.godotengine.org/en/latest/tutorials/3d/particles/subemitters.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "CC-BY-3.0 (prose)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ab54bb265ed61063b76f8a9fbb891fb488f1d70d5eec86e2e30a8ef83d120ad3
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# Particle sub-emitters

*[image not included: Chained sub-emitters]*

Sometimes a visual effect cannot be created with a single particle system alone.
Sometimes a particle system needs to be spawned as a response to something that happens in
another particle system. Fireworks are a good example of that. They usually consist of
several stages of explosions that happen in sequence. Sub-emitters are a good way to achieve
this kind of effect.

*[image not included: Assign sub-emitter]*

*[image not included: List particle systems]*

A sub-emitter is a particle system that spawns as a child of another particle system.
You can add sub-emitters to sub-emitters, chaining particle effects as deep as you like.

To create a sub-emitter, you need at least two particle systems in the same scene. One of them will be the
parent and one will be set as the child. Find the `Sub Emitter` property on the parent
and click the box next to it to assign the sub-emitter. You will see a list of available particle
systems in the scene. Select one and click the confirmation button.

Particle systems from instantiated scenes can be set as sub-emitters too, as long
as `Editable Children` is enabled on the instantiated scene. This also works the other
way around: You can assign a sub-emitter to a particle system in an instantiated scene,
even one coming from a different instantiated scene.

> **Note**
> When you set a particle system as the sub-emitter of another, the system stops
> emitting, even if the `Emitting` property was checked. Don't worry, it didn't break. This happens
> to every particle system as soon as it becomes a sub-emitter. You also won't be able to
> re-enable the property as long as the particle system is used as a sub-emitter.

> **Warning**
> Even though the parent particle system can be selected from the list of available particle
> systems, a particle system which is its own sub-emitter does not work in Godot. It will
> simply not spawn. The same is true for any other kind of recursive or self-referential
> sub-emitter setup.

## Emitter mode

When you assign a sub-emitter, you don't see it spawn right away. Emitting is disabled
by default and needs to be enabled first. Set the `Mode` property in the `Sub Emitter` group
of the [ParticleProcessMaterial](process_material_properties.md) to something other than `Disabled`.

The emitter mode also determines how many sub-emitter particles are spawned. `Constant`
spawns a single particle at a frequency set by the `Frequency` property. For `At End`
and `At Collision` you can set the amount directly with the `Amount At End` and the
`Amount At Collision` properties.

## Limitations

One thing to keep in mind is that the total number of active particles from the sub-emitter
is always capped by the `Amount` property on the sub-emitter particle system. If you find
that there are not enough particles spawned from the sub-emitter, you might have to increase
the amount in the particle system.

Some emitter properties are ignored when a particle system is spawned as a sub-emitter.
The `Explosiveness` property, for example, has no effect. Depending on the emitter mode,
the particles are either spawned sequentially at fixed intervals or explosively all at once.
