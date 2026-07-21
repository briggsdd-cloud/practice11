// Closure to store user profile data without global variables
function createProfile() {
    var storedName = "";
    var storedEmail = "";
    var storedColor = "";

    return function(name, email, color) {
        storedName = name;
        storedEmail = email;
        storedColor = color;
        return { name: storedName, email: storedEmail, color: storedColor };
    };
}

// Create the profile closure
var saveProfile = createProfile();

// Function to update the profile card with validation
function updateProfile() {
    try {
        var name = document.getElementById("name-input").value;
        var email = document.getElementById("email-input").value;
        var color = document.getElementById("color-input").value;

        // Validation
        if (name === "" || email === "" || color === "") {
            throw "All fields are required.";
        }
        if (!email.includes("@") || !email.includes(".")) {
            throw "Please enter a valid email address.";
        }

        // Save using closure
        var profile = saveProfile(name, email, color);

        // Update the profile card
        document.getElementById("display-name").textContent = profile.name;
        document.getElementById("display-email").textContent = profile.email;
        document.getElementById("display-color").textContent = "Favorite Color: " + profile.color;
        document.getElementById("profile-card").style.backgroundColor = profile.color;
        document.getElementById("error-msg").textContent = "";

        // Save to JSON
        saveToJSON(profile);

    } catch (error) {
        document.getElementById("error-msg").textContent = error;
    }
}
// Array to store activity log items
var activityLog = [];

// Function to add a new activity
function addActivity() {
    var activityInput = document.getElementById("activity-input").value;

    if (activityInput === "") return;

    // Create a new activity object
    var newActivity = {
        date: new Date().toLocaleDateString(),
        action: activityInput
    };

    // Add to the array
    activityLog.push(newActivity);

    // Clear the input
    document.getElementById("activity-input").value = "";

    // Render the list
    renderActivities();
}

// Function to render activities using .map()
function renderActivities() {
    // Sort activities alphabetically by action using .sort()
    var sorted = activityLog.sort(function(a, b) {
        if (a.action < b.action) return -1;
        if (a.action > b.action) return 1;
        return 0;
    });

    // Use .map() to build the list items
    var items = sorted.map(function(item) {
        return "<li>" + item.date + " - " + item.action + "</li>";
    });

    document.getElementById("activity-list").innerHTML = "<ul>" + items.join("") + "</ul>";
}

// Convert profile to JSON and simulate saving
function saveToJSON(profile) {
    var jsonString = JSON.stringify(profile);
    var parsed = JSON.parse(jsonString);
    console.log("Saved Profile (JSON):", jsonString);
    console.log("Parsed back:", parsed);
}
// Fetch users from public API
async function loadUsers() {
  const loadingMsg = document.getElementById("loading-msg");
  const errorMsg = document.getElementById("api-error-msg");
  const display = document.getElementById("users-display");

  // Show loading message
  loadingMsg.textContent = "Loading data...";
  errorMsg.textContent = "";
  display.innerHTML = "";

  try {
    // Fetch users from API
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    // Hide loading message
    loadingMsg.textContent = "";

    // Check if no data
    if (users.length === 0) {
      display.textContent = "No results found.";
      return;
    }

    // Display each user as a card
    display.innerHTML = users.map(user => `
      <div style="background-color: #f5efe6; border-radius: 12px; padding: 16px; margin-bottom: 12px;">
        <strong style="color: #4A5240;">${user.name}</strong>
        <p style="color: #5C3D2E; margin: 4px 0;">Email: ${user.email}</p>
        <p style="color: #5C3D2E; margin: 4px 0;">City: ${user.address.city}</p>
      </div>
    `).join("");

  } catch (error) {
    // Handle errors
    loadingMsg.textContent = "";
    errorMsg.textContent = "Unable to load user data. Please try again.";
    console.error("Fetch error:", error);
  }
}

// Clear the users display
function clearUsers() {
  document.getElementById("users-display").innerHTML = "";
  document.getElementById("loading-msg").textContent = "";
  document.getElementById("api-error-msg").textContent = "";
}