// Única definição do tipo Pet. Telas e componentes importam daqui; nunca redefinem.
// Todos os dados abaixo são fictícios.

export type PetStatus = "available" | "adopted" | "lost";

export type PetSpecies = "dog" | "cat" | "rabbit";

/** Rótulos em português para exibição e busca. Use sempre estes. */
export const SPECIES_LABEL: Record<PetSpecies, string> = {
  dog: "Cachorro",
  cat: "Gato",
  rabbit: "Coelho",
};

export const STATUS_LABEL: Record<PetStatus, string> = {
  available: "Disponível",
  adopted: "Adotado",
  lost: "Perdido",
};

export interface Pet {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  /** Texto pronto para exibição, ex.: "2 anos". */
  age: string;
  status: PetStatus;
  /** Bairro e cidade, ex.: "Centro, Campo Grande". */
  location: string;
  /** Distância pronta para exibição, ex.: "1,2 km". */
  distance: string;
  photoUrl: string;
  emoji: string;
  description: string;
}

/** Tela de detalhe: um possível tutor/interessado compatível com o pet. */
export interface PetMatch {
  id: string;
  petId: Pet["id"];
  /** Nome fictício da pessoa interessada. */
  adopterName: string;
  /** Compatibilidade de 0 a 100. */
  score: number;
  /** Motivos curtos, ex.: "Tem quintal". */
  reasons: string[];
}

/** Foto fictícia local (SVG embutido): funciona sem rede. */
function placeholderPhoto(label: string): string {
  const safe = label.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="400"><rect width="560" height="400" fill="#fde68a"/><text x="280" y="215" font-family="sans-serif" font-size="48" text-anchor="middle" fill="#1f2937">${safe}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const SAMPLE_PETS: Pet[] = [
  {
    id: "pet-1",
    name: "Mel",
    species: "dog",
    breed: "Vira-lata caramelo",
    age: "2 anos",
    status: "available",
    location: "Centro, Campo Grande",
    distance: "1,2 km",
    photoUrl: placeholderPhoto("Mel"),
    emoji: "🐕",
    description: "Dócil, brincalhona e ótima com crianças.",
  },
  {
    id: "pet-2",
    name: "Luna",
    species: "cat",
    breed: "Gato siamês",
    age: "8 meses",
    status: "available",
    location: "Jardim dos Estados, Campo Grande",
    distance: "2,5 km",
    photoUrl: placeholderPhoto("Luna"),
    emoji: "🐈",
    description: "Curiosa e carinhosa, já castrada e vacinada.",
  },
  {
    id: "pet-3",
    name: "Thor",
    species: "dog",
    breed: "Labrador",
    age: "4 anos",
    status: "lost",
    location: "Vila Carvalho, Campo Grande",
    distance: "3,1 km",
    photoUrl: placeholderPhoto("Thor"),
    emoji: "🦮",
    description: "Visto pela última vez perto da praça, usa coleira azul.",
  },
  {
    id: "pet-4",
    name: "Nina",
    species: "rabbit",
    breed: "Coelha anã",
    age: "1 ano",
    status: "adopted",
    location: "Tiradentes, Campo Grande",
    distance: "4,0 km",
    photoUrl: placeholderPhoto("Nina"),
    emoji: "🐇",
    description: "Tranquila, adotada por uma família da vizinhança.",
  },
];

export const SAMPLE_MATCHES: PetMatch[] = [
  { id: "match-1", petId: "pet-1", adopterName: "Ana Souza", score: 92, reasons: ["Tem quintal", "Já criou cães"] },
  { id: "match-2", petId: "pet-1", adopterName: "Bruno Lima", score: 78, reasons: ["Mora perto", "Família com crianças"] },
  { id: "match-3", petId: "pet-2", adopterName: "Carla Dias", score: 88, reasons: ["Apartamento telado", "Já criou gatos"] },
];
