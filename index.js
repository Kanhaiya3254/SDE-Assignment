/**
 * Merge discontinuous or overlapping time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Maximum allowed gap (in ms) to still merge
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Defensive check
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Step 1: Sort ranges by their start time
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  const merged = [];
  let currentRange = [...sorted[0]]; // clone to avoid mutating original

  // Step 2: Iterate through all ranges
  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    const [currStart, currEnd] = currentRange;

    // If overlapping or within threshold gap → merge
    if (nextStart <= currEnd + threshold) {
      currentRange[1] = Math.max(currEnd, nextEnd);
    } else {
      // Otherwise, push current and move to next
      merged.push(currentRange);
      currentRange = [nextStart, nextEnd];
    }
  }

  // Step 3: Push the final range
  merged.push(currentRange);

  return merged;
};

// Export for NodeJS module usage
module.exports = { mergeTimeRanges };
