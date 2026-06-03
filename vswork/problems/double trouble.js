
function doubleTrouble(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (i > 0 && arr[i] === arr[i - 1]) {
            newArr.push(arr[i]);
        }
        else {
            newArr.push(arr[i] * 2);
        }
    }
    return newArr;
}

console.log(doubleTrouble([1, 2, 2, 3]));        // [2, 4, 2, 6]
console.log(doubleTrouble([4, 2, 1, 1, 9, 9, 9])); // [8, 4, 2, 1, 18, 9, 9]
console.log(doubleTrouble([1, 2, 3]));       // [2, 4, 6]