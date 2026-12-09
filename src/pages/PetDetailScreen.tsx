import { useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { SAMPLE_MATCHES, SAMPLE_PETS, SPECIES_LABEL, STATUS_LABEL } from "../models/Pet";
import "../styles/pet-detail-screen.css";

type ViewState = "loading" | "error" | "ready";

export interface PetDetailScreenProps {
  /** Pet shown on the screen; defaults to the first sample pet. */
  petId?: string;
  onBack: () => void;
}

export function PetDetailScreen({ petId = SAMPLE_PETS[0].id, onBack }: PetDetailScreenProps) {
  const [state, setState] = useState<ViewState>("ready");

  const pet = SAMPLE_PETS.find((item) => item.id === petId);
  const matches = SAMPLE_MATCHES.filter((match) => match.petId === petId);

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
    return (
      <div className="pet-detail-screen__state" role="status" aria-live="polite">
        Carregando…
      </div>
    );
  }
  if (!pet) {
    return (
      <EmptyState
        title="Pet não encontrado"
        message="Não achamos este pet. Volte e escolha outro."
        ctaLabel="Voltar"
        onCta={onBack}
      />
    );
  }

  return (
    <main className="pet-detail-screen">
      <button type="button" className="pet-detail-screen__back" onClick={onBack}>
        Voltar
      </button>

      <article className="pet-detail-screen__card">
        <img className="pet-detail-screen__photo" src={pet.photoUrl} alt={`Foto de ${pet.name}`} />
        <div className="pet-detail-screen__body">
          <div className="pet-detail-screen__header">
            <h1 className="pet-detail-screen__title">{pet.name}</h1>
            <span className={`pet-detail-screen__badge pet-detail-screen__badge--${pet.status}`}>
              {STATUS_LABEL[pet.status]}
            </span>
          </div>
          <p className="pet-detail-screen__meta">
            <span aria-hidden="true">{pet.emoji}</span> {SPECIES_LABEL[pet.species]} · {pet.breed} · {pet.age}
          </p>
          <p className="pet-detail-screen__meta">
            <span aria-hidden="true">📍</span> {pet.location} · {pet.distance}
          </p>
          <p className="pet-detail-screen__text">{pet.description}</p>
        </div>
      </article>

      <section className="pet-detail-screen__matches" aria-labelledby="pet-detail-screen-matches-title">
        {matches.length === 0 ? (
          <EmptyState
            title="Nenhum interessado ainda"
            message="Quando alguém compatível aparecer, ele será listado aqui."
            ctaLabel="Voltar"
            onCta={onBack}
          />
        ) : (
          <>
            <h2 id="pet-detail-screen-matches-title" className="pet-detail-screen__section-title">
              Possíveis interessados
            </h2>
            <ul className="pet-detail-screen__list">
              {matches.map((match) => (
                <li key={match.id} className="pet-detail-screen__match">
                  <div className="pet-detail-screen__match-header">
                    <h3 className="pet-detail-screen__match-name">{match.adopterName}</h3>
                    <span className="pet-detail-screen__score">{match.score}% compatível</span>
                  </div>
                  <ul className="pet-detail-screen__reasons">
                    {match.reasons.map((reason) => (
                      <li key={reason} className="pet-detail-screen__reason">
                        {reason}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </main>
  );
}

export default PetDetailScreen;
