import { motion } from 'framer-motion';
import { Pokemon, typeColors, PokemonType } from '../types/pokemon';
import { useFavorites } from '../hooks/useFavorites';
import clsx from 'clsx';

interface PokemonCardProps {
  pokemon: Pokemon;
  index: number;
}

export function PokemonCard({ pokemon, index }: PokemonCardProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(pokemon.id);
  
  const primaryType = pokemon.types[0]?.type.name as PokemonType;
  const typeColor = typeColors[primaryType] || '#A8A878';
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorite) {
      removeFavorite(pokemon.id);
    } else {
      addFavorite(pokemon);
    }
  };
  
  const hp = pokemon.stats.find(s => s.stat.name === 'hp')?.base_stat || 0;
  const attack = pokemon.stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
  const defense = pokemon.stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: Math.random() * 6 - 3 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.05,
        type: "spring",
        stiffness: 200
      }}
      whileHover={{ 
        scale: 1.05,
        rotate: 2,
        transition: { duration: 0.2 }
      }}
      className="relative"
    >
      <div className="brutal-card p-4 bg-white relative overflow-hidden group cursor-pointer">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: `repeating-linear-gradient(
              45deg,
              ${typeColor},
              ${typeColor} 10px,
              transparent 10px,
              transparent 20px
            )`
          }}
        />
        
        {/* Pokemon Number */}
        <div className="absolute top-2 left-2 text-4xl font-display opacity-20">
          #{String(pokemon.id).padStart(3, '0')}
        </div>
        
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={clsx(
            "absolute top-2 right-2 z-10 text-2xl transition-transform hover:scale-125",
            favorite ? "text-hot-pink" : "text-gray-300 hover:text-hot-pink"
          )}
        >
          {favorite ? '❤️' : '🤍'}
        </button>
        
        {/* Pokemon Image */}
        <div className="relative z-5 mt-8 mb-4">
          <motion.img
            src={pokemon.sprites.other['official-artwork'].front_default}
            alt={pokemon.name}
            className="w-32 h-32 mx-auto object-contain"
            whileHover={{ rotate: [0, -5, 5, -5, 0] }}
            transition={{ duration: 0.5 }}
          />
        </div>
        
        {/* Pokemon Name */}
        <h3 className="text-xl font-bold text-center mb-2 uppercase tracking-wider">
          {pokemon.name}
        </h3>
        
        {/* Types */}
        <div className="flex gap-2 justify-center mb-3">
          {pokemon.types.map(({ type }) => (
            <span
              key={type.name}
              className="px-2 py-1 text-xs font-bold uppercase border-2 border-black"
              style={{ backgroundColor: typeColors[type.name as PokemonType] }}
            >
              {type.name}
            </span>
          ))}
        </div>
        
        {/* Stats */}
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="font-bold">HP</span>
            <div className="flex-1 mx-2 bg-gray-200 border border-black">
              <div 
                className="h-3 bg-hot-orange border-r border-black"
                style={{ width: `${(hp / 255) * 100}%` }}
              />
            </div>
            <span className="w-8 text-right">{hp}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold">ATK</span>
            <div className="flex-1 mx-2 bg-gray-200 border border-black">
              <div 
                className="h-3 bg-lime border-r border-black"
                style={{ width: `${(attack / 255) * 100}%` }}
              />
            </div>
            <span className="w-8 text-right">{attack}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold">DEF</span>
            <div className="flex-1 mx-2 bg-gray-200 border border-black">
              <div 
                className="h-3 bg-moss border-r border-black"
                style={{ width: `${(defense / 255) * 100}%` }}
              />
            </div>
            <span className="w-8 text-right">{defense}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}