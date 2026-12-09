# Convenções

Regras obrigatórias para toda tela e componente. Em dúvida, vale o que está aqui.

## 1. Pastas

| Pasta | O que entra | Exemplo |
|---|---|---|
| `src/pages` | Uma tela por arquivo | `PetDetailScreen.tsx` |
| `src/components` | Peça reutilizável, só por props | `PetCard.tsx` |
| `src/models` | Tipos e dados fictícios | `Pet.ts` |
| `src/styles` | Um `.css` por componente ou tela | `pet-card.css` |

Nada de código fora dessas pastas. Não criar `utils`, `hooks`, `store` etc. sem decisão registrada.

## 2. Nomes

- Componente e página: `PascalCase`, nome do arquivo igual ao do componente (`PetCard.tsx` exporta `PetCard`). Telas terminam em `Screen` (`PetDetailScreen`).
- Modelo: `PascalCase` (`Pet.ts`). Tipos em `PascalCase`; constantes de dados em `UPPER_SNAKE_CASE` (`SAMPLE_PETS`).
- CSS: `kebab-case`, mesmo nome do componente (`pet-card.css`).
- Props: interface `NomeDoComponenteProps`; callbacks começam com `on` (`onSelectPet`).
- Identificadores de código em inglês; textos exibidos ao usuário em português do Brasil.

## 3. Classes CSS (BEM simplificado)

`bloco`, `bloco__elemento`, `bloco--modificador`. O bloco é o nome do componente em kebab-case. Nunca estilizar por tag solta nem por classe de outro bloco.

```css
.pet-detail-screen { }
.pet-detail-screen__title { }
.pet-detail-screen__badge--lost { }
```

Regra única: o bloco é o nome completo do componente ou da tela em kebab-case, e o arquivo CSS tem o mesmo nome. `PetDetailScreen` → bloco `.pet-detail-screen` em `pet-detail-screen.css`. Siglas (como `mps` em `MobilePetsScreen`) são exceção antiga; não usar em telas novas.

## 4. Estados de tela: carregando, erro e vazio

Toda tela que mostra dados trata os três estados. Como não há API, o estado é um `useState` local com valor inicial `"ready"`; o objetivo é a tela ter o desenho pronto para todos.

Regra única: `ViewState` tem só `"loading" | "error" | "ready"`. **Vazio não é um valor de `ViewState`**: a tela está vazia quando `state === "ready"` e a lista de itens tem tamanho 0. Ordem de decisão: erro, carregando, vazio, conteúdo.

| Estado | Marcação | Texto padrão |
|---|---|---|
| Carregando | `<div className="<bloco>__state" role="status" aria-live="polite">` | "Carregando…" |
| Erro | `<div className="<bloco>__state <bloco>__state--error" role="alert">` com `<button type="button" className="<bloco>__retry">` | "Algo deu errado. Tente novamente." e botão "Tentar de novo" |
| Vazio | componente `EmptyState` existente, nunca um novo; passar sempre `title`, `message`, `ctaLabel` e `onCta` da tela (sem `onCta` o botão some; os padrões falam de "cadastrar pet") | texto próprio da tela |

Trecho canônico (copie esta estrutura):

```tsx
type ViewState = "loading" | "error" | "ready";
const [state, setState] = useState<ViewState>("ready");

if (state === "error") {
  return (
    <div className="pet-detail-screen__state pet-detail-screen__state--error" role="alert">
      <p>Algo deu errado. Tente novamente.</p>
      <button type="button" className="pet-detail-screen__retry" onClick={() => setState("ready")}>
        Tentar de novo
      </button>
    </div>
  );
}
if (state === "loading") {
  return <div className="pet-detail-screen__state" role="status" aria-live="polite">Carregando…</div>;
}
if (matches.length === 0) {
  return <EmptyState title="Nenhum interessado ainda" message="Volte mais tarde." ctaLabel="Voltar" onCta={onBack} />;
}
```

## 5. Tokens visuais

Valores literais, sempre estes (não inventar variações). Quando houver `:root` com variáveis, usar as variáveis; até lá, usar o literal da tabela.

| Token | Valor | Uso |
|---|---|---|
| Cor primária | `#4f46e5` (hover `#4338ca`) | botões; o anel de foco usa o tom de hover `#4338ca` |
| Texto | `#1f2937` | títulos e corpo |
| Texto secundário | `#6b7280` | legendas, meta |
| Fundo da tela | `#f6f4ef` | fundo de página |
| Superfície | `#fff` | cartões |
| Disponível | fundo `#dcfce7`, texto `#166534` | status `available` |
| Adotado | fundo `#dbeafe`, texto `#1e40af` | status `adopted` |
| Perdido | fundo `#fee2e2`, texto `#991b1b` | status `lost` |
| Espaçamento | `4 / 8 / 12 / 16 / 24 / 40 px` | padding, gap, margin |
| Raio | `10px` botões · `14px` cartões · `999px` selos | `border-radius` |
| Fonte | `system-ui, sans-serif` | tudo |
| Tipografia | título de tela `22px`, título de cartão `1.125rem`, corpo `14px`, meta `13px` | |
| Selo de status | texto `13px`, peso `600`, padding `4px 12px`, raio `999px`, cores da linha do status | `PetStatus` |
| Botão | texto `14px`, peso `600`, padding `12px`, raio `10px` | ações |
| Sombra de cartão | `0 2px 8px rgba(0, 0, 0, 0.08)` (única; sem sombra em outros elementos) | cartões |

Exceções conhecidas no código existente (não copiar): `empty-state.css` desenha o botão do `EmptyState` como pílula (raio `999px`, padding `28px`): é do componente, não copie para botões de tela; `pet-card.css` usa raio de cartão `16px` e espaçamentos fora da escala (`2px 10px`, `10px`); `mobile-pets-screen.css` usa `#c2410c`, `#1f2933`, `#5f6b76`, `#ffe8c7`, `#e3e0d8`, botões com raio `999px` e cabeçalho com padding `20px`; `site-header.css` usa a fonte Inter. Telas novas seguem a tabela, não esses valores.

Foco visível obrigatório: `:focus-visible { outline: 3px solid #4338ca; outline-offset: 2px; }`.

```css
.pet-detail-screen__cta { padding: 12px; border-radius: 10px; background: #4f46e5; color: #fff; }
```

Textos de espécie e status vêm de `SPECIES_LABEL` e `STATUS_LABEL` em `src/models/Pet.ts`; busca e filtro usam esses rótulos, nunca os códigos em inglês.

## 6. Responsivo e acessibilidade

Mobile primeiro, largura máxima de conteúdo `420px` em telas de celular. Botões são `<button type="button">`, imagens têm `alt`, ícones decorativos têm `aria-hidden="true"`.
