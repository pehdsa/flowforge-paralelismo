# Handoff: fundação estrita

## Como usar

1. Leia primeiro, nesta ordem:
   1. `docs/STRICT-VISUAL-CONTRACT.md` (todos os valores são obrigatórios).
   2. `src/models/Pet.ts` (única fonte de dados e tipos).
   3. Este arquivo (exemplos literais).
2. Copie os exemplos abaixo para os arquivos indicados. Não altere nenhum valor.
3. Não crie dados, tipos, cores ou espaçamentos próprios.
4. Nomes: o identificador do componente é PascalCase (`PetListScreen`); o arquivo e as classes CSS são kebab-case (`pet-list-screen.tsx`, `.pet-list-screen__card`).
5. Imports do React são nomeados. Nunca use `import React from "react"`.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `src/pages/pet-list-screen.tsx` | Tela de lista |
| `src/styles/pet-list-screen.css` | Estilos da lista |
| `src/pages/pet-detail-screen.tsx` | Tela de detalhe |
| `src/styles/pet-detail-screen.css` | Estilos do detalhe |

## Tela de lista

### `src/pages/pet-list-screen.tsx`

```tsx
import { useState } from "react";
import { PETS, SPECIES_LABEL, STATUS_LABEL } from "../models/Pet";
import type { Pet } from "../models/Pet";
import "../styles/pet-list-screen.css";

type ViewState = "loading" | "error" | "ready";

type PetListScreenProps = {
  initialState?: ViewState;
  pets?: Pet[];
  onSelectPet?: (petId: string) => void;
};

export function PetListScreen({
  initialState = "ready",
  pets = PETS,
  onSelectPet,
}: PetListScreenProps) {
  const [viewState, setViewState] = useState<ViewState>(initialState);

  return (
    <div className="pet-list-screen">
      <header className="pet-list-screen__header">
        <h1 className="pet-list-screen__title">Pets para adoção</h1>
        <p className="pet-list-screen__subtitle">Encontre seu novo amigo</p>
      </header>

      <main className="pet-list-screen__panel">
        {viewState === "loading" && (
          <p className="pet-list-screen__message">Carregando pets...</p>
        )}

        {viewState === "error" && (
          <div className="pet-list-screen__message-box">
            <p className="pet-list-screen__message">Não foi possível carregar os pets.</p>
            <button
              type="button"
              className="pet-list-screen__button"
              onClick={() => setViewState("ready")}
            >
              Tentar novamente
            </button>
          </div>
        )}

        {viewState === "ready" && pets.length === 0 && (
          <p className="pet-list-screen__message">Nenhum pet encontrado.</p>
        )}

        {viewState === "ready" && pets.length > 0 && (
          <ul className="pet-list-screen__list">
            {pets.map((pet) => (
              <li key={pet.id}>
                <button
                  type="button"
                  className="pet-list-screen__card"
                  onClick={() => onSelectPet?.(pet.id)}
                >
                  <span className="pet-list-screen__thumbnail" aria-hidden="true">
                    {pet.image}
                  </span>
                  <span className="pet-list-screen__info">
                    <span className="pet-list-screen__name">{pet.name}</span>
                    <span className="pet-list-screen__meta">
                      {SPECIES_LABEL[pet.species]} · {pet.breed}
                    </span>
                    <span className="pet-list-screen__status">{STATUS_LABEL[pet.status]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
```

### `src/styles/pet-list-screen.css`

```css
.pet-list-screen,
.pet-list-screen * {
  box-sizing: border-box;
}

.pet-list-screen {
  min-height: 100vh;
  padding: 24px;
  background: #0b0e14;
  color: #f2f4f8;
  font-size: 16px;
  font-weight: 400;
}

.pet-list-screen__header {
  margin-bottom: 24px;
}

.pet-list-screen__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #f2f4f8;
}

.pet-list-screen__subtitle {
  margin: 8px 0 0;
  font-size: 14px;
  font-weight: 400;
  color: #a9b0be;
}

.pet-list-screen__panel {
  padding: 16px;
  background: #161b24;
  border: 1px solid #2a3342;
  border-radius: 12px;
}

.pet-list-screen__list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pet-list-screen__card {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 16px;
  background: #0b0e14;
  border: 1px solid #2a3342;
  border-radius: 12px;
  color: #f2f4f8;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.pet-list-screen__thumbnail {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  background: #161b24;
  border: 1px solid #2a3342;
  border-radius: 12px;
  font-size: 40px;
}

.pet-list-screen__info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pet-list-screen__name {
  font-size: 16px;
  font-weight: 400;
  color: #f2f4f8;
}

.pet-list-screen__meta {
  font-size: 14px;
  font-weight: 400;
  color: #a9b0be;
}

.pet-list-screen__status {
  font-size: 14px;
  font-weight: 400;
  color: #7c5cff;
}

.pet-list-screen__message-box {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}

.pet-list-screen__message {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  color: #a9b0be;
}

.pet-list-screen__button {
  height: 44px;
  padding: 0 24px;
  background: #7c5cff;
  border: 0;
  border-radius: 12px;
  color: #0b0e14;
  font: inherit;
  cursor: pointer;
}
```

