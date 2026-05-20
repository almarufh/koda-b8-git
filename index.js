const { multiply, divide, sum, modulo, substract, sumPercent } = require("./src/utils/calc.js");

const { multiply, divide } = require("./src/utils/calc.js");
const { reverseArray } = require("./src/utils/reverseArray.js");

const resultMultiply = multiply(10,5);
const resultDivide = divide(10,2);
const resultSum = sum(10,20);
const resultSubstract = substract(10,5);
const resultsumPercent = sumPercent(20000,5);


console.log(resultMultiply);
console.log(resultDivide);

console.log(resultSum);
console.log(resultSubstract);

console.log(sum(5,6));

console.log(modulo(6,9));
console.log(resultsumPercent);

console.log(reverseArray([1,2,3,4,5]))
