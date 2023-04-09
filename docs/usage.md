# Usage Notes

The SoloHarbor Idea Loom CLI is intentionally minimal. It is meant to be run from the terminal whenever the solo builder needs a quick hit of inspiration.

## Commands

- `npm run idea` – runs the generator through the bundled `loom generate` helper.
- `loom generate [--web2|--web3]` – prints a fully formed idea with a leaning override.
- `loom prompt` – repeats just the prompt to make the next commit feel purposeful.

## Practices

1. Capture the output in a log directory to track how the idea evolved.
2. Run `npm run test` after touching `src/generator.js` so the shape of the idea stays stable.
3. When the idea is ready, add a tiny commit that documents the first drafts and the reality of a side hustle.
