# SU Grandstand

This is the base project for SU Grandstand, built with Nuxt 4.

## ⚠️ Important Guidelines

> **STOP & READ BEFORE PROCEEDING**

To ensure project stability and consistency across the team:

-   **DO NOT modify `nuxt.config.ts`** unless strictly necessary. If you believe a change is required, you **MUST** inform the group first.
-   **DO NOT modify `package.json`** (adding/removing dependencies or changing scripts) without the group's knowledge.

## Setup

Ensure you have the correct Node.js version installed (refer to `engines` in `package.json`).

1.  **Install Dependencies**

    ```bash
    pnpm install
    ```

2.  **Start Development Server**

    ```bash
    pnpm dev
    ```

    The application will be available at `http://localhost:3000`.

## Production

Build the application for production:

```bash
pnpm build
```

Locally preview the production build:

```bash
pnpm preview
```

## Workflow & Contributing

### Conventional Commits

We follow the **Conventional Commits** specification to keep our commit history clean and readable.

📖 **Read the guide here:** [Conventional Commits v1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)

### Commit CLI

To make committing easier and ensure we adhere to the standard, we have set up a Commit CLI tool. Instead of using `git commit` directly, please use the following command:

```bash
pnpm commit
```

This will launch an interactive prompt that guides you through creating a properly formatted commit message (type, scope, description, etc.).