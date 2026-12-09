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

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

function matchesQuery(pet: Pet, query: string): boolean {
  const terms = normalize(query);
  if (terms === "") {
    return true;
  }
  const haystack = normalize(`${pet.name} ${SPECIES_LABEL[pet.species]} ${pet.breed}`);
  return haystack.includes(terms);
}

export function PetListScreen({
  initialState = "ready",
  pets = PETS,
  onSelectPet,
}: PetListScreenProps) {
  const [viewState, setViewState] = useState<ViewState>(initialState);
  const [query, setQuery] = useState("");
  const visiblePets = pets.filter((pet) => matchesQuery(pet, query));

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

        {viewState === "ready" && (
          <input
            type="search"
            className="pet-list-screen__search"
            placeholder="Buscar pet"
            aria-label="Buscar pet"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        )}

        {viewState === "ready" && visiblePets.length === 0 && (
          <p className="pet-list-screen__message">Nenhum pet encontrado.</p>
        )}

        {viewState === "ready" && visiblePets.length > 0 && (
          <ul className="pet-list-screen__list">
            {visiblePets.map((pet) => (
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
