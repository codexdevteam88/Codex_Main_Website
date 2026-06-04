"use client";

/**
 * Injects third-party live chat script from CMS settings when configured.
 */

import { useEffect, useRef } from "react";

interface LiveChatProps {
  script?: string | null;
}

/**
 * Parses and executes a live chat embed script from the CMS.
 */
export function LiveChat({ script }: LiveChatProps) {
  const injectedRef = useRef(false);

  useEffect(() => {
    if (!script || injectedRef.current) return;

    const container = document.createElement("div");
    container.innerHTML = script;

    container.querySelectorAll("script").forEach((oldScript) => {
      const newScript = document.createElement("script");
      Array.from(oldScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });
      if (oldScript.textContent) {
        newScript.textContent = oldScript.textContent;
      }
      document.body.appendChild(newScript);
    });

    injectedRef.current = true;
  }, [script]);

  return null;
}
