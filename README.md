# GitPick

[Live demo](https://spamzzsteven-lang.github.io/Gitpick/)

GitPick helps Android users find a suitable APK in a public GitHub repository's releases.

## What it does

Enter a repository URL or `owner/repo`, or search by an app name to browse the top five matching GitHub repositories. GitPick checks release assets, ranks APK filenames using Android architecture and build hints, and highlights its recommended pick. It also shows project details and lets you save repositories in your browser.

## How to use

1. Open the [live demo](https://spamzzsteven-lang.github.io/Gitpick/).
2. Enter an app name, a GitHub repository URL, or `owner/repo` and tap **Search**.
3. For an app name, tap **Select** on the repository you want.
4. Review the APK filename, recommendation, size, release date, and project information before downloading.
5. Use **Save repository** to keep a shortcut on this device.

## Features

- Search GitHub repositories by app name and select from the top five results.
- Inspect repository details, archive state, stars, update date, and latest release notes.
- Rank APKs using ABI and build filename clues, with fallback checks of older releases.
- Download, copy, or share the recommended APK link.
- Save and reload repositories using browser localStorage.
- Install GitPick as a Progressive Web App (PWA) on supported browsers.

## Technology

Plain HTML, CSS, and JavaScript using the public GitHub REST API. No frameworks, build tools, backend, or login are required. Serve the folder as static files or publish it with GitHub Pages.

## Disclaimer

APKs are linked directly from GitHub releases. GitPick does not verify or guarantee the safety of any APK. Review the repository and release before installing. Filename-based recommendations are only hints.
