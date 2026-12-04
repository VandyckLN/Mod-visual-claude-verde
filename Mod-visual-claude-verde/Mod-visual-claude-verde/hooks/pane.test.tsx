import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'hacker-verde',
  component: 'Pane',
  requestId: 'hacker',
  props: { title: 'Temas hacker', isFocused: false, bodyColumns: 60, placement: 'inline', scroll: { offset: 0, bodyRows: 10 }, view: {} },
} as const

for (const surface of ['desktop', 'terminal', 'mobile', 'vscode'] as const) {
  test(`o seletor desenha e troca de tema em ${surface}`, async ($, on) => {
    const sets: unknown[] = []
    on('state.get', () => ({ value: { value: 'matrix', version: 1 } }))
    on('state.set', () => ({ value: { isSet: true, version: 2 } }))
    on('store.get', () => ({ value: undefined }))
    on('store.set', () => ({ value: { isSet: true, version: 1 } }))
    on('theme.set', (_, e) => (sets.push(e), { value: { isDrawn: true, requestId: 'r' } }))
    on('ui.close', () => ({ value: undefined }))

    const ui = await $.ui.mount({ ...PANE, surface })
    expect((await ui.findAll({ type: 'Button' })).length).toBe(7)

    await $.ui.press({ plugin: 'hacker-verde', key: 'next', requestId: 'hacker', surface })
    expect(sets.length).toBe(1)
    await ui.unmount()
  })
}
