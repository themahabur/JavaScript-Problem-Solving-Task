const num=5

const factorial = (num) => {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact = fact * i;
    }
    return fact;
};

const result = factorial(num);
console.log(result);