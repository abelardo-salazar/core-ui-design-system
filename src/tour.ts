'use client';
// Optional entry point exposed as the `./tour` subpath (see package.json `exports`).
// Isolates `SpotlightTour` from the root barrel (`src/index.ts`) so consumers who don't use
// guided tours don't pay for its overlay/focus-trap code in their base bundle.
export * from './components/SpotlightTour';
