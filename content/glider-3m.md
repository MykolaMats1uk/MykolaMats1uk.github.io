# 3 m glider

Rough bullet points are fine. Give units for numbers, mark each as target or actual, and write "unknown" where you don't know.
This file is public once pushed, so add only what you are happy to publish.

## Projects index
- One-line summary:
- Thumbnail photo file name:
- Display order (1, 2 or 3):

## Overview
- Title: 3 m glider
- Status: In progress
- Start date: October 2026
- Expected finish Augest 2027:
- My role: everyithing again 
- Others involved and what they did: none

## Current status
- Date of this update: December 2026 (working on the moving surfaces of the wing; everything still in progress)
- Current stage: Creating control surfaces on the wing( hinges for them)
- Done so far: full wing with 4 airlfoils
- Next steps: fusalage

## Goal and requirements or constraints
- long distance area investigation using fpv camera

## Design decisions (what, and why)
- SD7032 is thick: good for the internal structure at the root. The other airfoils are best at their location because of the local Reynolds number.
- (from LinkedIn) Full design of the aircraft, simulation, testing and manufacturing
- I did NOT design the airfoils: I designed the wing with a set of existing (pre-designed) airfoils that I chose and put together myself, and analysed their efficiency in different wind conditions (corrected 4 Dec 2026; my LinkedIn wording said I designed the airfoils)
- (from LinkedIn) Manufacturing includes additive manufacturing and composite production

## Build (mark planned items as planned)
- Materials: Lw pla,Petg, carbon fiber composites, balsa
- Processes: 3d printing. laser cutting
- Tools and software: python, solid works, fusion 360, fxlr5

## Specs (value, unit, target or actual)
- Wingspan: 3.2 m actual length (3.00 m in the XFLR5 model)
- Airfoils: SD7032, MH32, AG40d -02f, AG43d -02f (positions in the wing-sections list below)
- Mass: 1.8 kg target (analyses used 2.0 kg)
- Wing area:
- Wing loading:
- Controls: ailerons, flaps, elevator, rudder. Electronics not decided yet
- Other:

## Tests so far
From my XFLR5 screenshots (15–16 October 2026). All simulation, nothing flown yet.
- Foil analysis: AG40d -02f, HQ 2.5-9 smoothed, MH32, SD7032 compared at Re 80,000, Mach 0, NCrit 9. SD7032 has the highest Cl max (about 1.4 vs about 1.1).
- SD7032: thickness 9.96% at 26.65%, camber 3.66% at 40.26%. Polars run from Re 30,000 to 3,000,000.
- Plane model: span 3.00 m, wing area 0.493 m², root chord 0.220 m, MAC 0.171 m, tip twist -2.5°, aspect ratio 18.237, taper 0.5, sweep 0.019°. Wing tilt 2°. Elevator x 0.89 m, z 0.25 m, tilt 0.4°, area 0.05 m², lever arm 0.86 m. Fin x 0.85 m, area 0.03 m². Tail volume 0.47. 2861 panels.
- LLT, type 1 fixed speed 11 m/s, alpha -2 to 10 step 0.5, mass 2.0 kg, CoG x 0: best CL/CD about 32 near 4.5°; min sink about 0.3 m/s near 6°.
- OpPoint at 4.5° (LLT): CL 0.698, CD 0.022, CL/CD 31.892, efficiency 0.968, Cm -0.299.
- Wing sections (XFLR5 wing editor, half wing, symmetric): y 0.000 m chord 0.220 offset 0.000 dihedral 1.0 twist 0.00 SD7032; y 0.200 chord 0.205 offset 0.004 dih 1.0 twist 0 SD7032; y 0.400 chord 0.191 offset 0.007 dih 1.0 twist 0 SD7032; y 0.800 chord 0.161 offset 0.015 dih 1.0 twist 0 MH32; y 1.150 chord 0.134 offset 0.021 dih 2.0 twist -0.80 AG40d -02f; y 1.400 chord 0.117 offset 0.026 dih 2.0 twist -1.80 AG40d -02f. y 1.500 chord 0.110 offset 0.028 twist -2.50 AG43d -02f (tip). Mean geometric chord 0.16 m, 2128 VLM panels.
- Elevator: span 0.54 m, area 0.05 m², root chord 0.100 m (HT 14), tip y 0.270 m chord 0.070 m offset 0.025 (HT12), AR 6.35, taper 0.70, sweep 3.71°. Position x 0.895 m, z 0.240 m, tilt 0.4°.
- Fin: y 0 chord 0.145 m to y 0.240 m chord 0.100 m, offset 0.045, HT 14 both ends, area 0.03 m², sweep 8.00°. Position x 0.850 m.
- VLM2 whole plane, 11 m/s, 2.0 kg, CoG x 0.1 m: Cm falls with alpha (stable in pitch); best CL/CD about 26 near 3°; min sink about 0.35 m/s.

## Problems and how I fixed them
- CAD is very time consuming: every moving surface and the internal structure must be very precise.
- First LLT run used plane inertia with 0 kg mass, so Vz results were unusable; re-ran with 2.0 kg.

## What I would change
- Doing differently from the 2 m build: using a range of software, literature and data (I did not use as much for the 2 m build).

## Photos, CAD renders and drawings (file name: what it shows)
- glider-3m-xflr5-model.webp: XFLR5 3D model of the whole aircraft
- glider-3m-airfoil-comparison.webp: four airfoils compared at Re 80,000
- glider-3m-lift-distribution.webp: LLT spanwise lift at 4.5°, with wing data
- glider-3m-llt-polars.webp: LLT wing polars, 11 m/s, 2.0 kg
- glider-3m-vlm-polars.webp: VLM2 whole-aircraft polars, CoG x 0.1 m

## Links to code, CAD or video (optional)
-
