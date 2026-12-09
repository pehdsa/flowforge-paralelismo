# Arquitetura

App de pets (adoção e pets perdidos), somente front-end React + TypeScript. Textos de interface em português do Brasil.

## Camadas

```
src/models/      tipos e dados fictícios (Pet.ts)
src/components/  peças reutilizáveis, sem conhecer a tela que as usa
src/pages/       telas: juntam componentes e dados
src/styles/      um arquivo CSS por componente ou tela
```

Direção das dependências (só descem):

```
pages  →  components  →  models
  ↘          ↘
        styles (importado pelo próprio arquivo .tsx que o usa)
```

- Uma página importa componentes, modelos e o seu CSS.
- Um componente recebe tudo por props. Não importa páginas nem lê dados fictícios.
- Um modelo não importa nada de `components`, `pages` ou `styles`.
- Componentes podem importar **tipos** e rótulos (`Pet`, `PetStatus`, `STATUS_LABEL`) de `src/models`, mas nunca `SAMPLE_*`.

## Dados fictícios

Ficam somente em `src/models/Pet.ts` (`SAMPLE_PETS`, `SAMPLE_MATCHES`). Páginas importam de lá e passam aos componentes por props. Nenhuma tela define a sua própria lista de pets nem redefine o tipo `Pet`.

## O que não existe

- Sem backend, banco de dados, API, `fetch`, autenticação ou servidor local.
- Sem estado global (Redux, Context global, stores). Estado de tela é `useState` dentro da página.
- Sem novas dependências e sem mudar `package.json` ou configuração compartilhada.

## Navegação entre telas

Não há roteador. Cada tela é um componente de página independente; ligar telas entre si não faz parte desta fase. Uma tela que precise "abrir" outra expõe uma prop de callback (`onSelectPet(id)`) e não importa a outra tela.
