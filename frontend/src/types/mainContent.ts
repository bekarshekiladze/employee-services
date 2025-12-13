export interface SearchParams {
  search?: string;
  name?: string;
  email?: string;
  phone?: string;
  skype?: string;
  building?: string;
  room?: string;
  department?: string;
}

export type SearchMode = "basic" | "advanced";
export type ViewMode = "grid" | "list";
