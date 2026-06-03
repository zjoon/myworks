// 2. Promises & async/awaitPromises handle asynchronous operations (like fetching data from a server) without blocking your main code. An async / await syntax makes asynchronous code look and act like synchronous code.


// A simple Promise that simulates fetching data
const fetchData = new Promise((resolve) => {
    setTimeout(() => resolve("Data received!"), 1000);
});

async function getData() {
    console.log("Fetching...");
    const result = await fetchData; // Pauses until promise resolves
    console.log(result);
}

getData();
