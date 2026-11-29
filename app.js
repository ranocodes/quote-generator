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
  {
    text: "Don't watch clock; do what it does. keep going.",
    author: "Sam Levenson",
  },
  {
    text: "Everything you've ever eanted is on the other fear.",
    author: "George Addair",
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan",
  },
  {
    text: "Opportunities don't happen, you create them.",
    author: "Chris Grosser",
  },
  {
    text: "Quality is not an act, it is a habit.",
    author: "Aristotle",
  },
  {
    text: "Hardships often prepare ordinary people for an extraordinary.",
    author: "C.S. Lewis",
  },
  {
    text: "fall seven time and standup eight.",
    author: "Japanese Proverb",
  },
  {
    text: "Act as if ehat you do makes a difference.It does.",
    author: "William James",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote-text").innerText =
    `"${quotes[randomIndex].text}"`;
  document.getElementById("quote-author").innerText =
    `- ${quotes[randomIndex].author}`;
}
