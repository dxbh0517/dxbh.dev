"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { installs } from "./content";

type CopyState = "idle" | "copied" | "failed";

export function Install() {
  const [active, setActive] = useState(0);
  const [copy, setCopy] = useState<CopyState>("idle");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const codes = useRef<(HTMLElement | null)[]>([]);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const select = (i: number, focus = false) => {
    const next = (i + installs.length) % installs.length;
    setActive(next);
    setCopy("idle");
    if (focus) tabs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") select(active + 1, true);
    else if (e.key === "ArrowLeft") select(active - 1, true);
    else if (e.key === "Home") select(0, true);
    else if (e.key === "End") select(installs.length - 1, true);
    else return;
    e.preventDefault();
  };

  const current = installs[active];

  const onCopy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(current.command);
      setCopy("copied");
    } catch {
      // No clipboard (permissions, insecure context): select the command so a
      // keyboard copy works, and say so.
      setCopy("failed");
      const code = codes.current[active];
      if (code) {
        code.focus();
        const range = document.createRange();
        range.selectNodeContents(code);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }
    timer.current = window.setTimeout(() => setCopy("idle"), 1800);
  };

  return (
    <div className="install">
      <div className="install__tabs" role="tablist" aria-label="What to install" onKeyDown={onKey}>
        {installs.map((item, i) => (
          <button
            key={item.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${item.id}`}
            tabIndex={i === active ? 0 : -1}
            className="install__tab"
            onClick={() => select(i)}
          >
            {item.tab}
          </button>
        ))}
      </div>

      {installs.map((item, i) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={i !== active}
          className="install__panel"
        >
          <pre className="install__command">
            <span className="install__prompt" aria-hidden="true">$ </span>
            <code
              ref={(el) => {
                codes.current[i] = el;
              }}
              tabIndex={-1}
            >
              {item.command}
            </code>
          </pre>
          <div className="install__foot">
            <p className="install__note">{item.note}</p>
            <button
              type="button"
              className="btn btn--quiet install__copy"
              data-state={copy}
              onClick={onCopy}
            >
              <span key={copy} className="install__copy-label">
                {copy === "copied" ? "Copied" : copy === "failed" ? "Selected, copy it" : "Copy"}
              </span>
            </button>
          </div>
        </div>
      ))}
      <p className="visually-hidden" aria-live="polite">
        {copy === "copied" ? "Command copied." : copy === "failed" ? "Could not copy automatically. The command is selected; press Control C or Command C." : ""}
      </p>
    </div>
  );
}
