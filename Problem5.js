const arr = [1, 2, 2, 3, 4, 4];

const findUniqueNumbers = (arr) => {
  const uniqueNumbers = new Set(arr);
  return [...uniqueNumbers];
};

const result = findUniqueNumbers(arr);
console.log(result);
