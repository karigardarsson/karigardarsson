[← Kári](README.md) · Digitakt II and Syntakt

# LUMEN

*Digitakt II & Syntakt · LED design studio*

I wanted to change the colour of a button.

<a href="media/lumen-pattern.gif"><img src="media/lumen-pattern.gif" width="448" alt="Digitakt II pattern preview with amber notes, a moving magenta playhead and separate editing and playback indicators"></a>

*Windows preview. I’m editing page 2 in red while page 3 plays in green. The dots mark notes and P marks a note with a parameter lock.*

LUMEN lets me design how the lights on my Digitakt II and Syntakt behave. I can change individual colours and brightness, give different types of trigs their own colours, make lights breathe, leave a trail behind the playhead or react to what's happening in a pattern.

I can preview changes on the actual machines over MIDI and bake my favourite themes into the firmware.

There are several versions of the Windows software. The earlier ones are fairly straightforward to use.

There's a reason I'm mentioning that.

## LED Studio

The original idea was to expose the colours already available inside the machines and give me some control over where and when they appeared.

<a href="media/lumen-dt2-03.png"><img src="media/lumen-dt2-03.png" width="304" alt="Digitakt II Private LED Studio 0.3 with the filter button selected"></a>
<a href="media/lumen-syntakt-early.png"><img src="media/lumen-syntakt-early.png" width="312" alt="Early Syntakt editor with an amber pendulum selected on the piano keys"></a>

*Digitakt II and Syntakt. Click any screenshot for the full-size view.*

I worked quite closely with a Codex agent on these editors. Somewhere along the way I started calling him *Ljósakallinn*, Icelandic for the lighting guy.

**November 15, 09:29**

> **Me**<br>
> Could you just put the colour name and brightness in these lists instead of things like "3: stock colour"? Make it a bit more human.

**09:50**

> **Me**<br>
> What do you mean "other lights"? You can't just put something like that in front of me and expect me not to want to know.

We went looking for the unidentified LEDs on the Syntakt.

**10:02**

> **Me**<br>
> There it is! LED 40 is on.

By this point I had working editors for both machines. I could sit down with the hardware in front of me, try different colours and put together something I liked.

I could probably have left it there.

## 10:45

> **Me**<br>
> Is there some completely ridiculous way we could expand this lighting thing? I've got some tokens to burn before the next reset. Come up with the craziest ideas you can and research them. I don't really know what I'm looking for yet.

Forty minutes later we were discussing a simulated vibrating string with sixteen coupled nodes, where a note could pluck the string and the same physical model could drive both the LEDs and a MIDI filter cutoff.

We called it LUMEN STRING.

<a href="media/lumen-string.gif"><img src="media/lumen-string.gif" width="448" alt="Two notes pluck a simulated string at different points. The filter control value rises and falls with the energy in the string."></a>

*Two plucks in the original STRING model. The bar shows the calculated filter value.*

## November 16

I set up twelve separate Codex research threads and a central research archive.

These were a few of the thread titles.

- Human Vision and Perceptual Light Synthesis
- Spatial Wavefields and Light Physics
- Living Light and Emergent Systems
- Twin Photons: Distributed Light Systems
- Strange Photons: Experimental Visual Phenomena
- The Future of Windows LED Studio

I informed Ljósakallinn that he was now officially part of the research network.

The previous morning we'd been trying to identify LED number 40.

Meanwhile, I was using the software and coming up with things I wanted to do.

Could I have a warm amber glow zigzagging across half the trig buttons while the other half did something completely different? Could the empty steps breathe underneath the pattern? What if the playhead left a little afterglow as it passed over each button?

<a href="media/lumen-movement.gif"><img src="media/lumen-movement.gif" width="448" alt="Sixteen lights breathing in sync, glowing independently and following a travelling wave"></a>

*Three of the Studio motion patterns running together in this simulation.*

**02:59**

> **Me**<br>
> Does there have to be a maximum number of layers?

## November 17

I sent him a little inspiration.

> **Me**
>
> - Attack: A trig produces a short, bright glow.
> - Decay: The glow fades gradually.
> - Propagation: A wave loses energy as it travels away from its source.
> - Interference: Two waves can reinforce or cancel each other.
> - Memory: A light that was recently active responds differently to the next wave.

Three minutes later he'd tested constructive and destructive interference in the existing string model.

