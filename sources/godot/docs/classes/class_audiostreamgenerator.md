---
title: "AudioStreamGenerator"
tags:
  - godot
  - godot/class
roles:
  - miyazaki
  - indiano
vault_kind: api-reference
vault_source: godotengine/godot-docs
vault_source_path: classes/class_audiostreamgenerator.rst
vault_source_url: https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/classes/class_audiostreamgenerator.rst
vault_page_url: https://docs.godotengine.org/en/latest/classes/class_audiostreamgenerator.html
vault_commit: a272665d44635ec24da0d73835198b3273c58053
vault_license: "MIT (classes/ reference, generated from the Godot sources)"
vault_attribution: "Juan Linietsky, Ariel Manzur and the Godot community"
vault_retrieved: 2026-12-18
vault_upstream_sha256: 652534330525a3353bc5e664e71ad5b03524b7fc43210b74d1b6cc24032421d7
vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"
vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."
---
# AudioStreamGenerator

**Inherits:** [AudioStream](class_audiostream.md) **<** [Resource](class_resource.md) **<** [RefCounted](class_refcounted.md) **<** [Object](class_object.md)

An audio stream with utilities for procedural sound generation.

## Description

**AudioStreamGenerator** is a type of audio stream that does not play back sounds on its own; instead, it expects a script to generate audio data for it. See also [AudioStreamGeneratorPlayback](class_audiostreamgeneratorplayback.md).

Here's a sample on how to use it to generate a sine wave:

```gdscript
var playback # Will hold the AudioStreamGeneratorPlayback.
@onready var sample_hz = $AudioStreamPlayer.stream.mix_rate
var pulse_hz = 440.0 # The frequency of the sound wave.
var phase = 0.0

func _ready():
    $AudioStreamPlayer.play()
    playback = $AudioStreamPlayer.get_stream_playback()
    fill_buffer()

func fill_buffer():
    var increment = pulse_hz / sample_hz
    var frames_available = playback.get_frames_available()

    for i in range(frames_available):
        playback.push_frame(Vector2.ONE * sin(phase * TAU))
        phase = fmod(phase + increment, 1.0)
```

```csharp
[Export] public AudioStreamPlayer Player { get; set; }

private AudioStreamGeneratorPlayback _playback; // Will hold the AudioStreamGeneratorPlayback.
private float _sampleHz;
private float _pulseHz = 440.0f; // The frequency of the sound wave.
private double phase = 0.0;

public override void _Ready()
{
    if (Player.Stream is AudioStreamGenerator generator) // Type as a generator to access MixRate.
    {
        _sampleHz = generator.MixRate;
        Player.Play();
        _playback = (AudioStreamGeneratorPlayback)Player.GetStreamPlayback();
        FillBuffer();
    }
}

public void FillBuffer()
{
    float increment = _pulseHz / _sampleHz;
    int framesAvailable = _playback.GetFramesAvailable();

    for (int i = 0; i < framesAvailable; i++)
    {
        _playback.PushFrame(Vector2.One * (float)Mathf.Sin(phase * Mathf.Tau));
        phase = Mathf.PosMod(phase + increment, 1.0);
    }
}
```

In the example above, the "AudioStreamPlayer" node must use an **AudioStreamGenerator** as its stream. The `fill_buffer` function provides audio data for approximating a sine wave.

See also [AudioEffectSpectrumAnalyzer](class_audioeffectspectrumanalyzer.md) for performing real-time audio spectrum analysis.

**Note:** Due to performance constraints, this class is best used from C# or from a compiled language via GDExtension. If you still want to use this class from GDScript, consider using a lower [mix_rate](class_audiostreamgenerator.md) such as 11,025 Hz or 22,050 Hz.

## Tutorials

- [Audio streams](../tutorials/audio/audio_streams.md)

- [Audio Generator Demo](https://store.godotengine.org/asset/godot-foundation/audio-generator-demo/)

## Properties

| [float](class_float.md) | [buffer_length](class_audiostreamgenerator.md) | `0.5` |
| --- | --- | --- |
| [float](class_float.md) | [mix_rate](class_audiostreamgenerator.md) | `44100.0` |
| [AudioStreamGeneratorMixRate](class_audiostreamgenerator.md) | [mix_rate_mode](class_audiostreamgenerator.md) | `2` |

----

## Enumerations

enum **AudioStreamGeneratorMixRate**: [🔗](class_audiostreamgenerator.md)

[AudioStreamGeneratorMixRate](class_audiostreamgenerator.md) **MIX_RATE_OUTPUT** = `0`

Current [AudioServer](class_audioserver.md) output mixing rate.

[AudioStreamGeneratorMixRate](class_audiostreamgenerator.md) **MIX_RATE_INPUT** = `1`

Current [AudioServer](class_audioserver.md) input mixing rate.

[AudioStreamGeneratorMixRate](class_audiostreamgenerator.md) **MIX_RATE_CUSTOM** = `2`

Custom mixing rate, specified by [mix_rate](class_audiostreamgenerator.md).

[AudioStreamGeneratorMixRate](class_audiostreamgenerator.md) **MIX_RATE_MAX** = `3`

Maximum value for the mixing rate mode enum.

----

## Property Descriptions

[float](class_float.md) **buffer_length** = `0.5` [🔗](class_audiostreamgenerator.md)

- |void| **set_buffer_length**(value\: [float](class_float.md))
- [float](class_float.md) **get_buffer_length**()

The length of the buffer to generate (in seconds). Lower values result in less latency, but require the script to generate audio data faster, resulting in increased CPU usage and more risk for audio cracking if the CPU can't keep up.

----

[float](class_float.md) **mix_rate** = `44100.0` [🔗](class_audiostreamgenerator.md)

- |void| **set_mix_rate**(value\: [float](class_float.md))
- [float](class_float.md) **get_mix_rate**()

The sample rate to use (in Hz). Higher values are more demanding for the CPU to generate, but result in better quality.

In games, common sample rates in use are `11025`, `16000`, `22050`, `32000`, `44100`, and `48000`.

According to the [Nyquist-Shannon sampling theorem](https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem), there is no quality difference to human hearing when going past 40,000 Hz (since most humans can only hear up to ~20,000 Hz, often less). If you are generating lower-pitched sounds such as voices, lower sample rates such as `32000` or `22050` may be usable with no loss in quality.

**Note:** **AudioStreamGenerator** is not automatically resampling input data, to produce expected result [mix_rate_mode](class_audiostreamgenerator.md) should match the sampling rate of input data.

**Note:** If you are using [AudioEffectCapture](class_audioeffectcapture.md) as the source of your data, set [mix_rate_mode](class_audiostreamgenerator.md) to [MIX_RATE_INPUT](class_audiostreamgenerator.md) or [MIX_RATE_OUTPUT](class_audiostreamgenerator.md) to automatically match current [AudioServer](class_audioserver.md) mixing rate.

----

[AudioStreamGeneratorMixRate](class_audiostreamgenerator.md) **mix_rate_mode** = `2` [🔗](class_audiostreamgenerator.md)

- |void| **set_mix_rate_mode**(value\: [AudioStreamGeneratorMixRate](class_audiostreamgenerator.md))
- [AudioStreamGeneratorMixRate](class_audiostreamgenerator.md) **get_mix_rate_mode**()

Mixing rate mode. If set to [MIX_RATE_CUSTOM](class_audiostreamgenerator.md), [mix_rate](class_audiostreamgenerator.md) is used, otherwise current [AudioServer](class_audioserver.md) mixing rate is used.
