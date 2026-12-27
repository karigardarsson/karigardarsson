# LUMEN

*Digitakt II and Syntakt · Windows LED design studio*

LUMEN provides control over LED colours, brightness and behaviour on Digitakt II and Syntakt. Themes can be previewed over MIDI and baked into compatible firmware for startup without a computer.

## LED Studio

The editors expose individual buttons and indicators, note and empty-step colours, parameter-lock indications, playback states, custom groups and independent layers.

Motion options include breath, glow, travelling waves and afterglow. Live editing, A/B comparisons and saved themes support theme development.

### Visual editing and light groups

Select a light on the instrument representation to edit its colour and brightness. Custom groups can have separate motion, speed and layering. The Syntakt editor shown below is in Icelandic; **Lög** means layers.

The interface requirement is to keep a simple colour change direct, even when the engine supports more involved combinations.

## CREATE and experimental models

Workbench 0.1 includes a graph editor, shared fields, modulation routing, memory, interference, independent colour paths and editable movement. Path, Coupling and Routing expose different parts of the model. CREATE supports selecting lights directly and inspecting what affects them.

The STRING model uses sixteen coupled nodes. Note events can pluck the model, whose state can drive both lighting and a MIDI filter value. The examples show simulated events, constructive/destructive interference and combined motion patterns.

CREATE and some experimental physics run on Windows. On-device effects require compatible firmware; feature availability varies by editor and receiver.

<details>
<summary>What the physical model contributes</summary>

STRING uses **sixteen coupled nodes**. A musical event can pluck the model at a chosen point; wave propagation and damping evolve its state. Waves can reinforce or cancel one another. The same evolving state can control light levels and a MIDI filter parameter.

The Workbench/CREATE tools expose shared fields, coupling, independent colour paths, memory and modulation instead of requiring every interaction to be a separate fixed effect.

The STRING and combined-motion GIFs below are **simulations driven by simulated events**. They demonstrate the model and editor, not a measurement of on-device LEDs.

</details>

## Pattern feedback

In the pattern preview, page **2** is being edited in red while page **3** plays in green. Dots mark notes and **P** marks a note with a parameter lock. Editing and playback pages can have distinct colours. Notes, empty steps and parameter locks have separate visual roles. **Edit spark** uses its own trigger for adding or removing a note, rather than flashing every time that note plays.

## My current startup themes

### Digitakt II · AMBER TIDE

A faint white wave moves across empty steps. Notes remain amber and the playhead is cyan. Adding or removing a note produces a brief white flash. In keyboard mode, the white wave moves across the keys and each C uses palette colour 133.

### Syntakt

**FROST:** empty steps have no background animation. Notes are coral red, the playhead is ice blue, and pressed trigs are bright white. Piano keys are pale turquoise, with Cs in ice blue.

These are the defaults for the documented personal firmware builds. The pattern preview shows an earlier theme.

## Interface and model examples

<a href="media/lumen-pattern.gif"><img src="media/lumen-pattern.gif" width="448" alt="Digitakt II pattern preview with amber notes, a moving magenta playhead and separate editing and playback indicators"></a>

<a href="media/lumen-dt2-03.png"><img src="media/lumen-dt2-03.png" width="304" alt="Digitakt II Private LED Studio 0.3 with the filter button selected"></a>

<a href="media/lumen-syntakt-early.png"><img src="media/lumen-syntakt-early.png" width="312" alt="Early Syntakt editor with an amber pendulum selected on the piano keys"></a>

<a href="media/lumen-string.gif"><img src="media/lumen-string.gif" width="448" alt="Two notes pluck a simulated string at different points. The filter control value rises and falls with the energy in the string."></a>

<a href="media/lumen-movement.gif"><img src="media/lumen-movement.gif" width="448" alt="Sixteen lights breathing in sync, glowing independently and following a travelling wave"></a>

<a href="media/lumen-workbench-01.png"><img src="media/lumen-workbench-01.png" width="608" alt="The original Workbench 0.1 graph editor with two triggers feeding a shared wave field"></a>

<a href="media/lumen-motion.png"><img src="media/lumen-motion.png" width="560" alt="Revised CREATE workspace with movement paths and controls for neighbouring lights"></a>

<a href="media/lumen-notes.png"><img src="media/lumen-notes.png" width="342" alt="Digitakt II Studio with amber notes and a white glow on the empty steps"></a>

<a href="media/lumen-syntakt.png"><img src="media/lumen-syntakt.png" width="296" alt="Syntakt LED Studio with two groups of trig buttons and independent light layers"></a>

<a href="media/lumen-spark.png"><img src="media/lumen-spark.png" width="480" alt="Edit spark controls for adding and removing notes in the Digitakt II editor"></a>

<a href="media/lumen-2600.jpg"><img src="media/lumen-2600.jpg" width="480" alt="The Behringer 2600, illuminated"></a>

*Studio and model captures; animated previews use simulated events. The final photograph shows the Behringer 2600 panel.*

Development uses ChatGPT for discussion and Codex for research, programming and testing. Digitakt II modifications include work built on [DigiKit by Em D and contributors](https://github.com/ElekLabs/digikit). Individual projects retain their credits and licences.

[Profile](README.md) · [Syntakt QoL](syntakt-qol.md)

<a id="1045"></a>
<a id="november-16"></a>
<a id="november-17"></a>
<a id="the-meeting"></a>
<a id="the-handover"></a>
<a id="getting-back-into-the-drivers-seat"></a>
<a id="where-it-ended-up"></a>
<a id="the-physicist"></a>
<a id="an-unrelated-discovery"></a>