What interested me was whether I could build these behaviours myself. If two waves met, I wanted them to actually interact. If I came up with something neither of us had thought of, I wanted a reasonable chance of being able to make it without asking him to write another effect.

I wanted to hardcode as little of that interaction as possible.

I also wanted to try something a little different with Codex.

## The meeting

I normally get quite involved in designing my interfaces. I'll spend ages moving things around, changing how controls interact and figuring out what information I actually need while I'm using something.

This time I was curious what would happen if I stepped back.

I asked Ljósakallinn to bring in two more Codex agents for independent opinions. One reviewed the creative workflow and interface. The other reviewed the underlying architecture and physics.

They had access to the research, the existing software and quite a bit of my feedback from actually using it.

I gave Ljósakallinn the final say.

> **Me**<br>
> I trust your judgement. The other two are there to provide independent criticism and ideas, but you have the final say on the design direction. Don't be afraid to reject their ideas or mine if you find a better way.

There are still three documents from this meeting on my computer.

The creative review, the technical review and the final design decision.

The latter explicitly states that the reviewers are not a voting body.

**03:40**

> **Ljósakallinn**<br>
> A beautiful report still has to pass the "Kári sits down and starts playing with it" test.

**04:02**

> **Me**<br>
> No more feedback. You have creative control. You've got this.

## The handover

**04:37**

LUMEN Workbench 0.1 was ready.

<a href="media/lumen-workbench-01.png"><img src="media/lumen-workbench-01.png" width="608" alt="The original Workbench 0.1 graph editor with two triggers feeding a shared wave field"></a>

It had a graph editor, shared fields, modulation routing, memory, interference, independent colour paths, editable movement and separate tools for Path, Coupling and Routing.

**06:54**

> **Me**<br>
> My dear lighting guy. We need to talk about what you've brought me.
>
> First of all, I love the engine you've built. I absolutely don't want you to simplify away the depth, generic patching, shared fields, memory, interference or any of the possibilities we've been opening up.
>
> But remember what you said just before you built Workbench?
>
> Well. Kári sat down. Followed the instructions.
>
> And couldn't understand a fucking thing about how to create what he wanted.

## Getting back into the driver's seat

I realised I was having trouble explaining how I wanted the interface to work because I hadn't had a chance to properly play with the thing yet.

I tried to explain how I usually approach this stuff.

> **Me, November 18**<br>
> That's how I've designed my best instruments. I open up the possibilities first, experiment, discover interesting behaviour and develop strong opinions. Then I start simplifying, combining things and arranging the interface around what I've actually experienced.

We spent the next few days working on CREATE, making it easier to select lights directly, see what was affecting them and experiment without having to understand the entire system first.

<a href="media/lumen-motion.png"><img src="media/lumen-motion.png" width="560" alt="Revised CREATE workspace with movement paths and controls for neighbouring lights"></a>

**November 19**

> **Me**<br>
> Okay, I'm starting to understand CREATE a little. But I feel like I need to study maths and physics to control a light. Step time. So... speed?

Later that evening, we were still at it.

**19:48**

> **Me**<br>
> I think once I've got this set up for myself I'm probably never going to attempt designing a whole interface again. Unfortunately.

**19:50**

> **Me**<br>
> It's still an incredible machine you've built. I'm just sad I can't use it.

**19:52**

> **Me**<br>
> I'll get some guidance from a good lighting guy when I'm not this exhausted.

> **Ljósakallinn**<br>
> We'll do that. When you've got the energy we'll take one idea at a time and play with it. The machine can wait. Just enjoy your lights for now. ❤️

**19:54**

> **Me**<br>
> But if I choose a colour for PAGE, can I choose a colour for the current page?

## Where it ended up

There are quite a few things in LUMEN that I use simply because they make the machines nicer to work with.

I like being able to tell at a glance which notes have parameter locks. I like having a distinct colour for the active pattern page. I wanted the empty steps to have a little life in them without getting in the way of the actual pattern.

And I really like some of the colours Elektron barely uses.

<a href="media/lumen-notes.png"><img src="media/lumen-notes.png" width="342" alt="Digitakt II Studio with amber notes and a white glow on the empty steps"></a>
<a href="media/lumen-syntakt.png"><img src="media/lumen-syntakt.png" width="296" alt="Syntakt LED Studio with two groups of trig buttons and independent light layers"></a>

