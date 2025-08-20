const arr=[1, 2, 3, 4, 5, 6]

const findEvenNum=()=>{

    const evenNum= arr.filter(num => num % 2 === 0);
    return evenNum;
}


const result = findEvenNum();
console.log(result);