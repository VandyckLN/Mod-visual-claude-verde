export type LookName = 'matrix' | 'fosforo' | 'floresta' | 'toxico'

declare module 'claude-code' {
  interface PluginState {
    'hacker-verde': { current: Shaped<string> }
  }
}
