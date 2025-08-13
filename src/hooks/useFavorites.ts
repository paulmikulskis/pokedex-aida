import { create } from 'zustand';
import { Pokemon } from '../types/pokemon';

interface FavoritesStore {
  favorites: Pokemon[];
  addFavorite: (pokemon: Pokemon) => void;
  removeFavorite: (pokemonId: number) => void;
  isFavorite: (pokemonId: number) => boolean;
  clearFavorites: () => void;
}

export const useFavorites = create<FavoritesStore>((set, get) => ({
  favorites: [],
  
  addFavorite: (pokemon) => 
    set((state) => ({
      favorites: [...state.favorites, pokemon]
    })),
  
  removeFavorite: (pokemonId) =>
    set((state) => ({
      favorites: state.favorites.filter(p => p.id !== pokemonId)
    })),
  
  isFavorite: (pokemonId) => {
    return get().favorites.some(p => p.id === pokemonId);
  },
  
  clearFavorites: () => set({ favorites: [] })
}));