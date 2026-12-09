# Handoff — base para os próximos workers

Para quem vai construir uma tela e nunca viu o ticket #18. Dois workers constroem duas telas em paralelo e não conversam; este documento e os dois abaixo são a única fonte comum.

## Leia primeiro, nesta ordem

1. `docs/CONVENTIONS.md` — pastas, nomes, classes CSS, estados, tokens.
2. `docs/ARCHITECTURE.md` — como páginas, componentes, modelos e estilos se ligam.
3. `src/models/Pet.ts` — tipos `Pet`, `PetStatus`, `PetMatch` e dados fictícios.
4. Código existente, **só para estrutura** (JSX, props, acessibilidade), nunca para valores ou dados: `src/components/PetCard.tsx`, `src/components/EmptyState.tsx`, `src/pages/MobilePetsScreen.tsx`.

## O que foi decidido

- Só front-end React + TypeScript; sem backend, API, auth, estado global ou servidor.
- `Pet` existe em um único lugar: `src/models/Pet.ts`. Importe de lá.
- Dados fictícios ficam em `Pet.ts` (`SAMPLE_PETS`, `SAMPLE_MATCHES`). Rótulos em português vêm de `SPECIES_LABEL` e `STATUS_LABEL` (também em `Pet.ts`); nunca invente outros textos para espécie ou status e nunca filtre pelo código em inglês (`"dog"`), e sim pelo rótulo exibido.
- Durante a fase das telas, `src/models/Pet.ts` e os componentes existentes são **somente leitura**. Faltou um dado? Registre a dúvida no corpo do PR; não edite o arquivo (dois workers editando o mesmo arquivo geram conflito de merge).
- Toda tela trata carregando, erro e vazio como em CONVENTIONS §4 (`ViewState` = `loading | error | ready`; vazio = `ready` com lista de tamanho 0, mostrado com o `EmptyState` existente, sempre com `title`, `message`, `ctaLabel` e `onCta` próprios da tela).
- CSS: um arquivo por tela em `src/styles`, classes BEM com bloco próprio da tela, tokens literais da tabela de CONVENTIONS §5.
- Textos de interface em português do Brasil; código em inglês.

## Regras que não podem ser quebradas

1. Não redefinir `Pet`, `PetStatus` ou `PetMatch` em nenhuma tela ou componente.
2. Não editar componentes existentes, `package.json` nem configuração compartilhada.
3. Criar só os arquivos da sua tela: exatamente os arquivos que o ticket da sua tela lista (em geral um `.tsx` em `src/pages` e um `.css` em `src/styles`). Componente novo só se o ticket da tela o listar. Não mexer nos arquivos do outro worker.
4. Não usar cores, espaçamentos ou raios fora da tabela de tokens.
5. Não adicionar dependências, roteador, `fetch` ou estado global.
6. Componentes recebem dados por props; não importam páginas nem `SAMPLE_*`.

## Exceções conhecidas — não copiar

- `MobilePetsScreen.tsx` define o seu próprio `Pet` (`id: number`) e a lista `PETS`, usa cores fora da tabela (`#c2410c`, `#1f2933`, `#5f6b76`, `#ffe8c7`, `#e3e0d8`), botões com raio `999px`, cabeçalho com padding `20px` e o bloco `mps`. Tudo isso viola estas regras; a tela não foi migrada nesta fase.
- `pet-card.css` usa raio de cartão `16px` (a tabela manda `14px`) e espaçamentos fora da escala (`2px 10px`, `10px`); o seu selo de status (`0.75rem`, `2px 10px`) também não vale, use o selo da tabela.
- `empty-state.css` desenha o botão do `EmptyState` como pílula (`999px`, padding `28px`); é do componente, não copie para botões de tela.
- Lista completa e atual: CONVENTIONS §5.
- `site-header.css` usa a fonte Inter (a tabela manda `system-ui`).
- Em caso de conflito entre código existente e `docs/CONVENTIONS.md`, vale o documento.

## Observação

`PetCard.tsx` ainda declara o seu próprio `PetStatus`. É o mesmo conjunto de valores de `Pet.ts`; não altere o componente (fora do escopo desta fase). Nas telas, importe `PetStatus` de `src/models/Pet.ts`.
