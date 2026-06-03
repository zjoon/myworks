// 5. Asynchronous JavaScript & The Event LoopJavaScript runs on a single thread. To prevent the whole application from freezing while waiting for a task (like a timer or a file load), JavaScript uses an "Event Loop" to push these tasks aside and run them only when the main task stack is empty.

console.log("First");

// setTimeout is an asynchronous operation, pushed to the event loop
setTimeout(function () {
    console.log("Second");
}, 1000);

console.log("Third");

// Output Order: "First", "Third", "Second"
