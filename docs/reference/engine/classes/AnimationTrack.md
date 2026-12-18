---
title: "AnimationTrack"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/AnimationTrack.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/AnimationTrack.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/AnimationTrack
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: ec10cd0f8e13fc44e65dc673b504744493f8047b4c422f833f143931f7e5e899
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# AnimationTrack

Controls the playback of an animation on an [`Class.Animator`](Animator.md).

- **Kind:** class
- **Memory category:** Animation
- **Inherits:** Instance
- **Tags:** NotCreatable

## Description

Controls the playback of an animation on an [`Class.Animator`](Animator.md). This object
cannot be created, instead it is returned by the
[`Class.Animator:LoadAnimation()`](Animator.md) method.

## Properties

### AnimationTrack.Animation

The [`Class.Animation`](Animation.md) object that was used to create this
[`Class.AnimationTrack`](AnimationTrack.md).

The [`Class.Animation`](Animation.md) object that was used to create this
[`Class.AnimationTrack`](AnimationTrack.md). To create an [`Class.AnimationTrack`](AnimationTrack.md), you must load
an [`Class.Animation`](Animation.md) object onto an [`Class.Animator`](Animator.md) using the
[`Class.Animator:LoadAnimation()`](Animator.md) method.

- **Type:** `Animation`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** AnimationPlayed
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation

### AnimationTrack.IsPlaying

A read-only property that returns true when the [`Class.AnimationTrack`](AnimationTrack.md) is
playing.

A read-only property that returns true when the [`Class.AnimationTrack`](AnimationTrack.md) is
playing.

This property can be used to check if an animation is already playing
before playing it (as that would cause it to restart). If you want to
obtain all playing [`AnimationTracks`](AnimationTrack.md) on an
[`Class.Animator`](Animator.md) or a [`Class.Humanoid`](Humanoid.md), they should use
[`Class.Animator:GetPlayingAnimationTracks()`](Animator.md)

- **Type:** `boolean`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** AnimationTrack-IsPlaying
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation
- **simulationAccess:** true

### AnimationTrack.Length

A read-only property that returns the length (in seconds) of an
[`Class.AnimationTrack`](AnimationTrack.md). This will return `0` until the animation has fully
loaded and thus may not be immediately available.

A read-only property that returns the length (in seconds) of an
[`Class.AnimationTrack`](AnimationTrack.md). This will return `0` until the animation has fully
loaded and thus may not be immediately available.

When the [`Class.AnimationTrack.Speed`](AnimationTrack.md) of an [`Class.AnimationTrack`](AnimationTrack.md) is
equal to `1`, the animation will take [`Class.AnimationTrack.Length`](AnimationTrack.md) (in
seconds) to complete.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Animation-Speed-2
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation

### AnimationTrack.Looped

Sets whether the animation will repeat after finishing. If it is changed
while playing the result will take effect after the animation finishes.

This property sets whether the animation will repeat after finishing. If
it is changed while playing the result will take effect after the
animation finishes.

This property defaults to how it was set in the
[Animation Editor](../../../animation/editor.md). However, this property
can be changed, allowing control over the [`Class.AnimationTrack`](AnimationTrack.md) while it
is running. This property also correctly handles animations played in
reverse (negative [`Class.AnimationTrack.Speed`](AnimationTrack.md)). After the first keyframe
is reached, it will restart at the last keyframe.

- **Type:** `boolean`
- **Code samples:** Animation-Looping, AnimationTrack-DidLoop
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation
- **simulationAccess:** true

### AnimationTrack.Priority

Sets the priority of an [`Class.AnimationTrack`](AnimationTrack.md). Depending on what this is
set to, playing multiple animations at once will look to this property to
figure out which [`Class.Keyframe`](Keyframe.md) [`Poses`](Pose.md) should be played over
one another.

This property sets the priority of an [`Class.AnimationTrack`](AnimationTrack.md). Depending on
what this is set to, playing multiple animations at once will look to this
property to figure out which [`Class.Keyframe`](Keyframe.md) poses should be played over
one another. It uses [`Enum.AnimationPriority`](../enums/AnimationPriority.md) which has 7 priority levels:

1. [`Action4`](../enums/AnimationPriority.md) (highest priority)
2. [`Action3`](../enums/AnimationPriority.md)
3. [`Action2`](../enums/AnimationPriority.md)
4. [`Action`](../enums/AnimationPriority.md)
5. [`Movement`](../enums/AnimationPriority.md)
6. [`Idle`](../enums/AnimationPriority.md)
7. [`Core`](../enums/AnimationPriority.md) (lowest priority)

