console.log("Hello, horoscope!");

// Stores the data used to generate horoscope messages.
const horoscopeData = {
  zodiacSigns: ["Aries", "Taurus", "Gemini"],
  predictions: [
    "A new opportunity may appear in your career.",
    "An unexpected conversation could bring clarity.",
    "Today may be a good day to start something new."
  ],
  advice: [
    "Trust your intuition and take the first step.",
    "Be patient and give yourself time.",
    "Stay open to unexpected possibilities."
  ],
  luckyColors: ["Gold", "Lavender", "Emerald"]
};

// Selects and returns a random item from the array
function getRandomItem(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

const randomSign = getRandomItem(horoscopeData.zodiacSigns);
const randomPrediction = getRandomItem(horoscopeData.predictions);
const randomAdvice = getRandomItem(horoscopeData.advice);
const randomLuckyColor = getRandomItem(horoscopeData.luckyColors);

console.log(`Your zodiac sign is ${randomSign}, and your predictions today are ${randomPrediction}, and here console.log(`
Your zodiac sign is ${randomSign}.
Today's prediction: ${randomPrediction}
Advice: ${randomAdvice}
Lucky color: ${randomLuckyColor}
`);