const MAX_HIGHEST = 3;

// This method uses recursive functions and is O(n) with n being the input size
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function findHighest(
  input: string[],
  ids: Map<number, number>,
  highest: number[],
): number[] {
  if (input.length === 0) {
    return highest;
  }

  const id = Number(input.shift()!);
  const total = (ids.get(id) ?? 0) + 1;
  ids.set(id, total);

  if (highest.includes(id)) {
    return findHighest(input, ids, highest);
  }

  for (let i = 0; i < MAX_HIGHEST; i++) {
    const high = highest[i];

    if (!high) {
      return findHighest(input, ids, highest.concat(id));
    }

    const highTotal = ids.get(high) ?? 0;
    if (total > highTotal) {
      return findHighest(input, ids, highest.toSpliced(i, 1, id));
    }
  }

  return findHighest(input, ids, highest);
}

// simpler method, but that's way faster, im dumb or what, unemployment fcked my brain
function findHighest2(
  ids: string[],
  occurencesById: Map<number, number>,
): number[] {
  for (const id of ids) {
    const parsedId = Number(id);
    occurencesById.set(parsedId, (occurencesById.get(parsedId) ?? 0) + 1);
  }

  const highest: number[] = [];
  for (const [id, occurences] of occurencesById) {
    if (highest.length < MAX_HIGHEST && !highest.includes(id)) {
      highest.push(id);
      continue;
    }

    for (let i = 0; i < MAX_HIGHEST; i++) {
      const high = highest[i]!;
      const highOccurences = occurencesById.get(high)!;

      if (occurences > highOccurences) {
        highest.splice(i, 1, id);
        break;
      }
    }
  }

  return highest;
}

export function runPart1(input: string) {
  const ids = input.trim().split("\n");
  const map = new Map<number, number>();

  // const highest = findHighest(ids, map, []);
  const highest = findHighest2(ids, map);

  return highest.reduce((acc, curr) => acc * curr, 1);
}
