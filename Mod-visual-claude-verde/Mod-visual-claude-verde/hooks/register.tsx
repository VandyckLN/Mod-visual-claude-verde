import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import { CODE_THEMES, LOOKS, NAMES, matrixScene, type LookName } from './looks.js'

const KEY = 'look'
const CODE_KEY = 'codeTheme'
const CODE_NAME = /^[a-z0-9][a-z0-9._-]{0,63}$/i
const PANE = 'hacker'
const SCENE = matrixScene()
// Troque a etiqueta se o formato do valor mudar: o motor recusa o que uma versão antiga guardou.
const current = atom({ plugin: 'hacker-verde', key: 'current' } as const, 'matrix', { shape: 'current-1' })

function isName(value: unknown): value is LookName {
  return typeof value === 'string' && (NAMES as string[]).includes(value)
}

async function apply($: EngineInterface, name: LookName): Promise<string | undefined> {
  const look = LOOKS[name]
  const unpainted = look.problems.find(line => line.startsWith("Desktop won't paint"))

  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }
  await update($, current, () => name)
  await $.store.set(KEY, name)

  // Tema de código escolhido com /hacker codigo <nome>; sem ele vale o da variação.
  const override = await $.store.get(CODE_KEY)
  const args =
    typeof override === 'string' && CODE_NAME.test(override) && look.args.colors !== undefined
      ? { ...look.args, colors: { ...look.args.colors, codeTheme: { dark: override } } }
      : look.args

  try {
    const set = await $.theme.set(args)

    return set.isDrawn ? undefined : set.reason
  } catch (error) {
    // Build sem suporte a `style`: aplica só cores e fundo.
    $.ui.log(String(error))
    const { style: _style, ...rest } = args
    const set = await $.theme.set(rest)

    return set.isDrawn ? undefined : set.reason
  }
}

async function currentName($: EngineInterface): Promise<LookName> {
  const saved = await read($, current)

  return isName(saved) ? saved : 'matrix'
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'hacker',
      description: 'Temas hacker verde: sem argumento abre o seletor com setas; ou /hacker matrix|fosforo|floresta|toxico',
    })
    const saved = await $.store.get(KEY)
    const reason = await apply($, isName(saved) ? saved : 'matrix')

    if (reason !== undefined) {
      $.ui.status(reason)
    }

    return next(e)
  })

  on('command.run', { command: 'hacker' }, async ($, e) => {
    const wanted = e.args.trim().toLowerCase()

    if (wanted === 'codigo' || wanted === 'código' || wanted.startsWith('codigo ') || wanted.startsWith('código ')) {
      const name = wanted.split(/\s+/)[1]
      const now = await currentName($)

      if (name !== undefined && !CODE_NAME.test(name)) {
        return { text: `"${name}" não é um nome de tema de código válido (letras, números, ponto, hífen).` }
      }
      await $.store.set(CODE_KEY, name ?? null)
      await apply($, now)

      return {
        text:
          name === undefined
            ? `Tema de código voltou ao padrão da variação ${LOOKS[now].label}. Para testar outro: /hacker codigo <nome>, por exemplo ${CODE_THEMES.join(', ')}.`
            : `Tema de código "${name}" aplicado. Se os blocos de código não mudaram, o app não oferece esse nome: tente outro (${CODE_THEMES.join(', ')}).`,
      }
    }

    if (wanted === 'proximo' || wanted === 'próximo' || wanted === 'anterior') {
      const now = await currentName($)
      const step = wanted === 'anterior' ? NAMES.length - 1 : 1
      const target = NAMES[(NAMES.indexOf(now) + step) % NAMES.length] ?? 'matrix'
      await apply($, target)

      return { text: `Tema ${LOOKS[target].label} aplicado.` }
    }

    if (!isName(wanted)) {
      await $.ui.open({ id: PANE, title: 'Temas hacker', focus: true, closeOnEscape: true, rows: NAMES.length + 4 })

      return { text: 'Seletor aberto: clique numa variação ou use Tab/setas para ver cada tema ao vivo; Esc fecha. Também: /hacker proximo, /hacker anterior e /hacker codigo <nome>.' }
    }
    const reason = await apply($, wanted)

    return {
      text:
        reason === undefined
          ? `Tema ${LOOKS[wanted].label} aplicado.`
          : `Tema ${LOOKS[wanted].label} salvo, mas esta tela não o desenha: ${reason}`,
    }
  })

  // Cada passo do foco pelas setas aplica o tema do botão: pré-visualização ao vivo.
  on('ui.focus', { component: 'Pane', requestId: PANE }, ($, e, next) => {
    if (isName(e.element)) {
      void apply($, e.element)
    }

    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const now = await currentName($)
    const at = NAMES.indexOf(now)
    const previous = NAMES[(at + NAMES.length - 1) % NAMES.length] ?? 'matrix'
    const next = NAMES[(at + 1) % NAMES.length] ?? 'matrix'

    return (
      <Box flexDirection="column">
        <Text dimColor>Clique numa variação, ou use Tab e as setas: cada uma aplica o tema ao vivo.</Text>
        {NAMES.map(name => (
          <Button
            key={name}
            hotkey={String(NAMES.indexOf(name) + 1)}
            autoFocus={name === now ? true : undefined}
            onPress={() => apply($, name)}
          >
            {name === now ? '▶ ' : '  '}
            {LOOKS[name].label} <Text dimColor>{LOOKS[name].blurb}</Text>
          </Button>
        ))}
        <Box>
          <Button key="prev" hotkey="a" label="◀ anterior" onPress={() => apply($, previous)} />
          <Text> </Text>
          <Button key="next" hotkey="d" label="próximo ▶" onPress={() => apply($, next)} />
          <Text> </Text>
          <Button key="close" hotkey="q" role="dismiss" label="fechar" onPress={() => $.ui.close({ id: PANE })} />
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Chuva de código verde caindo devagar" isInteractive />
  })
}
