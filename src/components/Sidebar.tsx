import { motion, AnimatePresence } from 'framer-motion';
import { useFavorites } from '../hooks/useFavorites';
import clsx from 'clsx';
import { useState } from 'react';

export function Sidebar() {
  const { favorites, removeFavorite, clearFavorites } = useFavorites();
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "fixed left-0 top-1/2 -translate-y-1/2 z-50",
          "bg-hot-pink text-white p-3 border-4 border-black",
          "shadow-brutal hover:shadow-brutal-lg",
          "transition-all duration-200",
          isOpen ? "translate-x-64" : "translate-x-0"
        )}
      >
        <span className="font-bold text-xl">
          {isOpen ? '◀' : '▶'}
        </span>
      </button>
      
      {/* Sidebar */}
      <motion.aside
        initial={{ x: 0 }}
        animate={{ x: isOpen ? 0 : -256 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 h-full w-64 z-40 brutal-sidebar bg-clay"
      >
        <div className="p-4 h-full flex flex-col">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-display text-white mb-2">
              FAVORITES
            </h2>
            <div className="h-1 bg-hot-pink" />
            <p className="text-sand text-sm mt-2">
              {favorites.length} Pokémon saved
            </p>
          </div>
          
          {/* Favorites List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-2">
            <AnimatePresence>
              {favorites.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sand/70 text-center mt-8"
                >
                  <div className="text-4xl mb-2">📦</div>
                  <p>No favorites yet!</p>
                  <p className="text-xs mt-2">Click the heart on any Pokémon to save it here</p>
                </motion.div>
              ) : (
                favorites.map((pokemon) => (
                  <motion.div
                    key={pokemon.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    whileHover={{ x: 5 }}
                    className="bg-white border-2 border-black p-2 flex items-center gap-2 group"
                  >
                    <img
                      src={pokemon.sprites.front_default}
                      alt={pokemon.name}
                      className="w-12 h-12"
                    />
                    <div className="flex-1">
                      <p className="font-bold text-sm uppercase">
                        {pokemon.name}
                      </p>
                      <p className="text-xs text-stone">
                        #{String(pokemon.id).padStart(3, '0')}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFavorite(pokemon.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:scale-125"
                    >
                      ✕
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
          
          {/* Clear Button */}
          {favorites.length > 0 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={clearFavorites}
              className="mt-4 brutal-button bg-red-500 w-full"
            >
              Clear All
            </motion.button>
          )}
        </div>
      </motion.aside>
    </>
  );
}