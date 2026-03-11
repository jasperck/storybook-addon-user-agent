# storybook-addon-user-agent

This addon for Storybook provides a user-agent switcher panel, allowing you to preview how your components render under different browser user-agent strings.

![ua-switcher-screenshot](doc/ua-switcher-screenshot.png)

## Requirements

- Storybook 10+
- React 18+

## Getting Started

Install the addon:

```bash
npm install -D storybook-addon-user-agent
```

Add the addon to your Storybook configuration:

```ts
// .storybook/main.ts
export default {
  addons: ["storybook-addon-user-agent"],
};
```

Done! A "User-Agent Switcher" panel will appear in the Storybook addons panel.

## Supported User-Agents

The addon includes a predefined list of user-agents:

- Chrome (Mac, Windows, Android Mobile, Android Tablet, iPhone)
- Safari (Mac, iPhone, iPad)
- Firefox (Mac, Windows, Android)
- Edge (Windows)

## How It Works

When you select a user-agent from the panel dropdown, the addon injects a script into the Storybook preview iframe that overrides `navigator.userAgent`. The story is then re-rendered with the new user-agent value, allowing browser-detection logic in your components to respond accordingly.
