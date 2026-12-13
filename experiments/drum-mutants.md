# Drum Mutants

*15 November 2026 · Syntakt*

I went back through my Syntakt notes looking for six drum synths I’d started in November. I’d forgotten what else was in that conversation.

It was the same Sunday as [Capitol 55](capitol-55.md). I’d spent the morning running Codex experiments and by the afternoon I was sick of reading research reports.

**18:01**

> **Me**\
> I’m so out of ideas … we could just throw some synths together and I can get to them later, or do some twisted experiments with Codex, or new drums on the Syntakt or or or what if?

**18:31**

> **ChatGPT**\
> 18 SOUND ENGINES. THREE DEPARTMENTS.

The three groups were Drum Mutants, Beautiful Monsters and Impossible Machines. Six synths in each.

## The six drums

### SKIN

Hit the skin in the middle, then move the stick towards the rim. That changes which parts of the skin vibrate. You can adjust the tension, stiffness and damping.

### BUBBLE

Four bubbles share the same bit of imaginary liquid. When one changes size it affects the pressure around the others. I gave a drum machine a viscosity control.

### FRACTURE

Hit it hard enough and it cracks. The cracks change the pitch in different parts of the material. Four identical trigs in a row can give you four different sounds.

The damage lives in RAM. Reload the sound and you get a fresh one to break.

### SWARM-X

Up to twelve particles bouncing off each other and the walls of a container. Their collisions make the sound. I wanted to see how far that would get me towards a shaker or a hi-hat.

### PRESSURE

A chamber full of compressed air, a valve and a tube. You control the pressure, how far the valve opens and how unstable the flow gets.

### SPRING

Four masses linked by springs, with stops they can bang into. You can change how much the springs stiffen as they stretch and how hard the whole thing is allowed to hit the stops.

## The other twelve

### Beautiful Monsters

| Machine | Idea |
| --- | --- |
| SILK | Let energy spread between twelve harmonics while the root stays put. |
| BLOOM | Start with a seed of energy, let it branch out through the harmonics and feed some of it back into the root. |
| AURA | Move four resonances around a pitched source, somewhere between a reed and a voice. |
| TERRAIN | Draw a path over a two-dimensional surface. The height along the path becomes the waveform. |
| FIBER | Pluck or bow one of three strings and let the others pick it up through a shared bridge. |
| LANTERN | Move energy between twelve partials and change how closely they move in sync. |

### Impossible Machines

| Machine | Idea |
| --- | --- |
| PARADOX | A travelling wave and a resonator keep changing each other’s motion. |
| ORGANISM | The notes you play change how later notes travel through their waveform. |
| FRACTAL | Four oscillators running at different scales reach back into one another. |
| ECHOFORM | The last bit of audio rewrites the shape that produces the next bit. |
| GRAVITY | Two centres of gravity pull a particle around. Its orbit generates the sound. |
| MUTANT | Two moving rails knock each other around, changing where and when the next collision happens. |

## December · SEINNA

By December all eighteen engines were in my personal Syntakt builder. I sat down to make some music.

In that first message, the Icelandic word I used for “later” was *seinna*.

I’d finally made it to **SEINNA** without even noticing. I only spotted it when I went back through the old chats.

I was testing all eighteen together in [Modular+](../modular-plus.md), my Syntakt firmware builder.

The six original drum builds had passed 258 software checks between them. Then I tried them together on my Syntakt.

> **Me**\
> Hey, Skin is silent.\
> Bubble too.\
> Fracture too.\
> Swarm too.\
> Pressure too.\
> Spring too.

The stock reference sound was absolutely fine.

We found a shared control that was being read backwards and some very uneven output levels. In one case a damping value of 8 arrived as 119. A revised build produced audio from all eighteen engines in emulation. We couldn’t reproduce the full extent of the volume problem there.

I still need to hear that version on the Syntakt.

---

[Back to the lab](README.md) · [Three more for later](later.md)
