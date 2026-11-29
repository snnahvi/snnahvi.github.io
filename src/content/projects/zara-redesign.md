## Problem

When you arrive at this page, you might ask yourself: why redesign this website at all?

As we explored Zara's website, we were surprised to find that a company worth over $100 billion could have so many design flaws. So we decided to redesign it based on six core design principles:

- Visibility
- Constraints
- Feedback
- Consistency
- Affordance and signifiers
- Mapping

## Approach

We analyzed Zara's website using Figma and a heuristic review, identifying key usability issues in visibility, constraints, feedback, consistency, signifiers, and mapping. Instead of rebuilding the site, we refined its existing structure through targeted wireframes, clarifying confusing layouts and improving the overall flow. These insights guided a cleaner, more intuitive redesign aligned with core interaction-design principles.

## Team and project details

| | |
| --- | --- |
| Team | Thi Phuong Chi Vo, Sana Nahvi |
| Guided by | Dr. Yasmine Kotturi and Golnaz Moharrer |
| My role | We discussed most parts together; I focused on Constraints, Feedback, and Mapping |
| Tools | Figma and AI tools |
| Duration | Oct 28 – Nov 3, 2025 |
| Website studied | [zara.com](https://www.zara.com) |

## One flaw for each principle

### Visibility

Visibility is about making things easy to see and understand (Kotturi, 2025a). When users land on a page, they should instantly know what to do next: no guessing games, no hidden buttons.

Zara's product page hides all size options until after you click "Add," which feels a bit like buying blindfolded. I clicked on a dress and nothing happened. No sizes, no clues. Only after hitting "Add" did the sizes appear.

<div class="figure-row">

![Figure 1. Product page with sizes hidden](/images/projects/zara-redesign/figure-01.jpg)

![Figure 2. Sizes appear only after clicking Add](/images/projects/zara-redesign/figure-02.jpg)

</div>

*Figure 1. Sizes hidden. Figure 2. Sizes appear after clicking.*

In the redesign, all sizes show up right away, so users instantly know what's available.

<div class="figure-row">

![Figure 3. Redesign with sizes shown upfront](/images/projects/zara-redesign/figure-03.jpg)

![Figure 4. Redesign with size availability visible](/images/projects/zara-redesign/figure-04.jpg)

![Figure 5. Redesign with a clean size selector](/images/projects/zara-redesign/figure-05.jpg)

</div>

*Figure 3. Sizes shown upfront. Figure 4. Size availability visible. Figure 5. Clean size selector.*

### Constraints

Constraints are the good kind of limits: they guide users, prevent errors, and stop things from going wrong (Kotturi, 2025a).

Zara's login lets you enter the wrong password forever, with no warning and no lockout. That's a perfect setup for brute-force attacks.

<div class="figure-row">

![Figure 6. Login page with no limit on failed attempts](/images/projects/zara-redesign/figure-06.jpg)

![Figure 7. Redesigned login that locks after repeated failures](/images/projects/zara-redesign/figure-07.jpg)

</div>

*Figure 6. Constraint issue. Figure 7. Constraint redesign.*

In the redesign, after a few failed attempts, the account locks briefly and the user gets a friendly email to confirm activity. A small constraint, but one that keeps real users safe and keeps bots out.

### Feedback

Feedback means communicating an immediate and appropriate response to the user's action (Kotturi, 2025a).

Zara's "Add" button gives no hover or click feedback, making the interaction feel dull and unresponsive.

<div class="figure-row">

![Figure 8. Add button with no visual feedback](/images/projects/zara-redesign/figure-08.jpg)

![Figure 9. Redesigned Add button that responds on hover and click](/images/projects/zara-redesign/figure-09.jpg)

</div>

*Figure 8. Feedback issue. Figure 9. Feedback redesign.*

In the redesign, the button reacts with subtle motion or color changes, giving users instant confirmation that their action worked.

### Consistency

Consistency means using familiar patterns, layouts, and elements so that users don't have to relearn how to do things every time. When similar actions look and behave the same way, users feel confident and in control.

On Zara's site, sections like Zara Origins looked like they belonged to a completely different brand, with new fonts and new spacing.

<div class="figure-row">

![Figure 10. Zara Origins page with a different visual style](/images/projects/zara-redesign/figure-10.jpg)

![Figure 11. Redesigned page with unified typography and layout](/images/projects/zara-redesign/figure-11.jpg)

</div>

*Figure 10. Consistency issue. Figure 11. Consistency redesign.*

In our redesign, we unified the typography, spacing, and layout so every page speaks the same clean, minimalist Zara language.

### Affordance and signifiers

Signifiers are the visual cues that show how an element should be used. Without them, users end up staring at a door wondering whether to push or pull.

On Zara's site, the search bar had no signifiers: no border, no placeholder, no magnifying-glass icon, so it barely looked usable.

<div class="figure-row">

![Figure 12. Search bar with no visible signifier](/images/projects/zara-redesign/figure-12.jpg)

![Figure 13. Redesigned search bar with a border and icon](/images/projects/zara-redesign/figure-13.jpg)

</div>

*Figure 12. Search bar lacking any visible signifier. Figure 13. Redesigned search bar with clear signifiers.*

In the redesign, a clear border and a simple icon instantly made it obvious where to search.

### Mapping

Mapping is about matching what users expect with what they actually see. When mapping is off, users click one thing and get something completely different.

On Zara's site, clicking "Basic T-Shirts" sometimes showed coats, long sleeves, or anything but basic tees.

<div class="figure-row">

![Figure 14. Basic T-Shirts category showing unrelated products](/images/projects/zara-redesign/figure-14.jpg)

![Figure 15. Redesigned category page starting with basic t-shirts](/images/projects/zara-redesign/figure-15.jpg)

</div>

*Figure 14. Mapping issue. Figure 15. Mapping redesign.*

In the redesign, the page opens with a model clearly wearing a basic t-shirt, followed by the actual products.

## Outcome

Our redesign didn't fix every issue, but it addressed six major ones based on core design principles:

- Improved **visibility** by showing size options immediately.
- Added login **constraints** to prevent repeated failed attempts.
- Enhanced **feedback** with responsive button interactions.
- Strengthened **consistency** through unified typography and layout.
- Clarified **signifiers** by redesigning the search bar.
- Fixed **mapping** so categories show the correct products right away.

The full interactive version is available in [our Figma file](https://www.figma.com/design/DcxAd4ddiWDa0uMUXCp6np/Chi-Vo---Sana-Nahvi---Zara-Redesign?node-id=71-65&t=vCKa96VL39p2tT9X-1).

## Reflection

We learned how small, principle-driven changes, like clearer visibility, better feedback, and stronger mapping, can greatly improve usability. The project also sharpened our ability to think from the user's perspective. Even a major brand like Zara showed us that every interface has room to improve.

## References

- Kotturi, Y. (2025). Interaction Design Rules, Part 1.
- Kotturi, Y. (2025). Interaction Design Rules, Part 2.
- OpenAI. ChatGPT (2025).
