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
.pet-detail { }
.pet-detail__title { }
.pet-detail__badge--lost { }
```

Telas usam o nome da tela como bloco (`pet-detail-screen`) ou uma sigla curta e única (como `mps` em `MobilePetsScreen`).

## 4. Estados de tela: carregando, erro e vazio

Toda tela que mostra dados trata os três estados, nesta ordem de decisão: erro, carregando, vazio, conteúdo. Como não há API, o estado é um `useState` local com valor inicial `"ready"`; o objetivo é a tela ter o desenho pronto para os quatro.

```tsx
type ViewState = "loading" | "error" | "empty" | "ready";
```

| Estado | Marcação | Texto padrão |
|---|---|---|
| Carregando | `<div className="<bloco>__state" role="status" aria-live="polite">` | "Carregando…" |
| Erro | `<div className="<bloco>__state <bloco>__state--error" role="alert">` com botão "Tentar de novo" | "Algo deu errado. Tente novamente." |
| Vazio | componente `EmptyState` existente, nunca um novo | título/mensagem do próprio `EmptyState` |

```tsx
if (state === "error") return <div className="pet-detail__state pet-detail__state--error" role="alert">Algo deu errado. Tente novamente.</div>;
if (state === "loading") return <div className="pet-detail__state" role="status" aria-live="polite">Carregando…</div>;
if (pets.length === 0) return <EmptyState />;
```

## 5. Tokens visuais

Valores literais, sempre estes (não inventar variações). Quando houver `:root` com variáveis, usar as variáveis; até lá, usar o literal da tabela.

| Token | Valor | Uso |
|---|---|---|
| Cor primária | `#4f46e5` (hover `#4338ca`) | botões, foco |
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

Foco visível obrigatório: `:focus-visible { outline: 3px solid #4338ca; outline-offset: 2px; }`.

```css
.pet-detail__cta { padding: 12px; border-radius: 10px; background: #4f46e5; color: #fff; }
```

## 6. Responsivo e acessibilidade

Mobile primeiro, largura máxima de conteúdo `420px` em telas de celular. Botões são `<button type="button">`, imagens têm `alt`, ícones decorativos têm `aria-hidden="true"`.
