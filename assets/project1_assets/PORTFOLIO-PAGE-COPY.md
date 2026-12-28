# Website project entry: Cessna 172P adaptive camber

## Instructions for the website builder

Read this section first. It is for you and must not appear on the website. Publish only the text under **Card** and **Project page**.

**Placement**
- Replace the first placeholder card (`01 / SYSTEMS`) in the Workboard, Engineering tab. Leave the other two cards alone.
- "Project details" opens a dedicated page for this project.
- This is an independent study. Do not list it under Publications.

**Style**
- Match the existing site: dark background, lime accent, small monospace labels.
- One column, with a comfortable reading width. It must work on a phone.
- A visitor should get the question, the result and the two buttons without scrolling far.
- Render the two formulas with KaTeX or MathJax.

**Links**
- The page has exactly two outbound links, shown as buttons under the opening text and again at the end:
  - **Read the report** → https://drive.google.com/file/d/1bS40t1mgUc_V6ilTa9xLpYC59sbQChvH/view?usp=sharing
  - **View on GitHub** → https://github.com/saintjulian123/cessna-172p-trailing-edge-morphing
- Do not link individual files, figures or names. Do not add an About section.

**Figures**
- Copy `fig06.svg`, `fig02.svg`, `fig01.svg` and `fig10.svg` from the root of the GitHub repository and host them with the site. Use these four only.
- The plots are drawn for a light background. Set each on a white or off-white panel. Do not invert or recolour them.
- Let a tap enlarge a figure in place, without linking away.
- Use the captions and alt text given below.

**Card thumbnail**
- Draw a simple wing cross-section in the same line style as the other cards, with the rear 30% shown in two positions (solid and dashed) in lime.

**Content**
- Keep every number, unit and qualifying sentence as written. Do not add claims, adjectives, skill bars or testimonials.

---

## Card

**Label:** `01 / AERODYNAMICS`
**Thumbnail text:** `ADAPTIVE CAMBER`
**Thumbnail footer:** `MODEL → BALANCE → BREAK-EVEN`
**Tag:** `RESEARCH`
**Year:** `2026`
**Title:** Can a shape-changing wing pay for itself?
**Description:** A computational study of a flexible trailing edge on a Cessna 172P. In my model, a better fixed shape won, by less than a watt in the closest case.
**Link label:** Project details

---

## Project page

# Can a shape-changing wing pay for itself?

Adaptive trailing-edge camber on a Cessna 172P · Computational study · 2026

As an aircraft burns fuel it gets lighter, and the best curve (camber) for its wing can change. A flexible trailing edge could follow that change, but the mechanism weighs something, draws electricity and disturbs the wing surface. I wanted to know whether the power it saves is enough to cover what it costs.

**In my model, it isn't quite.** An optimised fixed wing came out ahead. The closest case fell short by 0.88 W, small enough that my assumptions could change the answer. Nothing has been built or flight tested.

[Read the report] [View on GitHub]

**Tools:** Python, AeroSandbox, NeuralFoil, XFOIL

## The closest case

| Power balance, lightweight design | Useful power |
|---|---:|
| Saving, allowing for wing flexibility | +12.71 W |
| Extra surface drag | −3.55 W |
| Electricity | −0.69 W |
| Carrying 0.80 kg of equipment | −9.36 W |
| **Net** | **−0.88 W** |

With everything else held fixed, the mechanism would break even at 0.7244 kg, about 76 g lighter than I estimated. That relies on a power cost per kilogram borrowed from a different installation in the model.

**Figure:** `fig06.svg`
**Caption:** Left: the lightweight design needs slightly more power than it saves at 0.80 kg. Right: the heavier designs are much further from break-even.
**Alt text:** Required and available power plotted against added mass for three designs.

## How I did it

- **Fair comparison.** For each set of cruise conditions, the flexible wing had to beat one fixed shape optimised for that same set, not just the standard Cessna wing.
- **Matched flight.** Both wings flew at the same speed and altitude, with the aircraft balanced in pitch.
- **Bending.** I compared three deflection shapes and chose a quartic, φ(s) = 2s³ − s⁴, which joins the fixed wing with no sudden change in curvature.
- **Effort.** Virtual work linked the air pressure on the skin to the force needed from the drive.

**Figure:** `fig02.svg`
**Caption:** The three deflection shapes compared (left) and the upward movement of the trailing edge (right).
**Alt text:** Curves of three bending shapes and of trailing-edge offset along the flexible section.

**Figure:** `fig01.svg`
**Caption:** The flexible region on the right wing and how the movement fades out at each end.
**Alt text:** Wing planform with the flexible region shaded, beside a plot of spanwise weighting.

## A design target

I also turned the balance around: for a given added mass, how much must the wing save to be worth fitting?

ε_req = K*μ + λμ² + Φ

ε_req is the fraction of cruise power that must be saved. μ is added mass divided by aircraft mass. K* and λ describe how the adaptive aircraft's power rises with mass, relative to the fixed wing's power. Φ covers surface drag, electricity and other penalties.

It is a screening tool. Another aircraft would need its own data.

## Across other conditions

- When only aircraft mass changed, adjusting the camber saved at most 1.97 W.
- With loading held fixed, 4 of 14 cruise conditions left some margin after surface drag and electricity (at most 3.41 W), before paying for mass.
- When loading and flight conditions changed together, all 12 eligible installation estimates showed a loss.

These three comparisons use different fixed shapes, so their numbers should not be combined.

**Figure:** `fig10.svg`
**Caption:** The saving depends strongly on the flight condition.
**Alt text:** Power saving and remaining margin across fourteen cruise conditions.

## Where I'm taking this

Next is a higher-fidelity computational study. The closest result depends on a very small difference between two wings, and I want to see whether it holds with better models:

1. CFD of the fixed and adaptive wings at the same lift and speed, with mesh and transition sensitivity checks.
2. Structural analysis of a representative wing bay in Ansys, including the skin, to find the shape it actually takes under load.
3. Coupling the two, so the air loads and the deformed shape agree.
4. Updating the break-even balance with the new results.

This stays computational. I have no plans to build or test hardware at this stage.

[Read the report] [View on GitHub]
