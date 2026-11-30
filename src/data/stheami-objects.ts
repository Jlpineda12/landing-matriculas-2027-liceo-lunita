/**
 * Objetos STHEAMI en el estilo de Lunita: trazo azul del aro, placa blanca y color plano a dos tonos (como la luna).
 * Una sola fuente para la página (clases CSS) y el video (transform por cuadro): `a(nombre, cx, cy)` devuelve
 * los atributos de animación de cada pieza. Lienzo de 200 × 200.
 */
export type ObjKind = 'ciencia' | 'tecnologia' | 'humanidades' | 'ingenieria' | 'artes' | 'matematicas' | 'inclusion';
export type ObjAnim = 'bob' | 'spin' | 'spinr' | 'beat' | 'blink' | 'wag' | 'rise1' | 'rise2' | 'rise3' | 'flap' | 'glow';
export type Anim = (name: ObjAnim, cx: number, cy: number) => string;

const RING = '#3047d9';
const ol = `stroke="${RING}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;

function gear(cx: number, cy: number, R: number, r: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const c = (i / n) * Math.PI * 2, w = Math.PI / n;
    for (const [off, rad] of [[-0.95, r], [-0.5, R], [0.5, R], [0.95, r]] as const) {
      const t = c + off * w * 0.92;
      pts.push(`${(cx + rad * Math.cos(t)).toFixed(1)} ${(cy + rad * Math.sin(t)).toFixed(1)}`);
    }
  }
  return `M${pts.join('L')}Z`;
}
const spark = (x: number, y: number, s: number, c: string) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-14C2-4 4-2 14 0C4 2 2 4 0 14C-2 4-4 2-14 0C-4-2-2-4 0-14Z" fill="${c}"/>`;

