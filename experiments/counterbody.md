# Counterbody

*Browser prototype and a Syntakt port*

Play **C C G**. Now go back to the first C and play **C E G** instead.

The last key is the same. What did the E do to the G?

## The computer trumpet

We’d been arguing about how to try out a new synth. Codex would send me a WAV and I’d hear the same little computer trumpet I always hear in those things. I wanted a keyboard. What I play next depends on what I hear when I press the first key.

I told Codex I was quite happy with weird. I just wanted to be able to do something musical with it. Then I asked which two of the [Project Darwin](darwin.md) experiments it would put together.

It suggested the string from **TWINSHUTTLE** and the body from **COUNTERCLAIM**.

> **Me**\
> Ahhh, now we’re dancing, my friend! Yeah, let’s do it.

Every time I press a key I get a fresh string. The body carries on vibrating. It’s got eight moving points between two fixed ends and two extra connections that can move from one pair of points to another. Moving them costs energy. A new strike can put aside a little of the body’s own motion to pay for it.

I can also set how long it takes a vibration to travel between the two. At 960 samples each way, that’s 20 ms out and 20 ms back. If I change notes while something’s on its way back, it hits the new string.

## Vista augnablik

That’s Icelandic for *Save a moment*. I can hold a note, save it, play on for a bit and then go back. The note is still held. Even the vibrations halfway between the string and the body are right where I left them.

For this page we ran the C C G and C E G test directly in the browser synth’s engine at 48 kHz. We set the travel time to 20 ms each way and played each note for a quarter of a second. Both runs started from the same saved moment just before the second keypress. Same G, same velocity, same random seed.

We took the output from the **string alone**.

| Connection | Did the G change? |
| --- | --- |
| String to body only | No |
| Body to string only | No |
| Both ways | Yes, from the very first sample |

When we repeated C C G from the same saved moment, all 12,000 samples of the G matched exactly.

## The first time I played it

> **Me, after playing the browser version**\
> It’s perfect. Weird enough, original, not too safe, not too pretty and very much my thing. Good thing we argued a bit at the beginning or I’d have ended up with another clean Moog.

My next message was to save that version and find out what it would take to get it onto the Syntakt without losing its character.

## The Syntakt version

Somewhere in that discussion I gave Codex my impression of how these conversations usually go.

> **Codex**  Inadvisable.\
> **Me**  YES.\
> **Codex**  That’s a deep dive into the DSP to find one byte. Inadvisable.\
> **Me**  WE’VE DONE CRAZIER THINGS HERE!\
> **Codex**  …

I told it to go all the way to firmware. The Syntakt gets the final say.

> **Me**\
> OK, this is the weirdest synth I’ve tried. The only thing coming out of it is crackling.

The distortion sometimes carried on after I switched to SY TONE on the Syntakt. I couldn’t reproduce it in the computer tests. The browser version still plays the way I wanted.

[Future Echo](future-echo.md) · What the next chord does to the note I’m still holding.

[Back to the lab](README.md) · [Project Darwin](darwin.md)
