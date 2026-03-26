# Focus Tab — Chrome Extension

A minimal new-tab replacement with a **Pomodoro timer** and **daily focus goal**.

![Focus Tab Screenshot](docs/screenshot.png)

## Features

- 🕐 **Live clock** — always-on time & date display
- 🎯 **Daily goal** — click to set what matters most today (persisted via `chrome.storage`)
- ⏱️ **Pomodoro timer** — 25 min focus / 5 min break cycles with a long break after 4 sessions
- 🔔 **Desktop notifications** — alerts when each session ends
- 💬 **Motivational quotes** — random quote on every new tab
- 🌑 **Dark minimal UI** — distraction-free design

## Installation (Developer Mode)

1. Clone or download this repo
2. Open Chrome → `chrome://extensions/`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** → select this folder
5. Open a new tab — enjoy!

## Project Structure

```
focus-tab-extension/
├── manifest.json      # Extension manifest (MV3)
├── newtab.html        # New tab page
├── newtab.js          # Clock, goal, timer logic
├── popup.html         # Toolbar popup
└── icons/             # Extension icons (16/48/128px)
```

## Usage

| Action | How |
|--------|-----|
| Set today's goal | Click the goal text in the center |
| Start / Pause timer | Click **START** / **PAUSE** |
| Reset current session | Click **RESET** |
| Skip to next phase | Click **SKIP** |

## License

MIT
