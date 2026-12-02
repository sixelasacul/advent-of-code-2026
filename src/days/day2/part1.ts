const PATH = 'roygbv'

export function runPart1(input: string) {
  let i = 0;
  // doing it twice in case the first waypoint is a R, which should point to the
  // second halh
  let currentPath = PATH.concat(PATH)
  for (const waypoint of input.trim()) {
    const index = currentPath.indexOf(waypoint, 1)
    i += index
    currentPath = currentPath.slice(index).concat(PATH)
  }

  return i
}
