// Higher-order functions are functions that operate on other functions—either by taking them as arguments or by returning them. Common examples in arrays are map, filter, and reduce.

const numbers = [1, 2, 3, 4];

// .map() takes a function as an argument to transform each item
const doubled = numbers.map(function (num) {
    return num * 2;
});

console.log(doubled); // Output: [2, 4, 6, 8]