Properly set animation priorities, either through the
[Animation Editor](../../../animation/editor.md) or through this property,
allow multiple animations to be played without them clashing. Where two
playing animations direct the target to move the same limb in different
ways, the [`Class.AnimationTrack`](AnimationTrack.md) with the highest priority will show. If
both animations have the same priority, the weights of the tracks will be
used to combine the animations.

- **Type:** `AnimationPriority`
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":true}`
- **capabilities:** Animation
- **simulationAccess:** true

### AnimationTrack.Speed

Read-only property that gives the current playback speed of the
[`Class.AnimationTrack`](AnimationTrack.md).

This read-only property gives the current playback speed of the
[`Class.AnimationTrack`](AnimationTrack.md). When equal to `1`, the amount of time an animation
takes to complete is equal to [`Class.AnimationTrack.Length`](AnimationTrack.md), in seconds.

If the speed is adjusted through [`Class.AnimationTrack:AdjustSpeed()`](AnimationTrack.md), the
actual time it will take a track to play can be computed by dividing the
length by the speed. Speed is a unitless quantity.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** Animation-Speed, Animation-Speed-2
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation
- **simulationAccess:** true

### AnimationTrack.TimePosition

Returns the position in time in seconds that an [`Class.AnimationTrack`](AnimationTrack.md) is
through playing its source animation. Can be set to make the track jump to
a specific moment in the animation.

Returns the position in time in seconds that an [`Class.AnimationTrack`](AnimationTrack.md) is
through playing its source animation. Can be set to make the track jump to
a specific moment in the animation, but the [`Class.AnimationTrack`](AnimationTrack.md) must be
playing to do so. It can also be used in combination with
[`Class.AnimationTrack:AdjustSpeed()`](AnimationTrack.md) to freeze the animation at a desired
point by setting speed to `0`.

- **Type:** `float`
- **Tags:** NotReplicated
- **Code samples:** Animation-TimePosition
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":true,"can_save":false}`
- **capabilities:** Animation
- **simulationAccess:** true

### AnimationTrack.WeightCurrent

Read-only property that gives the current weight of the
[`Class.AnimationTrack`](AnimationTrack.md).

When weight is set in an [`Class.AnimationTrack`](AnimationTrack.md) it does not change
instantaneously but moves from [`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) to
[`Class.AnimationTrack.WeightTarget`](AnimationTrack.md). The time it takes to do this is
determined by the `fadeTime` parameter given when the animation is played,
or the weight is adjusted.

[`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) can be checked against
[`Class.AnimationTrack.WeightTarget`](AnimationTrack.md) to see if the desired weight has been
reached. Note that these values should not be checked for equality with
the `==` operator, as both of these values are floats. To see if
[`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) has reached the target weight, it is
recommended to see if the distance between those values is sufficiently
small.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** AnimationWeight
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation
- **simulationAccess:** true

### AnimationTrack.WeightTarget

Read-only property that gives the current weight of the
[`Class.AnimationTrack`](AnimationTrack.md).

This read-only property gives the current weight of the
[`Class.AnimationTrack`](AnimationTrack.md). It has a default value of `1` and is set when
[`Class.AnimationTrack:Play()`](AnimationTrack.md), [`Class.AnimationTrack:Stop()`](AnimationTrack.md) or
[`Class.AnimationTrack:AdjustWeight()`](AnimationTrack.md) is called. When weight is set in an
[`Class.AnimationTrack`](AnimationTrack.md) it does not change instantaneously but moves from
[`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) to
[`Class.AnimationTrack.WeightTarget`](AnimationTrack.md). The time it takes to do this is
determined by the `fadeTime` parameter given when the animation is played,
or the weight is adjusted.

[`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) can be checked against
[`Class.AnimationTrack.WeightTarget`](AnimationTrack.md) to see if the desired weight has been
reached. Note that these values should not be checked for equality with
the `==` operator, as both of these values are floats. To see if
[`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) has reached the target weight, it is
recommended to see if the distance between those values is sufficiently
small.

