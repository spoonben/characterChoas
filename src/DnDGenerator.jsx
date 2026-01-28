import React, { useState } from 'react'
import './App.css'

const DnDGenerator = ({ onBack }) => {
  const [formData, setFormData] = useState({
    adjective: '',
    noun: '',
    color: '',
    animal: '',
    food: '',
    emotion: '',
    weapon: '',
    place: '',
    number: '',
    verb: '',
    bodyPart: '',
    sound: '',
    material: '',
    weather: '',
    smell: ''
  })

  const [character, setCharacter] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const toTitleCase = (str) => {
    if (!str) return ''
    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  const randomArrays = {
    adjectives: ['brave', 'mysterious', 'cunning', 'noble', 'fierce', 'wise', 'swift', 'ancient', 'shadowy', 'radiant', 'cursed', 'blessed', 'wild', 'serene', 'chaotic', 'silly', 'goofy', 'wacky', 'bubbly', 'fluffy', 'sparkly', 'giggly', 'wobbly', 'squishy', 'bouncy', 'dizzy', 'sleepy', 'grumpy', 'sneaky', 'clumsy', 'cheeky', 'zany', 'quirky', 'witty', 'dorky'],
    nouns: ['shadow', 'storm', 'blade', 'flame', 'star', 'moon', 'crown', 'shield', 'arrow', 'staff', 'gem', 'crystal', 'dragon', 'phoenix', 'wolf', 'pickle', 'banana', 'toaster', 'sock', 'spatula', 'wig', 'rubber duck', 'whoopee cushion', 'kazoo', 'bubble', 'confetti', 'glitter', 'pom-pom', 'squeaky toy', 'whoopie pie', 'goblin', 'troll', 'unicorn', 'narwhal', 'platypus', 'llama'],
    colors: ['crimson', 'azure', 'emerald', 'golden', 'silver', 'onyx', 'ivory', 'sapphire', 'ruby', 'amber', 'violet', 'ebony', 'pearl', 'copper', 'jade', 'neon pink', 'electric blue', 'lime green', 'hot pink', 'banana yellow', 'cotton candy', 'bubblegum', 'rainbow', 'glitter gold', 'shimmer silver', 'neon orange', 'fluorescent green', 'magenta', 'turquoise', 'lavender', 'peach', 'mint', 'coral', 'periwinkle', 'chartreuse'],
    animals: ['wolf', 'eagle', 'dragon', 'bear', 'raven', 'serpent', 'lion', 'tiger', 'phoenix', 'griffin', 'unicorn', 'hawk', 'panther', 'fox', 'owl', 'penguin', 'sloth', 'capybara', 'quokka', 'axolotl', 'hedgehog', 'otter', 'red panda', 'flying squirrel', 'narwhal', 'platypus', 'kiwi', 'toucan', 'flamingo', 'llama', 'alpaca', 'goat', 'duck', 'goose', 'chicken'],
    foods: ['bread', 'stew', 'honey', 'wine', 'cheese', 'meat', 'berries', 'soup', 'ale', 'cake', 'roast', 'fish', 'fruit', 'grain', 'spice', 'pizza', 'taco', 'burrito', 'ice cream', 'donut', 'waffle', 'pancake', 'macaroni', 'spaghetti', 'sushi', 'ramen', 'churro', 'pretzel', 'popcorn', 'cotton candy', 'gummy bear', 'chocolate', 'pickle', 'banana', 'avocado', 'pineapple'],
    emotions: ['brave', 'fearful', 'joyful', 'angry', 'calm', 'excited', 'determined', 'anxious', 'confident', 'curious', 'proud', 'humble', 'fierce', 'gentle', 'wary', 'giggly', 'silly', 'goofy', 'wacky', 'bubbly', 'dizzy', 'sleepy', 'grumpy', 'sneaky', 'clumsy', 'cheeky', 'zany', 'quirky', 'witty', 'dorky', 'hyper', 'chill', 'sassy', 'dramatic', 'melodramatic', 'overjoyed'],
    weapons: ['sword', 'staff', 'bow', 'axe', 'dagger', 'mace', 'spear', 'wand', 'crossbow', 'hammer', 'rapier', 'flail', 'scythe', 'whip', 'halberd', 'rubber chicken', 'banana', 'spatula', 'pool noodle', 'foam sword', 'nerf gun', 'water balloon', 'pillow', 'whoopee cushion', 'squeaky hammer', 'confetti cannon', 'bubble wand', 'silly string', 'whoopie pie', 'gummy bear launcher', 'kazoo', 'tuba', 'accordion', 'kazoo', 'vuvuzela'],
    places: ['forest', 'castle', 'desert', 'mountain', 'coast', 'city', 'temple', 'cave', 'tower', 'village', 'ruins', 'swamp', 'plains', 'island', 'valley', 'bouncy castle', 'ball pit', 'treehouse', 'fort', 'blanket fort', 'candy shop', 'ice cream parlor', 'arcade', 'water park', 'amusement park', 'circus', 'carnival', 'fair', 'market', 'bazaar', 'tavern', 'inn', 'library', 'museum', 'zoo'],
    verbs: ['run', 'cast', 'strike', 'leap', 'charge', 'defend', 'attack', 'explore', 'discover', 'protect', 'conquer', 'search', 'guard', 'hunt', 'forge', 'dance', 'sing', 'jump', 'skip', 'hop', 'twirl', 'spin', 'wiggle', 'bounce', 'flip', 'cartwheel', 'somersault', 'prance', 'strut', 'sashay', 'boogie', 'groove', 'shimmy', 'shake', 'wobble', 'squirm'],
    bodyParts: ['nose', 'thumb', 'elbow', 'knee', 'toe', 'finger', 'ear', 'chin', 'forehead', 'shoulder', 'ankle', 'wrist', 'pinky', 'belly button', 'eyebrow', 'tongue', 'palm', 'heel', 'knuckle', 'shin'],
    sounds: ['bang', 'pop', 'whoosh', 'sizzle', 'crash', 'ding', 'buzz', 'hiss', 'roar', 'chirp', 'squeak', 'honk', 'beep', 'boop', 'zap', 'pow', 'thud', 'clang', 'tinkle', 'rumble', 'whistle', 'hum', 'gurgle', 'splash', 'drip'],
    materials: ['wood', 'metal', 'stone', 'crystal', 'leather', 'silk', 'wool', 'cotton', 'rubber', 'plastic', 'glass', 'ceramic', 'bone', 'feather', 'fur', 'scale', 'ivory', 'marble', 'granite', 'obsidian', 'diamond', 'gold', 'silver', 'copper', 'bronze'],
    weather: ['sunny', 'rainy', 'cloudy', 'stormy', 'windy', 'snowy', 'foggy', 'misty', 'hazy', 'clear', 'overcast', 'drizzly', 'blustery', 'calm', 'breezy'],
    smells: ['sweet', 'sour', 'fresh', 'musty', 'floral', 'spicy', 'earthy', 'citrusy', 'minty', 'smoky', 'salty', 'fruity', 'woody', 'herbal', 'ocean']
  }

  const getRandomItem = (array) => {
    return array[Math.floor(Math.random() * array.length)]
  }

  const generateRandomInputs = () => {
    const randomFormData = {
      adjective: getRandomItem(randomArrays.adjectives),
      noun: getRandomItem(randomArrays.nouns),
      color: getRandomItem(randomArrays.colors),
      animal: getRandomItem(randomArrays.animals),
      food: getRandomItem(randomArrays.foods),
      emotion: getRandomItem(randomArrays.emotions),
      weapon: getRandomItem(randomArrays.weapons),
      place: getRandomItem(randomArrays.places),
      number: Math.floor(Math.random() * 20) + 1,
      verb: getRandomItem(randomArrays.verbs),
      bodyPart: getRandomItem(randomArrays.bodyParts),
      sound: getRandomItem(randomArrays.sounds),
      material: getRandomItem(randomArrays.materials),
      weather: getRandomItem(randomArrays.weather),
      smell: getRandomItem(randomArrays.smells)
    }
    setFormData(randomFormData)
    return randomFormData
  }

  const handleRandomGenerate = () => {
    const randomData = generateRandomInputs()
    generateCharacterWithData(randomData)
  }

  const generateCharacterWithData = (data = formData) => {
    const {
      adjective,
      noun,
      color,
      animal,
      food,
      emotion,
      weapon,
      place,
      number,
      verb,
      bodyPart,
      sound,
      material,
      weather,
      smell
    } = data

    // Generate character name from inputs
    const firstName = toTitleCase(noun || 'Adventurer')
    const lastName = toTitleCase(adjective || 'Brave')
    const fullName = `${firstName} ${lastName}`

    // Generate race based on inputs
    const races = ['Human', 'Elf', 'Dwarf', 'Halfling', 'Dragonborn', 'Tiefling', 'Gnome', 'Orc']
    const raceIndex = (noun.length + adjective.length) % races.length
    const race = races[raceIndex]

    // Generate class based on inputs
    const classes = ['Fighter', 'Wizard', 'Rogue', 'Cleric', 'Ranger', 'Paladin', 'Barbarian', 'Bard']
    const classIndex = (color.length + weapon.length) % classes.length
    const characterClass = classes[classIndex]

    // Generate stats (using inputs creatively)
    const baseStats = {
      strength: 10,
      dexterity: 10,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10
    }

    // Modify stats based on inputs
    const statModifiers = {
      strength: (animal.length + weapon.length) % 6,
      dexterity: (color.length + verb.length) % 6,
      constitution: (food.length + number.length) % 6,
      intelligence: (noun.length + place.length) % 6,
      wisdom: (emotion.length + adjective.length) % 6,
      charisma: (color.length + noun.length) % 6
    }

    const stats = {}
    Object.keys(baseStats).forEach(stat => {
      stats[stat] = baseStats[stat] + statModifiers[stat]
    })

    // Generate background story
    const background = `Born in ${place || 'a distant land'} during a ${weather || 'stormy'} night, ${fullName} was always ${emotion || 'curious'}. 
    They ${verb || 'explored'} the wilds and discovered a ${color || 'mysterious'} ${noun || 'artifact'} that led them to become a ${characterClass}. 
    They now wields a ${weapon || 'legendary blade'} and travels with a ${animal || 'loyal companion'} by their side.`

    // Generate alignment
    const alignments = ['Lawful Good', 'Neutral Good', 'Chaotic Good', 'Lawful Neutral', 'True Neutral', 'Chaotic Neutral', 'Lawful Evil', 'Neutral Evil', 'Chaotic Evil']
    const alignmentIndex = (emotion.length + adjective.length) % alignments.length
    const alignment = alignments[alignmentIndex]

    // Generate hit points
    const hitPoints = 10 + (parseInt(number) || 5) + statModifiers.constitution

    // Generate quest based on inputs
    const numValue = number || '7'
    const questTypes = [
      `Retrieve the legendary ${color || 'mysterious'} ${material || 'crystal'} ${noun || 'artifact'} from the ${place || 'forbidden realm'}`,
      `Defeat the ${adjective || 'terrible'} ${animal || 'beast'} that terrorizes ${place || 'the kingdom'}`,
      `Find the lost ${food || 'treasure'} of ${place || 'ancient times'} during a ${weather || 'stormy'} night`,
      `Rescue the ${emotion || 'frightened'} ${noun || 'villagers'} from the ${place || 'dark dungeon'}`,
      `Collect ${numValue} ${color || 'magical'} ${noun || 'crystals'} scattered across ${place || 'the land'}`,
      `Stop the ${adjective || 'evil'} ${noun || 'wizard'} from ${verb || 'destroying'} ${place || 'the world'} with their ${material || 'ancient'} ${weapon || 'staff'}`,
      `Discover the secret of the ${color || 'ancient'} ${noun || 'temple'} in ${place || 'the mountains'} that smells of ${smell || 'mystery'}`,
      `Deliver the ${food || 'sacred'} ${noun || 'relic'} to ${place || 'the capital city'}`,
      `Uncover the mystery behind the ${adjective || 'strange'} ${animal || 'creatures'} appearing in ${place || 'the forest'} that make a ${sound || 'mysterious'} sound`,
      `Protect ${place || 'the village'} from the ${adjective || 'mysterious'} ${noun || 'threat'}`
    ]
    const nounLen = (noun || '').length
    const placeLen = (place || '').length
    const numLen = (number || '7').toString().length
    const questIndex = (nounLen + placeLen + numLen) % questTypes.length
    const quest = questTypes[questIndex]

    // Generate friend/companion based on inputs
    const friendNames = [
      `${toTitleCase(adjective || 'Brave')} ${toTitleCase(animal || 'Wolf')}`,
      `${toTitleCase(color || 'Golden')} ${toTitleCase(noun || 'Star')}`,
      `${toTitleCase(emotion || 'Joyful')} ${toTitleCase(animal || 'Companion')}`,
      `Sir ${toTitleCase(noun || 'Knight')} the ${toTitleCase(adjective || 'Bold')}`,
      `${toTitleCase(animal || 'Dragon')} the ${toTitleCase(color || 'Crimson')}`,
      `${toTitleCase(food || 'Honey')} ${toTitleCase(animal || 'Bear')}`,
      `The ${toTitleCase(adjective || 'Mysterious')} ${toTitleCase(animal || 'Raven')}`,
      `${toTitleCase(place || 'Forest')} ${toTitleCase(animal || 'Guardian')}`,
      `${toTitleCase(verb || 'Swift')} ${toTitleCase(animal || 'Hawk')}`,
      `Old ${toTitleCase(adjective || 'Wise')} ${toTitleCase(noun || 'Owl')}`,
      `${toTitleCase(animal || 'Mouse')} with a ${toTitleCase(bodyPart || 'nose')} for ${toTitleCase(smell || 'adventure')}`,
      `The ${toTitleCase(material || 'Crystal')} ${toTitleCase(animal || 'Companion')}`,
      `${toTitleCase(weather || 'Stormy')} ${toTitleCase(animal || 'Eagle')}`,
      `The ${toTitleCase(sound || 'Roaring')} ${toTitleCase(animal || 'Lion')} with ${toTitleCase(bodyPart || 'paws')}`
    ]
    const friendIndex = ((animal?.length || 0) + (adjective?.length || 0) + (color?.length || 0) + (material?.length || 0)) % friendNames.length
    const friend = friendNames[friendIndex]

    setCharacter({
      name: fullName,
      race,
      class: characterClass,
      alignment,
      stats,
      hitPoints,
      background,
      weapon: weapon || 'Longsword',
      armor: 'Leather Armor',
      level: 1,
      quest,
      friend
    })
  }

  const generateCharacter = () => {
    generateCharacterWithData()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    generateCharacter()
  }

  return (
    <div className="app">
      <header className="header">
        <button className="back-button" onClick={onBack}>← Back to Generators</button>
        <h1>D&D Character Generator</h1>
        <p className="subtitle">Fill in the mad libs below to create your character, or generate a random one!</p>
      </header>

      <div className="container">
        {character && (
          <div className="character-sheet">
            <h2>Your Character</h2>
            <div className="character-header">
              <div className="character-name">{character.name}</div>
              <div className="character-details">
                <span className="badge badge-race">{character.race}</span>
                <span className="badge badge-class">{character.class}</span>
                <span className="badge badge-alignment">{character.alignment}</span>
              </div>
            </div>

            <div className="character-info">
              <div className="info-item">
                <strong>Weapon:</strong> {character.weapon}
              </div>
              <div className="info-item">
                <strong>Armor:</strong> {character.armor}
              </div>
            </div>

            <div className="character-quest">
              <h3>Current Quest</h3>
              <p>{character.quest}</p>
            </div>

            <div className="character-friend">
              <h3>Trusted Companion</h3>
              <p>{character.friend}</p>
            </div>

            <div className="character-background">
              <h3>Background</h3>
              <p>{character.background}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="adjective">An Adjective:</label>
              <input
                type="text"
                id="adjective"
                name="adjective"
                value={formData.adjective}
                onChange={handleChange}
                placeholder="e.g., brave, mysterious, cunning"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="noun">A Noun:</label>
              <input
                type="text"
                id="noun"
                name="noun"
                value={formData.noun}
                onChange={handleChange}
                placeholder="e.g., shadow, storm, blade"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="color">A Color:</label>
              <input
                type="text"
                id="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g., crimson, azure, emerald"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="animal">An Animal:</label>
              <input
                type="text"
                id="animal"
                name="animal"
                value={formData.animal}
                onChange={handleChange}
                placeholder="e.g., wolf, eagle, dragon"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="food">A Food:</label>
              <input
                type="text"
                id="food"
                name="food"
                value={formData.food}
                onChange={handleChange}
                placeholder="e.g., bread, stew, honey"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="emotion">An Emotion:</label>
              <input
                type="text"
                id="emotion"
                name="emotion"
                value={formData.emotion}
                onChange={handleChange}
                placeholder="e.g., brave, fearful, joyful"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="weapon">A Weapon:</label>
              <input
                type="text"
                id="weapon"
                name="weapon"
                value={formData.weapon}
                onChange={handleChange}
                placeholder="e.g., sword, staff, bow"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="place">A Place:</label>
              <input
                type="text"
                id="place"
                name="place"
                value={formData.place}
                onChange={handleChange}
                placeholder="e.g., forest, castle, desert"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="number">A Number (1-20):</label>
              <input
                type="number"
                id="number"
                name="number"
                value={formData.number}
                onChange={handleChange}
                placeholder="e.g., 7, 13, 20"
                min="1"
                max="20"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="verb">A Verb:</label>
              <input
                type="text"
                id="verb"
                name="verb"
                value={formData.verb}
                onChange={handleChange}
                placeholder="e.g., run, cast, strike"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="bodyPart">A Body Part:</label>
              <input
                type="text"
                id="bodyPart"
                name="bodyPart"
                value={formData.bodyPart}
                onChange={handleChange}
                placeholder="e.g., nose, thumb, elbow"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sound">A Sound:</label>
              <input
                type="text"
                id="sound"
                name="sound"
                value={formData.sound}
                onChange={handleChange}
                placeholder="e.g., bang, pop, whoosh"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="material">A Material:</label>
              <input
                type="text"
                id="material"
                name="material"
                value={formData.material}
                onChange={handleChange}
                placeholder="e.g., wood, metal, crystal"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="weather">A Weather:</label>
              <input
                type="text"
                id="weather"
                name="weather"
                value={formData.weather}
                onChange={handleChange}
                placeholder="e.g., sunny, rainy, stormy"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="smell">A Smell:</label>
              <input
                type="text"
                id="smell"
                name="smell"
                value={formData.smell}
                onChange={handleChange}
                placeholder="e.g., sweet, fresh, musty"
                required
              />
            </div>
          </div>

          <div className="button-group">
            <button type="submit" className="generate-button">
              Generate Character!
            </button>
            <button 
              type="button" 
              className="random-button"
              onClick={handleRandomGenerate}
            >
              Generate Random Character!
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default DnDGenerator
