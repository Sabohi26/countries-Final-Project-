// Store the names of 40 countries
const countries = [
  "United States", "Canada", "Mexico", "Brazil", "Argentina",
  "United Kingdom", "France", "Germany", "Italy", "Spain",
  "Portugal", "Netherlands", "Belgium", "Switzerland", "Sweden",
  "Norway", "Finland", "Denmark", "Poland", "Russia",
  "Ukraine", "Turkey", "Egypt", "Nigeria", "South Africa",
  "Kenya", "Morocco", "Saudi Arabia", "United Arab Emirates", "India",
  "Pakistan", "Bangladesh", "China", "Japan", "South Korea",
  "Indonesia", "Thailand", "Vietnam", "Australia", "New Zealand"
];

// 1. for loop
console.log("--- for loop ---");
for (let i = 0; i < countries.length; i++) {
  console.log(`${i + 1}. ${countries[i]}`);
}

// 2. while loop
console.log("--- while loop ---");
let j = 0;
while (j < countries.length) {
  console.log(`${j + 1}. ${countries[j]}`);
  j++;
}

// 3. forEach loop
console.log("--- forEach loop ---");
countries.forEach((country, index) => {
  console.log(`${index + 1}. ${country}`);
});
