import { useState } from "react";
import "../styles/mobile-pets-screen.css";

type Pet = {
  id: number;
  name: string;
  breed: string;
  age: string;
  distance: string;
  emoji: string;
};

const PETS: Pet[] = [
  { id: 1, name: "Mel", breed: "Vira-lata caramelo", age: "2 anos", distance: "1,2 km", emoji: "🐕" },
  { id: 2, name: "Luna", breed: "Gato siamês", age: "8 meses", distance: "2,5 km", emoji: "🐈" },
  { id: 3, name: "Thor", breed: "Labrador", age: "4 anos", distance: "3,1 km", emoji: "🦮" },
  { id: 4, name: "Nina", breed: "Coelha anã", age: "1 ano", distance: "4,0 km", emoji: "🐇" },
];

const TABS = [
  { id: "pets", label: "Pets", icon: "🐾" },
  { id: "favoritos", label: "Favoritos", icon: "♥" },
  { id: "mapa", label: "Mapa", icon: "📍" },
  { id: "perfil", label: "Perfil", icon: "👤" },
];

export default function MobilePetsScreen() {
  const [active, setActive] = useState("pets");

  return (
    <div className="mps">
      <header className="mps__top">
        <h1 className="mps__title">Pets perto de você</h1>
        <p className="mps__subtitle">{PETS.length} amigos esperando um lar</p>
      </header>

      <main className="mps__list">
        {PETS.map((pet) => (
          <article key={pet.id} className="mps__card">
            <div className="mps__avatar" aria-hidden="true">
              {pet.emoji}
            </div>
            <div className="mps__info">
              <h2 className="mps__name">{pet.name}</h2>
              <p className="mps__meta">
                {pet.breed} · {pet.age}
              </p>
              <p className="mps__distance">{pet.distance} de distância</p>
            </div>
            <button type="button" className="mps__cta" aria-label={`Ver ${pet.name}`}>
              Ver
            </button>
          </article>
        ))}
      </main>

      <nav className="mps__nav" aria-label="Navegação inferior">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`mps__tab${active === tab.id ? " mps__tab--active" : ""}`}
            aria-pressed={active === tab.id}
            onClick={() => setActive(tab.id)}
          >
            <span className="mps__tab-icon" aria-hidden="true">
              {tab.icon}
            </span>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
