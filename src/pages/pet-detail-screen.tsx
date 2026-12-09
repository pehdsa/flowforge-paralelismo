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