- **Type:** `float`
- **Tags:** ReadOnly, NotReplicated
- **Code samples:** AnimationWeight
- **security:** `{"read":"None","write":"None"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Animation
- **simulationAccess:** true

## Methods

### AnimationTrack:AdjustSpeed

Changes the [`Class.AnimationTrack.Speed`](AnimationTrack.md) of an animation. A positive value
for speed plays the animation forward, a negative one plays it backwards,
and `0` pauses it.

This method changes the [`Class.AnimationTrack.Speed`](AnimationTrack.md) of an animation. A
positive value for speed plays the animation forward, a negative one plays
it backwards, and `0` pauses it.

A track's initial speed is set as a parameter in
[`Class.AnimationTrack:Play()`](AnimationTrack.md). However a track's
[`Class.AnimationTrack.Speed`](AnimationTrack.md) can be changed during playback using this
method. When speed is equal to `1`, the amount of time an animation takes
to complete is equal to [`Class.AnimationTrack.Length`](AnimationTrack.md) (in seconds).

When is adjusted, then the actual time it will take a track to play can be
computed by dividing the length by the speed. [`Class.AnimationTrack.Speed`](AnimationTrack.md)
is a unitless quantity.

- **Tags:** CustomLuaState
- **Code samples:** Animation-Speed-2, Animation-Speed
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `speed` (`float`, default `1`) — The playback speed the animation is to be changed to.

**Returns**

- `()`

### AnimationTrack:AdjustWeight

Changes the weight of an animation, with the optional `fadeTime` parameter
determining how long it takes for [`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) to
reach [`Class.AnimationTrack.WeightTarget`](AnimationTrack.md).

Changes the weight of an animation, with the optional `fadeTime` parameter
determining how long it takes for [`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) to
reach [`Class.AnimationTrack.WeightTarget`](AnimationTrack.md).

When weight is set in an [`Class.AnimationTrack`](AnimationTrack.md) it does not change
instantaneously but moves from [`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) to
[`Class.AnimationTrack.WeightTarget`](AnimationTrack.md). The time it takes to do this is
determined by the `fadeTime` parameter given when the animation is played,
or the weight is adjusted.

The animation weighting system is used to determine how
[`AnimationTracks`](AnimationTrack.md) playing at the same priority are
blended together. The default weight is `1`, and no movement will be
visible on an [`Class.AnimationTrack`](AnimationTrack.md) with a weight of `0`. The pose that
is shown at any point in time is determined by the weighted average of all
the [`Poses`](Pose.md) and the [`Class.AnimationTrack.WeightCurrent`](AnimationTrack.md) of
each [`Class.AnimationTrack`](AnimationTrack.md). See below for an example of animation
blending in practice. In most cases blending animations is not required
and using [`Class.AnimationTrack.Priority`](AnimationTrack.md) is more suitable.

- **Tags:** CustomLuaState
- **Code samples:** AnimationTrack-Change-Weight
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `weight` (`float`, default `1`) — The weight the animation is to be changed to.
- `fadeTime` (`float`, default `0.100000001`) — The duration of time that the animation will fade between the old weight and the new weight for.

**Returns**

- `()`

### AnimationTrack:GetMarkerReachedSignal

Returns an [`Datatype.RBXScriptSignal`](../datatypes/RBXScriptSignal.md) (event) that fires when a specified
[`Class.KeyframeMarker`](KeyframeMarker.md) has been hit in an [`animation`](Animation.md).

This method returns an [`Datatype.RBXScriptSignal`](../datatypes/RBXScriptSignal.md) (event) similar to the
[`Class.AnimationTrack.KeyframeReached`](AnimationTrack.md) event, except it only fires when a
specified [`Class.KeyframeMarker`](KeyframeMarker.md) has been hit in an
[`animation`](Animation.md). The difference allows for greater control of
when the event will fire.

To learn more about using this method, see
[here](../../../animation/events.md).

###### See Also

- [`Class.KeyframeMarker`](KeyframeMarker.md)
- [`Class.AnimationTrack`](AnimationTrack.md), controls the playback of an animation on a
  [`Class.Humanoid`](Humanoid.md) or [`Class.AnimationController`](AnimationController.md)
- [`Class.Keyframe`](Keyframe.md), holds the [`Poses`](Pose.md) applied to joints in a
  [`Class.Model`](Model.md) at a given point of time in an animation
- [`Class.Keyframe:AddMarker()`](Keyframe.md)
- [`Class.Keyframe:RemoveMarker()`](Keyframe.md)
- [`Class.Keyframe:GetMarkers()`](Keyframe.md)

- **Code samples:** listening-to-keyframemarkers
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `name` (`string`) — The name of the [`Class.KeyframeMarker`](KeyframeMarker.md) the signal is being created for. Not to be confused with the name of the [`Class.Keyframe`](Keyframe.md).

**Returns**

- `RBXScriptSignal` — The signal created and fired when the animation reaches the created [`Class.KeyframeMarker`](KeyframeMarker.md).

### AnimationTrack:GetParameter

Returns the value of a parameter on the animation graph by key. Returns
nil if the parameter has not been set.

