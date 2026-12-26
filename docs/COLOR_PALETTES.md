# Colour palettes and contrast

The nine supplied base colours are retained exactly in the central registry. Order: background, surface, elevated, foreground, primary, primary foreground, accent, muted foreground, border.

| Theme     | Base values                                                                     |
| --------- | ------------------------------------------------------------------------------- |
| Obsidian  | #101010, #191919, #222222, #F2F2EF, #F2F2EF, #101010, #B7B7B0, #A0A09A, #303030 |
| Porcelain | #F7F7F5, #FFFFFF, #EEEFEB, #1B1C1A, #1B1C1A, #FFFFFF, #2455C3, #62645F, #DADCD6 |
| Midnight  | #0B1120, #121B2C, #1B2639, #E8EDF5, #A8B9ED, #0B1120, #8CB9D6, #9AA8BC, #2A3548 |
| Emerald   | #101A16, #17251F, #20332A, #E7EEE8, #9DC9AD, #101A16, #B5D6BF, #A2B4A8, #34483C |
| Editorial | #F3F0E8, #FAF8F2, #EAE5D9, #282720, #282720, #FAF8F2, #86533D, #686459, #D5CFC1 |

Unit checks compute WCAG relative luminance and require foreground, accent and muted text to meet 4.5:1 against each of the three surfaces, and the primary pair to meet 4.5:1. Essential input/diagram boundaries use #82938B in dark themes and #77786F in light themes, tested at 3:1 against every surface. Decorative rules need not communicate an essential boundary and retain the quieter base border colour.

Status colours use dark/light variants: success #B5D6BF/#285C3D, warning #E3C58B/#76501C, error #F3AAAA/#A02C2C. State is never conveyed by colour alone. The current feedback interface also uses explicit text and a live region. Axe checks validate actual rendered text; token arithmetic alone is not treated as complete accessibility certification.

## Original appearance option

The owner subsequently requested the earlier appearance as a sixth option. `original` restores the previous navy (#06111D), cyan (#22D3EE / #67E8F9), Arial typography, rounded buttons, colour portrait and softly tinted surfaces within the shared current layout. Obsidian remains the default. The five-theme audit above describes the initial delivery; subsequent verification is recorded separately.

Original base values: #06111D, #0B1C2B, #12283A, #EAF2FF, #22D3EE, #06111D, #67E8F9, #A6B6CA, #284052. This restores the earlier navy/cyan identity with readable muted text across the current surfaces.
