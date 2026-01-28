import React, { useState } from 'react'
import './App.css'

const GenericGenerator = ({ onBack }) => {
  const [formData, setFormData] = useState({
    adjective: '',
    noun: '',
    color: '',
    animal: '',
    food: '',
    emotion: '',
    object: '',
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
    adjectives: ['silly', 'goofy', 'wacky', 'bubbly', 'fluffy', 'sparkly', 'giggly', 'wobbly', 'squishy', 'bouncy', 'dizzy', 'sleepy', 'grumpy', 'sneaky', 'clumsy', 'cheeky', 'zany', 'quirky', 'witty', 'dorky', 'hyper', 'chill', 'sassy', 'dramatic', 'melodramatic', 'overjoyed', 'brave', 'mysterious', 'cunning', 'noble'],
    nouns: ['pickle', 'banana', 'toaster', 'sock', 'spatula', 'wig', 'rubber duck', 'whoopee cushion', 'kazoo', 'bubble', 'confetti', 'glitter', 'pom-pom', 'squeaky toy', 'whoopie pie', 'goblin', 'troll', 'unicorn', 'narwhal', 'platypus', 'llama', 'shadow', 'storm', 'blade', 'flame', 'star', 'moon', 'crown', 'shield'],
    colors: ['neon pink', 'electric blue', 'lime green', 'hot pink', 'banana yellow', 'cotton candy', 'bubblegum', 'rainbow', 'glitter gold', 'shimmer silver', 'neon orange', 'fluorescent green', 'magenta', 'turquoise', 'lavender', 'peach', 'mint', 'coral', 'periwinkle', 'chartreuse', 'crimson', 'azure', 'emerald', 'golden', 'silver'],
    animals: ['penguin', 'sloth', 'capybara', 'quokka', 'axolotl', 'hedgehog', 'otter', 'red panda', 'flying squirrel', 'narwhal', 'platypus', 'kiwi', 'toucan', 'flamingo', 'llama', 'alpaca', 'goat', 'duck', 'goose', 'chicken', 'wolf', 'eagle', 'bear', 'raven', 'lion', 'tiger', 'hawk', 'panther', 'fox', 'owl'],
    foods: ['pizza', 'taco', 'burrito', 'ice cream', 'donut', 'waffle', 'pancake', 'macaroni', 'spaghetti', 'sushi', 'ramen', 'churro', 'pretzel', 'popcorn', 'cotton candy', 'gummy bear', 'chocolate', 'pickle', 'banana', 'avocado', 'pineapple', 'bread', 'stew', 'honey', 'wine', 'cheese', 'meat', 'berries', 'soup'],
    emotions: ['giggly', 'silly', 'goofy', 'wacky', 'bubbly', 'dizzy', 'sleepy', 'grumpy', 'sneaky', 'clumsy', 'cheeky', 'zany', 'quirky', 'witty', 'dorky', 'hyper', 'chill', 'sassy', 'dramatic', 'melodramatic', 'overjoyed', 'brave', 'fearful', 'joyful', 'angry', 'calm', 'excited', 'determined'],
    objects: ['rubber chicken', 'banana', 'spatula', 'pool noodle', 'foam sword', 'nerf gun', 'water balloon', 'pillow', 'whoopee cushion', 'squeaky hammer', 'confetti cannon', 'bubble wand', 'silly string', 'whoopie pie', 'gummy bear launcher', 'kazoo', 'tuba', 'accordion', 'vuvuzela', 'sword', 'staff', 'bow', 'axe', 'dagger'],
    places: ['bouncy castle', 'ball pit', 'treehouse', 'fort', 'blanket fort', 'candy shop', 'ice cream parlor', 'arcade', 'water park', 'amusement park', 'circus', 'carnival', 'fair', 'market', 'bazaar', 'tavern', 'inn', 'library', 'museum', 'zoo', 'forest', 'castle', 'desert', 'mountain', 'coast', 'city', 'temple', 'cave'],
    verbs: ['dance', 'sing', 'jump', 'skip', 'hop', 'twirl', 'spin', 'wiggle', 'bounce', 'flip', 'cartwheel', 'somersault', 'prance', 'strut', 'sashay', 'boogie', 'groove', 'shimmy', 'shake', 'wobble', 'squirm', 'run', 'cast', 'strike', 'leap', 'charge', 'defend', 'attack', 'explore', 'discover'],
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
      object: getRandomItem(randomArrays.objects),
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
      object,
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
    const firstName = toTitleCase(noun || 'Person')
    const lastName = toTitleCase(adjective || 'Funny')
    const fullName = `${firstName} ${lastName}`

    // Generate personality traits
    const traits = ['Adventurous', 'Creative', 'Energetic', 'Curious', 'Playful', 'Bold', 'Cheerful', 'Witty', 'Charming', 'Quirky']
    const traitIndex = (adjective.length + noun.length) % traits.length
    const personality = traits[traitIndex]

    // Generate hobby
    const hobbies = ['Collecting', 'Cooking', 'Dancing', 'Singing', 'Drawing', 'Reading', 'Gardening', 'Photography', 'Traveling', 'Crafting']
    const hobbyIndex = (verb.length + object.length) % hobbies.length
    const hobby = hobbies[hobbyIndex]

    // Generate background story
    const background = `Born in ${place || 'a fun place'} during a ${weather || 'sunny'} day, ${fullName} was always ${emotion || 'curious'}. 
    They love to ${verb || 'explore'} and discovered a ${color || 'bright'} ${object || 'treasure'} made of ${material || 'special'} material. 
    They enjoy ${hobby.toLowerCase()} and travels with a ${animal || 'loyal friend'} by their side.`

    // Generate goal/mission
    const goals = [
      `Find ${number || 'seven'} ${color || 'amazing'} ${noun || 'treasures'} in ${place || 'the world'}`,
      `Learn to ${verb || 'master'} the art of ${hobby.toLowerCase()} with a ${object || 'special tool'}`,
      `Visit every ${place || 'amazing place'} and collect ${food || 'delicious'} souvenirs`,
      `Become the best at ${verb || 'doing'} ${object || 'something fun'}`,
      `Create a ${material || 'beautiful'} collection of ${noun || 'treasures'}`,
      `Help ${number || 'many'} ${animal || 'friends'} find their ${object || 'happiness'}`,
      `Discover the secret of the ${color || 'mysterious'} ${noun || 'thing'} in ${place || 'a special place'}`,
      `Share ${food || 'delicious treats'} with everyone in ${place || 'the neighborhood'}`,
      `Build the ultimate ${object || 'creation'} using ${material || 'amazing'} materials`,
      `Have the most ${emotion || 'fun'} adventure with their ${animal || 'best friend'}`
    ]
    const nounLen = (noun || '').length
    const placeLen = (place || '').length
    const numLen = (number || '7').toString().length
    const goalIndex = (nounLen + placeLen + numLen) % goals.length
    const goal = goals[goalIndex]

    // Generate friend/companion
    const friendNames = [
      `${toTitleCase(adjective || 'Funny')} ${toTitleCase(animal || 'Friend')}`,
      `${toTitleCase(color || 'Bright')} ${toTitleCase(noun || 'Buddy')}`,
      `${toTitleCase(emotion || 'Happy')} ${toTitleCase(animal || 'Companion')}`,
      `${toTitleCase(animal || 'Dog')} the ${toTitleCase(adjective || 'Playful')}`,
      `${toTitleCase(food || 'Cookie')} ${toTitleCase(animal || 'Bear')}`,
      `The ${toTitleCase(adjective || 'Silly')} ${toTitleCase(animal || 'Cat')}`,
      `${toTitleCase(place || 'Park')} ${toTitleCase(animal || 'Pal')}`,
      `${toTitleCase(verb || 'Bouncing')} ${toTitleCase(animal || 'Rabbit')}`,
      `${toTitleCase(animal || 'Bird')} with a ${toTitleCase(bodyPart || 'nose')} for ${toTitleCase(smell || 'adventure')}`,
      `The ${toTitleCase(material || 'Fuzzy')} ${toTitleCase(animal || 'Friend')}`
    ]
    const friendIndex = ((animal?.length || 0) + (adjective?.length || 0) + (color?.length || 0)) % friendNames.length
    const friend = friendNames[friendIndex]

    setCharacter({
      name: fullName,
      personality,
      hobby,
      background,
      goal,
      friend,
      favoriteColor: color || 'rainbow',
      favoriteFood: food || 'pizza',
      favoritePlace: place || 'everywhere'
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
        <h1>Generic Character Generator</h1>
        <p className="subtitle">Fill in the mad libs below to create your character, or generate a random one!</p>
      </header>

      <div className="container">
        {character && (
          <div className="character-sheet">
            <h2>Your Character</h2>
            <div className="character-header">
              <div className="character-name">{character.name}</div>
            </div>

            <div className="character-info">
              <div className="info-item">
                <strong>Favorite Food:</strong> {character.favoriteFood}
              </div>
              <div className="info-item">
                <strong>Favorite Place:</strong> {character.favoritePlace}
              </div>
            </div>

            {character.goal && (
              <div className="character-quest">
                <h3>Current Goal</h3>
                <p>{character.goal}</p>
              </div>
            )}

            <div className="character-friend">
              <h3>Best Friend</h3>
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
                placeholder="e.g., silly, brave, wacky"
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
                placeholder="e.g., pickle, star, bubble"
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
                placeholder="e.g., neon pink, rainbow, golden"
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
                placeholder="e.g., penguin, llama, dog"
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
                placeholder="e.g., pizza, donut, sushi"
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
                placeholder="e.g., giggly, excited, chill"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="object">An Object:</label>
              <input
                type="text"
                id="object"
                name="object"
                value={formData.object}
                onChange={handleChange}
                placeholder="e.g., rubber chicken, kazoo, pillow"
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
                placeholder="e.g., bouncy castle, arcade, park"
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
                placeholder="e.g., dance, jump, explore"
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
                placeholder="e.g., wood, plastic, fuzzy"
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

export default GenericGenerator
