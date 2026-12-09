import React from "react";
import "../styles/empty-state.css";

export interface EmptyStateProps {
  title?: string;
  message?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export function EmptyState({
  title = "Nenhum pet por aqui ainda",
  message = "Sua lista ainda está vazia. Toque em “Cadastrar um pet” para adicionar o primeiro amiguinho e ajudá-lo a ser encontrado.",
  ctaLabel = "Cadastrar um pet",
  onCta,
}: EmptyStateProps) {
  const titleId = React.useId();
  return (
    <section className="empty-state" aria-labelledby={titleId}>
      <div className="empty-state__art" aria-hidden="true">
        <span className="empty-state__ear empty-state__ear--left" />
        <span className="empty-state__ear empty-state__ear--right" />
        <span className="empty-state__face">
          <span className="empty-state__eye empty-state__eye--left" />
          <span className="empty-state__eye empty-state__eye--right" />
          <span className="empty-state__nose" />
        </span>
      </div>
      <h2 id={titleId} className="empty-state__title">
        {title}
      </h2>
      <p className="empty-state__message">{message}</p>
      {onCta && (
        <button type="button" className="empty-state__cta" onClick={onCta}>
          {ctaLabel}
        </button>
      )}
    </section>
  );
}

export default EmptyState;
