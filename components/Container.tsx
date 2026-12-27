/* A shipping container drawn with plain CSS. It turns and opens its doors on hover. Decoration only. */
const carton = [0, 1, 2, 3, 4, 5, 6, 7, 8];

function Door({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`box-door box-door-${side}`}>
      <i className="box-rod" /><i className="box-rod" />
      <i className="box-handle" />
    </div>
  );
}

export default function Container() {
  return (
    <div aria-hidden="true" className="box-stage">
      <div className="box">
        <div className="box-face box-floor" />
        <div className="box-face box-back" />
        <div className="box-face box-load">{carton.map((n) => <i key={n} />)}</div>
        <div className="box-face box-top" />
        <div className="box-face box-side">
          {/* The same file as the menu logo, without its small text line. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/beyliana-import-sourcing-logo.svg#svgView(viewBox(0,0,200,42))" alt="" width={200} height={42} />
        </div>
        <div className="box-face box-end">
          <Door side="left" />
          <Door side="right" />
        </div>
      </div>
      <div className="box-shadow" />
    </div>
  );
}
