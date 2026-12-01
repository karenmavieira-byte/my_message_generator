
console.log("Hello, horoscope!");

const zodiacDropdown = document.getElementById("sign-select");
const horoscopeButton = document.getElementById("generate-btn");
const horoscopeResult = document.getElementById("horoscope-result");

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


horoscopeButton.addEventListener("click", function () {
  const userSign = zodiacDropdown.value.toLowerCase();
  const isValidSign = horoscopeData.zodiacSigns.map(sign => sign.toLowerCase()).includes(userSign);

// Check if the user selected a zodiac sign.
  if (userSign === ""){
    alert("Please select a zodiac sign.");
    return;
  }
  if (!isValidSign){
    alert("Please select a zodiac sign.");
    return;
  }

  const randomPrediction = getRandomItem(horoscopeData.predictions);
  const randomAdvice = getRandomItem(horoscopeData.advice);
  const randomLuckyColor = getRandomItem(horoscopeData.luckyColors);

  horoscopeResult.innerHTML = `
  <h2>${userSign.charAt(0).toUpperCase() + userSign.slice(1)} Horoscope</h2>
  <p>Your prediction: ${randomPrediction}</p>
  <p>Advice: ${randomAdvice}</p>
  <p>Lucky Color: ${randomLuckyColor}</p>`;

});


