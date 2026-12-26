# Smartband Medical

Use the GitHub repository `Satrio-Adinugroho/Smartband_Medical` as the source of truth for SERA. At the beginning of a task, check the working tree and compare the checkout with the latest `origin/main`. Preserve existing edits when synchronizing or starting a branch.

Read the current `README.md` and the relevant material under `Reference/` before changing the prototype. Keep project decisions and reusable instructions in the repository. Review changes on a branch and use a pull request when publishing to GitHub.

The website is a simulated-data prototype for the eventual Android project. For frontend setup, run `npm ci`. Run `npm run dev` to start it and `npm run build` to verify a production build.

The project skills live in `.agents/skills/`. The bundled DesignTaste skill comes from `ethanplusai/designtaste` at commit `8938908d9c365a6ed0301319986b61dc117fab0b` and includes the upstream MIT license.