Returns the value of a parameter on the animation graph by key. If the
parameter has not been set via [`Class.AnimationTrack:SetParameter()`](AnimationTrack.md), this
method returns nil.

Parameters are used to drive inputs on animation graph nodes. Use this
method to read back the current value of a parameter that was previously
set with [`Class.AnimationTrack:SetParameter()`](AnimationTrack.md).

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `key` (`string`) — The name of the parameter to retrieve.

**Returns**

- `Variant` — The current value of the parameter, or nil if not set.

### AnimationTrack:GetParameterDefaults

Returns a dictionary of parameter values initially set as instance
attributes on the `Class.AnimationGraphDefinition` instance used to build
the animation graph inside this track.

Returns a dictionary of default parameter values defined by the animation
graph. This can be used to discover what parameters are available on an
animation graph and their initial values.

If the underlying [`Class.Animation`](Animation.md) is not an animation graph, this method
returns an empty dictionary.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Returns**

- `Dictionary` — A dictionary mapping parameter names to their default values. Returns an empty dictionary if the animation is not an animation graph.

### AnimationTrack:GetTimeOfKeyframe

Returns the time position of the first [`Class.Keyframe`](Keyframe.md) of the given name
in an [`Class.AnimationTrack`](AnimationTrack.md).

Returns the time position of the first [`Class.Keyframe`](Keyframe.md) of the given name
in an [`Class.AnimationTrack`](AnimationTrack.md). If multiple [`Keyframes`](Keyframe.md) share
the same name, it will return the earliest one in the animation.

This method will return an error if it is uses with an invalid keyframe
name (one that does not exist for example) or if the underlying
[`Class.Animation`](Animation.md) has not yet loaded. To address this make sure only
correct keyframe names are used and the animation has loaded before
calling this method.

To check if the animation has loaded, verify that the
[`Class.AnimationTrack.Length`](AnimationTrack.md) is greater than zero.

- **Code samples:** Animation-GetTimeOfKeyframe
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation

**Parameters**

- `keyframeName` (`string`) — The name associated with the [`Class.Keyframe`](Keyframe.md) to be found.

**Returns**

- `double` — The time, in seconds, the [`Class.Keyframe`](Keyframe.md) occurs at normal playback speed.

### AnimationTrack:Play

Plays the [`Class.AnimationTrack`](AnimationTrack.md). Once called an [`Class.AnimationTrack`](AnimationTrack.md)
will play with the specified `fadeTime`, weight and speed.

When [`Class.AnimationTrack:Play()`](AnimationTrack.md) is called the track's animation will
begin playing and the weight of the animation will increase from `0` to
the specified `weight` (defaults to `1`) over the specified `fadeTime`.

The speed the [`Class.AnimationTrack`](AnimationTrack.md) will play at is determined by the
speed parameter (defaults to `1`). When the speed is equal to `1` the
number of seconds the track will take to complete is equal to the track's
[`Class.AnimationTrack.Length`](AnimationTrack.md) property. For example, a speed of `2` will
cause the track to play twice as fast.

The weight and speed of the animation can also be changed after the
animation has begun playing by using the
[`Class.AnimationTrack:AdjustWeight()`](AnimationTrack.md) and
[`Class.AnimationTrack:AdjustSpeed()`](AnimationTrack.md) methods.

If you want to start the animation at a specific point using
[`Class.AnimationTrack.TimePosition`](AnimationTrack.md), it's important the animation is
played before this is done.

- **Tags:** CustomLuaState
- **Code samples:** Animation-Speed-2, Animation-TimePosition
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `fadeTime` (`float`, default `0.100000001`) — The duration of time that the animation's weight should be faded in for.
- `weight` (`float`, default `1`) — The weight the animation is to be played at.
- `speed` (`float`, default `1`) — The playback speed of the animation.

**Returns**

- `()`

### AnimationTrack:SetParameter

Sets a parameter value on the animation graph, driving animation graph
node inputs.

Sets a parameter value on the animation graph, driving animation graph
node inputs. Parameters can be set before or during playback. If set
before the animation graph has loaded, the value is stored and applied
once the graph is ready.

Non-finite numeric values (NaN, Inf) are sanitized to 0 and produce a
warning. Use [`Class.AnimationTrack:GetParameterDefaults()`](AnimationTrack.md) to discover
what parameters are available and their default values.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `key` (`string`) — The name of the parameter to set.
- `value` (`Variant`) — The value to assign to the parameter. Non-finite numeric values are sanitized to 0.

**Returns**

- `()`

### AnimationTrack:Stop

Stops the [`Class.AnimationTrack`](AnimationTrack.md).

