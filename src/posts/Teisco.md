---
title: Teisco 71-R analysis
slug: Teisco-71-R
description: Analysing the internals of a sixties Teisco guitar amplifier
date: '2026-07-01'
difficulty: easy
categories:
  - tube amplifier
  - circuits
  - schematic
  - analysis

published: true
---

## Teisco 71R

Recently I got in a Teisco 71-R. The owner complained of weird crackling and noise and the fact that reverb wasn’t working. 

From what I could find, the Teisco 71-R is a sixties budget guitar amplifier made in Japan. The “R” in the name is a reference to the fact that this version has a built-in reverb (as opposed to the older 71-A1 and 71-B). This amp was made from around 1964 to 1966 and imported to the US under the Teisco name, but distributed all over the world under different. Because the amp that I got in was designed for 117 Volt mains voltage (as opposed to Japan’s 100V mains), it probably came in through the US.2

Because there is so little to be found about the guitar amplifier online, I’ve drawn a schematic. Someone had made a change to the power supply (two diodes were added to bypass the rectifier tube) and some tubes were missing, but the rest of the circuit seemed unchanged. This layout is my best guess as to how the amp might have left the factory.

### Input
Starting with the inputs, we can see that this amp has some slightly old-fashioned circuitry. The two regular channels are mixed together through a pair of 50k ohm resistors, but are not switched to ground when nothing is plugged in. The amp will therefore buzz when you don’t have your guitar connected. The separate “Treble” input that works as a high-pass filter. Let’s quickly analyse how this works.

For the regular instrument inputs we get a high-pass filter made by a coupling capacitor (C2) and the grid leak resistor (R4). We can simplify it slightly by ignoring the 50k resistor that will only attenuate the input signal without affecting the cut-off point of the filter. We can calculate the 3db point as follows:

f3db = 1 / (2pi * 20 nano-farad * 500 kilo-ohm) = 15.9 Hz

This leaves more than enough room for all of our guitar signal to come through.

The treble input, however, adds a capacitor in series (C1) with the coupling cap (C2). Two capacitors in series lower the total capacitance and with a lower capacitance, more low frequencies are being filtered out. We can calculate an equivalent capacitance for the C1 and C2 to make sure we can easily find the cut-off point for the treble input using the following formula

1 / Ctotal = 1 / C1 + 1 / C2

In this amplifier we can simplify the two capacitors to:

1 / Ctotal = 1 / (5 nanofarad) + 1 / (20 nanofarad)

Ctotal = 4 nanofarad

The treble input therefore has a cut-off point at:

f3db = 1 / (2pi * 4 nano-farad * 500 kilo-ohm) = 79 Hz

This already gives some attenuation at the lowest frequencies of our guitar.

### Input and reverb
Our filtered guitar signal splits into two paths. The first tube stage that we analysed acts as a preamp to amplify the guitar signal for the main output stage. The other path goes to the reverb. Interestingly the (as far as I could find) all the triodes in the amplifier were EBC91 tubes (equivalent to the 6AV6). The triodes in these tubes have the same specifications as a 12AX7 – the tube that can be found everywhere in guitar amplifiers. The additional diode in the EBC91s were all unconnected.3

As far as I could tell, the EBC91 was also used for the reverb. This is a slightly odd choice as the tube cannot supply a great deal of current for the reverb transformer, but quite typical for lower budget amplifiers. The low current that the EBC91 tube means that only very little signal can reach the reverb tank. It barely has enough headroom for any kind of clean signal to go to the reverb tank and the original design therefore used two drivers to bring the signal high enough to get the reverb working.

Unfortunately, the budget for this repair was quite low so that I didn’t leave space to experiment with different tubes that were better suited for this purpose. But with replacement tubes fitted and a bit of effort the reverb was working again and that was good enough.

### Tone and master
As a little bonus let’s take a deeper dive into how the tone and master potentiometers work. This is a circuit arrangement that is lifted straight out of old tube radios and works as follows.

Imagine the master pot is half way open and the tone pot is in its full treble position. This gives us the following equivalent circuit.

The tone potentiometer is fully open. This means that we have a maximum resistance to ground. The 500 picofarad capacitor is basically functioning as a bright switch, giving an alternative path for high frequencies to bypass the master volume. This gives a relative boost to high frequencies as compared to lower frequencies that have to pass through the master volume’s voltage divider.


Now we can imagine the tone turned fully to the bass position. Again, the signal has two paths. Through the master volume or through the tone pot with its 500 picofarad. Except for the highest frequencies, the master volume will be the lowest impedance path, effectively bypassing the tone pot. The lower 5 nano-farad capacitor, however, is now directly across the lower half of the master volume, acting as a path to ground for higher frequencies. The master volume and capacitor create a low-pass filter, creating a darker sound.

By turning the tone knob we can create a blend of these two effects. The maximum size of the treble boost or treble cut is determined further by how much we have turned up the master volume, giving an interesting interaction between the two knobs.

### Output
The output stage is a single-ended design with a 6AQ5. This tube is an equivalent to the 6V6 in a smaller 7-pin miniature glass envelope with slightly lower maximum ratings. With the original cathode resistor and with diodes as a rectifier, it was exceeding these ratings a lot. The cathode to anode voltage was reaching around 330 volts. That’s almost 100 volts over it’s maximum rating. Installing the 6BX4 rectifier did lower the voltage a lot. To be safe, however, I decided to increase the cathode resistor to 470 ohms. That left the cathode to anode voltage at around 265 volts.

We can calculate the bias current by measuring the DC-resistance of the output transformer. Its resistance was about 200 ohms. With a 470 ohm cathode resistor installed, the voltage drop across the transformer was 6,4 volts. This equates to a current of:

Ibias  = 6.4 / 200 = 32 milliampere

The plate dissipation ends up at:

Pa = 265 x 0,032 = 8,4 watts

This means that we are well below the maximum ratings for the 6AQ5 and that even in an amplifier of this size nothing will overheat. 