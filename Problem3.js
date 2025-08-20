// const str = "madam";


const isPalindrome = (str) => {
  const reversed = str.split("").reverse().join("").toLowerCase();
  return str.toLowerCase() === reversed;
};

// const result = isPalindrome(str);
// console.log(result);
