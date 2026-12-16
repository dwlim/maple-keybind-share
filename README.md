# Keybinds

A small static MVP for sharing keyboard layouts.

## MVP features

- Default keyboard bindings based on the supplied keyboard/mouse screenshot
- Click any key to edit its label
- Automatic browser-local saving
- Share button that encodes the layout into a URL
- Reset to defaults

## GitHub Pages

This repository includes a GitHub Actions deployment workflow at `.github/workflows/pages.yml`.

To publish it:

1. Create a GitHub repository for this project and push the contents of this folder to its `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow will deploy automatically on every push to `main`.

The site is static, so no build command or server configuration is required. For local development, open `index.html` directly or run any static web server in this folder.
