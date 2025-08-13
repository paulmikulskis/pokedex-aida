import { useState, useEffect } from 'react';
import { Pokemon } from '../types/pokemon';
import { pokeAPI } from '../utils/api';

export function usePokemon(limit = 151) {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllPokemon = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // First get the list
        const listResponse = await pokeAPI.fetchPokemonList(limit);
        
        // Then fetch details for each Pokemon
        const pokemonIds = listResponse.results.map((_, index) => index + 1);
        const pokemonData = await pokeAPI.fetchMultiplePokemon(pokemonIds);
        
        setPokemon(pokemonData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch Pokemon');
      } finally {
        setLoading(false);
      }
    };

    fetchAllPokemon();
  }, [limit]);

  return { pokemon, loading, error };
}

export function useSinglePokemon(idOrName: string | number) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await pokeAPI.fetchPokemon(idOrName);
        setPokemon(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch Pokemon');
      } finally {
        setLoading(false);
      }
    };

    if (idOrName) {
      fetchPokemon();
    }
  }, [idOrName]);

  return { pokemon, loading, error };
}