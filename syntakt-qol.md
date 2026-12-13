[← Kári](README.md) · Syntakt OS 1.42

# Syntakt QoL

I added 16 options to the Syntakt’s Personalize menu. Two of them let me use the same trig keys for different colour schemes. Hold TRK and I see my track colours. Switch to pattern selection and the keys show the colours I assigned to the patterns in that bank.

<a href="media/track.png"><img src="media/track.png" width="256" alt="Set Track Color with track 1 selected"></a> &nbsp; <a href="media/pattern.png"><img src="media/pattern.png" width="256" alt="Pattern Colors with pattern A16 selected"></a>

I can turn each one on or off under **Settings → Personalize → QoL Options**. For example, I can check a pattern’s name before I choose it and still have it start at the usual time.

## Patterns

- **Pattern Preview** shows the name of the pattern under my finger while I'm choosing.
- **Next Pattern Name** shows what's queued.
- **Direct Pattern Jump** lets me switch on the next step during normal playback on the internal clock. Song Mode, chains and external clock keep their usual timing.
- **Pattern Colors** gives each pattern its own colour in the bank.

## Tracks and trigs

- **Track Colors** changes the trig lights when I hold TRK.
- **Track Labels** puts a label beside the track number.
- **P-lock Colors** marks steps with parameter locks.
- **Microtiming Colors** marks steps I've moved off the grid.
- **Page Activity** shows which pages contain trigs.

<a href="media/syntakt-qol.png"><img src="media/syntakt-qol.png" width="480" alt="QoL Options, track and pattern colours and microtiming colour on the Syntakt OLED"></a>

*Screens from the OS 1.42 build in the emulator. There are also separate colour controls for the piano keys and the C notes.*

## Copy, paste and clear

- **Smart Clipboard** keeps track of what I copied and where it came from.
- **Safe Paste** lets me check the destination before I paste.
- **Safe Clear** asks for confirmation before clearing a track or pattern.

## Playing and editing

- **MIDI Activity** shows activity for the track in the status strip.
- **Active LFO** marks the parameters an LFO is modulating.
- **Real Units** shows values such as TUNE in semitones on machines that support it.
- **Encoder Fine Mode** gives me smaller adjustments when I turn an encoder.

I built this for OS 1.42 and added it to [Modular+](modular-plus.md#syntakt), my firmware builder. I’ve tried some of the features on my Syntakt. I haven’t checked all 16 together on the hardware yet.

[Back to the profile](README.md) · [LUMEN Studio](lumen.md)
