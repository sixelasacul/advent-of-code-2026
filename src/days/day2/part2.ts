const PATH = 'roygbv'

// lower is better
const WAYPOINTS = {
  'r': 0,
  'v': 1,
  'b': 2,
  'g': 3,
  'y': 4,
  'o': 5
}
type Waypoint = keyof typeof WAYPOINTS

function byWaypoint(a: Waypoint, b: Waypoint) {
  return WAYPOINTS[a] - WAYPOINTS[b]
}

export function runPart2(input: string) {
  let i = 0;
  let currentPath = PATH.concat(PATH)

  // quick test: custom sort the program, then count distances
  // second test: indexof of the current char in the path in the input
  // remove it from the input and count the index, continue until no
  // waypoint are left

  const program = (input.trim().split('') as Waypoint[]).toSorted(byWaypoint)


  for (const waypoint of program) {
    const index = currentPath.indexOf(waypoint, 1)
    i += index
    currentPath = currentPath.slice(index).concat(PATH)
  }

  return i
}
