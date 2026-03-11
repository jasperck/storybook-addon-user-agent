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
    name: "Chrome (134) - Mac",
    ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36",
  },
  chromeWindows: {
    name: "Chrome (134) - Windows",
    ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36",
  },
  chromeAndroid: {
    name: "Chrome (134) - Android Mobile",
    ua: "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Mobile Safari/537.36",
  },
  chromeIPhone: {
    name: "Chrome (134) - iPhone",
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_3_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/134.0.6998.99 Mobile/15E148 Safari/604.1",
  },
  safariMac: {
    name: "Safari (17.10) - Mac",
    ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.10 Safari/605.1.15",
  },
  safariIPhone: {
    name: "Safari (18.3) - iPhone",
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_3_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.3.1 Mobile/15E148 Safari/604.1",
  },
  safariIPad: {
    name: "Safari (18.3) - iPad",
    ua: "Mozilla/5.0 (iPad; CPU OS 17_7_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.3 Mobile/15E148 Safari/604.1",
  },
  firefoxMac: {
    name: "Firefox (136) - Mac",
    ua: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14.7; rv:136.0) Gecko/20100101 Firefox/136.0",
  },
  firefoxWindows: {
    name: "Firefox (136) - Windows",
    ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:136.0) Gecko/20100101 Firefox/136.0",
  },
  firefoxAndroid: {
    name: "Firefox (136) - Android",
    ua: "Mozilla/5.0 (Android 15; Mobile; rv:136.0) Gecko/136.0 Firefox/136.0",
  },
  edgeWindows: {
    name: "Edge (134) - Windows",
    ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36 Edg/134.0.3124.85",
  },
};
