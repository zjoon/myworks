// 3. The this KeywordThe this keyword refers to the object that is currently executing the function. Its value changes dynamically depending on how the function is called.

const user = {
    name: "Ali",
    greet: function () {
        console.log(`Hello, my name is ${this.name}`);
    }
};

user.greet(); // Output: Hello, my name is Ali
