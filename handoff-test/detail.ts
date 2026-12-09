import type { Pet, PetStatus, ViewState } from "./shared-types";

export type PetDetail = {
  pet: Pet | null;
  status: PetStatus | null;
  viewState: ViewState;
};

export function getPetDetailViewState(pets: Pet[], id: string): ViewState {
  const pet = pets.find((item) => item.id === id);
  return pet ? "success" : "error";
}

export function getPetDetail(pets: Pet[], id: string): PetDetail {
  const pet = pets.find((item) => item.id === id) ?? null;
  return {
    pet,
    status: pet ? pet.status : null,
    viewState: getPetDetailViewState(pets, id),
  };
}
