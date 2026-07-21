// Step 1: Basic Node.js script
console.log("Hello from Node.js!");

// Step 2: setTimeout - delayed execution
console.log("Before timeout");

setTimeout(() => {
    console.log("This prints after 2 seconds");
}, 2000);

console.log("After timeout");

// Step 3: Simulate a data fetch with Promises
function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("User data loaded.");
        }, 1500);
    });
}

fetchData().then(data => console.log(data));

// Step 4: Refactor to use async/await
async function getData() {
    let result = await fetchData();
    console.log(result);
}

getData();