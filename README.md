<div align="center">
  <img src="./icon.webp" alt="UwU Studios logo" width="120" />

  <h1>UwU Visual Robux Sender</h1>

  <p>A client-side Roblox interface simulation built with JavaScript.</p>

  <img src="https://img.shields.io/badge/Version-1.0-111111?style=for-the-badge" alt="Version 1.0" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Manifest V3" />

  <p><strong>UwU Studios</strong></p>
</div>

---

## Overview

UwU Visual Robux Sender is a browser extension that demonstrates local, client-side changes to the Roblox interface. It uses JavaScript, HTML and CSS to simulate balance and transaction-related UI states for interface experimentation and educational purposes.

> [!IMPORTANT]
> **Simulation only.** This project does not generate, award, send or transfer real Robux. Displayed balances and transaction states are not proof of payment. Roblox account balances and server-side transactions are unaffected. Never use simulated screens to mislead other users, impersonate payment confirmations or facilitate scams.

## Technical Overview

- Chrome Extension Manifest V3 architecture.
- HTML/CSS extension popup and JavaScript event handling.
- Client-side DOM manipulation and number formatting.
- Light and dark interface styling.
- No real transaction implementation in the supplied source code.

## Project Structure

```text
.
├── content.js      # Client-side interface logic
├── manifest.json   # Extension configuration and permissions
├── popup.html      # Extension popup markup
├── popup.css       # Popup styling
├── popup.js        # Popup event handling
├── styles.css      # Interface styles
├── icon.webp       # UwU Studios logo
└── README.md       # Project documentation
```

## Permissions & Scope

| Permission / scope | Purpose |
| --- | --- |
| `activeTab` | Access to the active browser tab when authorized |
| `scripting` | Declared scripting permission |
| `*://*.roblox.com/*` | Declared content-script match pattern |

## Development Status

Current version: **1.0**. Browser compatibility and runtime behavior have not been independently verified.

Before publishing, add a persistent, visible **SIMULATION — NOT REAL ROBUX** label to all simulated balances and transaction views. Remove or replace any text implying that real Robux has been sent. The manifest and popup also reference `icon.png`, while the supplied logo is `icon.webp`; the asset references need to be made consistent.

## Contributing

Feedback, bug reports and contributions that improve transparency, accessibility and code quality are welcome through GitHub Issues and Pull Requests.

## License

No license has been specified yet. A public repository is not automatically open source; an explicit open-source license must be added by the copyright holder before the project is represented as open source.

## Disclaimer

This is an unofficial, independent project. It is not affiliated with, endorsed by, or sponsored by Roblox Corporation. Roblox and Robux are associated with their respective rights holders.

---

<div align="center">
  <strong>UwU Studios</strong>
</div>
