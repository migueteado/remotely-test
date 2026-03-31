function PairSearching(num: number) {
  // Helper to convert number into array of digits
  const digits = (n: number) => String(n).split("").map(Number);

  // Helper to check if there are adjacent duplicates
  const hasAdjacentDup = (arr: number[]) => {
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) return true;
    }
    return false;
  };

  // Get initial digits
  const initialDigits = digits(num);

  // Check if number already has adjacent duplicates
  if (hasAdjacentDup(initialDigits)) {
    return 0;
  }

  // This is a BFS approach where we are considering the problem as a binary tree
  // and we are checking each level at a time
  // each level let us verify each single posibility of each of the digits of the number
  // that we are verifying
  // The number of levels is the amount of steps that we need
  // to get a duplicate
  let queue = [
    { currentNum: num, lastDigit: initialDigits[initialDigits.length - 1] },
  ];
  let steps = 0;

  while (queue.length > 0) {
    steps++;
    const nextQueue = [];

    for (const { currentNum, lastDigit } of queue) {
      const currDigits = digits(currentNum);
      // filter out 0, it just adds complexity
      const uniqueDigits = [...new Set(currDigits)].filter((d) => d !== 0);

      for (const d of uniqueDigits) {
        const newNum = currentNum * d;
        const newDigits = digits(newNum);

        const combined = [lastDigit, ...newDigits];
        if (hasAdjacentDup(combined)) return steps;

        nextQueue.push({
          currentNum: newNum,
          lastDigit: newDigits[newDigits.length - 1],
        });
      }
    }

    queue = nextQueue;
    if (steps > 20) return -1; // safety bail for invalid inputs
  }

  // function specifies that the input
  // will always be a positive integer greater than 1
  // so it should always return a solution.
  // This is a fallback that should never be reached for a valid input
  return -1;
}

// keep this function call here
// @ts-ignore
console.log(PairSearching(readline()));
