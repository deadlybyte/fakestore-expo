import { RootState } from "@/store";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const EMPTY_CATEGORIES: string[] = [];

interface PriceRange {
  min: number;
  max: number;
}

export interface FilterState {
  selectedCategories: string[];
  priceRange?: PriceRange;
  rating?: number;
}

export interface SearchAndFilterState {
  searchTerm?: string;
  filters?: FilterState | null;
}

const filterSlice = createSlice({
  name: "filters",
  initialState: null as SearchAndFilterState | null,
  reducers: {
    setFilters(_state, action: PayloadAction<FilterState>) {
      return { filters: action.payload };
    },
    setSelectedCategories(state, action: PayloadAction<string[]>) {
      if (state && state.filters) {
        state.filters.selectedCategories = action.payload;
        return state;
      }
      return { filters: { selectedCategories: action.payload } };
    },
    setSearchTerm(state, action: PayloadAction<string>) {
      if (state) {
        state.searchTerm = action.payload;
        return state;
      }
      return { searchTerm: action.payload };
    },
    clearFilters: () => {
      return null;
    },
  },
});

export const selectSelectedCategories = (state: RootState) =>
  state.filters?.filters?.selectedCategories! ?? EMPTY_CATEGORIES;
export const selectPriceRange = (state: RootState) =>
  state.filters?.filters?.priceRange;
export const selectRating = (state: RootState) =>
  state.filters?.filters?.rating;
export const selectSearchTerm = (state: RootState) => state.filters?.searchTerm;

export const {
  clearFilters,
  setFilters,
  setSelectedCategories,
  setSearchTerm,
} = filterSlice.actions;
export default filterSlice.reducer;
