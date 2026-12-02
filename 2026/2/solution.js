const fs = require("node:fs");

fs.readFile("./input.test.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Error reading file: ", err.message);
  }

  const robotPath = data;
  const totalNumberOfCommands = robotPath.length;
  let distanceTravelled = 0;

  const originalWaypoints = "roygbv";

  function calculateDistanceToNextWaypoint(currentWaypoint, nextWaypoint) {
    const splitString = originalWaypoints.split(currentWaypoint);
    const newOrder = currentWaypoint + splitString[1] + splitString[0]; // Puts all waypoints behind the current one next in the queue
    const distanceToTravel = newOrder.indexOf(nextWaypoint);

    console.log(
      currentWaypoint,
      " > ",
      nextWaypoint,
      " = ",
      distanceToTravel === 0 ? 6 : distanceToTravel,
    );
    return distanceToTravel === 0 ? 6 : distanceToTravel;
  }

  // ROBOT ALWAYS STARTS FROM R, NOT THE FIRST WAYPOINT OF INPUT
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
