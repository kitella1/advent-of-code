const fs = require("node:fs");

fs.readFile("./input.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Error reading file: ", err.message);
  }

  const startingWaypoint = "r";
  // Sorting the characters in this order guarantees that the next letter in the sequence is the furthest away from each waypoint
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
  // Always add the starting waypoint to the beginning
  const robotPath = startingWaypoint + sortedData;
  const totalNumberOfCommands = robotPath.length;
  let distanceTravelled = 0;

  function calculateDistanceToNextWaypoint(currentWaypoint, nextWaypoint) {
    const WAYPOINTS_ORDER = "roygbv";
    // Split string into two at position of current waypoint
    const splitString = WAYPOINTS_ORDER.split(currentWaypoint);
    // Move all waypoints behind the current one to the end of the string
    const newOrder = currentWaypoint + splitString[1] + splitString[0];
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
