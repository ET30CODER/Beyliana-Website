'use client';

import { useState } from 'react';

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older in-app browsers, including some WeChat versions
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

export default function CopyButton({ text, label, done = 'Copied', failed = 'Copy failed', className }: { text: string; label: string; done?: string; failed?: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        setState((await copyText(text)) ? 'done' : 'failed');
        window.setTimeout(() => setState('idle'), 3000);
      }}
    >
      <span aria-live="polite">{state === 'done' ? done : state === 'failed' ? failed : label}</span>
    </button>
  );
}