## Tela de detalhe

### `src/pages/pet-detail-screen.tsx`

```tsx
import { useState } from "react";
import { getMatchByPetId, getPetById, SPECIES_LABEL, STATUS_LABEL } from "../models/Pet";
import "../styles/pet-detail-screen.css";

type ViewState = "loading" | "error" | "ready";

type PetDetailScreenProps = {
  petId: string | null;
  initialState?: ViewState;
  onBack?: () => void;
};

export function PetDetailScreen({
  petId,
  initialState = "ready",
  onBack,
}: PetDetailScreenProps) {
  const [viewState, setViewState] = useState<ViewState>(initialState);
  const pet = petId ? getPetById(petId) : undefined;
  const match = petId ? getMatchByPetId(petId) : undefined;

  return (
    <div className="pet-detail-screen">
      <header className="pet-detail-screen__header">
        <button type="button" className="pet-detail-screen__button" onClick={onBack}>
          Voltar
        </button>
        <h1 className="pet-detail-screen__title">Detalhes do pet</h1>
      </header>

      <main className="pet-detail-screen__panel">
        {viewState === "loading" && (
          <p className="pet-detail-screen__message">Carregando pet...</p>
        )}

        {viewState === "error" && (
          <div className="pet-detail-screen__message-box">
            <p className="pet-detail-screen__message">Não foi possível carregar o pet.</p>
            <button
              type="button"
              className="pet-detail-screen__button"
              onClick={() => setViewState("ready")}
            >
              Tentar novamente
            </button>
          </div>
        )}

        {viewState === "ready" && !pet && (
          <p className="pet-detail-screen__message">Pet não encontrado.</p>
        )}

        {viewState === "ready" && pet && (
          <article className="pet-detail-screen__card">
            <div className="pet-detail-screen__image" aria-hidden="true">
              {pet.image}
            </div>
            <h2 className="pet-detail-screen__name">{pet.name}</h2>
            <p className="pet-detail-screen__meta">
              {SPECIES_LABEL[pet.species]} · {pet.breed} · {pet.ageYears} {pet.ageYears === 1 ? "ano" : "anos"} · {pet.city}
            </p>
            <p className="pet-detail-screen__status">{STATUS_LABEL[pet.status]}</p>
            <p className="pet-detail-screen__description">{pet.description}</p>
            {match && (
              <section className="pet-detail-screen__match">
                <p className="pet-detail-screen__match-score">
                  Compatibilidade: {match.score}%
                </p>
                <ul className="pet-detail-screen__match-list">
                  {match.reasons.map((reason) => (
                    <li key={reason} className="pet-detail-screen__meta">
                      {reason}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        )}
      </main>
    </div>
  );
}
```

### `src/styles/pet-detail-screen.css`

```css
.pet-detail-screen,
.pet-detail-screen * {
  box-sizing: border-box;
}

.pet-detail-screen {
  min-height: 100vh;
  padding: 24px;
  background: #0b0e14;
  color: #f2f4f8;
  font-size: 16px;
  font-weight: 400;
}

.pet-detail-screen__header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.pet-detail-screen__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #f2f4f8;
}

.pet-detail-screen__panel {
  padding: 16px;
  background: #161b24;
  border: 1px solid #2a3342;
  border-radius: 12px;
}

.pet-detail-screen__card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background: #0b0e14;
  border: 1px solid #2a3342;
  border-radius: 12px;
}

.pet-detail-screen__image {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 240px;
  max-width: 100%;
  height: 180px;
  background: #161b24;
  border: 1px solid #2a3342;
  border-radius: 12px;
  font-size: 96px;
}

.pet-detail-screen__name {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: #f2f4f8;
}

.pet-detail-screen__meta {
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: #a9b0be;
}

.pet-detail-screen__status {
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  color: #7c5cff;
}

.pet-detail-screen__description {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  color: #f2f4f8;
}

.pet-detail-screen__match {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: #161b24;
  border: 1px solid #2a3342;
  border-radius: 12px;
}

.pet-detail-screen__match-score {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  color: #f2f4f8;
}

.pet-detail-screen__match-list {
  margin: 0;
  padding: 0 0 0 16px;
}

.pet-detail-screen__message-box {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}

.pet-detail-screen__message {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  color: #a9b0be;
}

.pet-detail-screen__button {
  height: 44px;
  padding: 0 24px;
  background: #7c5cff;
  border: 0;
  border-radius: 12px;
  color: #0b0e14;
  font: inherit;
  cursor: pointer;
}
```

## Estados (resumo)

| Estado | Onde aparece | Texto |
| --- | --- | --- |
| Carregando | Dentro do painel (`__panel`) | `Carregando pets...` / `Carregando pet...` |
| Erro | Dentro do painel, com botão | `Tentar novamente` (texto exato) |
| Vazio | Dentro do painel | `Nenhum pet encontrado.` / `Pet não encontrado.` |

O cabeçalho (`__header`) permanece visível em todos os estados.
