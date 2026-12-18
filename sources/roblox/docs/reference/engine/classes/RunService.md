---
title: "RunService"
tags:
  - roblox
  - roblox/api/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: Roblox/creator-docs
vault_source_path: content/en-us/reference/engine/classes/RunService.yaml
vault_source_url: https://github.com/Roblox/creator-docs/blob/e41b664146e83b096baa73e93625817208c64295/content/en-us/reference/engine/classes/RunService.yaml
vault_page_url: https://create.roblox.com/docs/en-us/reference/engine/classes/RunService
vault_commit: e41b664146e83b096baa73e93625817208c64295
vault_license: "CC-BY-4.0 (prose); MIT (code samples)"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 8b343aa0d0b09dbf3faa788d992b5b308b0c72055a89ac9c220736d2ee244fb5
vault_modified: "converted from YAML to Markdown (structure only; text fields verbatim)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."
---
# RunService

Service responsible for all runtime activity and progression of time.

- **Kind:** class
- **Memory category:** Instances
- **Inherits:** Instance
- **Tags:** NotCreatable, Service, NotReplicated

## Description

`RunService` contains methods and events for time management as well as for
managing the context in which an experience or script is running. Methods like
[`IsClient()`](RunService.md),
[`IsServer()`](RunService.md), and
[`IsStudio()`](RunService.md) can help you determine under what
context code is running. These methods are useful for
[`ModuleScripts`](ModuleScript.md) that may be required by both client and
server scripts. Furthermore, [`IsStudio()`](RunService.md) can be
used to add special behaviors for in‑Studio testing.

`RunService` also houses events that allow your code to adhere to the engine's
frame‑by‑frame loop, such as [`PreRender`](RunService.md),
[`PreAnimation`](RunService.md),
[`PreSimulation`](RunService.md),
[`PostSimulation`](RunService.md), and
[`Heartbeat`](RunService.md). Selecting the proper event to use for
any case is important, so you should read
[Task Scheduler](../../../performance-optimization/microprofiler/task-scheduler.md)
to make an informed decision.

###### Context Test Results

<table size="small">
  <thead>
    <tr>
      <th>Environment</th>
      <th><code>Class.RunService:IsStudio()|IsStudio</code></th>
      <th><code>Class.RunService:IsClient()|IsClient</code></th>
      <th><code>Class.RunService:IsServer()|IsServer</code></th>
      <th><code>Class.RunService:IsEdit()|IsEdit</code></th>
      <th><code>Class.RunService:IsRunning()|IsRunning</code></th>
      <th><code>Class.RunService:IsRunMode()|IsRunMode</code></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Live (Client)</td>
      <td><code>false</code></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Live (Server)</td>
      <td><code>false</code></td>
      <td><code>false</code></td>
      <td><code>true</code></td>
      <td></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Edit</td>
      <td><code>true</code></td>
      <td><code>true</code></td>
      <td><code>true</code></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Collaborative Edit</td>
      <td><code>true</code></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Run Mode</td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td><code>true</code></td>
      <td></td>
      <td><code>true</code></td>
      <td><code>true</code></td>
    </tr>
    <tr>
      <td>Play Mode (Client)</td>
      <td><code>true</code></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Play Mode (Server)</td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td><code>true</code></td>
      <td></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Team Test (Client)</td>
      <td><code>true</code></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Team Test (Server)</td>
      <td><code>true</code></td>
      <td><code>false</code></td>
      <td><code>true</code></td>
      <td></td>
      <td><code>true</code></td>
      <td><code>false</code></td>
    </tr>
    <tr>
      <td>Luau Execution</td>
      <td><code>false</code></td>
      <td><code>false</code></td>
      <td><code>true</code></td>
      <td></td>
      <td><code>false</code></td>
      <td><code>false</code></td>
    </tr>
  </tbody>
</table>

## Properties

### RunService.RunState

The current run state of the game's simulation.

An [`Enum.RunState`](../enums/RunState.md) value that reflects whether the game's simulation is
stopped, running, or paused. Reading reports the current state; setting it
transitions the simulation, equivalent to [`Class.RunService:Run()`](RunService.md),
[`Class.RunService:Pause()`](RunService.md), and [`Class.RunService:Stop()`](RunService.md) for the
corresponding states. Defaults to [`Enum.RunState.Stopped`](../enums/RunState.md). Setting this
property requires `Plugin` security.

