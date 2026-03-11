export const ADDON_NAME = "User-Agent Switcher";
export const ADDON_ID = "storybook-addon-ua";
export const PANEL_ID = `${ADDON_ID}/panel`;
export const PARAM_KEY = "ua";

export const SB_IFRAME = "storybook-preview-iframe";
export const UA_CHANGED_EVENT = `${ADDON_ID}/ua-changed`;

export interface UAEntry {
  name: string;
  ua: string;
}

export const DEFAULT_UA = "chromeMac";

export const UA_LIST: Record<string, UAEntry> = {
  chromeMac: {
    name: "Chrome (131) - Mac",
    ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  },
  chromeWindows: {
    name: "Chrome (131) - Windows",
    ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  },
  chromeAndroid: {
    name: "Chrome (131) - Android Mobile",
    ua: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
  },
  chromeAndroidTablet: {
    name: "Chrome (131) - Android Tablet",
    ua: "Mozilla/5.0 (Linux; Android 14; Pixel Tablet) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  },
  chromeIPhone: {
    name: "Chrome (131) - iPhone",
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.0.0 Mobile/15E148 Safari/604.1",
  },
  safariMac: {
    name: "Safari (17.0) - Mac",
    ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
  },
  safariIPhone: {
    name: "Safari - iPhone iOS 17",
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  },
  safariIPad: {
    name: "Safari - iPad iPadOS 17",
    ua: "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  },
  firefoxMac: {
    name: "Firefox (121) - Mac",
    ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0",
  },
  firefoxWindows: {
    name: "Firefox (121) - Windows",
    ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0",
  },
  firefoxAndroid: {
    name: "Firefox (121) - Android",
    ua: "Mozilla/5.0 (Android 14; Mobile; rv:121.0) Gecko/121.0 Firefox/121.0",
  },
  edgeWindows: {
    name: "Edge (131) - Windows",
    ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
  },
};
