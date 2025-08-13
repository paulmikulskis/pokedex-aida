import { motion } from 'framer-motion';

export type SortOption = 'id' | 'name' | 'hp' | 'attack' | 'defense';

interface SortDropdownProps {
  value: SortOption;
  onChange: (option: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'id', label: 'NUMBER' },
  { value: 'name', label: 'NAME' },
  { value: 'hp', label: 'HP' },
  { value: 'attack', label: 'ATTACK' },
  { value: 'defense', label: 'DEFENSE' },
];

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="relative"
    >
      <label className="block text-sm font-bold mb-2 uppercase">
        Sort By
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="brutal-input w-full font-bold uppercase appearance-none pr-10 cursor-pointer"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="absolute right-4 bottom-4 pointer-events-none text-xl">
        ▼
      </div>
    </motion.div>
  );
}