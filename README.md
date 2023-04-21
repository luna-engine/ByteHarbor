# SoloHarbor Idea Loom

SoloHarbor Idea Loom is a lightweight CLI companion that keeps one-person builders honest by generating random yet plausible solo-project ideas. It toys with both web2 and web3 angles, mixes domain themes, and offers opinionated motivation text and follow-up tasks so it feels like an actual solo journey rather than a vague brainstorm.

The project mirrors the personal workflow of picking a theme, sketching a scope, and outlining the start of an implementation, then committing often to keep momentum.

## Highlights
- Randomly pairs project domains (tools, bots, AI, science, finance, etc.) with additional props like runtime, stack, and risk.
- Keeps web2/web3 parity by tagging each idea with a leaning.
- Includes small helper scripts that can be wired into a daily ritual or a README to capture progress.
- Designed for a human pace: the generator avoids glossy claims and instead gives practical next steps.

## Structure
- `src/generator.js` holds the idea-generation logic.
- `data/` carries the domain, stack, and twist catalogues for the randomizer.
- `bin/loom` exposes a minimal CLI for idea hops.
- Minimal docs and supporting scripts live under `docs/`.

## Development Flow
1. Sketch in random data for domains, stacks, and themes.
2. Build generator helpers that favor odd pairings but sensible constraints.
3. Wire up tests and docs that feel like real maintenance tasks.

## Keeping Track
- `loom generate` prints a fresh idea with context, and `loom prompt` repeats the prompt so the next commit can be about something measurable.
- `docs/usage.md` and `docs/roadmap.md` are the running notes from an actual solo session.

## Quick Checks
- `npm run test` runs `scripts/idea-check.js` to make sure the generator still returns every key the CLI expects.
- `npm run lint` is just a sanity check that the generator file stays parseable with the default Node runtime.

Ever-changing commit dates are intentional: each small win should feel like a separate late-night session, which is why the repo will have many short-lived commits reflecting that cadence.
