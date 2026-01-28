# Character Choas - Mad Libs Style Character Generator

A fun single-page React application that generates characters based on mad libs style input! Choose between a D&D fantasy-themed generator or a generic character generator.

## Features

### Generator Selection
- Choose between two character generator styles:
  - **D&D Fantasy Generator**: Create epic fantasy characters with races, classes, quests, and magical companions
  - **Generic Character Generator**: Create fun, silly characters without any fantasy theme - perfect for any setting

### D&D Fantasy Generator
- Fill in 15 mad libs style prompts (adjective, noun, color, animal, food, emotion, weapon, place, number, verb, body part, sound, material, weather, smell)
- Generate unique D&D characters with:
  - Name (derived from your inputs)
  - Race and Class
  - Alignment
  - Current Quest (incorporating all your inputs)
  - Trusted Companion (magical creature or ally)
  - Equipment (Weapon and Armor)
  - Background Story (incorporating all your inputs)

### Generic Character Generator
- Fill in 15 mad libs style prompts (same inputs as D&D generator)
- Generate fun characters with:
  - Name (derived from your inputs)
  - Personality traits
  - Hobbies
  - Current Goal (incorporating all your inputs)
  - Best Friend
  - Favorite things (color, food, place)
  - Background Story (incorporating all your inputs)

### Both Generators Include
- **Random Generation**: Click "Generate Random Character!" to instantly create a character without filling in any inputs
- **Silly Inputs Encouraged**: Expanded word lists with fun, silly options for maximum creativity
- **Chaotic Background**: Animated, colorful background that matches the fun theme

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## How It Works

The character generators use your mad libs inputs creatively:
- Your inputs determine the character's name, traits, and story elements
- The background story incorporates all your inputs into a narrative
- Quests/goals are generated based on your specific combination of inputs
- Each character is unique based on your specific combination of inputs

## Project Structure

- `src/App.jsx` - Main router component
- `src/GeneratorSelection.jsx` - Landing page with generator selection
- `src/DnDGenerator.jsx` - D&D fantasy-themed character generator
- `src/GenericGenerator.jsx` - Generic character generator (no fantasy theme)
- `src/App.css` - Shared styles for both generators
- `src/GeneratorSelection.css` - Styles for the selection page
- `src/index.css` - Global styles and animated background

Enjoy creating your characters! 🎭⚔️
