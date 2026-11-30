
console.log("Hello, horoscope!");

// Stores the data used to generate horoscope messages.
const horoscopeData = {
  zodiacSigns: [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
  ],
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

// Selects and returns a random item from the array.
function getRandomItem(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

const randomPrediction = getRandomItem(horoscopeData.predictions);
const randomAdvice = getRandomItem(horoscopeData.advice);
const randomLuckyColor = getRandomItem(horoscopeData.luckyColors);

// Ask the user for their zodiac sign.
const userSign = prompt("What is your sign?");
const normalizedSign = userSign.toLowerCase();

// Check the user's answer.
const isValidSign = horoscopeData.zodiacSigns.map(sign => sign.toLowerCase()).includes(normalizedSign);

if (isValidSign) {
console.log(`
Your zodiac sign is ${userSign}.
Today's prediction: ${randomPrediction}
Advice: ${randomAdvice}
Lucky color: ${randomLuckyColor}
`);
} else {
  console.log("Invalid zodiac sign.");
};



