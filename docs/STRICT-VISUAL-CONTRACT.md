# Contrato Visual Estrito

Este contrato fixa todos os valores. Cada regra é obrigatória. Não há alternativas, exemplos opcionais nem escolhas abertas. Se um valor não está aqui, a tela não pode inventá-lo: use somente os valores deste documento.

## 1. Idioma

- Todo texto de interface é em português do Brasil (pt-BR).

## 2. Cores

Use exatamente estes valores hexadecimais. Nenhuma outra cor é permitida.

| Função | Valor |
| --- | --- |
| Fundo | `#0B0E14` |
| Superfície | `#161B24` |
| Texto primário | `#F2F4F8` |
| Texto secundário | `#A9B0BE` |
| Borda | `#2A3342` |
| Destaque | `#7C5CFF` |

## 3. Espaçamento

- Todo espaçamento é múltiplo de 8px. Nenhum outro valor é permitido.
- Padding do card: 16px.
- Espaço entre cards: 16px.

## 4. Raio

- Raio de borda: 12px, em cards, botões e imagens.

## 5. Tipografia

| Uso | Tamanho / peso |
| --- | --- |
| Título | 24px / 700 |
| Corpo | 16px / 400 |
| Secundário | 14px / 400 |

## 6. Botão

- Altura do botão: 44px.

## 7. Imagens

- Miniatura na lista: 72x72 (px).
- Imagem na tela de detalhe: 240x180 (px).

## 8. Estados

- Os estados de carregamento, erro e vazio são SEMPRE renderizados dentro do painel de conteúdo. Nunca substituem a tela inteira. O cabeçalho da tela permanece visível em todos os estados.
- O estado de erro usa um botão com o texto exato `Tentar novamente`.

## 9. Nomenclatura

A regra tem duas partes e não se mistura:

- Identificadores de componente React usam PascalCase, porque a linguagem exige: `PetListScreen`.
- Nomes de ARQUIVO de componente e nomes de classe CSS usam kebab-case: `src/pages/pet-list-screen.tsx`, `.pet-list-screen__card`.

Ou seja: o identificador dentro do código é PascalCase; o arquivo e a classe CSS são kebab-case. Classes CSS seguem o padrão BEM com kebab-case (`bloco__elemento`, `bloco--modificador`).

## 10. Imports

- Imports do React são nomeados: `import { useState } from "react"`.
- É proibido o import padrão do React (`import React from "react"`).

## 11. Dados

- Todos os dados vêm de `src/models/Pet.ts`.
- Nenhuma tela define seus próprios dados ou tipos.

## 12. Recursos externos

- Nenhum serviço externo.
- Nenhum placeholder remoto: nenhuma URL http ou https para imagens ou dados. Imagens são emoji locais, conforme `src/models/Pet.ts`.

## Verificação rápida

Antes de entregar, confirme: cores só da tabela; espaçamentos múltiplos de 8px; raio 12px; tipografia da tabela; botão com 44px; miniatura 72x72; imagem de detalhe 240x180; estados dentro do painel; botão "Tentar novamente"; arquivo e classes em kebab-case; imports nomeados; dados só de `src/models/Pet.ts`; nenhuma URL remota.
