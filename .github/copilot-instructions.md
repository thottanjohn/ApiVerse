# Copilot Instructions for ApiVerse

## Overview
ApiVerse is an Nx monorepo containing multiple applications:
- `apiverse`: Main Angular app (see `apps/apiverse/src/app`)
- `apiverse-e2e`: Cypress end-to-end tests
- `apiverse-electron`: Electron wrapper for desktop

## Architecture
- **Monorepo Structure**: Managed by Nx. Apps and libraries are in `apps/` and `libs/` (if present).
- **Angular Frontend**: Main code in `apps/apiverse/src/app`. Components are organized by feature (e.g., `components/`, `services/`, `models/`).
- **Electron Integration**: Desktop app code in `apps/apiverse-electron/src/`.
- **E2E Testing**: Cypress tests in `apps/apiverse-e2e/src/e2e/`.

## Developer Workflows
- **Serve App**: `npx nx serve apiverse`
- **Build App**: `npx nx build apiverse`
- **Run E2E Tests**: `npx nx e2e apiverse-e2e`
- **Show Project Targets**: `npx nx show project apiverse`
- **Generate Code**: Use Nx generators, e.g. `npx nx g @nx/angular:app <name>`

## Conventions & Patterns
- **Component Structure**: Each component has its own folder with `.ts`, `.html`, `.css/.scss`, and `.spec.ts` files.
- **Service Layer**: API and collection logic in `services/`.
- **Models**: Data models in `models/`.
- **Routing**: Defined in `app.routes.ts`.
- **Testing**: Unit tests use `.spec.ts` files next to source; E2E uses Cypress.
- **Styling**: SCSS is used for global and component styles.

## Integration Points
- **Nx Plugins**: Use Nx generators for new apps/libs. List plugins: `npx nx list`.
- **Electron**: Desktop integration via `apiverse-electron`.
- **Cypress**: E2E via `apiverse-e2e`.

## External Dependencies
- **Angular**: Main frontend framework.
- **Nx**: Monorepo management, code generation, task running.
- **Cypress**: E2E testing.
- **Electron**: Desktop app packaging.

## Key Files & Directories
- `apps/apiverse/src/app/`: Main Angular app code
- `apps/apiverse/src/app/components/`: UI components
- `apps/apiverse/src/app/services/`: API and business logic
- `apps/apiverse/src/app/models/`: Data models
- `apps/apiverse/src/app/app.routes.ts`: Routing config
- `apps/apiverse-e2e/src/e2e/`: Cypress tests
- `apps/apiverse-electron/src/`: Electron main/preload scripts
- `project.json`: Nx project config
- `README.md`: Nx usage and workflow tips

## Example Patterns
- **Component Example**: See `components/header/` for structure.
- **Service Example**: See `services/api.ts` for API logic.
- **Model Example**: See `models/api-collection.model.ts`.

---

For more Nx details, see [README.md](../../README.md) and [Nx docs](https://nx.dev/).

---

## Feedback
If any section is unclear or missing, please provide feedback to improve these instructions.
