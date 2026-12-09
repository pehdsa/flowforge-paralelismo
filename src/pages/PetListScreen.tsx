import React, { useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { SAMPLE_PETS, SPECIES_LABEL, STATUS_LABEL } from "../models/Pet";
import type { Pet } from "../models/Pet";
import "../styles/pet-list-screen.css";

type ViewState = "loading" | "error" | "ready";

export interface PetListScreenProps {
  onSelectPet?: (id: Pet["id"]) => void;
}

/** Lowercase and strip accents so "gato" matches "Gato" and "jardim" matches "Jardim". */
function normalize(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

/** Filters by the displayed labels (name, species, location), never by the English codes. */
function matchesQuery(pet: Pet, query: string): boolean {
  const needle = normalize(query.trim());
  if (needle === "") return true;
  return [pet.name, SPECIES_LABEL[pet.species], pet.location].some((field) =>
    normalize(field).includes(needle),
  );
}

export function PetListScreen({ onSelectPet }: PetListScreenProps) {
  const [state, setState] = useState<ViewState>("ready");
  const [query, setQuery] = useState("");
  const inputId = React.useId();

  if (state === "error") {
    return (
      <div className="pet-list-screen__state pet-list-screen__state--error" role="alert">
        <p className="pet-list-screen__message">Algo deu errado. Tente novamente.</p>
        <button type="button" className="pet-list-screen__retry" onClick={() => setState("ready")}>
          Tentar de novo
        </button>
      </div>
    );
  }
  if (state === "loading") {
    return (
      <div className="pet-list-screen__state" role="status" aria-live="polite">
        Carregando…
      </div>
    );
  }

  const pets = SAMPLE_PETS.filter((pet) => matchesQuery(pet, query));

  return (
    <main className="pet-list-screen">
      <h1 className="pet-list-screen__title">Pets perto de você</h1>
      <div className="pet-list-screen__search">
        <label className="pet-list-screen__label" htmlFor={inputId}>
          Buscar por nome, espécie ou local
        </label>
        <input
          id={inputId}
          type="search"
          className="pet-list-screen__input"
          value={query}
          placeholder="Ex.: Mel, Gato, Centro"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {pets.length === 0 ? (
        <EmptyState
          title="Nenhum pet encontrado"
          message="Não achamos nenhum pet com essa busca. Tente outro nome, espécie ou local."
          ctaLabel="Limpar busca"
          onCta={() => setQuery("")}
        />
      ) : (
        <>
          <p className="pet-list-screen__count" role="status" aria-live="polite">
            {pets.length === 1 ? "1 pet encontrado" : `${pets.length} pets encontrados`}
          </p>
          <ul className="pet-list-screen__list">
            {pets.map((pet) => (
              <li key={pet.id} className="pet-list-screen__item">
                <img
                  className="pet-list-screen__photo"
                  loading="lazy"
                  src={pet.photoUrl}
                  alt={`Foto de ${pet.name}`}
                />
                <div className="pet-list-screen__body">
                  <div className="pet-list-screen__header">
                    <h2 className="pet-list-screen__name">{pet.name}</h2>
                    <span
                      className={`pet-list-screen__badge pet-list-screen__badge--${pet.status}`}
                    >
                      {STATUS_LABEL[pet.status]}
                    </span>
                  </div>
                  <p className="pet-list-screen__meta">
                    {SPECIES_LABEL[pet.species]} · {pet.breed} · {pet.age}
                  </p>
                  <p className="pet-list-screen__meta">
                    <span aria-hidden="true">📍</span> {pet.location} · {pet.distance}
                  </p>
                  {onSelectPet && (
                    <button
                      type="button"
                      className="pet-list-screen__action"
                      onClick={() => onSelectPet(pet.id)}
                    >
                      Ver detalhes
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}

export default PetListScreen;
