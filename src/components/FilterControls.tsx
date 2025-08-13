import { motion } from 'framer-motion';
import { PokemonType, typeColors } from '../types/pokemon';
import clsx from 'clsx';

interface FilterControlsProps {
  selectedTypes: PokemonType[];
  onTypeToggle: (type: PokemonType) => void;
  onClearFilters: () => void;
}

const allTypes: PokemonType[] = [
  'normal', 'fighting', 'flying', 'poison',
  'ground', 'rock', 'bug', 'ghost',
  'steel', 'fire', 'water', 'grass',
  'electric', 'psychic', 'ice', 'dragon',
  'dark', 'fairy'
];

export function FilterControls({ selectedTypes, onTypeToggle, onClearFilters }: FilterControlsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="bg-white border-4 border-black p-4 shadow-brutal"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold uppercase">Filter by Type</h3>
        {selectedTypes.length > 0 && (
          <button
            onClick={onClearFilters}
            className="text-sm font-bold text-hot-pink hover:underline"
          >
            CLEAR ALL
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-6 gap-2">
        {allTypes.map((type) => {
          const isSelected = selectedTypes.includes(type);
          return (
            <motion.button
              key={type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onTypeToggle(type)}
              className={clsx(
                "px-2 py-1 text-xs font-bold uppercase border-2 border-black transition-all",
                isSelected ? "shadow-brutal-sm translate-x-0.5 translate-y-0.5" : "shadow-none"
              )}
              style={{
                backgroundColor: isSelected ? typeColors[type] : '#ffffff',
                color: isSelected ? '#ffffff' : '#000000'
              }}
            >
              {type}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}