Stops the [`Class.AnimationTrack`](AnimationTrack.md). Once called, the weight of the animation
will move towards zero over a length of time specified by the optional
`fadeTime` parameter. For example, if `Stop()` is called with a `fadeTime`
of `2`, it will take two seconds for the weight of the track to reach zero
and its effects completely end. Please note this will be the case
regardless of the initial weight of the animation.

###### Usage Notes

After calling `Stop()`, subsequent calls to `Stop()` and
[`AdjustWeight()`](AnimationTrack.md) will not work as
expected. To adjust a track that's fading out, you must first call
[`Play()`](AnimationTrack.md) to reset the
[`IsPlaying`](AnimationTrack.md) property to `true`.

It is not recommended to use a `fadeTime` of `0` in an attempt to override
this effect and end the animation immediately for [`Motor6Ds`](Motor6D.md)
that have their [`Class.Motor.MaxVelocity`](Motor.md) set to zero, as this causes the
joints to freeze in place. If it must end immediately, ensure the
[`Class.Motor.MaxVelocity`](Motor.md) of [`Motor6Ds`](Motor6D.md) in your rig are high
enough for them to snap properly.

- **Tags:** CustomLuaState
- **Code samples:** AnimationTrack-Stop
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Animation
- **simulationAccess:** true

**Parameters**

- `fadeTime` (`float`, default `0.100000001`) — The time, in seconds, for which animation weight is to be faded out over.

**Returns**

- `()`

## Events

### AnimationTrack.DidLoop

Fires when an [`Class.AnimationTrack`](AnimationTrack.md) loops on the next update following
the end of the previous animation loop.

This event fires whenever a looped [`Class.AnimationTrack`](AnimationTrack.md) completes a
loop, on the next update.

Currently it may also fire at the exact end of a non looped animation
track but this behavior should not be relied upon.

- **Code samples:** AnimationTrack-DidLoop
- **security:** None
- **capabilities:** Animation

### AnimationTrack.Ended

Fires when the [`Class.AnimationTrack`](AnimationTrack.md) is completely done moving anything
in the world.

Fires when the [`Class.AnimationTrack`](AnimationTrack.md) is completely done moving anything
in the world, meaning the animation has finished playing, the "fade out"
is finished, and the subject is in a neutral pose.

You can use this to take action when the animation track's subject is back
in a neutral pose that's unaffected by the [`Class.AnimationTrack`](AnimationTrack.md) or to
clean up the [`Class.AnimationTrack`](AnimationTrack.md).

- **Code samples:** AnimationTrack-Ended
- **security:** None
- **capabilities:** Animation

### AnimationTrack.KeyframeReached

Fires every time playback of an [`Class.AnimationTrack`](AnimationTrack.md) reaches a
[`Class.Keyframe`](Keyframe.md) that does not have the default name of `Keyframe`.

Fires every time playback of an [`Class.AnimationTrack`](AnimationTrack.md) reaches a
[`Class.Keyframe`](Keyframe.md) that does not have the default name of `Keyframe`. This
event lets you run code at predefined points in an animation (set by
[`Class.Keyframe`](Keyframe.md) names).

[`Class.Keyframe`](Keyframe.md) names do not need to be unique. For example, if an
animation has three keyframes named `Particles`, this event will fire each
time one of these keyframes is reached.

[`Class.Keyframe`](Keyframe.md) names can be set in the
[Animation Editor](../../../animation/editor.md) when creating or editing
an animation. They cannot however be set by a [`Class.Script`](Script.md) on an
existing animation prior to playing it.

- **Deprecated:** This event has been superseded by the
[`Class.AnimationTrack:GetMarkerReachedSignal()`](AnimationTrack.md) method.
- **security:** None
- **capabilities:** Animation

**Parameters**

- `keyframeName` (`string`) — The name of the [`Class.Keyframe`](Keyframe.md) reached.

### AnimationTrack.Stopped

Fires when the [`Class.AnimationTrack`](AnimationTrack.md) finishes playing. The AnimationTrack
might still animate the subject while the animation "fades out". To catch
when the AnimationTrack is completely done moving anything in the world,
use the [`Class.AnimationTrack.Ended`](AnimationTrack.md) event.

Fires whenever the [`Class.AnimationTrack`](AnimationTrack.md) finishes playing.

This event has a number of uses. It can be used to wait until an
[`Class.AnimationTrack`](AnimationTrack.md) has stopped before continuing (for example, if
chaining a series of animations to play after each other). It can also be
used to clean up any [`Instances`](Instance.md) created during the
animation playback.

- **Code samples:** AnimationTrack-Stopped
- **security:** None
- **capabilities:** Animation
