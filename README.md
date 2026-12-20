# GitPick V1

A mobile-first, static APK finder. Open `index.html` directly or serve this folder with any static HTTP server. No dependencies or build step are required.

## Features

- Looks up public GitHub repository details and release data using GitHub's REST API.
- Finds APK assets, shows size and download count, and ranks common Android ABIs.
- Checks older releases when the latest release has no APK.
- Shows simple project signals and saves repo names in browser localStorage.

GitHub's unauthenticated API has rate limits. GitPick cannot establish whether a downloaded APK is safe; review the project and artifact yourself. Release metadata can be absent or unconventional, so ABI recommendations use filename hints.

## Preview

From this directory run `python -m http.server 8000`, then open `http://127.0.0.1:8000`.
