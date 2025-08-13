# Neo-Brutalist Pokédex 🎯

A bold, Neo-Brutalist style Pokédex built with React, TypeScript, and Tailwind CSS. Features earthy tones with hot color accents, thick borders, and playful animations.

## Features

- 🎨 **Neo-Brutalist Design** - Bold borders, asymmetric layouts, earthy tones with hot pink/orange accents
- ⚡ **Fast & Responsive** - Built with Vite for lightning-fast development
- 🔍 **Search & Filter** - Search Pokémon by name/number, filter by type
- 📊 **Sort Options** - Sort by number, name, HP, attack, or defense
- ❤️ **Favorites Sidebar** - Save your favorite Pokémon (session-based)
- 🎭 **Smooth Animations** - Framer Motion for delightful interactions
- 📱 **Responsive Layout** - Works on desktop and mobile devices

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom Neo-Brutalist utilities
- **Animations**: Framer Motion
- **State Management**: Zustand (for favorites)
- **Data Source**: PokeAPI v2
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/paulmikulskis/pokedex-aida.git
cd pokedex-aida
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser to `http://localhost:3000`

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm typecheck` - Run TypeScript type checking

## Design System

### Colors

- **Earthy Tones**: Clay (#A0522D), Sand (#F4E4C1), Moss (#4B5320), Stone (#918E85)
- **Hot Accents**: Electric Orange (#FF6B35), Hot Pink (#FF1493), Lime (#32CD32)

### Typography

- **Display Font**: Bebas Neue (headers)
- **Body Font**: Space Mono (monospace)

## Features in Detail

### Pokémon Grid
- Displays first 151 Pokémon by default
- Each card shows:
  - Pokémon artwork
  - Name and number
  - Types with color coding
  - Base stats (HP, Attack, Defense)
  - Favorite toggle

### Sidebar
- Collapsible favorites panel
- Quick access to saved Pokémon
- Clear all functionality
- Persistent during session

### Filtering & Sorting
- Search by name or Pokédex number
- Filter by one or multiple types
- Sort by various attributes
- Real-time updates

## API Usage

This project uses the free [PokeAPI](https://pokeapi.co/) which requires no authentication. The app implements client-side caching to minimize API calls.

## License

MIT

---

Built with ❤️ using Claude Code