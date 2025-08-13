import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PokemonCard } from './components/PokemonCard';
import { Sidebar } from './components/Sidebar';
import { SearchBar } from './components/SearchBar';
import { FilterControls } from './components/FilterControls';
import { SortDropdown, SortOption } from './components/SortDropdown';
import { usePokemon } from './hooks/usePokemon';
import { PokemonType } from './types/pokemon';
import './index.css';

function App() {
  const { pokemon, loading, error } = usePokemon(151);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<PokemonType[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('id');
  const [showFilters, setShowFilters] = useState(false);

  const handleTypeToggle = (type: PokemonType) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const filteredAndSortedPokemon = useMemo(() => {
    let filtered = pokemon;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toString().includes(searchTerm)
      );
    }

    // Type filter
    if (selectedTypes.length > 0) {
      filtered = filtered.filter(p =>
        p.types.some(t => selectedTypes.includes(t.type.name as PokemonType))
      );
    }

    // Sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'hp':
          const aHp = a.stats.find(s => s.stat.name === 'hp')?.base_stat || 0;
          const bHp = b.stats.find(s => s.stat.name === 'hp')?.base_stat || 0;
          return bHp - aHp;
        case 'attack':
          const aAtk = a.stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
          const bAtk = b.stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
          return bAtk - aAtk;
        case 'defense':
          const aDef = a.stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
          const bDef = b.stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
          return bDef - aDef;
        case 'id':
        default:
          return a.id - b.id;
      }
    });

    return sorted;
  }, [pokemon, searchTerm, selectedTypes, sortBy]);

  if (error) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center">
        <div className="brutal-card p-8 bg-red-500 text-white">
          <h1 className="text-2xl font-bold mb-2">ERROR!</h1>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sand">
      <Sidebar />
      
      <div className="pl-64 transition-all duration-300">
        {/* Header */}
        <header className="bg-hot-orange border-b-4 border-black p-6 shadow-brutal">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-7xl mx-auto"
          >
            <h1 className="text-5xl font-display text-white mb-2 transform -rotate-1">
              NEO-BRUTALIST POKÉDEX
            </h1>
            <p className="text-white/90 font-bold">
              GOTTA CATCH 'EM ALL IN STYLE
            </p>
          </motion.div>
        </header>

        {/* Controls */}
        <div className="max-w-7xl mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="md:col-span-2">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
            </div>
            <SortDropdown value={sortBy} onChange={setSortBy} />
          </div>

          {/* Filter Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFilters(!showFilters)}
            className="brutal-button mb-4"
          >
            {showFilters ? 'HIDE' : 'SHOW'} FILTERS
          </motion.button>

          {/* Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6"
              >
                <FilterControls
                  selectedTypes={selectedTypes}
                  onTypeToggle={handleTypeToggle}
                  onClearFilters={() => setSelectedTypes([])}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results Count */}
          <div className="mb-4 text-sm font-bold uppercase">
            Showing {filteredAndSortedPokemon.length} Pokémon
          </div>

          {/* Pokemon Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="text-6xl"
              >
                ⚡
              </motion.div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredAndSortedPokemon.map((p, index) => (
                <PokemonCard key={p.id} pokemon={p} index={index} />
              ))}
            </div>
          )}

          {filteredAndSortedPokemon.length === 0 && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl font-bold">NO POKÉMON FOUND!</p>
              <p className="text-stone mt-2">Try adjusting your filters</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;