const noteInput = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const clearNoteBtn = document.getElementById("clearNoteBtn");
const savedNoteDisplay = document.getElementById("savedNoteDisplay");
const visitCountDisplay = document.getElementById("visitCountDisplay");

const STORAGE_KEY = "mathi_internship_note";

// 1. Load and display saved note from localStorage on page load
function renderSavedNote() {
  const saved = localStorage.getItem(STORAGE_KEY);
  savedNoteDisplay.textContent = saved
    ? `Saved Note: "${saved}"`
    : "No saved note yet.";
}

saveNoteBtn.addEventListener("click", () => {
  const value = noteInput.value.trim();
  if (!value) return;
  localStorage.setItem(STORAGE_KEY, value);
  noteInput.value = "";
  renderSavedNote();
});

clearNoteBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderSavedNote();
});

renderSavedNote();

// 2. Track tab visits using sessionStorage
let visits = Number(sessionStorage.getItem("tab_visits") || 0) + 1;
sessionStorage.setItem("tab_visits", visits);
visitCountDisplay.textContent = `You have viewed/reloaded this tab ${visits} time(s) during this browser session.`;

// 3. Store and parse a JSON object in localStorage
const internProfile = {
  name: "Mathivana M A",
  college: "Sri Sairam Engineering College, Chennai",
  github: "mathi0105k",
  stipendCurrency: "₹"
};
localStorage.setItem("intern_profile", JSON.stringify(internProfile));
const parsedProfile = JSON.parse(localStorage.getItem("intern_profile"));
console.log("Parsed Profile from localStorage:", parsedProfile);