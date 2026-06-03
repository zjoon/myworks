function createCounter() {
    let count = 0; // Outer variable

    return function () {
        count++; // Inner function accesses and updates the outer variable
        return count;
    };
}

const myCounter = createCounter();
console.log(myCounter()); // Output: 1
console.log(myCounter()); // Output: 2

// 1. ClosuresA closure gives an inner function access to an outer function’s variables, even after the outer function has finished running. It effectively "remembers" the environment in which it was created.