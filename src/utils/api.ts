import { Pokemon, PokemonListResponse } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

interface CacheItem<T> {
  data: T;
  timestamp: number;
}

class PokeAPIClient {
  private cache: Map<string, CacheItem<unknown>> = new Map();

  private getCached<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      return cached.data as T;
    }
    return null;
  }

  private setCache<T>(key: string, data: T): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  async fetchPokemonList(limit = 151, offset = 0): Promise<PokemonListResponse> {
    const cacheKey = `list-${limit}-${offset}`;
    const cached = this.getCached<PokemonListResponse>(cacheKey);
    if (cached) return cached;

    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) throw new Error('Failed to fetch Pokemon list');
    
    const data = await response.json();
    this.setCache(cacheKey, data);
    return data;
  }

  async fetchPokemon(idOrName: string | number): Promise<Pokemon> {
    const cacheKey = `pokemon-${idOrName}`;
    const cached = this.getCached<Pokemon>(cacheKey);
    if (cached) return cached;

    const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`);
    if (!response.ok) throw new Error(`Failed to fetch Pokemon: ${idOrName}`);
    
    const data = await response.json();
    this.setCache(cacheKey, data);
    return data;
  }

  async fetchMultiplePokemon(ids: (string | number)[]): Promise<Pokemon[]> {
    const promises = ids.map(id => this.fetchPokemon(id));
    return Promise.all(promises);
  }

  getImageUrl(pokemonId: number, variant: 'artwork' | 'home' | 'sprite' = 'artwork'): string {
    const baseUrl = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
    
    switch (variant) {
      case 'artwork':
        return `${baseUrl}/other/official-artwork/${pokemonId}.png`;
      case 'home':
        return `${baseUrl}/other/home/${pokemonId}.png`;
      case 'sprite':
        return `${baseUrl}/${pokemonId}.png`;
      default:
        return `${baseUrl}/other/official-artwork/${pokemonId}.png`;
    }
  }
}

export const pokeAPI = new PokeAPIClient();