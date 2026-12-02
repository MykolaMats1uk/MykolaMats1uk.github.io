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
- Date of this update:
- Current stage: Creating control surfaces on the wing( hinges for them)
- Done so far: full wing with 4 airlfoils
- Next steps: fusalage

## Goal and requirements or constraints
- long distance area investigation using fpv camera

## Design decisions (what, and why)
- (from LinkedIn) Full design of the aircraft, simulation, testing and manufacturing
- (from LinkedIn) Designed and optimised the airfoils of the wing surfaces and analysed their efficiency in different wind conditions
- (from LinkedIn) Manufacturing includes additive manufacturing and composite production

## Build (mark planned items as planned)
- Materials: Lw pla,Petg, carbon fiber composites, balsa
- Processes: 3d printing. laser cutting
- Tools and software: python, solid works, fusion 360, fxlr5

## Specs (value, unit, target or actual)
- Wingspan: 3 m
- Airfoil:All later
- Mass:
- Wing area:
- Wing loading:
- Controls:
- Other:

## Tests so far
From my XFLR5 screenshots (15–16 October 2026). All simulation, nothing flown yet.
- Foil analysis: AG40d -02f, HQ 2.5-9 smoothed, MH32, SD7032 compared at Re 80,000, Mach 0, NCrit 9. SD7032 has the highest Cl max (about 1.4 vs about 1.1).
- SD7032: thickness 9.96% at 26.65%, camber 3.66% at 40.26%. Polars run from Re 30,000 to 3,000,000.
- Plane model: span 3.00 m, wing area 0.493 m², root chord 0.220 m, MAC 0.171 m, tip twist -2.5°, aspect ratio 18.237, taper 0.5, sweep 0.019°. Wing tilt 2°. Elevator x 0.89 m, z 0.25 m, tilt 0.4°, area 0.05 m², lever arm 0.86 m. Fin x 0.85 m, area 0.03 m². Tail volume 0.47. 2861 panels.
- LLT, type 1 fixed speed 11 m/s, alpha -2 to 10 step 0.5, mass 2.0 kg, CoG x 0: best CL/CD about 32 near 4.5°; min sink about 0.3 m/s near 6°.
- OpPoint at 4.5° (LLT): CL 0.698, CD 0.022, CL/CD 31.892, efficiency 0.968, Cm -0.299.
- VLM2 whole plane, 11 m/s, 2.0 kg, CoG x 0.1 m: Cm falls with alpha (stable in pitch); best CL/CD about 26 near 3°; min sink about 0.35 m/s.

## Problems and how I fixed them
- First LLT run used plane inertia with 0 kg mass, so Vz results were unusable; re-ran with 2.0 kg.

## What I would change
-

## Photos, CAD renders and drawings (file name: what it shows)
- glider-3m-xflr5-model.webp: XFLR5 3D model of the whole aircraft
- glider-3m-airfoil-comparison.webp: four airfoils compared at Re 80,000
- glider-3m-lift-distribution.webp: LLT spanwise lift at 4.5°, with wing data
- glider-3m-llt-polars.webp: LLT wing polars, 11 m/s, 2.0 kg
- glider-3m-vlm-polars.webp: VLM2 whole-aircraft polars, CoG x 0.1 m

## Links to code, CAD or video (optional)
-
