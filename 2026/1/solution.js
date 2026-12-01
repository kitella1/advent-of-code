const fs = require("node:fs");

try {
  var originalValues = fs
    .readFileSync("./input.txt", "utf-8")
    .split("\n")
    .map((value) => Number.parseInt(value.trim()));

  const uniqueValues = new Set(originalValues);
  const counter = [];
  uniqueValues.forEach((value) => {
    const numOfInstances = originalValues.filter((num) => num === value).length;
    counter.push({ value, numOfInstances });
  });
  // Swap sorting here to get 3 largest numbers
  counter.sort((a, b) => {
    if (a.numOfInstances < b.numOfInstances) {
      return -1;
    }
    if (a.numOfInstances > b.numOfInstances) {
      return 1;
    }
    return 0;
  });
  const numbers = [];
  for (let i = 0; numbers.length < 3; i++) {
    const num = counter[i].value;
    if (!isNaN(num)) {
      numbers.push(num);
    }
  }
  const finalResult = numbers[0] * numbers[1] * numbers[2];
  console.log("FINAL RESULT: ", finalResult);
} catch (err) {
  console.log("Error reading file: ", err.message);
}
