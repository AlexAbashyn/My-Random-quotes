const quotes = [
  "Your time is limited, so don't waste it living someone else's life — Steve Jobs",
  "I think, therefore I am — René Descartes",
  "It does not matter how slowly you go as long as you do not stop — Confucius",
];

const quoteElement = document.getElementById("quote");
const generateBtn = document.getElementById("generate-btn");

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteElement.textContent = randomQuote;
}

generateBtn.addEventListener("click", generateRandomQuote);
