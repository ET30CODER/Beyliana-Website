'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/* A crane sets a container down, it opens, the goods come out and an inspector checks each one. You can turn it and choose a product.
   The 3D part (components/container/scene.js) loads after the page is ready. Devices without a graphics chip,
   and people who switched animations off, see a still picture with the same links. */
export type Goods = { href: string; name: string };
type Scene = { toggle: () => void; replay: () => void; end: () => void };

function can3d() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const context = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  if (!context) return false;
  // Some browsers draw 3D without a graphics chip. That is far too slow, so those devices get the picture.
  const info = context.getExtension('WEBGL_debug_renderer_info');
  const chip = String(context.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : context.RENDERER));
  context.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(chip);
}

export default function Container({ goods, words }: { goods: Goods[]; words: { open: string; close: string; again: string; hint: string; checked: string } }) {
  const [mode, setMode] = useState<'wait' | 'scene' | 'still'>('wait');
  const [open, setOpen] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<Scene | null>(null);

  useEffect(() => {
    let gone = false;
    const begin = async () => {
      if (gone || !stage.current) return;
      try {
        const { start } = await import('@/components/container/scene');
        if (gone || !stage.current) return;
        const made: Scene = await start(stage.current, [...stage.current.querySelectorAll('a')], stage.current.querySelector('.box-note')!, setOpen, () => { scene.current?.end(); scene.current = null; setMode('still'); });
        if (gone) { made.end(); return; }
        scene.current = made;
        setMode('scene');
      } catch { if (!gone) setMode('still'); }
    };
    const later = () => { if ('requestIdleCallback' in window) requestIdleCallback(begin, { timeout: 1500 }); else setTimeout(begin, 200); };
    // Decide at once, so the picture comes early. The 3D files wait until the page is ready.
    if (!can3d()) { const now = requestAnimationFrame(() => setMode('still')); return () => cancelAnimationFrame(now); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later, { once: true });
    return () => { gone = true; window.removeEventListener('load', later); scene.current?.end(); scene.current = null; };
  }, []);

  return (
    <div className={`box-stage is-${mode}`}>
      <div ref={stage} className="box-view">
        {mode === 'still' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/images/container-open.webp" srcSet="/images/container-open-small.webp 700w, /images/container-open.webp 1238w" sizes="(min-width: 1024px) 600px, 100vw" alt="" width={1238} height={880} />
        )}
        <ul>{goods.map((item) => <li key={item.name}><Link href={item.href} prefetch={false} draggable={false}>{item.name}</Link></li>)}</ul>
        <p className="box-note">{words.checked}</p>
      </div>
      <div className="box-help">
        <div>
          <button type="button" onClick={() => scene.current?.toggle()}>{open ? words.close : words.open}</button>
          <button type="button" onClick={() => scene.current?.replay()}>{words.again}</button>
        </div>
        <p>{words.hint}</p>
      </div>
    </div>
  );
}
