// Fonte única de dados e tipos dos pets. Nenhuma tela define dados ou tipos próprios.
// Imagens são locais (emoji). Nenhuma URL remota neste arquivo.

export type PetSpecies = "dog" | "cat" | "rabbit" | "bird";

export type PetStatus = "available" | "reserved" | "adopted";

export const SPECIES_LABEL: Record<PetSpecies, string> = {
  dog: "Cachorro",
  cat: "Gato",
  rabbit: "Coelho",
  bird: "Pássaro",
};

export const STATUS_LABEL: Record<PetStatus, string> = {
  available: "Disponível",
  reserved: "Reservado",
  adopted: "Adotado",
};

export type Pet = {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  ageYears: number;
  city: string;
  status: PetStatus;
  description: string;
  image: string; // emoji local, nunca URL
};

export type PetMatch = {
  petId: string;
  score: number; // inteiro de 0 a 100
  reasons: string[];
};

export const PETS: Pet[] = [
  {
    id: "pet-1",
    name: "Thor",
    species: "dog",
    breed: "Vira-lata caramelo",
    ageYears: 3,
    city: "São Paulo",
    status: "available",
    description: "Brincalhão e carinhoso. Gosta de passear e se dá bem com crianças.",
    image: "🐶",
  },
  {
    id: "pet-2",
    name: "Luna",
    species: "cat",
    breed: "Siamês",
    ageYears: 2,
    city: "Campinas",
    status: "available",
    description: "Calma e curiosa. Prefere ambientes tranquilos e adora janelas.",
    image: "🐱",
  },
  {
    id: "pet-3",
    name: "Bolinha",
    species: "rabbit",
    breed: "Mini lop",
    ageYears: 1,
    city: "Santos",
    status: "reserved",
    description: "Dócil e silenciosa. Come bem verduras e gosta de colo.",
    image: "🐰",
  },
  {
    id: "pet-4",
    name: "Mel",
    species: "dog",
    breed: "Labrador",
    ageYears: 5,
    city: "Curitiba",
    status: "adopted",
    description: "Sociável e obediente. Já encontrou uma família.",
    image: "🐕",
  },
  {
    id: "pet-5",
    name: "Piu",
    species: "bird",
    breed: "Calopsita",
    ageYears: 2,
    city: "Rio de Janeiro",
    status: "available",
    description: "Assobia melodias e interage com visitantes.",
    image: "🐦",
  },
];

export const PET_MATCHES: PetMatch[] = [
  {
    petId: "pet-1",
    score: 92,
    reasons: ["Gosta de crianças", "Precisa de passeios diários", "Adaptado a apartamento"],
  },
  {
    petId: "pet-2",
    score: 85,
    reasons: ["Perfil tranquilo", "Convive bem sozinha", "Poucos cuidados de higiene"],
  },
  {
    petId: "pet-3",
    score: 74,
    reasons: ["Silenciosa", "Ocupa pouco espaço"],
  },
  {
    petId: "pet-4",
    score: 60,
    reasons: ["Precisa de espaço amplo"],
  },
  {
    petId: "pet-5",
    score: 68,
    reasons: ["Interage com pessoas", "Exige gaiola espaçosa"],
  },
];

export function getPetById(id: string): Pet | undefined {
  return PETS.find((pet) => pet.id === id);
}

export function getMatchByPetId(petId: string): PetMatch | undefined {
  return PET_MATCHES.find((match) => match.petId === petId);
}
