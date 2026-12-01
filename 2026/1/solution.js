const fs = require("node:fs");

// PART 1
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
  counter.sort((a, b) => {
    if (a.numOfInstances > b.numOfInstances) {
      return -1;
    }
    if (a.numOfInstances < b.numOfInstances) {
      return 1;
    }
    return 0;
  });
  const finalResult = counter[0].value * counter[1].value * counter[2].value;
  console.log("FINAL RESULT: ", finalResult);
} catch (err) {
  console.log("Error reading file: ", err.message);
}