The state reported here backs the context methods on [`Class.RunService`](RunService.md):
it is `Running` when [`IsRunning()`](RunService.md) returns
`true`, and `Stopped` when [`IsEdit()`](RunService.md) returns
`true`.

- **Type:** `RunState`
- **Tags:** NotReplicated
- **security:** `{"read":"None","write":"PluginSecurity"}`
- **thread_safety:** ReadSafe
- **category:** Data
- **serialization:** `{"can_load":false,"can_save":false}`
- **capabilities:** Basic, PluginOrOpenCloud

## Methods

### RunService:BindToAnimation

Binds a custom function to be called at a fixed frequency before Animators
update when fixed simulation is enabled, or immediately before
`BindToSimulation` callbacks otherwise.

`BindToAnimation()` binds a custom function to be called at a fixed
frequency which is independent of the frame rate. When
[`Class.Workspace.UseFixedSimulation`](Workspace.md) is enabled, these functions are
invoked before Animators update, making this the fixed-frequency
counterpart to [`PreAnimation`](RunService.md). When fixed
simulation is disabled, they instead run immediately before
[`BindToSimulation()`](RunService.md) callbacks, so no
pre-animation ordering should be assumed. In the server authority model,
bound functions will also get called when the client needs to resimulate.

Like [`BindToSimulation()`](RunService.md), the bound
function is meant for physics controllers and prediction, so an error will
trigger if you read or write from unsynchronized properties or call an
unsynchronized method. This error is meant to help guide you in writing a
pure, synchronized simulation.

