// here I grabbed the elements by their id
const loadBtn = document.getElementById("loadBtn")
const loadingMessage = document.getElementById("loadingMessage")
const errorMessage = document.getElementById("errorMessage")
const resultsContainer = document.getElementById("resultsContainer")

//Once fetch has finished it will be an array of user objects, this helper funtion loops through the array and builds texts for my results container

function displayUsers(users) {
    resultsContainer.innerHTML = "";
    for (let i =0; i < users.length; i++) {
        const user = users[i];
        const userCard = document.createElement("p");
        userCard.textContent = 
        user.name + " (" + user.email + ") - " + user.company.name;
        resultsContainer.appendChild(userCard);
    }

    }
// Here is where the function that manaages the loading states, network request, JSON parsing, and error handling will go
async function fetchUsers() {
    const url = ("https://jsonplaceholder.typicode.com/users");
    loadingMessage.textContent = "Loading users...";
    errorMessage.textContent = "";
    resultsContainer.textContent = "";
    loadBtn.disabled = true;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Server responded with status " + response.status);
        }
       const data = await response.json();
       displayUsers(data);
} catch (error) {
    errorMessage.textContent = 
    "Could not load data. Please try again";
} finally {
    loadingMessage.textContent = ""; 
    loadBtn.disabled = false;
}
}
// Here we listen for a click so that clicking load Data calls fetchUsers
loadBtn.addEventListener("click", fetchUsers);

