const quotes = [
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
  },
  {
    text: "Belive you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to countinue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The best time to plant a three was 20 years ago. The second best time is now",
    author: "Chinese Proverb",
  },
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote-text").innerText =
    `"${quotes[randomIndex].text}"`;
  document.getElementById("quote-author").innerText =
    `- ${quotes[randomIndex].author}`;
}
