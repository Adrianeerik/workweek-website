# TestimonialStack

A stack of `Testimonial` cards with previous / next arrows and an "n / total" counter. Three cards are visible: the top one, and two behind it that are offset, scaled down and faded.

- **Next (→):** the top card flies off to the right and goes to the back. The cards behind move up.
- **Previous (←):** the back card flies in from the right onto the top.

Clicks during an animation are ignored. Cards behind the top one are `inert` and `aria-hidden`, and the counter is an `aria-live` region. With `prefers-reduced-motion`, cards switch without animating.

## Props
| Prop | Type |
|---|---|
| `items` | `{ name, role, quote }[]` |

## Editing
To change the quotes, edit `src/lib/data/testimonials.js`, not this file. The current entries are placeholders.

## Notes
All cards share one grid cell, so the stack is as tall as the longest quote. At ≤991px the deck clips horizontally, so the flying card can't make the page scroll sideways.

## Currently not used
Removed from the homepage until there are real client reviews. To put it back, render `<TestimonialStack items={testimonials} />` (from `#lib/data/testimonials.js`) where you want it, and give its container `overflow-x: clip` on desktop so the flying card can't widen the page. If it goes back in the Hero under the button, Hero needs `min-height` instead of its fixed `height: 80vh` plus vertical padding, or the stack gets squeezed.
