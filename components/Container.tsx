'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type PointerEvent } from 'react';

/* A shipping container drawn with plain CSS (see .box- in globals.css).
   A crane sets it down, you can turn it all the way round, and it opens to show real products. */
export type Goods = { href: string; name: string; image: string };
const cartons = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const closed = { x: -13, y: -36 };
const opened = { x: -15, y: -54 };

function Side({ back = false }: { back?: boolean }) {
  return (
    <div className={`box-face box-side${back ? ' box-side-back' : ''}`}>
      {/* The same file as the menu logo, without its small text line. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/beyliana-import-sourcing-logo.svg#svgView(viewBox(0,0,200,42))" alt="" width={200} height={42} draggable={false} />
    </div>
  );
}

function Door({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`box-door box-door-${side}`}>
      <i className="box-rod" /><i className="box-rod" />
      <i className="box-handle" />
      {side === 'right' && <b className="box-code">YIWU<br />ADDIS ABABA</b>}
    </div>
  );
}

export default function Container({ goods, words }: { goods: Goods[]; words: { open: string; close: string; hint: string } }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false); // product photos load only when they are first needed
  const box = useRef<HTMLDivElement>(null);
  const angle = useRef({ ...closed });
  const drag = useRef({ on: false, moved: 0, x: 0, y: 0, speed: 0, frame: 0 });
  const touched = useRef(false);

  const turn = (x: number, y: number, live = false) => {
    angle.current = { x, y };
    const style = box.current?.style;
    if (!style) return;
    style.transition = live ? 'none' : '';
    style.setProperty('--rx', `${x}deg`);
    style.setProperty('--ry', `${y}deg`);
  };

  const toggle = (next: boolean) => {
    cancelAnimationFrame(drag.current.frame);
    setReady(true);
    setOpen(next);
    // Turn the shortest way to the side with the doors.
    const target = next ? opened : closed;
    turn(target.x, target.y + 360 * Math.round((angle.current.y - target.y) / 360));
  };

  // Once the container has landed it opens by itself, one time, unless the visitor was faster.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wait = setTimeout(() => {
      const place = box.current?.getBoundingClientRect();
      if (!touched.current && place && place.top < window.innerHeight * 0.75) toggle(true);
    }, 3600);
    const state = drag.current;
    return () => { clearTimeout(wait); cancelAnimationFrame(state.frame); };
    // Only once, after the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const down = (event: PointerEvent<HTMLDivElement>) => {
    touched.current = true;
    cancelAnimationFrame(drag.current.frame);
    drag.current = { on: true, moved: 0, x: event.clientX, y: event.clientY, speed: 0, frame: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.on) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    state.x = event.clientX; state.y = event.clientY;
    state.moved += Math.abs(dx) + Math.abs(dy);
    state.speed = dx * 0.45;
    if (state.moved > 4) turn(Math.max(-38, Math.min(4, angle.current.x - dy * 0.25)), angle.current.y + dx * 0.45, true);
  };
  const up = () => {
    const state = drag.current;
    if (!state.on) return;
    state.on = false;
    if (state.moved <= 4) { toggle(!open); return; }
    // Let it roll on a little after the hand lets go.
    const roll = () => {
      state.speed *= 0.94;
      if (Math.abs(state.speed) < 0.05) return;
      turn(angle.current.x, angle.current.y + state.speed, true);
      state.frame = requestAnimationFrame(roll);
    };
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) roll();
  };
  const cancel = () => { drag.current.on = false; };

  return (
    <div className={`box-stage${open ? ' is-open' : ''}`}>
      <div className="box-view">
        <div aria-hidden="true" className="box-lift">
          <div ref={box} className="box" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}>
            <div className="box-crane"><i /><i /><i /><i /><b /></div>
            <div className="box-face box-floor" />
            <div className="box-face box-inside" />
            <div className="box-face box-inside box-inside-front" />
            <div className="box-face box-load">{cartons.map((n) => <i key={n} />)}</div>
            <div className="box-face box-top" />
            <div className="box-face box-wall" />
            <Side />
            <Side back />
            <div className="box-face box-end">
              <Door side="left" />
              <Door side="right" />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="box-shadow" />
      </div>
      <ul className="box-goods" inert={!open}>
        {goods.map((item) => (
          <li key={item.href}>
            <Link href={item.href} prefetch={false}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {ready ? <img src={item.image} alt="" width={240} height={240} draggable={false} /> : <span className="box-blank" />}
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="box-help">
        <button type="button" aria-expanded={open} onClick={() => { touched.current = true; toggle(!open); }}>{open ? words.close : words.open}</button>
        <p>{words.hint}</p>
      </div>
    </div>
  );
}
