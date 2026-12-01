const fs = require('fs');
const path = require('path');

// 1. Read and split the file
const text = fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8');
const numbers = text.trim().split(/\r?\n/);

// 2. Count occurrences of each number
const counts = {};
for (const num of numbers) {
  counts[num] = (counts[num] || 0) + 1;
}

const entries = Object.entries(counts);

// PART 1: 3 Most Common
const top3 = [...entries]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3);

const top3Product = top3
  .map(([num]) => Number(num))
  .reduce((acc, curr) => acc * curr, 1);

console.log('Top 3 most common:', top3);
console.log('Top 3 multiplied:', top3Product);

// PART 2: 3 Least Common
const bottom3 = [...entries]
  .sort((a, b) => a[1] - b[1]) 
  .slice(0, 3);

const bottom3Product = bottom3
  .map(([num]) => Number(num))
  .reduce((acc, curr) => acc * curr, 1);

console.log('\nBottom 3 least common:', bottom3);
console.log('Bottom 3 multiplied:', bottom3Product);