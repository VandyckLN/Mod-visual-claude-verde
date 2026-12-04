import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

export type LookName = 'matrix' | 'fosforo' | 'floresta' | 'toxico'

// Realce de código estilo JavaScript: palavras-chave (accent), strings (success),
// literais (pro), nomes (danger) e variáveis (warning) em cores bem distintas.

export type Look = { label: string; blurb: string; args: ThemeSetArgs; problems: string[] }

const mono = { fontFamily: ['mono'] } as const

// 1. Matrix: verde neon, chuva de código caindo ao fundo.
const matrix = makeColors({
  label: 'Hacker Matrix',
  only: 'dark',
  roles: { accent: '#00ff41', danger: '#ff5c7a', success: '#c6ff5c', warning: '#ffc83d', pro: '#19e3ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#030b05',
        'surface-1': '#071309',
        'surface-2': '#0b1b0e',
        'surface-3': '#0e2212',
        'text-primary': '#c9ffd6',
        'text-secondary': '#7fe697',
        'text-muted': '#5cc476',
      },
    },
  },
  codeTheme: { dark: 'nord' },
})

// 2. Fósforo: monitor CRT antigo, tudo verde monocromático, caixas retas.
const fosforo = makeColors({
  label: 'Hacker Fósforo',
  only: 'dark',
  roles: { accent: '#4af626', danger: '#ff7a6b', success: '#e4ff7a', warning: '#ffd24a', pro: '#5ff0e0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#060c06',
        'surface-1': '#0a140a',
        'surface-2': '#0e1a0e',
        'surface-3': '#112111',
        'text-primary': '#8cff9c',
        'text-secondary': '#5ed46f',
        'text-muted': '#49b259',
      },
    },
  },
  codeTheme: { dark: 'monokai' },
})

// 3. Floresta: verde discreto e confortável para horas de trabalho.
const floresta = makeColors({
  label: 'Hacker Floresta',
  only: 'dark',
  roles: { accent: '#3ddc97', danger: '#ef6f7e', success: '#a8e063', warning: '#e8b84f', pro: '#7fb8ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0c1210',
        'surface-1': '#111a16',
        'surface-2': '#16221d',
        'surface-3': '#1a2a23',
        'text-primary': '#dcebe1',
        'text-secondary': '#aac6b4',
        'text-muted': '#8aab97',
      },
    },
  },
  codeTheme: { dark: 'github-dark' },
})

// 4. Tóxico: verde-limão ácido com bordas brilhantes.
const toxico = makeColors({
  label: 'Hacker Tóxico',
  only: 'dark',
  roles: { accent: '#b6ff3c', danger: '#ff5a8a', success: '#5cff9a', warning: '#ffb938', pro: '#c28bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#090c06',
        'surface-1': '#10140a',
        'surface-2': '#161c0d',
        'surface-3': '#1b2310',
        'text-primary': '#e8f8c8',
        'text-secondary': '#bcd48f',
        'text-muted': '#97b06e',
      },
    },
  },
  codeTheme: { dark: 'dracula' },
})

const glow = { x: 0, y: 0, blur: 10, color: '#b6ff3c55' } as const

export const LOOKS: Record<LookName, Look> = {
  matrix: {
    label: 'Matrix',
    blurb: 'verde neon #00ff41, preto-esverdeado, chuva de código ao fundo',
    problems: matrix.problems,
    args: {
      colors: matrix.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'matrix', glass: { blur: 14, tint: '#030b05', opacity: 0.82 } },
    },
  },
  fosforo: {
    label: 'Fósforo',
    blurb: 'monitor CRT monocromático, fonte mono em tudo, caixas retas com borda',
    problems: fosforo.problems,
    args: {
      colors: fosforo.theme,
      overrideColorScheme: 'dark',
      backdrop: { gradient: { shape: 'radial', stops: ['#0e1a0e', '#040804'] } },
      style: {
        Text: { ...mono, fontSize: 14, lineHeight: 22 },
        Heading: { ...mono, fontWeight: 'bold' },
        UserMessage: { backgroundColor: '#0e1a0e', borderColor: '#4af626', borderWidth: 1, radius: 0, paddingX: 12, paddingY: 8 },
        AssistantMessage: { radius: 0, borderColor: '#1c3a1c', borderWidth: 1, backgroundColor: '#0a140a', paddingX: 12, paddingY: 8 },
        ToolUse: { ...mono, backgroundColor: '#0a140a', radius: 0, paddingX: 8 },
      },
    },
  },
  floresta: {
    label: 'Floresta',
    blurb: 'verde esmeralda sóbrio, cinza-esverdeado, sem enfeites; o mais confortável',
    problems: floresta.problems,
    args: { colors: floresta.theme, overrideColorScheme: 'dark' },
  },
  toxico: {
    label: 'Tóxico',
    blurb: 'verde-limão ácido, bordas brilhantes, balões arredondados',
    problems: toxico.problems,
    args: {
      colors: toxico.theme,
      overrideColorScheme: 'dark',
      backdrop: { gradient: { angle: 160, stops: ['#0d1208', '#070a04'] } },
      style: {
        UserMessage: { backgroundColor: '#1b2310', borderColor: '#b6ff3c', borderWidth: 1, radius: 14, shadow: glow, paddingX: 14, paddingY: 10 },
        AssistantMessage: { backgroundColor: '#10140a', borderColor: '#2b3a17', borderWidth: 1, radius: 14, paddingX: 14, paddingY: 10 },
        ToolUse: { backgroundColor: '#10140a', radius: 8, paddingX: 8 },
      },
    },
  },
}

// Nomes de tema de código para experimentar com /hacker codigo <nome>.
export const CODE_THEMES = ['nord', 'monokai', 'github-dark', 'dracula', 'one-dark-pro', 'tokyo-night', 'vitesse-dark'] as const

export const NAMES = Object.keys(LOOKS) as LookName[]

// Cena da chuva de código: colunas de glifos caindo devagar.
export function matrixScene(): string {
  const glyphs = '01ｱｲｳｴｵｶｷｸｹｺ#$%+*=<>'.replace('<', '').replace('>', '')
  let seed = 7
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648

    return seed / 2147483648
  }
  const cols: string[] = []

  for (let c = 0; c < 26; c++) {
    const x = 20 + c * 46
    const len = 12 + Math.floor(rnd() * 10)
    const top = -Math.floor(rnd() * 300)
    const dur = 14 + Math.floor(rnd() * 16)
    const delay = -Math.floor(rnd() * dur)
    const rows: string[] = []

    for (let r = 0; r < len; r++) {
      rows.push(`<tspan x="${x}" dy="${r === 0 ? 0 : 24}">${glyphs[Math.floor(rnd() * glyphs.length)]}</tspan>`)
    }
    cols.push(
      `<g class="c" style="animation-duration:${dur}s;animation-delay:${delay}s" opacity="${(0.1 + rnd() * 0.16).toFixed(2)}">` +
        `<text x="${x}" y="${top}" fill="#00ff41" font-family="monospace" font-size="20">${rows.join('')}</text></g>`,
    )
  }

  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">' +
    '<style>.c{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}' +
    '@keyframes fall{from{transform:translateY(-300px)}to{transform:translateY(900px)}}</style>' +
    '<rect width="1200" height="800" fill="#030b05"/>' +
    cols.join('') +
    '</svg>'
  )
}
