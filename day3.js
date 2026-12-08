// Week 5, Day 3: Destructuring and spread/rest drills

// Part 1
// 1
const rgb = [255, 128, 0];
const [red, green, blue] = rgb;
console.log("1.", red, green, blue);

// 2
const [gold, silver, bronze, ...others] = ["gold", "silver", "bronze", "4th", "5th"];
console.log("2.", gold, silver, bronze, others);

// 3
const movie = { title: "Inkotanyi", year: 2023, rating: { imdb: 8.1 } };
const { title, year: releaseYear, rating: { imdb }, director = "Unknown" } = movie;
console.log("3.", title, releaseYear, imdb, director);

// 4
const describePlace = ({ name, district, population = "unknown" }) =>
  `${name} is in ${district}. Population: ${population}.`;
console.log("4.", describePlace({ name: "Kimironko", district: "Gasabo" }));

// 5
const scores = { math: 80, english: 92, science: 75 };
for (const [subject, score] of Object.entries(scores)) {
  console.log(`5. ${subject}: ${score}`);
}

// 6
let first = "tea";
let second = "coffee";
[first, second] = [second, first];
console.log("6.", first, second);

// Part 2
// 7
const merged = [...new Set([...["mango", "banana"], ...["banana", "avocado"]])];
console.log("7.", merged);

// 8
const defaults = { theme: "light", lang: "en", pageSize: 10 };
const userPrefs = { theme: "dark" };
console.log("8.", { ...defaults, ...userPrefs });

// 9
const user = { username: "neema", email: "neema@example.com", password: "secret" };
const { password, ...safeUser } = user;
console.log("9.", safeUser);

// 10: each function returns a new array
const addTask = (tasks, task) => [...tasks, task];
const removeTask = (tasks, id) => tasks.filter((t) => t.id !== id);
const toggleTask = (tasks, id) => tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
const renameTask = (tasks, id, text) => tasks.map((t) => (t.id === id ? { ...t, text } : t));

const start = [{ id: 1, text: "Read notes", done: false }];
const added = addTask(start, { id: 2, text: "Do classwork", done: false });
console.log("10. add", added);
console.log("10. remove", removeTask(added, 1));
console.log("10. toggle", toggleTask(added, 1));
console.log("10. rename", renameTask(added, 2, "Submit classwork"));
console.log("10. original unchanged", start);

// 11
const average = (...nums) => (nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0);
console.log("11.", average(80, 92, 75).toFixed(2));
