const arr = [5, 1, 9, 3];

const findLargestNumber = (arr) => {
  return Math.max(...arr);
};

const result = findLargestNumber(arr);
console.log(result);
