const MAX_LOWEST = 3;

// This method uses two loops (and a small nested loop), so it's O(n+m),
// with n being the input size and m the number of unique input
// As a near O(n) solution, I was planning on taking the same algorithm as part 1,
// with a recursive function doing pretty much the same thing but comparing to
// collect least common IDs. The twist is that there would be an additional map
// that references all the IDs for a specific occurence. This way, when an ID is
// encountered, we can both now that it should be removed from the lowest array,
// and also find another entry to put it in there

// yo wtf it runs faster that part 1 what am i doing
export function runPart2(input: string) {
  const ids = input.trim().split("\n");
  const occurencesById = new Map<number, number>();

  for (const id of ids) {
    const parsedId = Number(id);
    occurencesById.set(parsedId, (occurencesById.get(parsedId) ?? 0) + 1);
  }

  const lowest: number[] = [];
  for (const [id, occurences] of occurencesById) {
    if (lowest.length < MAX_LOWEST && !lowest.includes(id)) {
      lowest.push(id);
      continue;
    }

    // ah ok so the issue is that when I encounter an ID that should enter the
    // lowest array, it will replace the first low entry that has less occurences,
    // not the highest one. probably the issue I had with the previous impl.
    // either I have to sort the lowest array every time
    // or keep it that way, but when I switch a lowest, the replaced one should
    // be check against the
    // quick easy fix: sort the lowest array every time we need it
    lowest.sort(
      (a, b) => (occurencesById.get(b) ?? 0) - (occurencesById.get(a) ?? 0),
    );
    // other way to go: find the highest occurence and swap this one directly
    for (let i = 0; i < MAX_LOWEST; i++) {
      const low = lowest[i]!;
      const lowOccurences = occurencesById.get(low)!;

      if (occurences < lowOccurences) {
        lowest.splice(i, 1, id);
        break;
      }
    }
  }

  return lowest.reduce((acc, curr) => acc * curr, 1);
}
