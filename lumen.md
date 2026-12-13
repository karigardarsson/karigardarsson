[← Kári](README.md) · Digitakt II and Syntakt

# LUMEN

LUMEN is my LED editor for the Digitakt II and Syntakt. On the Digitakt I can edit one page of a pattern while another is playing. I wanted to see both at a glance.

<a href="media/lumen-pattern.gif"><img src="media/lumen-pattern.gif" width="448" alt="Digitakt II preview showing the selected page in red and the playing page in green"></a>

In this preview, page 2 is red because I’m editing it. Page 3 is green because it’s playing. The white dots mark notes and **P** marks a note with a parameter lock, where I’ve changed a setting for just that step.

## Editing a theme

I use LUMEN Studio on Windows to decide which lights respond to what. A layer can cover all sixteen trigs, just the piano keys or a handful of buttons I pick on the panel. I can change the order of the layers and keep two versions of the whole theme in A and B.

<a href="media/lumen-notes.png"><img src="media/lumen-notes.png" width="608" alt="LUMEN Studio with the Amber and White theme open, pattern notes selected and brightness controls on the right"></a>

*Digitakt II · Amber notes on a white background. Click a screenshot for the full-size view.*

I used **Glow** on the empty steps so they fade in and out in white while the notes stay amber. The magenta playhead runs across both. With **Breathing**, the lights I select fade up and down together. **Wave** moves across them, and **Pendulum** goes back and forth. I can set the speed and brightness for each layer.

## A flash when I edit a step

I want a short white flash when I add or remove a note. If I leave the pattern running for ten minutes, I don't want that flash every time the note plays. That's why **Edit spark** has its own trigger.

I can adjust the brightness and timing, then test the response with the mouse before sending anything to the Digitakt.

<a href="media/lumen-spark.png"><img src="media/lumen-spark.png" width="560" alt="Edit spark on note entry and removal with fine controls open"></a>

## Moving light around the panel

In **CREATE** I can draw the path I want a light to take across the buttons and link neighbouring lights so they react to each other. Movement can start automatically or with a click.

<a href="media/lumen-motion.png"><img src="media/lumen-motion.png" width="560" alt="CREATE in LUMEN Studio with movement routing and neighbour controls"></a>

CREATE runs on Windows. The Digitakt can run its own lighting layers after I close the app. I can also choose a startup theme for my next firmware build.

## Syntakt

The Syntakt has a separate editor for the layers that run on the instrument. Here I've split the trig keys into groups. Each layer has its own colour, movement, speed and brightness.

<a href="media/lumen-syntakt.png"><img src="media/lumen-syntakt.png" width="448" alt="Syntakt LED Studio in Icelandic, showing independent light layers and two groups of trig keys"></a>

*The Syntakt editor is in Icelandic. The Lög tab shows the layers in the theme.*

These are screenshots of my editors. The previews use simulated events. Both instruments need compatible firmware for the on-device effects. This is part of my personal setup.

[Back to the profile](README.md) · [Syntakt QoL](syntakt-qol.md)
