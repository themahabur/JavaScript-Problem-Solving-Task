// const str = "programming";
// const vowelList = "aeiou";

const vowelsCount = (str) => {
  const vowelCount = str.split("").filter(char => vowelList.includes(char));
  return vowelCount.length;
};

// const result = vowelsCount(str);
// console.log(result);
