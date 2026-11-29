const regForm = document.getElementById("regForm");

// Regular Expression patterns
const patterns = {
  fullName: /^[A-Za-z\s]{3,40}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phone: /^(\+91[\-\s]?)?[6-9]\d{9}$/,
  password: /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/
};

regForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;

  // Clear previous messages
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("phoneError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("formSuccess").textContent = "";

  let isValid = true;

  if (!patterns.fullName.test(fullName)) {
    document.getElementById("nameError").textContent =
      "Enter a valid name (3-40 letters and spaces only).";
    isValid = false;
  }

  if (!patterns.email.test(email)) {
    document.getElementById("emailError").textContent =
      "Enter a valid email address (e.g., name@domain.com).";
    isValid = false;
  }

  if (!patterns.phone.test(phone)) {
    document.getElementById("phoneError").textContent =
      "Enter a valid 10-digit Indian mobile number starting with 6-9.";
    isValid = false;
  }

  if (!patterns.password.test(password)) {
    document.getElementById("passwordError").textContent =
      "Password must be at least 8 characters with 1 uppercase letter and 1 number.";
    isValid = false;
  }

  if (isValid) {
    document.getElementById("formSuccess").textContent =
      `Registration validated successfully for ${fullName}!`;
    regForm.reset();
  }
});