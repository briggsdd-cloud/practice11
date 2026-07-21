// Fetch user data from the API and display it on the page
async function getUser() {
  try {
    // Make the API request
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    
    // Parse the JSON response
    const user = await response.json();
    
    // Display the data on the page
    const display = document.getElementById("user-display");
    display.innerHTML = `
      <p><strong>Name:</strong> ${user.name}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>City:</strong> ${user.address.city}</p>
    `;
  } catch (error) {
    // Handle any errors
    console.error("Error fetching user:", error);
    document.getElementById("user-display").textContent = "Unable to load user data.";
  }
}

// Call the function
getUser();