To synchronize inaccessible properties, you should store the relevant data
in [attributes](../../../studio/properties.md#instance-attributes) and
update the relevant property in
[`PostSimulation`](RunService.md) or
[`RenderStepped`](RunService.md) by reading from attributes.
This will leverage attribute synchronization to keep the property fully
synchronized through the rollback mechanism.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `function` (`(number) -> ()`) — The function to call. This function will be passed one parameter called `deltaTime`, which shows the elapsed time since the callback's previous invocation.
- `frequency` (`StepFrequency`, default `Hz60`) — Optional [`Enum.StepFrequency`](../enums/StepFrequency.md) value indicating the frequency at which to call the bound function. Defaults to [`Enum.StepFrequency.Hz60`](../enums/StepFrequency.md).
- `priority` (`int`, default `2000`) — Optional priority of the binding as an integer; it determines the order in which bound functions are called within a simulation step. Lower numbers are called first. If two bindings have the same priority, the order between them is unspecified. Defaults to 2000.

**Returns**

- `RBXScriptConnection` — A [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md) that can be disconnected to unregister the callback.

### RunService:BindToAnimationParallel

Binds an [`Class.Actor`](Actor.md)-scoped function to run in parallel at a fixed
frequency after serial
[`BindToAnimation()`](RunService.md) callbacks.

`BindToAnimationParallel()` is the parallel counterpart to
[`BindToAnimation()`](RunService.md). The calling script
must be a descendant of an [`Class.Actor`](Actor.md). A [`Class.ModuleScript`](ModuleScript.md) may also
register the callback when its current instantiation was required by a
script associated with an [`Class.Actor`](Actor.md). Each fixed animation phase runs
its serial bindings first, then runs due parallel bindings concurrently
across [`Class.Actor`](Actor.md) VMs; `priority` orders callbacks within one VM but
does not define an order between different VMs.

The callback has the same simulation restrictions as
[`BindToAnimation()`](RunService.md). Calling
[`Library.task.synchronize()`](../libraries/task.md) resumes the callback in serial execution
within the same fixed-step phase. A later [`Library.task.synchronize()`](../libraries/task.md)
returns it to parallel execution. The engine finishes these continuations
before advancing beyond the phase.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `function` (`(number) -> ()`) — The function to call. This function receives a `deltaTime` parameter containing the elapsed time since its previous invocation.
- `frequency` (`StepFrequency`, default `Hz60`) — Optional [`Enum.StepFrequency`](../enums/StepFrequency.md) value indicating how often to call the bound function. Defaults to [`Enum.StepFrequency.Hz60`](../enums/StepFrequency.md).
- `priority` (`int`, default `2000`) — Optional binding priority. Lower numbers run first within the same [`Class.Actor`](Actor.md) VM. Defaults to `2000`.

**Returns**

- `RBXScriptConnection` — A [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md) that can be disconnected to unregister the callback.

### RunService:BindToRenderStep

Given a string name of a function and a priority, this method binds the
function to [`Class.RunService.PreRender`](RunService.md).

The `BindToRenderStep()` function binds a custom function to be called at
a specific time during the render step. There are three main arguments:
`name`, `priority`, and what `function` to call.

As it is linked to the client's rendering process, `BindToRenderStep()`
can only be called on the client.

###### Name

The `name` parameter is a label for the binding and can be used with
[`Class.RunService:UnbindFromRenderStep()`](RunService.md) if the binding is no longer
needed.

```lua
local RunService = game:GetService("RunService")

local function functionToBind() end

-- Bind the function above to the binding named "tempBinding"
RunService:BindToRenderStep("tempBinding", 1, functionToBind)
-- Unbind the function bound to "tempBinding"
RunService:UnbindFromRenderStep("tempBinding")
```

###### Priority

The `priority` of the binding is an integer; it determines when during the
render step to call the custom function. The lower this number, the sooner
the custom function will be called. If two bindings have the same
priority, the engine will randomly pick one to run first. The default
control scripts run with these specific priorities:

- Player Input: `100`
- Camera Controls: `200` For convenience; the [`Enum.RenderPriority`](../enums/RenderPriority.md) enum
  can be used to determine the integer value to set a binding. For
  example, to make a binding right before the default camera update,
  simply subtract `1` from the camera priority level.

When using [`Enum.RenderPriority`](../enums/RenderPriority.md), remember to use `.Value` at the end of
the desired enum. [`Class.RunService:BindToRenderStep()`](RunService.md) will not work if
just the enum is used on its own.

```lua
local RunService = game:GetService("RunService")

local function beforeCamera(delta)
	-- Code in here will run before the default camera script
end

RunService:BindToRenderStep("Before camera", Enum.RenderPriority.Camera.Value - 1, beforeCamera)
```

###### Custom Function and Delta Time

The last argument (`function`) is the custom function to call. This
function will be passed one parameter called `deltaTime` which shows how
much time passed between the beginning of the previous render step and the
beginning of the current render step.

All rendering updates will wait until the code in the render step
finishes. Make sure that any code called by `BindToRenderStep()` runs
quickly and efficiently; if code takes too long, the experience visuals
will be choppy.

- **Code samples:** RunService-BindToRenderStep, runservice-custom-function, runservice-unbindfromrenderstep
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `name` (`string`) — Label for the binding which can be used with [`Unbind`](RunService.md) if the binding is no longer needed.
- `priority` (`int`) — Priority of the binding as an integer; it determines when during the render step to call the custom function. The lower this number, the sooner the custom function will be called. If two bindings have the same priority, the engine will randomly pick one to run first.
- `function` (`Function`) — The custom function being bound.

**Returns**

- `()`

### RunService:BindToSimulation

Binds a custom function to be called at a fixed frequency which is
independent of the frame rate.

`BindToSimulation()` binds a custom function to be called at a fixed
frequency which is independent of the frame rate. In the server authority
model, bound functions will also get called when the client needs to
resimulate. This method is only available when
[`Class.Workspace.UseFixedSimulation`](Workspace.md) is enabled.

Note that since the bound function is meant for physics controllers and
prediction, an error will trigger if you read or write from unsynchronized
properties or call an unsynchronized method. This error is meant to help
guide you in writing a pure, synchronized simulation.

To synchronize inaccessible properties, you should store the relevant data
in [attributes](../../../studio/properties.md#instance-attributes) and
update the relevant property in
[`PostSimulation`](RunService.md) or
[`RenderStepped`](RunService.md) by reading from attributes.
This will leverage attribute synchronization to keep the property fully
synchronized through the rollback mechanism.

- **Code samples:** RunService-BindToSimulation
- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `function` (`(number) -> ()`) — The function to call. This function will be passed one parameter called `deltaTime` which shows how much time passed between the beginning of the previous simulation step and the beginning of the current simulation step.
- `frequency` (`StepFrequency`, default `Hz60`) — Optional [`Enum.StepFrequency`](../enums/StepFrequency.md) value indicating the frequency at which to call the bound function. Defaults to [`Enum.StepFrequency.Hz60`](../enums/StepFrequency.md).
- `priority` (`int`, default `2000`) — Optional priority of the binding as an integer; it determines the order in which bound functions are called within a simulation step. Lower numbers are called first. If two bindings have the same priority, the order between them is unspecified. Defaults to 2000.

**Returns**

- `RBXScriptConnection` — An [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md) that can be disconnected to unbind the function from the simulation step.

### RunService:BindToSimulationParallel

Binds an [`Class.Actor`](Actor.md)-scoped function to run in parallel at a fixed
frequency after serial
[`BindToSimulation()`](RunService.md) callbacks.

`BindToSimulationParallel()` is the parallel counterpart to
[`BindToSimulation()`](RunService.md). The calling
script must be a descendant of an [`Class.Actor`](Actor.md). A [`Class.ModuleScript`](ModuleScript.md)
may also register the callback when its current instantiation was required
by a script associated with an [`Class.Actor`](Actor.md). Each fixed simulation phase
runs its serial bindings first, then runs due parallel bindings
concurrently across [`Class.Actor`](Actor.md) VMs; `priority` orders callbacks within
one VM but does not define an order between different VMs.

The callback has the same restrictions on unsynchronized properties and
methods as [`BindToSimulation()`](RunService.md).
Calling [`Library.task.synchronize()`](../libraries/task.md) resumes the callback in serial
execution within the same fixed-step phase. A later
[`Library.task.desynchronize()`](../libraries/task.md) returns it to parallel execution. The
engine finishes these continuations before advancing beyond the phase.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `function` (`(number) -> ()`) — The function to call. This function receives a `deltaTime` parameter containing the elapsed time since its previous invocation.
- `frequency` (`StepFrequency`, default `Hz60`) — Optional [`Enum.StepFrequency`](../enums/StepFrequency.md) value indicating how often to call the bound function. Defaults to [`Enum.StepFrequency.Hz60`](../enums/StepFrequency.md).
- `priority` (`int`, default `2000`) — Optional binding priority. Lower numbers run first within the same [`Class.Actor`](Actor.md) VM. Defaults to `2000`.

**Returns**

- `RBXScriptConnection` — A [`Datatype.RBXScriptConnection`](../datatypes/RBXScriptConnection.md) that can be disconnected to unregister the callback.

### RunService:GetPredictionStatus

Checks the [`Enum.PredictionStatus`](../enums/PredictionStatus.md) of a specific context instance, useful
for debugging scripts affecting multiple instances where some might be
predicted and others might not.

Clients can use this method to check the [`Enum.PredictionStatus`](../enums/PredictionStatus.md) of a
specific context instance, useful for debugging scripts affecting multiple
instances (vehicle controllers, custom physics, etc.) where some might be
predicted and others might not. This method is also useful for debugging
and observing the effects of [`Enum.PredictionMode.Automatic`](../enums/PredictionMode.md) prediction
mode.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic
- **simulationAccess:** true

**Parameters**

- `context` (`Instance`) — The [`Class.Instance`](Instance.md) for which to check prediction status.

**Returns**

- `PredictionStatus` — The [`Enum.PredictionStatus`](../enums/PredictionStatus.md) of the given instance, indicating whether it is predicted, authoritative, or not participating in prediction.

### RunService:IsClient

Returns whether the current environment is running on the client.

If the code that invoked this method is running in a client context (in a
[`Class.LocalScript`](LocalScript.md), in a [`Class.ModuleScript`](ModuleScript.md) required by a
[`Class.LocalScript`](LocalScript.md), or in a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md)),
this method will return `true`. In all other cases, this method will
return `false`.

If this method returns `true`, the current environment can access
client‑only features like [`Class.RunService.PreRender`](RunService.md) or
[`Class.Players.LocalPlayer`](Players.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `boolean` — Whether the current environment is running the client.

### RunService:IsEdit

Returns whether the current environment is in `Edit` mode.

This method returns whether the current environment is in "edit" mode, for
example in Studio when the experience is not running.

`IsEdit()` will return the inverse of
[`IsRunning()`](RunService.md), except when the simulation has
been paused, in which case both methods will return `false`.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic, PluginOrOpenCloud

**Returns**

- `boolean` — Whether the current environment is in "edit" mode.

### RunService:IsResimulating

Returns whether the client is currently in a resimulation step after a
misprediction in the server authority model.

Returns `true` if the engine is currently replaying simulation steps after
detecting a misprediction in the server authority model; returns `false`
otherwise. When the server's authoritative state diverges from the
client's predicted state, the client rolls back and rapidly resimulates
all affected steps within a single frame. During that resimulation pass,
[`BindToSimulation()`](RunService.md) callbacks and
property-changed signals fire again for each replayed step, which can
cause unwanted side effects such as duplicate sound playback or redundant
network requests.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic
- **simulationAccess:** true

**Returns**

- `boolean` — Whether the engine is currently resimulating.

### RunService:IsRunMode

Returns whether a **Run** playtest has been initiated in Studio.

This method returns whether a **Run** playtest has been initiated in
Studio. It will continue to return `true` if the simulation has been
paused using the **Pause** button; however, once it has been stopped using
the **Stop** button, it will revert to returning `false`. Note that Studio
only enters "run" mode when a **Run** playtest (without the user's player
character) is initiated. Also note that this method will return `false` if
the simulation was started using [`Class.RunService:Run()`](RunService.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `boolean` — Whether a **Run** playtest has been initiated in Studio.

### RunService:IsRunning

Returns whether the experience is currently running.

Returns whether the experience is currently running. `IsRunning()` will
always return the inverse of [`IsEdit()`](RunService.md) except
when the simulation has been paused, in which case both methods will
return `false`.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `boolean` — Whether the experience is currently running.

### RunService:IsServer

Returns whether the current environment is running on the server.

This method returns whether the current environment is running on the
server. If the code that invoked this method is running in a server
context (in a [`Class.Script`](Script.md) with [`RunContext`](BaseScript.md)
set to [`Enum.RunContext.Server`](../enums/RunContext.md) or [`Enum.RunContext.Legacy`](../enums/RunContext.md), or in a
[`Class.ModuleScript`](ModuleScript.md) required by a [`Class.Script`](Script.md)), this method will
return `true`. In all other cases, this method will return `false`.

If this function returns true, then the current environment can access
server‑only features like [`Class.ServerStorage`](ServerStorage.md) or
[`Class.ServerScriptService`](ServerScriptService.md).

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `boolean` — Whether the current environment is running on the server.

### RunService:IsStudio

Returns whether the current environment is running in Studio.

This method returns whether the current environment is running in Studio.
It can be used to wrap code that should only execute when testing in
Studio.

- **security:** None
- **thread_safety:** Safe
- **capabilities:** Basic

**Returns**

- `boolean` — Whether the current environment is running in Studio.

### RunService:Pause

Pauses the experience's simulation if it is running, suspending physics
and scripts.

This method pauses the experience's simulation if it is running,
suspending physics and scripts. When the simulation is paused,
[`IsRunning()`](RunService.md) will return `false`.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `()`

### RunService:Reset

Resets the current game to a waypoint set when [`Class.RunService:Run()`](RunService.md)
was called.

The Reset function resets the current game to a waypoint set when Run was
called. This method should only be used after Run was called.

- **Tags:** Deprecated
- **Deprecated:** This item is deprecated and should not be used in new work.
- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `()`

### RunService:Run

Runs the game's simulation, running physics and scripts.

This method runs the experience's simulation (physics and scripts). When
the simulation is running, [`IsRunning()`](RunService.md) will
return `true`. However, [`IsRunMode()`](RunService.md) will
only return `true` if the simulation was started using the **Run** button
in Studio.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `()`

### RunService:SetPredictionMode

Sets the prediction mode for an [`Class.Instance`](Instance.md) to an
[`Enum.PredictionMode`](../enums/PredictionMode.md) value.

Sets the prediction mode for an [`Class.Instance`](Instance.md) (`context`) to an
[`Enum.PredictionMode`](../enums/PredictionMode.md) value. Mismatches between the physics properties or
attributes for predicted instances will cause a rollback and resimulation
on the client. Can only be called on the client.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `context` (`Instance`) — The [`Class.Instance`](Instance.md) for which to set the prediction mode.
- `mode` (`PredictionMode`) — The [`Enum.PredictionMode`](../enums/PredictionMode.md) to set for the context instance.

**Returns**

- `()`

### RunService:Stop

Stops the experience's simulation if it is running.

This method stops the experience's simulation if it is running. When the
simulation is stopped, [`IsRunning()`](RunService.md) will
return `false` and [`IsEdit()`](RunService.md) will return
`true`.

In contrast to the **Stop** button in Studio, calling this method will not
restore the experience to the state it was in prior to the simulation
being run. This means any changes made to the experience by the physics
simulation and scripts will persist after the simulation has ended.

- **security:** PluginSecurity
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Returns**

- `()`

### RunService:UnbindFromRenderStep

Unbinds a function that was bound to the render loop using
[`Class.RunService:BindToRenderStep()`](RunService.md).

Given a name of a function sent to
[`BindToRenderStep()`](RunService.md), this method will
unbind the function from being called during
[`PreRender`](RunService.md). This is used to unbind bound
functions once they are no longer needed, or when they no longer need to
fire every step.

If there is no bound function by the given name, this method takes no
action and continues without raising an error.

- **security:** None
- **thread_safety:** Unsafe
- **capabilities:** Basic

**Parameters**

- `name` (`string`) — The name of the function being unbound.

**Returns**

- `()`

## Events

### RunService.Heartbeat

Fires once per frame at the end of the frame, with the real time elapsed
since the previous frame.

The `Heartbeat` event fires every frame, after the physics simulation has
completed. The `deltaTime` argument indicates the time that has elapsed
since the previous frame.

This event is when most scripts run. It occurs at the end of each frame
and it's also when any waiting scripts are executed, such as those
scheduled with the [`Library.task`](../libraries/task.md) library. `Heartbeat` is commonly used
for periodic tasks, such as updating core game systems like health
regeneration.

Following this step, the engine sends property updates and events to the
server or clients which are later received as part of the
[replication](../../../projects/client-server.md#replication) receive
step.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `deltaTime` (`double`) — The time (in seconds) that has elapsed since the previous frame.

### RunService.Misprediction

In the server authority model, fires during prediction when the engine
detects that the client has diverged from the server's authoritative
state. Intended for plugin-based debugging.

With server authority enabled, the Misprediction event fires when a
received server state differs from the predicted state.

Use this event to build debugging tools that inspect misprediction data
programmatically. For example, a plugin could listen for this event and
track which instances are frequently mispredicting, what properties are
diverging, and by how much.

###### Instances Array

Each entry in the `instances` array is a table with the following
structure:

<table size="small">
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>Instance</code></td>
      <td><code>Instance</code></td>
      <td>The instance that was mispredicted.</td>
    </tr>
    <tr>
      <td><code>Properties</code></td>
      <td><code>dictionary?</code></td>
      <td>Properties that were mispredicted. Each key is a property name
mapping to a table with the client's <code>Predicted</code> and
owner's/server's <code>Authoritative</code> values as captured on the
step when the client first mispredicted the owner's value. Only
present if there are property mismatches.</td>
    </tr>
    <tr>
      <td><code>Attributes</code></td>
      <td><code>dictionary?</code></td>
      <td>Attributes that were mispredicted. Each key is a property name
mapping to a table with the client's <code>Predicted</code> and
owner's/server's <code>Authoritative</code> values as captured on the
step when the client first mispredicted the owner's value. Only
present if there are attribute mismatches.</td>
    </tr>
  </tbody>
</table>

###### Stats Dictionary

The `stats` dictionary contains the following fields:

<table size="small">
  <thead>
    <tr>
      <th>Field</th>
      <th>Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>ResimulationTime</code></td>
      <td>number</td>
      <td>The time spent during resimulation (or the amount of time rolled
back).</td>
    </tr>
  </tbody>
</table>

###### Code Sample

- **Code samples:** RunService-Misprediction
- **security:** None
- **capabilities:** Basic, PluginOrOpenCloud

**Parameters**

- `time` (`double`) — The time (in seconds) from the start of simulation at which the client's predicted state first diverged from the server's authoritative state.
- `instances` (`Array`) — An array of tables, each describing an [`Class.Instance`](Instance.md) that was mispredicted. See below for the structure of each entry.
- `stats` (`Dictionary`) — A dictionary of statistics about the misprediction. See below for the structure.

### RunService.PostSimulation

Fires after the physics simulation step completes, with the simulated time
that step advanced.

The `PostSimulation` event fires after the physics simulation step
completes. The `deltaTimeSim` argument indicates the time that the current
frame has stepped the physics simulation, not accounting for physics
throttling. This may deviate from the actual time between frames in Studio
edit mode or when framerate is very low.

This event is useful for making final adjustments to the outcome of the
simulation. Following this phase, the engine triggers the
[`Heartbeat`](RunService.md) event.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `deltaTimeSim` (`double`) — The time (in seconds) that the current frame has stepped the physics simulation, not accounting for physics throttling.

### RunService.PreAnimation

Fires every frame, prior to the physics simulation but after rendering.

The `PreAnimation` event fires every frame, prior to the physics
simulation but after rendering. The `deltaTimeSim` argument indicates the
time that the current frame has stepped animations.

This event is useful for modifying animation objects, such as adjusting
their speed or priority. Once the `PreAnimation` event is complete, the
engine proceeds to run these animations, updating the joint transforms
which will later be used to update objects during the physics simulation.

After animations are stepped, the engine triggers the
[`PreSimulation`](RunService.md) event.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `deltaTimeSim` (`double`) — The time (in seconds) that the current frame has stepped animations.

### RunService.PreRender

Fires every frame, prior to the frame being rendered.

The `PreRender` event (replacement for
[`RenderStepped`](RunService.md)) fires every frame, prior
to the frame being rendered. The `deltaTimeRender` argument indicates the
time that has elapsed since the previous frame.

This event allows you to run code and update the world before it's drawn
on a player's screen. This is useful for last‑minute adjustments such as
changing object positions, updating animations, or preparing visual
effects, but it should be used sparingly as the engine cannot start to
render the frame until code running in this event has finished executing.

As `PreRender` is client-side, it can only be used in a
[`Class.LocalScript`](LocalScript.md), in a [`Class.ModuleScript`](ModuleScript.md) required by a
[`Class.LocalScript`](LocalScript.md), or in a [`Class.Script`](Script.md) with
[`RunContext`](BaseScript.md) set to [`Enum.RunContext.Client`](../enums/RunContext.md).

- **security:** None
- **capabilities:** Basic

**Parameters**

- `deltaTimeRender` (`double`) — The time (in seconds) that has elapsed since the previous frame.

### RunService.PreSimulation

Fires every frame, prior to the physics simulation.

The `PreSimulation` event (replacement for
[`Stepped`](RunService.md)) fires every frame, prior to the
physics simulation. The `deltaTimeSim` argument indicates the time that
the current frame will step the physics simulation, not accounting for
physics throttling. This may deviate from the actual time between frames
in Studio edit mode or when framerate is very low.

This event is useful for adjusting properties like velocity or forces just
before they're applied as part of the simulation. The simulation then
runs, potentially multiple times, as the physics solver runs at a higher
frequency than other engine systems. Once this is complete, the
[`PostSimulation`](RunService.md) event is fired.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `deltaTimeSim` (`double`) — The time (in seconds) that the current frame will step the physics simulation, not accounting for physics throttling.

### RunService.RenderStepped

Fires every frame, prior to the frame being rendered.

Fires every frame, prior to the frame being rendered.

###### Migration Note

This event has been superseded by [`PreRender`](RunService.md)
which should be used for new work.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `deltaTime` (`double`) — The time (in seconds) that has elapsed since the previous frame.

### RunService.Rollback

In the server authority model, this fires after rolling back the predicted
state due to a misprediction, but before resimulation begins.

When server authority is enabled, the `Rollback` event fires after the
engine detects a misprediction and rolls back all eligible state
(properties, attributes, and related physics and animation state), but
before the engine resimulates the rolled-back steps.

Use this event to update state in your place that wouldn't otherwise be
rolled back after a misprediction. For example, if you maintain gameplay
state that can't be stored in a property or attribute with simulation
access, you can listen for this event, compare the rolled-back-to step
against your farthest-reached step, and rewind your custom state
accordingly.

- **Code samples:** RunService-Rollback
- **security:** None
- **capabilities:** Basic

**Parameters**

- `time` (`double`) — The time (in seconds) that we are rolling back to.

### RunService.Stepped

Fires every frame, prior to the physics simulation.

Fires every frame, prior to the physics simulation.

###### Migration Note

This event has been superseded by
[`PreSimulation`](RunService.md) which should be used for
new work.

- **security:** None
- **capabilities:** Basic

**Parameters**

- `time` (`double`) — The duration (in seconds) that [`Class.RunService`](RunService.md) has been running for.
- `deltaTime` (`double`) — The time (in seconds) that has elapsed since the previous frame.
