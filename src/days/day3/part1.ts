export function runPart1(input: string) {
  // i guess we can look for the first tree, and the next one on the same line
  // then based on  the distance between these trees, we can look at the exact
  // coordinates for the square
  // could use a regex to retrieve all the tree indices
  // simple impl: array of string of each row, iterate through them, use indexof

  let squares = 0
  const rows = input.trim().split('\n')
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]!

    let j = 0
    while (j < row.length && j > -1) {
      const firstTree = row.indexOf('#', j)
      if (firstTree === -1) break;

      let k = firstTree + 1
      while (k < row.length && k > -1) {
        const secondTree = row.indexOf('#', k)
        if (secondTree === -1) break

        const space = secondTree - firstTree
        if (i + space >= rows.length) break;

        const oppositeRow = rows[i + space]!

        if (oppositeRow[firstTree] === '#' && oppositeRow[secondTree] === '#') {
          squares++
        }

        k = secondTree + 1
      }

      j = firstTree + 1

    }
  }

  return squares
}
