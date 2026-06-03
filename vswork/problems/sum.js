console.log("Sum all the numbers in arrary until it encounters a negative number.");

function Sum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) {
            break;
        }

        sum += arr[i];
    }

    return sum;


}

console.log(Sum([1, 2, 3, -1, 4, 5]));