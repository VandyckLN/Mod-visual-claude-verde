# hacker-verde

Temas hacker verde em fundo escuro para as sessões do Claude Code no app desktop e mobile.
Quatro variações (matrix, fosforo, floresta, toxico) que você troca na hora com o comando
`/hacker <nome>`. Sem argumento, `/hacker` lista as variações e mostra a atual. A escolha fica
salva entre sessões. O terminal e as IDEs não desenham temas, então ali nada muda.

## Instalação

No prompt de uma sessão de terminal do Claude Code:

```
/plugin install hacker-verde --marketplace VandyckLN/Mod-visual-claude-verde
```

Responda `y` para adicionar o marketplace e escolha o escopo (user, para valer em todas as sessões).
O mod fica ativo na mesma sessão, sem recarregar.

A partir de um shell comum:

```bash
claude plugin install hacker-verde --marketplace VandyckLN/Mod-visual-claude-verde
```

No app desktop, onde `/plugin` não roda: clique em **+** ao lado da caixa de prompt, depois em
**Plugins**, **Add marketplace** com `VandyckLN/Mod-visual-claude-verde`, e por fim **Add plugin**.

## Uso

```
/hacker                 abre o seletor (clique, ou Tab/setas para ver cada tema ao vivo)
/hacker matrix          aplica uma variação: matrix, fosforo, floresta ou toxico
/hacker proximo         passa para a próxima variação (também: /hacker anterior)
/hacker codigo <nome>   troca só o tema de realce dos blocos de código
```

A variação escolhida fica salva entre sessões.
