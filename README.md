<div align="center">

# GitHub Enhancements

**Small, fast quality-of-life upgrades for GitHub, packed in one Chrome extension.**

![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-success)
![No tracking](https://img.shields.io/badge/tracking-none-success)
![Size](https://img.shields.io/badge/size-%3C5%20KB-blue)

<img src="assets/demo.svg" alt="Copy buttons next to both the base and head branch in a GitHub pull request header" width="620">

</div>

---

## ✨ Features

### Copy the base branch
GitHub lets you copy the **head** branch of a pull request with one click, but not the **base** branch it merges into.
This extension adds the missing copy button right next to the base branch:

- One click copies the branch name (e.g. `master`), with a ✓ confirmation
- Fork PRs are handled too: `owner:branch` is copied as just `branch`
- Works on both the classic and the new React pull request UI
- Matches GitHub's look in light and dark themes

> More enhancements are on the way. See the [roadmap](#-roadmap).

## 🚀 Installation

### From source (developer mode)

1. Clone the repo
   ```bash
   git clone https://github.com/NoahGiesel/github-enhancements-extension.git
   ```
2. Open `chrome://extensions`
3. Turn on **Developer mode** (top right)
4. Click **Load unpacked** and select the cloned folder
5. Open any pull request on GitHub 🎉

Works in Chrome and in Chromium-based browsers (Edge, Brave, Arc, Opera).

## ⚡ Built to be lightweight

| | |
|---|---|
| **No dependencies** | Plain JavaScript, no build step, no frameworks |
| **Runs only where needed** | Does nothing outside pull request pages |
| **Frame-throttled** | DOM changes are batched to at most one scan per animation frame |
| **SPA-aware** | Keeps working as you navigate inside GitHub, without reloads or duplicate buttons |

## 🔒 Privacy

The extension collects **no data**, makes **no network requests**, and has no background script.
It only reads branch names on the page you are viewing and writes them to your clipboard when you click.

## 🗂 Project structure

```
├── manifest.json   # Extension manifest (MV3)
├── content.js      # Injects the copy button on PR pages
└── assets/
    └── demo.svg    # README preview
```

## 🛣 Roadmap

- [x] Copy base branch name on pull requests
- [ ] More GitHub enhancements: ideas welcome in [Issues](https://github.com/NoahGiesel/github-enhancements-extension/issues)

## 🤝 Contributing

Found a bug or have an idea? Open an issue or a pull request.
If GitHub changes its markup and the button disappears, please report it with a screenshot.

---

## 👤 Author

**Noah Giesel** · [@NoahGiesel](https://github.com/NoahGiesel)

---

<div align="center">
<sub>Not affiliated with or endorsed by GitHub, Inc.</sub>
</div>
