[← Back to profile](README.md)

# Digitakt II +Drive Browser

*Windows · Digitakt II OS 1.17 · Personal build*

I built this to browse the samples on my Digitakt II and copy them in either direction over USB MIDI. My PC folders are on the left and the Digitakt’s internal storage, the +Drive, is on the right.

<a href="media/drive-browser.png"><img src="media/drive-browser.png" width="580" alt="The Windows app showing a local drum folder on the left and the Chords folder on the Digitakt on the right"></a>

*Version 0.1.2 with a simulated connection and example files. The interface is in Icelandic.*

## Sending samples

I can drag WAV files in from Explorer, pick a folder on the Digitakt and press **Senda valdar skrár**. Once I’ve queued a transfer I can browse somewhere else without changing where those files end up.

There are two things I want to know after a transfer. Did the Digitakt accept the file? And did the right audio actually get there?

The browser reads the sample back and compares the audio, channel count, sample rate, length and loop points with what it sent. Only then does it show **Innihald staðfest** (contents verified).

## Getting a WAV back

Since the browser could already read a sample back, I added **Sækja WAV** (download WAV). It saves a copy on the PC at the Digitakt’s own 48 kHz, 16-bit resolution. It keeps mono or stereo and any forward loop points. The browser opens the saved file again to check it before giving it the final filename.

## Testing it on my Digitakt

I sent a percussion hit called **Bang 122** to the Digitakt, saved it back to the PC and sent it over again under a new name. The audio matched. Finding it in the list took a bit longer.

[The story behind the test · Bang goes to France](experiments/bang.md)

---

Built using audio conversion code from [DigiKit by Em D](https://github.com/ElekLabs/digikit). This is a look at my personal Windows build.
