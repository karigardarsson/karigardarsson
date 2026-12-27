# Counterbody

A browser prototype couples a fresh string for each note to a persistent body with eight moving points, fixed ends and two movable connections. Changing the connections costs energy from the body. Independent travel delays allow previous motion to reach a newly struck string; 960 samples in each direction is 20 ms each way at 48 kHz.

**State capture:** “Vista augnablik” restores held-note and travelling-wave state. A controlled C–C–G versus C–E–G comparison kept velocity, random seed and the initial state fixed. With bidirectional coupling the string output differed at the final G; either one-way connection alone did not. Repeating the same sequence reproduced all 12,000 G samples.

**Syntakt port:** physical testing produced crackling, sometimes persisting after selecting SY TONE. The computer checks did not reproduce that behaviour. The browser prototype and unresolved firmware port remain distinct.

## The controlled comparison

Both runs used 48 kHz, **20 ms** travel each way and notes lasting a quarter of a second. They resumed the same saved state just before the second keypress, with equal G velocity and random seed. Only the **string output** was compared.

| Connection | Did the final G change between C–C–G and C–E–G? |
|---|---|
| String → body only | No |
| Body → string only | No |
| Both directions | Yes, from the first sample |

Repeating C–C–G from the same state reproduced all **12,000 samples** of G. The body came from COUNTERCLAIM and the fresh-string model from TWINSHUTTLE; these are recorded browser-engine results, separate from the unresolved Syntakt port.

[Future Echo](future-echo.md) · [Iterative synthesis research](darwin.md) · [Projects](README.md) · [Profile](../README.md)

<a id="the-computer-trumpet"></a>
<a id="vista-augnablik"></a>
<a id="the-first-time-i-played-it"></a>
<a id="the-syntakt-version"></a>
