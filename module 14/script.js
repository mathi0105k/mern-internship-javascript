const loadBtn = document.getElementById("loadBtn");
const statusText = document.getElementById("status");
const userList = document.getElementById("userList");

// 1. Fetch users (GET) and render them on the page
async function fetchUsers() {
  statusText.textContent = "Loading users from API...";
  userList.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const users = await response.json();
    statusText.textContent = `Loaded ${users.length} users successfully.`;

    users.forEach((user) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <strong>${user.name}</strong> (@${user.username})<br>
        <span>Email: ${user.email} | City: ${user.address.city}</span>
      `;
      userList.appendChild(card);
    });
  } catch (error) {
    statusText.textContent = `Failed to load users: ${error.message}`;
  }
}

// 2. Send a POST request with JSON payload
async function createInternshipPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({
        title: "MERN Stack Internship Progress",
        body: "Completed Module 14 Fetch API tasks by Mathivana M A (Sri Sairam Engineering College, Chennai).",
        userId: 1
      })
    });

    const data = await response.json();
    console.log("POST Response Created:", data);
  } catch (error) {
    console.error("POST Error:", error);
  }
}

loadBtn.addEventListener("click", async () => {
  await fetchUsers();
  await createInternshipPost();
});