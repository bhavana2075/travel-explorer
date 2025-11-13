const quotes = [
  "Travel makes one modest. You see what a tiny place you occupy.",
  "Adventure awaits — go find it!",
  "Jobs fill your pockets, but adventures fill your soul.",
  "Don’t listen to what they say. Go see."
];

const quoteBtn = document.getElementById("quoteBtn");
const quote = document.getElementById("quote");
const themeBtn = document.getElementById("themeBtn");

quoteBtn.addEventListener("click", () => {
  const random = Math.floor(Math.random() * quotes.length);
  quote.textContent = quotes[random];
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  themeBtn.textContent = 
    document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});
