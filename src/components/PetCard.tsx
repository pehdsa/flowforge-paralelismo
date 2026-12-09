import React from "react";
import "../styles/pet-card.css";

export type PetStatus = "available" | "adopted" | "lost";

export interface PetCardProps {
  name: string;
  photoUrl: string;
  status: PetStatus;
  location: string;
  actionLabel?: string;
  onAction?: () => void;
}

const STATUS_LABEL: Record<PetStatus, string> = {
  available: "Disponível",
  adopted: "Adotado",
  lost: "Perdido",
};

export function PetCard({
  name,
  photoUrl,
  status,
  location,
  actionLabel = "Ver detalhes",
  onAction,
}: PetCardProps) {
  return (
    <article className="pet-card">
      <img className="pet-card__photo" loading="lazy" src={photoUrl} alt={`Foto de ${name}`} />
      <div className="pet-card__body">
        <div className="pet-card__header">
          <h3 className="pet-card__name">{name}</h3>
          <span className={`pet-card__status pet-card__status--${status}`}>
            {STATUS_LABEL[status]}
          </span>
        </div>
        <p className="pet-card__location">
          <span aria-hidden="true">📍</span> {location}
        </p>
        {onAction && (
          <button type="button" className="pet-card__action" onClick={onAction}>
            {actionLabel}
          </button>
        )}
      </div>
    </article>
  );
}

export default PetCard;
