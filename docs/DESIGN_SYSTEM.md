# Tea Party design system — Phase 2

## Brand
The approved uploaded logo is stored as an optimised 192 × 185 WebP derived
from the supplied original, with no redesign, cropping or colour changes.
The same asset is used in the header, footer, loading screen and favicon.
Cinzel (400, 600) and Manrope (400, 600, 700) are self-hosted via Fontsource.

## Colours
- Primary #078638
- Accent #B6781D
- Light #FFFFFF
- Cinematic dark #101B15
- Secondary #163328

The approved colours are preserved. Accessible derivative tones are used for
normal-sized text and interactive surfaces: #076C30 for white-text buttons,
#86570F for accent text on white and #E9BE7D for accent text on dark surfaces.

## UI foundation
BrandLogo, Button, ButtonLink, ExternalButton, Card, Heading, Eyebrow, Lead,
PageIntro, Header, Footer, BrandLoadingGate and PageTransition are reusable.
Desktop navigation is displayed at 1200px and above; mobile navigation uses a
native disclosure button with aria-expanded, inert collapsed content, Escape
and focus return. All current navigation routes are implemented as starter
pages with supplied facts; individual prices, verified links, full gallery
and enquiry integrations are explicitly not available yet.

Loading is tied to logo decode and critical font loading, with a three-second
failure deadline; no fabricated percentages or minimum delay.
Page entrances use GSAP and respect prefers-reduced-motion. This is not the
cinematic homepage animation, which remains part of later phases.

## Verification checklist
Run from frontend: npm install, npm run test:contrast, npm run lint,
npm run typecheck, npm run build, npm run dev.

Browser checks at 320, 375, 768, 1024, 1280 and 1440px:
- Header and footer have no horizontal overflow.
- All nav routes work; active links are indicated.
- Mobile disclosure opens/closes, Escape returns focus to its button, closed
  links cannot be tabbed to, route navigation moves focus to main content.
- Tab focus is visible, skip link works, and controls are at least 44px tall.
- Reduced motion disables Lenis, menu transitions and GSAP page animation.
- Logo and favicon load; local fonts render; slow/failed assets release loading.
- Test with keyboard, screen reader and browser accessibility tooling.

The starter keeps noindex enabled until the production release. Verify live
browser behaviour before declaring accessibility conformance.
