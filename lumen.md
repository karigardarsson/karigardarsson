# LUMEN

*Preview 15 · Windows design studio for Digitakt II and Syntakt*

LUMEN lets you design how an instrument's lights behave: choose a key and a colour, inspect the layers behind it, build a theme or set a pattern of lights in motion.

**Preview 15 puts the instrument panel at the centre of the editor.** Colours, Themes, Create, Motion and Advanced share the same workspace, with A/B comparison and English or Icelandic controls.

[Colour a key](#choose-a-key-then-a-colour) · [Layers](#why-is-06-purple) · [Themes & Create](#themes-generate-mutate-and-breed) · [Motion Studio](#motion-studio) · [Preview & hardware](#preview-and-hardware) · [Development history](#development-history)

## Choose a key, then a colour

Click a key on the panel, then click a colour on the right. Drag across steps or use Ctrl to add more to the selection. With no step selected, the note colour applies to all sixteen steps.

<p align="center">
<a href="media/lumen-p15-colours-en.png"><img src="media/lumen-p15-colours-en.png" width="700" alt="LUMEN Preview 15 in English, showing the Syntakt panel, colour palette and Choose a key controls"></a>
</p>

*Preview 15, English. The colour palette sits beside the panel; Motion, States & layers and the layer count are available from the same view. Click any screenshot for the original full-size image.*

## Why is 06 purple?

The **06 Syntakt** and **06 Digitakt II** examples deliberately put a green base colour underneath a wave and a purple breathing layer.

Selecting step **06** shows both the underlying colour and the visible result. The **Layer 2 Breathing** button takes you straight to the layer covering the green. Changing the base colour is useful even when a higher layer currently hides it.

<p align="center">
<a href="media/lumen-p15-covered-colour-en.png"><img src="media/lumen-p15-covered-colour-en.png" width="700" alt="Step 06 selected in Preview 15: Colour covered explains Green to Purple and links directly to Layer 2 Breathing"></a>
</p>

*The English editor explains the result: **Green → Purple**, with a direct link to the winning layer.*

### Inspect and arrange the layers

The highest active layer for the same state wins. Click a key to filter the stack, hover over a layer to see its targets, and drag **≡** to reorder editable layers. The orange insertion line shows where the layer will land.

The **eye** changes whether a layer is enabled in the theme. **S** is a temporary preview solo. Solo the locked base row, or turn off the two covering layers, to reveal the green on 06. The base row itself remains locked.

<p align="center">
<a href="media/lumen-p15-layers-is.png"><img src="media/lumen-p15-layers-is.png" width="700" alt="Icelandic Preview 15 layer inspector: Öndun is visible, Bylgja is covered, and the locked base colour for step 06 is green"></a>
</p>

*Digitakt II, Icelandic. **Lög** means layers, **Öndun** breathing and **Bylgja** wave. The inspector identifies the visible layer and the covered ones; it also separates ordinary note, playhead and piano-C states.*

## Themes, Generate, Mutate and Breed

The theme bank has device filters, examples, favourites and your own copies. Open a thumbnail, duplicate a theme to experiment, or import an existing **.lumen** project.

<p align="center">
<a href="media/lumen-p15-theme-bank-en.png"><img src="media/lumen-p15-theme-bank-en.png" width="700" alt="Preview 15 English theme library with Digitakt II and Syntakt examples, Studio 0, Studio 2, favourites, duplicate and export controls"></a>
</p>

*The English theme bank. Thumbnails show note layers without the Motion Studio overlay; Studio examples include an additional preview path.*

In **Create**, a seed gives Generate a repeatable starting point. **Mutate** changes a detail, **Breed** mixes in the other A/B bank, and **Recolour** changes the palette while retaining layer structure, paths and timing. Recolour can also change brightness.

Copy A to B, work on B and compare. Click lights in Create to protect them temporarily. PAGE and transport controls remain protected by the generator.

<p align="center">
<a href="media/lumen-p15-create-is.png"><img src="media/lumen-p15-create-is.png" width="700" alt="Preview 15 Create in Icelandic with colour choices, contrast, density, motion, seed, Generate, Mutate and A times B controls"></a>
</p>

*Create, Icelandic: **Búa til** = Generate, **Stökkbreyta** = Mutate, and **A × B → A** breeds the other bank into the active side. Contrast, density, motion and seed are directly editable.*

## Motion Studio

Choose lights in the order you want them to move. Motion and Advanced share **one simulated path per A/B bank**. Advanced offers six models: chase, afterglow, string, ripple, gravity and interference.

The selected string model below runs along eight chosen steps. Speed, decay, path direction and the model can be changed while looking at the same instrument panel.

<p align="center">
<a href="media/lumen-p15-motion-studio-is.png"><img src="media/lumen-p15-motion-studio-is.png" width="700" alt="Preview 15 Advanced physics view with String selected, an ordered eight-step path, speed, decay, reverse path and remove simulation layer controls"></a>
</p>

*Advanced / Motion Studio, Icelandic. **Strengur** is String. This is a desktop simulation layer, not evidence of the model running in the instrument's firmware.*

The separate **Test** button below PLAY opens a silent pattern preview. MIDI Playground can use an explicitly selected MIDI input for notes and clock; it does not send MIDI output. Its recording stays in memory.

## Preview and hardware

- **Syntakt is preview-only in Preview 15.** The Syntakt screenshots show the Windows renderer.
- **Digitakt II Live** requires a compatible **v5 receiver** and explicit consent. It replaces the whole active light theme; subsequent edits, A/B changes and undo are transmitted until Live stops. Back up existing lights first.
- **PLAY colouring and Motion Studio layers are simulation-only.** Reset PLAY and remove the simulator layer before returning to compatible Digitakt II Live. Generator protection and preview-only colours are not a promise that every control can be recoloured on hardware.
- **.lumen** preserves both banks and simulator data. The paired **JSON** contains the active underlying theme. For compatible native motion, use **States & layers → + Motion**, rather than treating the Motion Studio overlay as a firmware effect.
- Preview 15 does not install a startup theme. Its recorded checks are software tests; no new physical LED, timing or Live-transfer validation is claimed here.

These are direct renders of the packaged Preview 15 interface. This page shares the interface and its capabilities, not an executable or firmware download.

## Development history

Earlier editors explored individual LED colours, native startup themes, shared wave fields and physical models. The following material documents those earlier versions. Their screenshots and hardware paths should not be read as Preview 15's current compatibility list.

<details>
<summary>Earlier LED Studio, CREATE, STRING and startup themes</summary>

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

<a id="my-current-startup-themes"></a>

## Documented startup themes

### Digitakt II · AMBER TIDE

A faint white wave moves across empty steps. Notes remain amber and the playhead is cyan. Adding or removing a note produces a brief white flash. In keyboard mode, the white wave moves across the keys and each C uses palette colour 133.

### Syntakt

**FROST:** empty steps have no background animation. Notes are coral red, the playhead is ice blue, and pressed trigs are bright white. Piano keys are pale turquoise, with Cs in ice blue.

These were the defaults for the documented personal firmware builds. The pattern preview shows an earlier theme.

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





<a id="1045"></a>
<a id="november-16"></a>
<a id="november-17"></a>
<a id="the-meeting"></a>
<a id="the-handover"></a>
<a id="getting-back-into-the-drivers-seat"></a>
<a id="where-it-ended-up"></a>
<a id="the-physicist"></a>
<a id="an-unrelated-discovery"></a>

</details>

Digitakt II modifications include work built on [DigiKit by Em D and contributors](https://github.com/ElekLabs/digikit). Individual projects retain their credits and licences.

Preview 15 is a modified build derived from **digikit by Em D — https://github.com/ElekLabs/digikit**, retaining **AGPL-3.0-or-later** and its NOTICE requirements. The interface screenshots do not include or distribute Elektron firmware.

[Profile](README.md) · [Syntakt QoL](syntakt-qol.md)
