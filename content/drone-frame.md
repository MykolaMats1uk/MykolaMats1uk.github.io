# Drone frame (topology optimisation)

Facts from my Fusion and Bambu Studio screenshots (5–7 November 2026) and my notes.
This file is public once pushed, so add only what you are happy to publish.

## Overview
- Title: Drone frame
- Status: In progress
- Start date: start of October 2026; designed in one month
- My role: personal project, I did everything on my own
- Propellers: 5-inch, multi-purpose frame
- Future use: free to be used in other future projects, for example a pet drone that can follow a person. Benefit: easily customisable, can be fitted with any electronics
- Method: generative design (topology optimisation) in Autodesk Fusion (Education licence), file "GenDes drone"
- Claim: topology optimisation can reduce mass by up to 50% while keeping strength.

## Study setup (Generative Model 1, Study 1 - Structural)
- Preserve geometry: four motor mounts and mounting points in the middle. Obstacles: four motors, central box, side unit. Loads on each motor mount, point mass in the middle.
- Material: ABS plastic
- Manufacturing: additive, unrestricted and all build directions, overhang angle 45.0°, minimum thickness 2.00 mm
- Safety factor limits seen in my screenshots: 1, 1.5, 2.1 (not the full set of runs)

## Outcomes (a few of many: I ran more than 100 iterations with many more outcomes; the comparison table was removed from the page)
- Outcome 2: X+, SF limit 1, 410,294.966 mm³, 0.435 kg, max von Mises 1.325 MPa, min SF 15.089, converged
- Outcome 6: Y-, SF limit 1, 112,875.921 mm³, 0.12 kg, 5.661 MPa, min SF 3.533, completed (not converged)
- Outcome 7: Z-, SF limit 1, 168,716.714 mm³, 0.179 kg, 4.505 MPa, min SF 4.439, max displacement 1.539 mm, first mode 111.951 Hz, converged. CHOSEN (exported as "design 7").
- Outcome 5: X-, SF limit 1.5, 133,620.696 mm³, 0.142 kg, 5.934 MPa, min SF 3.37, 1.737 mm, 98.578 Hz, converged
- Outcome 7: Z-, SF limit 2.1, 145,639.811 mm³, 0.154 kg, 4.167 MPa, min SF 4.799, converged
- Outcome 6: Y-, SF limit 2.1, 111,265.291 mm³, 0.118 kg, 5.408 MPa, min SF 3.698, completed
- Explorer objective ranges (one run): volume 108,343–231,984 mm³, mass 0.118–0.289 kg, max von Mises 3.471–20.136 MPa, min SF 0.993–32.347

## Simulation (Frame 3, static stress)
- Gravity, Force2 and Force4–Force14 (12 forces), Moments 1–4, Point Mass1, Fixed1 constraint, mesh by model-based average element size
- Results: unknown

## Slicing (Bambu Studio) - true data, PETG (DroneModel7 PETG.gcode, 3 December 2026)
- Bambu Lab A1, 0.4 mm nozzle, standard flow, Generic PETG, 0.20mm Standard @BBL A1 (modified)
- Sparse infill 25%, gyroid; bottom paint penetration layers 3; internal solid infill rectilinear
- Filament: model 43.19 m / 131.92 g, support 10.01 m / 30.57 g, total 53.19 m / 162.49 g; cost 0.00
- Time: prepare and timelapse 6m20s + 5m30s, model printing 9h21m, total 9h33m

## Earlier slicing (PLA, superseded)
- Bambu Lab A1, 0.4 mm nozzle, standard flow, textured plate, PLA Basic, 0.20 mm Standard profile
- 2 wall loops, top 5 layers / 1 mm, bottom 3 layers, monotonic top and bottom, rectilinear internal solid infill, 40% grid sparse infill
- Size 230 × 230 × 40.2736 mm, volume 169,233 mm³, 2,112,676 triangles

## Images
- drone-frame-final.jpg: final frame design in Fusion (cover and Projects thumbnail)
- (setup screenshot removed from the page at my request)
- drone-frame-stress.webp: stress view of Outcome 7
- (load-case screenshot removed from the page at my request)
- drone-frame-slicer-petg.jpg: PETG slicing result in Bambu Studio

## Still to add
- Start date, print, testing, results of the static stress study, what I would change
