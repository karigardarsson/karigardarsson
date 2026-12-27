# GRLAB

*Digitakt II · Experimental sample-based instrument*

GRLAB plays grains from a Project Pool sample. FLUX and CLOUD share controls and stored values while providing different grain behaviour.

## Ambient Bloom

The bank contains 32 editable presets. Ambient Bloom in slot 01 uses **SIZE 200 ms** and **DENSITY 5×**. Longer guitar/piano grains around 600–1000 ms with density around 0.8–1.2× provide a different low-overlap sound.

**DENSITY** controls overlap. With jitter and size variation off, a 600 ms grain at density 1 starts a new grain every 600 ms. Below 1 there is a gap; above 1 grains overlap. **POSITION** selects the source region. Shorter grains and greater density can produce a sustained keyboard tone.

## SMART POSITION

**AUTO** excludes leading and trailing silence without modifying the sample. ColdFire scans both channels in the background and sends boundaries to SHARC, leaving approximately 0.1 seconds at each end for quiet attacks and tails. Internal gaps remain unchanged. Some tested recordings recovered about 70% of POSITION travel.

The scan and random grain-position spread use the same range. An already playing grain may continue past its boundary. **FULL** restores access to the complete recording.

An earlier SHARC pitch-table defect stored integer bit patterns for 1 and 2 where floating-point 1.0 and 2.0 were required. Explicit `1.0f` and `2.0f` changed five DSP-image bytes and passed the twelve-preset pitch test. PC-only tests with grains already active had not exercised that grain-start lookup.

## FLUX and CLOUD

FLUX pitch also affects subsequent grain origins, which can advance beyond the scan playhead before wrapping. In CLOUD each grain starts around the current scan position; **POS SPR** scatters origins, **SPEED** advances the scan and pitch sets each grain's read speed.

CLOUD reconstructs audio at 48 kHz and uses grain-window overlap to adjust the sum. Stereo is processed in one pass with a shared pool of 32 grains per track.

An engine change during a held note starts the incoming engine at POSITION and transitions from the previous output over 192 frames, or 4 ms at 48 kHz. Only one engine runs at a time. FLUX uses a dark palette and CLOUD a light palette.

## Controls and display

**B** selects an effect and **C** edits it. **D** opens the native sample pool. The display relates POSITION, SIZE and DENSITY and keeps the effect description in a consistent location. These graphics show settings, not live grain telemetry. A direct H engine-switch shortcut is a proposed change, not an implemented control here.

## FIELD

DRIFT, ORBIT and FOLD provide continuous pitch motion between notes. FIELD advances when a grain starts, so DENSITY also affects the motion's rate in time. **SPREAD** separates related pitch paths; **HIGH** and **LOW** bound their pitch offsets.

## Native interface

<a href="media/grlab-flux-orbit.png"><img src="media/grlab-flux-orbit.png" width="304" alt="FLUX on the guitar sample at 35% position with ORBIT selected, white on black"></a> &nbsp; <a href="media/grlab-cloud-orbit.png"><img src="media/grlab-cloud-orbit.png" width="304" alt="CLOUD at the same position with the same guitar and ORBIT settings, black on white"></a>

<a href="media/grlab-flux-spread.png"><img src="media/grlab-flux-spread.png" width="304" alt="FLUX with a guitar sample. SPREAD is set to 25% and the description reads Companion separation."></a> &nbsp; <a href="media/grlab-cloud.png"><img src="media/grlab-cloud.png" width="304" alt="CLOUD on the same guitar sample. FIELD is set to FOLD and the grains fan out from the centre."></a>

*Emulator captures of experimental builds; same-sample views permit renderer and FIELD comparisons. Musical hardware feedback does not automatically qualify every later image.*

Modified firmware derived from [DigiKit by Em D](https://github.com/ElekLabs/digikit).

[Projects](README.md) · [Profile](../README.md) · [Resonant Grafting](resonant-grafting.md)

<a id="i-kept-the-first-one"></a>
<a id="can-i-see-the-grains"></a>
<a id="high-and-low"></a>
