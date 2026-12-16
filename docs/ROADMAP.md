# Roadmap

## Paused integrations (decided 2026-12-16)

Esconet paused three external syncs for now. The generators, payloads and `*:check` / `*:record` scripts stay in the repository and keep their public names, so nothing needs a major version bump. Their checks no longer run in CI or in the release workflow.

| Integration          | What is paused                                                            | To resume                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Figma library        | Creating the Figma file, syncing `figma/sync-payload.json`, `figma:check` | Create the file, follow `figma/README.md`, run `npm run figma:record`, then add `npm run figma:check` back to CI and release |
| Adobe Express brand  | Creating the brand, applying `adobe/sync-payload.json`, `adobe:check`     | Follow `adobe/README.md`, run `npm run adobe:record`, then add `npm run adobe:check` back to CI and release                  |
| Claude Design System | Publishing the artifact, `claude-ds:check`                                | Follow `claude-design-system/README.md`, run `npm run claude-ds:record`, then add `npm run claude-ds:check` back to CI       |

## Open items

- Supply the five missing logo files (centred light, dark and mono; horizontal mono; icon on dark), a larger icon and the Tri-Point Spark SVG. Then run `npm run logo:measure`, `npm run build:logos` and `npm run build:pdf`.
- Vector logo masters (a later visual update; ids never change).
- Voice slide copy and the full voice table for the Brand Kit.
- Review of `PRIVACY.md`, `SUPPORT.md` and `docs/COMPLIANCE.md` for inherited legal text.
- Set `PUBLISH_NPM` / `PUBLISH_PYPI` when the owner is ready to publish.
