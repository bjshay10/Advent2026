import { readFileSync } from 'node:fs';

function getTop3Counts(filename) {
  const numbers = readFileSync(filename, 'utf8')
    .trim()               // Strip trailing newlines so you don't get an empty string -> 0
    .split(/\r?\n/)       // Handle both Windows (\r\n) and Unix (\n) line endings
    .map(Number);

  return [...numbers.reduce((acc, n) => acc.set(n, (acc.get(n) || 0) + 1), new Map())]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([num, count]) => ({ num, count }));
}

function solve(filename) {
  const numbers = readFileSync(filename, 'utf8')
    .trim()
    .split(/\r?\n/)
    .map(Number);

  return [...numbers.reduce((acc, n) => acc.set(n, (acc.get(n) || 0) + 1), new Map())]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((product, [num]) => product * num, 1);
}

console.log('Example:', getTop3Counts('input_eample.txt'));
console.log('Actual:', getTop3Counts('input.txt'));

console.log('Example Solve:', solve('input_eample.txt'));
console.log('Actual Solve:', solve('input.txt'));