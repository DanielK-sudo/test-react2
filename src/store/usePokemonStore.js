import { create } from "zustand";

export const usePokemonStore = create((set) => ({
  caught: [],
  catchPokemon: (pokemon) =>
    set((state) => ({
      caught: state.caught.some((p) => p.name === pokemon.name)
        ? state.caught
        : [...state.caught, pokemon],
    })),
}));
