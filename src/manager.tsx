import React, { useState, useEffect, useRef, useCallback } from "react";
import { addons, types } from "storybook/manager-api";
import { AddonPanel } from "storybook/internal/components";
import { FORCE_RE_RENDER } from "storybook/internal/core-events";
import {
  ADDON_ID,
  ADDON_NAME,
  PANEL_ID,
  PARAM_KEY,
  DEFAULT_UA,
  UA_LIST,
  SB_IFRAME,
} from "./constants";

function createDefineUAGetterScript(ua: string): HTMLScriptElement {
  const script = document.createElement("script");
  script.textContent = `(function() {
    Object.defineProperty(navigator, 'userAgent', {
      get: function() { return '${ua.replace(/'/g, "\\'")}'; },
      configurable: true
    });
  })()`;
  return script;
}

function UASwitcher() {
  const [currentUA, setCurrentUA] = useState(DEFAULT_UA);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const scriptRef = useRef<HTMLScriptElement | null>(null);

  useEffect(() => {
    iframeRef.current = document.getElementById(
      SB_IFRAME
    ) as HTMLIFrameElement | null;
  }, []);

  const injectUA = useCallback(
    (uaKey: string) => {
      const iframe = iframeRef.current;
      if (!iframe?.contentDocument) return;

      // Remove previous script if it exists
      if (scriptRef.current?.parentNode) {
        scriptRef.current.parentNode.removeChild(scriptRef.current);
      }

      const newUA = UA_LIST[uaKey].ua;
      const script = createDefineUAGetterScript(newUA);
      iframe.contentDocument.head.appendChild(script);
      scriptRef.current = script;

      // Force Storybook to re-render the story
      addons.getChannel().emit(FORCE_RE_RENDER);
    },
    []
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const ua = e.target.value;
      if (ua !== currentUA) {
        setCurrentUA(ua);
        injectUA(ua);
      }
    },
    [currentUA, injectUA]
  );

  const handleReset = useCallback(() => {
    if (currentUA !== DEFAULT_UA) {
      setCurrentUA(DEFAULT_UA);
      injectUA(DEFAULT_UA);
    }
  }, [currentUA, injectUA]);

  return (
    <div style={{ padding: 15, overflow: "auto" }}>
      <div style={{ marginBottom: 12 }}>
        <label
          htmlFor="ua-select"
          style={{ display: "block", marginBottom: 4, fontWeight: 600 }}
        >
          User-Agent
        </label>
        <select
          id="ua-select"
          value={currentUA}
          onChange={handleChange}
          style={{ width: "100%", padding: "6px 8px" }}
        >
          {Object.entries(UA_LIST).map(([key, { name }]) => (
            <option value={key} key={key}>
              {key === DEFAULT_UA ? `${name} (Default)` : name}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleReset}
        disabled={currentUA === DEFAULT_UA}
        style={{ cursor: currentUA === DEFAULT_UA ? "default" : "pointer" }}
      >
        RESET
      </button>
    </div>
  );
}

addons.register(ADDON_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: ADDON_NAME,
    paramKey: PARAM_KEY,
    render: ({ active }) => (
      <AddonPanel active={active ?? false}>
        <UASwitcher />
      </AddonPanel>
    ),
  });
});
