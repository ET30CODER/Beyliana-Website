/* Drawn skylines for the home page. Plain SVG, so there is no image to download. */
const navy = '#001a4d', far = '#8E9FC9', mid = '#34488d', light = '#FFD08A', orange = '#C93C0A';

const roof = (x: number, y: number, w: number) => `M${x - w / 2 - 18} ${y}Q${x - w / 2} ${y - 1} ${x - w / 2 + 14} ${y - 19}H${x + w / 2 - 14}Q${x + w / 2} ${y - 1} ${x + w / 2 + 18} ${y}Z`;
const lights = (x: number, y: number, columns: number, rows: number, gap = 16) => Array.from({ length: columns * rows }, (_, i) => (i * 7) % 5 < 3 ? `M${x + (i % columns) * gap} ${y + Math.floor(i / columns) * 18}h6v8h-6z` : '').join('');

export function China({ className = '' }: { className?: string }) {
  const tiers = [[300, 132], [254, 114], [210, 96], [168, 78], [128, 60]];
  return (
    <svg aria-hidden="true" viewBox="0 0 520 320" className={className}>
      <path fill={far} d="M0 320V150h46v-34h40v204zM262 320V92l30-26 30 26v228zM330 320V140h52v180zM440 320V190h54v130z" />
      <path fill={mid} d="M0 320V206h70v114zM226 320V168h54v152zM384 320V120h22V96h8v24h22v200z" />
      <path fill={light} d={lights(12, 222, 3, 4) + lights(236, 182, 3, 4) + lights(393, 136, 3, 5)} />
      <path fill={navy} d={tiers.map(([y, w]) => `M${150 - w / 2 + 12} ${y - 4}h${w - 24}v26h-${w - 24}z${roof(150, y, w)}`).join('') + 'M147 109V70h6v39zM86 300h128v20H86z'} />
      <circle cx="150" cy="68" r="6" fill={orange} />
      <path fill={light} d="M141 306q9-14 18 0v14h-18zM138 266h8v10h-8zM154 266h8v10h-8zM138 222h8v10h-8zM154 222h8v10h-8zM146 180h8v9h-8z" />
      <path fill={orange} d={`M276 262h8v58h-8zM310 238h9v82h-9zM357 238h9v82h-9zM392 262h8v58h-8zM310 240h56v26h-56zM276 270h38v14h-38zM362 270h38v14h-38z`} />
      <path fill={navy} d={`${roof(338, 240, 74)}${roof(293, 270, 34)}${roof(383, 270, 34)}M334 210h8v12h-8z`} />
      <path fill={light} d="M320 247h36v12h-36z" />
    </svg>
  );
}

export function Ethiopia({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 320" className={className}>
      <path fill={far} d="M0 320l70-70 52 22 84-104 62 58 70-92 66 76 48-34 68 62v82z" />
      <path fill={mid} d="M330 320V96l26-22 26 22v224zM392 320V150h46v170zM448 320V196h58v124z" />
      <path fill={light} d={lights(341, 112, 2, 9, 18) + lights(400, 166, 2, 6, 18) + lights(458, 212, 3, 4)} />
      <path fill={navy} d="M262 320l7-214q13-22 26 0l7 214z" />
      <path fill="none" stroke={light} strokeWidth="2.500" d="M276 116a6 6 0 0112 0M273 140h18M272 166h20M271 192h22M270 218h24M269 244h26M268 270h28M282 140v150" />
      <path fill={navy} d="M118 262h84v58h-84z" />
      <path fill={orange} d="M96 268l58-62q6-6 12 0l58 62q-64 14-128 0z" />
      <path fill={light} d="M150 288q10-12 20 0v32h-20zM156 200h8v8h-8z" />
      <path transform="translate(8)" fill={navy} d="M50 320q8-40-2-70l-26-22 4-5 25 16 4-18h6l1 20 26-18 4 5-28 24q-6 30 0 68zM-4 222q4-26 58-28 58 2 62 26-60 12-120 2z" />
    </svg>
  );
}
