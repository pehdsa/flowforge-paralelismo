import type { Pet, PetStatus, ViewState } from "./shared-types";

export const pets: Pet[] = [
  { id: "1", name: "Rex", status: "available" satisfies PetStatus },
  { id: "2", name: "Mia", status: "adopted" satisfies PetStatus },
];

export function getListViewState(items: Pet[]): ViewState {
  return items.length === 0 ? "empty" : "success";
}
