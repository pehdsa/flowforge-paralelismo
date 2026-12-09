export type PetStatus = "available" | "adopted";

export type Pet = {
  id: string;
  name: string;
  status: PetStatus;
};

export type ViewState = "loading" | "empty" | "error" | "success";