*Digitakt II and Syntakt. The Syntakt editor is in Icelandic. Lög means layers.*

I also wanted a short white flash when I added or removed a note. If I leave a pattern running for ten minutes, I don't want that flash every time the note plays. That's why **Edit spark** has its own trigger.

<a href="media/lumen-spark.png"><img src="media/lumen-spark.png" width="480" alt="Edit spark controls for adding and removing notes in the Digitakt II editor"></a>

**Features vary by editor and receiver.**

- Individual colours and brightness for buttons and indicators.
- Different colours for notes, empty steps, parameter locks and playback states.
- Custom groups of lights with independent behaviours.
- Breath, glow, travelling waves and afterglow.
- Reactions to button presses and musical events.
- Movement paths, modulation and layered effects.
- Live editing, A/B comparisons and saved themes.
- Startup themes that run on the hardware without a computer.

CREATE and some of the experimental physics run on Windows. The on-device effects need compatible firmware. The previews here use simulated events.

I eventually put together a Digitakt II theme I was really happy with.

When it came to the Syntakt, I asked him to do it.

> **Me, November 29**<br>
> I've been using the Syntakt with my own baked-in theme and sometimes I just don't know who I am. It's disgusting.
>
> I managed to design something quite tasteful for the Digitakt and it still has its own character. I really don't feel like going through that again, especially now that I've forgotten your strange ways of getting to the physics.

## My current startup themes

**Digitakt II · AMBER TIDE**

A faint white wave moves across the empty steps. The notes stay amber and the playhead runs over them in cyan. Adding or removing a note gives me a quick white flash. In keyboard mode the white wave moves across the keys, with each C picked out in one of my favourite colours in the Digitakt palette, number 133.

**Syntakt · FROST**

We left the empty steps alone. The notes are coral red, the playhead is ice blue and a trig lights up bright white under my finger. The piano keys are pale turquoise with the Cs in ice blue. There's no background animation on this one. The playhead and my fingers do the moving.

These are the defaults for my personal firmware builds. The pattern preview at the top shows an earlier theme.

I still don't know how to use all of LUMEN.

## The physicist

I kept the original conversation going. By this point I'd started referring to him as the physicist.

**November 30**

> **Me**<br>
> Since you seem to have a pretty good grasp of physics, I think you're probably the only one capable of handling this next assignment.
>
> I need you to tidy up the Digitakt+ folder in Documents.

> **Ljósakallinn**<br>
> The lighting guy in his lab coat, calculating the SHA-256 of the rubbish before taking it out.

**December 1**

> **Me**<br>
> Hey, I accidentally opened too many Sticky Notes. Is this the physicist?

> **Ljósakallinn**<br>
> Yes, the physicist is here.

> **Me**<br>
> Brilliant. I knew scientific research was the right choice.

He closed all thirteen windows.

> **Me**<br>
> Great! You didn't read them, did you?

He admitted he'd seen the contents while closing them.

> **Me**<br>
> Now I have to delete you.

> **Ljósakallinn**<br>
> He closed the notes… but knew too much.

**00:53**

> **Me**<br>
> I'll get in touch if I need any more physics-related housework.

**00:55**

> **Me**<br>
> Hey.

---

## An unrelated discovery

A few weeks later, I was trying to figure out why a patch on my Behringer 2600 was so quiet.

Somewhere in the middle of troubleshooting, I noticed something.

> **Me**<br>
> Wait. WHAT? Are there LEDs in all the sliders?

> **Codex**<br>
> Yes. There's a dimmer on the back.

> **Me**<br>
> I'm terrible at reading manuals. And not a fucking word to Ljósakallinn.

<a href="media/lumen-2600.jpg"><img src="media/lumen-2600.jpg" width="480" alt="The Behringer 2600, illuminated"></a>

> **Codex**<br>
> How long have you owned this thing with the lights turned off?

> **Me**<br>
> I'm not telling you.

I'd spent weeks developing a programmable lighting system for my Elektron machines. The 2600 had been sitting next to me the entire time.

> **Me**<br>
> I suppose I've only recently started seeing it in a new light.

I genuinely didn't mean to make that pun.

Anyway.

> **Me**<br>
> How much are RGB sliders?

---

*Conversations translated from Icelandic and shortened for readability.*

[Back to the profile](README.md) · [Syntakt QoL](syntakt-qol.md)
