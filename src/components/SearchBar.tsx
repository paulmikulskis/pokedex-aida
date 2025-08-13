import { motion } from 'framer-motion';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="SEARCH POKÉMON..."
        className="brutal-input w-full text-lg font-bold uppercase tracking-wider pr-12"
      />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">
        🔍
      </div>
    </motion.div>
  );
}