---
title: "InputEventMIDI"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_inputeventmidi.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_inputeventmidi.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_inputeventmidi.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: c5cdbf771fcd1c0e364c74ec027f638f4e87891438a48e450fd84e3bccbfb48e
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# InputEventMIDI

**Inherits:** [InputEvent](class_inputevent.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

Represents a MIDI message from a MIDI device, such as a musical keyboard.

## Description

InputEventMIDI stores information about messages from [MIDI](https://en.wikipedia.org/wiki/MIDI) (Musical Instrument Digital Interface) devices. These may include musical keyboards, synthesizers, and drum machines.

MIDI messages can be received over a 5-pin MIDI connector or over USB. If your device supports both be sure to check the settings in the device to see which output it is using.

By default, Godot does not detect MIDI devices. You need to call [OS.open_midi_inputs()](class_os.md), first. You can check which devices are detected with [OS.get_connected_midi_inputs()](class_os.md), and close the connection with [OS.close_midi_inputs()](class_os.md).

```gdscript
func _ready():
    OS.open_midi_inputs()
    print(OS.get_connected_midi_inputs())

func _input(input_event):
    if input_event is InputEventMIDI:
        _print_midi_info(input_event)

func _print_midi_info(midi_event):
    print(midi_event)
    print("Channel ", midi_event.channel)
    print("Message ", midi_event.message)
    print("Pitch ", midi_event.pitch)
    print("Velocity ", midi_event.velocity)
    print("Instrument ", midi_event.instrument)
    print("Pressure ", midi_event.pressure)
    print("Controller number: ", midi_event.controller_number)
    print("Controller value: ", midi_event.controller_value)
```

```csharp
public override void _Ready()
{
    OS.OpenMidiInputs();
    GD.Print(OS.GetConnectedMidiInputs());
}

public override void _Input(InputEvent inputEvent)
{
    if (inputEvent is InputEventMidi midiEvent)
    {
        PrintMIDIInfo(midiEvent);
    }
}

private void PrintMIDIInfo(InputEventMidi midiEvent)
{
    GD.Print(midiEvent);
    GD.Print($"Channel {midiEvent.Channel}");
    GD.Print($"Message {midiEvent.Message}");
    GD.Print($"Pitch {midiEvent.Pitch}");
    GD.Print($"Velocity {midiEvent.Velocity}");
    GD.Print($"Instrument {midiEvent.Instrument}");
    GD.Print($"Pressure {midiEvent.Pressure}");
    GD.Print($"Controller number: {midiEvent.ControllerNumber}");
    GD.Print($"Controller value: {midiEvent.ControllerValue}");
}
```

**Note:** Godot does not support MIDI output, so there is no way to emit MIDI messages from Godot. Only MIDI input is supported.

**Note:** On the Web platform, using MIDI input requires a browser permission to be granted first. This permission request is performed when calling [OS.open_midi_inputs()](class_os.md). MIDI input will not work until the user accepts the permission request.

## Tutorials

- [MIDI Message Status Byte List](https://www.midi.org/specifications-old/item/table-2-expanded-messages-list-status-bytes)

- [Wikipedia General MIDI Instrument List](https://en.wikipedia.org/wiki/General_MIDI#Program_change_events)

- [Wikipedia Piano Key Frequencies List](https://en.wikipedia.org/wiki/Piano_key_frequencies#List)

## Properties

| [int](class_int.md) | [channel](class_inputeventmidi.md) | `0` |
| --- | --- | --- |
| [int](class_int.md) | [controller_number](class_inputeventmidi.md) | `0` |
| [int](class_int.md) | [controller_value](class_inputeventmidi.md) | `0` |
| [int](class_int.md) | [instrument](class_inputeventmidi.md) | `0` |
| [MIDIMessage](class_@globalscope.md) | [message](class_inputeventmidi.md) | `0` |
| [int](class_int.md) | [pitch](class_inputeventmidi.md) | `0` |
| [int](class_int.md) | [pressure](class_inputeventmidi.md) | `0` |
| [int](class_int.md) | [velocity](class_inputeventmidi.md) | `0` |

----

## Property Descriptions

[int](class_int.md) **channel** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_channel**(value\: [int](class_int.md))
- [int](class_int.md) **get_channel**()

The MIDI channel of this message, ranging from `0` to `15`. MIDI channel `9` is reserved for percussion instruments.

----

[int](class_int.md) **controller_number** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_controller_number**(value\: [int](class_int.md))
- [int](class_int.md) **get_controller_number**()

The unique number of the controller, if [message](class_inputeventmidi.md) is [@GlobalScope.MIDI_MESSAGE_CONTROL_CHANGE](class_@globalscope.md), otherwise this is `0`. This value can be used to identify sliders for volume, balance, and panning, as well as switches and pedals on the MIDI device. See the [General MIDI specification](https://en.wikipedia.org/wiki/General_MIDI#Controller_events) for a small list.

----

[int](class_int.md) **controller_value** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_controller_value**(value\: [int](class_int.md))
- [int](class_int.md) **get_controller_value**()

The value applied to the controller. If [message](class_inputeventmidi.md) is [@GlobalScope.MIDI_MESSAGE_CONTROL_CHANGE](class_@globalscope.md), this value ranges from `0` to `127`, otherwise it is `0`. See also [controller_value](class_inputeventmidi.md).

----

[int](class_int.md) **instrument** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_instrument**(value\: [int](class_int.md))
- [int](class_int.md) **get_instrument**()

The instrument (also called *program* or *preset*) used on this MIDI message. This value ranges from `0` to `127`.

To see what each value means, refer to the [General MIDI's instrument list](https://en.wikipedia.org/wiki/General_MIDI#Program_change_events). Keep in mind that the list is off by 1 because it does not begin from 0. A value of `0` corresponds to the acoustic grand piano.

----

[MIDIMessage](class_@globalscope.md) **message** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_message**(value\: [MIDIMessage](class_@globalscope.md))
- [MIDIMessage](class_@globalscope.md) **get_message**()

Represents the type of MIDI message (see the [MIDIMessage](class_@globalscope.md) enum).

For more information, see the [MIDI message status byte list chart](https://www.midi.org/specifications-old/item/table-2-expanded-messages-list-status-bytes).

----

[int](class_int.md) **pitch** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_pitch**(value\: [int](class_int.md))
- [int](class_int.md) **get_pitch**()

The pitch index number of this MIDI message. This value ranges from `0` to `127`.

On a piano, the **middle C** is `60`, followed by a **C-sharp** (`61`), then a **D** (`62`), and so on. Each octave is split in offsets of 12. See the "MIDI note number" column of the [piano key frequency chart](https://en.wikipedia.org/wiki/Piano_key_frequencies) a full list.

----

[int](class_int.md) **pressure** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_pressure**(value\: [int](class_int.md))
- [int](class_int.md) **get_pressure**()

The strength of the key being pressed. This value ranges from `0` to `127`.

**Note:** For many devices, this value is always `0`. Other devices such as musical keyboards may simulate pressure by changing the [velocity](class_inputeventmidi.md), instead.

----

[int](class_int.md) **velocity** = `0` [🔗](class_inputeventmidi.md)

- |void| **set_velocity**(value\: [int](class_int.md))
- [int](class_int.md) **get_velocity**()

The velocity of the MIDI message. This value ranges from `0` to `127`. For a musical keyboard, this corresponds to how quickly the key was pressed, and is rarely above `110` in practice.

**Note:** Some MIDI devices may send a [@GlobalScope.MIDI_MESSAGE_NOTE_ON](class_@globalscope.md) message with `0` velocity and expect it to be treated the same as a [@GlobalScope.MIDI_MESSAGE_NOTE_OFF](class_@globalscope.md) message. If necessary, this can be handled with a few lines of code:

```
func _input(event):
    if event is InputEventMIDI:
        if event.message == MIDI_MESSAGE_NOTE_ON and event.velocity > 0:
            print("Note pressed!")
```
