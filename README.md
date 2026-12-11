# landing-page

Public marketing site (`limitlesshoops.com`) for Limitless Hoops.

> **Local Workspace Setup:** Clone [`Limitless-Hoops/limitless-hoops`](https://github.com/Limitless-Hoops/limitless-hoops) **first**, and then clone all app repositories (`lh-ui`, `app`, and `landing-page`) into its `apps/` directory (e.g., via `make setup` in `limitless-hoops`). Sibling `lh-ui` live-reloading, `Makefile` commands, and Docker Compose all rely on this `limitless-hoops/apps/` layout.

## Running Locally

From the parent `limitless-hoops` workspace root:

```bash
make setup   # clones lh-ui, app, and landing-page into apps/, configures npm auth, and installs deps
make dev     # starts Postgres + Go API in Docker and both frontends natively (landing-page on :5174)
```

Or run standalone (after `apps/lh-ui` and dependencies are installed):

```bash
npm run dev
```
