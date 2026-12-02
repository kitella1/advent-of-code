const fs = require("node:fs");

fs.readFile("./input.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Error reading file: ", err.message);
  }

  const startingWaypoint = "r";
  const sortOrder = ["r", "v", "b", "g", "y", "o"];
  let sortingOrderMap = {};
  for (let i = 0; i < sortOrder.length; i++) {
    sortingOrderMap[sortOrder[i]] = i;
  }
  const sortedData = data
    .split("")
    .sort((a, b) => {
      return sortingOrderMap[a] - sortingOrderMap[b];
    })
    .join()
    .replaceAll(",", "");
  const robotPath = startingWaypoint + sortedData;
  const totalNumberOfCommands = robotPath.length;
  let distanceTravelled = 0;

  const originalWaypoints = "roygbv";

  function calculateDistanceToNextWaypoint(currentWaypoint, nextWaypoint) {
    const splitString = originalWaypoints.split(currentWaypoint);
    const newOrder = currentWaypoint + splitString[1] + splitString[0]; // Puts all waypoints behind the current one next in the queue
    const distanceToTravel = newOrder.indexOf(nextWaypoint);
    return distanceToTravel === 0 ? 6 : distanceToTravel;
  }

  for (let i = 0; i < totalNumberOfCommands - 1; i++) {
    const currentWaypoint = robotPath.charAt(i);
    const nextWaypoint = robotPath.charAt(i + 1);
    const distance = calculateDistanceToNextWaypoint(
      currentWaypoint,
      nextWaypoint,
    );
    distanceTravelled += distance;
  }
  console.log("TOTAL DISTANCE: ", distanceTravelled);
});