export const OBJECTS: Record<ObjKind, (a: Anim) => string> = {
  // S · matraz con burbujas
  ciencia: (a) => `
    <path d="M82 46V86L40 160a17 17 0 0 0 15 26h90a17 17 0 0 0 15-26L118 86V46Z" fill="#fff"/>
    <path d="M66 124h68l20 35a14 14 0 0 1-12 21H58a14 14 0 0 1-12-21Z" fill="#1cb0f6"/>
    <path d="M120 124h14l20 35a14 14 0 0 1-12 21H96q40-18 24-56Z" fill="#1899d6"/>
    <path d="M82 46V86L40 160a17 17 0 0 0 15 26h90a17 17 0 0 0 15-26L118 86V46" fill="none" ${ol}/>
    <rect x="70" y="30" width="60" height="20" rx="10" fill="#ffc800" ${ol}/>
    <circle cx="78" cy="160" r="8" fill="#fff"/><circle cx="104" cy="146" r="6" fill="#fff" opacity=".85"/>
    <g ${a('rise1', 100, 110)}><circle cx="96" cy="108" r="8" fill="#1cb0f6"/></g>
    <g ${a('rise2', 100, 80)}><circle cx="106" cy="76" r="6" fill="#ce82ff"/></g>
    <g ${a('rise3', 100, 16)}><circle cx="98" cy="16" r="9" fill="#ff86d0"/></g>`,
  // T · robot
  tecnologia: (a) => `
    <path d="M100 52V26" fill="none" ${ol}/>
    <g ${a('glow', 100, 20)}><circle cx="100" cy="20" r="13" fill="#ffc800" ${ol}/></g>
    <rect x="16" y="88" width="26" height="42" rx="13" fill="#ffc800" ${ol}/><rect x="158" y="88" width="26" height="42" rx="13" fill="#ff9600" ${ol}/>
    <rect x="66" y="150" width="68" height="36" rx="16" fill="#ffc800" ${ol}/>
    <rect x="34" y="52" width="132" height="106" rx="38" fill="#ce82ff"/>
    <path d="M128 52a38 38 0 0 1 38 38v30a38 38 0 0 1-38 38H92q58-10 36-106Z" fill="#a568cc"/>
    <rect x="34" y="52" width="132" height="106" rx="38" fill="none" ${ol}/>
    <rect x="54" y="74" width="92" height="62" rx="26" fill="#fff"/>
    <g ${a('blink', 100, 98)}><circle cx="82" cy="98" r="9" fill="#0f1747"/><circle cx="118" cy="98" r="9" fill="#0f1747"/></g>
    <path d="M86 116q14 11 28 0" fill="none" stroke="#0f1747" stroke-width="6" stroke-linecap="round"/>`,
  // H · libro abierto
  humanidades: (a) => `
    <path d="M100 70C74 54 44 52 14 60v112c30-8 60-6 86 10 26-16 56-18 86-10V60c-30-8-60-6-86 10Z" fill="#ff9600" ${ol}/>
    <path d="M100 66C78 50 52 48 28 54v102c24-6 50-4 72 12Z" fill="#fff"/>
    <path d="M100 66c22-16 48-18 72-12v102c-24-6-50-4-72 12Z" fill="#ffe9c7"/>
    <path d="M44 78q22-3 40 8M44 100q22-3 40 8M44 122q22-3 40 8" fill="none" stroke="#1cb0f6" stroke-width="7" stroke-linecap="round"/>
    <path d="M116 86q18-11 40-8M116 108q18-11 40-8" fill="none" stroke="#ff9600" stroke-width="7" stroke-linecap="round"/>
    <path d="M140 50v60l11-9 11 9V51q-11-2-22-1Z" fill="#ff4b4b"/>
    <path d="M100 66C78 50 52 48 28 54v102c24-6 50-4 72 12 22-16 48-18 72-12V54c-24-6-50-4-72 12Zm0 0v102" fill="none" ${ol}/>
    <g ${a('rise1', 70, 30)}>${spark(64, 26, 1.1, '#ffc800')}</g><g ${a('rise2', 110, 30)}>${spark(106, 24, 0.8, '#ff86d0')}</g>`,
  // E · engranajes
  ingenieria: (a) => `
    <g ${a('spin', 82, 112)}><path d="${gear(82, 112, 78, 58, 9)}" fill="#58cc02" ${ol}/><path d="M82 70a42 42 0 0 1 0 84q34-42 0-84Z" fill="#46a302"/>
      <circle cx="82" cy="112" r="26" fill="#fff" ${ol}/><circle cx="82" cy="72" r="6" fill="#fff" opacity=".8"/></g>
    <g ${a('spinr', 154, 52)}><path d="${gear(154, 52, 42, 30, 8)}" fill="#ffc800" ${ol}/><circle cx="154" cy="52" r="13" fill="#fff" ${ol}/></g>`,
  // A · paleta y pincel
  artes: (a) => `
    <path d="M98 190c-50 0-84-32-84-76 0-46 40-80 88-80s80 26 80 62c0 22-14 32-34 32h-18c-14 0-18 12-13 22 6 14 4 40-19 40Z" fill="#ff86d0"/>
    <path d="M182 96c0 22-14 32-34 32h-18c-14 0-18 12-13 22 6 14 4 40-19 40-12 0-22-2-32-5 30 0 34-20 26-40-8-22 6-38 30-38 22 0 38-2 40-40a50 50 0 0 1 20 29Z" fill="#e266b3"/>
    <path d="M98 190c-50 0-84-32-84-76 0-46 40-80 88-80s80 26 80 62c0 22-14 32-34 32h-18c-14 0-18 12-13 22 6 14 4 40-19 40Z" fill="none" ${ol}/>
    <circle cx="52" cy="98" r="14" fill="#ffc800"/><circle cx="84" cy="66" r="14" fill="#1cb0f6"/><circle cx="126" cy="68" r="13" fill="#58cc02"/><circle cx="58" cy="142" r="14" fill="#fff"/>
    <g ${a('wag', 120, 160)}><path d="M106 148 168 50l16 10-60 100Z" fill="#ffc800" ${ol}/><path d="M106 148l18 12c-4 18-18 24-34 22 10-8 8-22 16-34Z" fill="#ff9600" ${ol}/></g>`,
  // M · escuadra con símbolos
  matematicas: (a) => `
    <path d="M30 32v138a12 12 0 0 0 12 12h138Z" fill="#ffc800"/>
    <path d="M30 32 180 182h-34L30 66Z" fill="#ff9600"/>
    <path d="M62 106v44h44Z" fill="#fff" ${ol}/>
    <path d="M30 32v138a12 12 0 0 0 12 12h138Z" fill="none" ${ol}/>
    <path d="M30 92h12M30 116h12M30 140h12" stroke="${RING}" stroke-width="6" stroke-linecap="round"/>
    <g ${a('rise1', 118, 50)}><path d="M98 36v32M82 52h32" stroke="#ff4b4b" stroke-width="13" stroke-linecap="round"/></g>
    <g ${a('wag', 158, 90)}><path d="M138 80h44M150 82q0 24-6 34M170 82v24q0 10 9 8" fill="none" stroke="#1cb0f6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g ${a('rise2', 160, 36)}><path d="m146 24 22 22m0-22-22 22" stroke="#ce82ff" stroke-width="11" stroke-linecap="round"/></g>`,
  // I · corazón con un grupo adentro
  inclusion: (a) => `
    <g ${a('beat', 100, 110)}>
      <path d="M100 184C40 146 14 112 14 76a44 44 0 0 1 86-14 44 44 0 0 1 86 14c0 36-26 70-86 108Z" fill="#ff4b4b"/>
      <path d="M164 38a44 44 0 0 1 22 38c0 36-26 70-86 108-10-6-18-12-26-18 70-30 104-78 90-128Z" fill="#ea2b2b"/>
      <path d="M100 184C40 146 14 112 14 76a44 44 0 0 1 86-14 44 44 0 0 1 86 14c0 36-26 70-86 108Z" fill="none" ${ol}/>
      <path d="M48 118a18 18 0 0 1 36 0v6H48Z" fill="#1cb0f6"/><circle cx="66" cy="84" r="13" fill="#fff"/>
      <path d="M116 118a18 18 0 0 1 36 0v6h-36Z" fill="#58cc02"/><circle cx="134" cy="84" r="13" fill="#fff"/>
      <path d="M78 136a22 22 0 0 1 44 0v10H78Z" fill="#ffc800"/><circle cx="100" cy="98" r="15" fill="#fff"/>
    </g>`,
};
export const OBJ_KINDS = Object.keys(OBJECTS) as ObjKind[];
