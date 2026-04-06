// your code goes here
const form = document.getElementById("myForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  // Clear previous errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");

  // Get values
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const dob = document.getElementById("dob");
  const gender = document.querySelector('input[name="gender"]:checked');
  const country = document.getElementById("country");
  const terms = document.getElementById("terms");

  // Name
  if (name.value.trim() === "") {
    showError(name, "Name is required");
    isValid = false;
  }

  // Email
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.value.match(emailPattern)) {
    showError(email, "Invalid email");
    isValid = false;
  }

  // Phone
  const phonePattern = /^[0-9]{10}$/;
  if (!phone.value.match(phonePattern)) {
    showError(phone, "Phone must be 10 digits");
    isValid = false;
  }

  // Password
  const passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!password.value.match(passPattern)) {
    showError(password, "Weak password");
    isValid = false;
  }

  // Confirm Password
  if (password.value !== confirmPassword.value) {
    showError(confirmPassword, "Passwords do not match");
    isValid = false;
  }

  // DOB
  if (dob.value === "") {
    showError(dob, "DOB required");
    isValid = false;
  }

  // Gender
  if (!gender) {
    showError(document.querySelector(".inline"), "Select gender");
    isValid = false;
  }

  // Country
  if (country.value === "") {
    showError(country, "Select country");
    isValid = false;
  }

  // Terms
  if (!terms.checked) {
    showError(terms, "Accept terms");
    isValid = false;
  }

  // ✅ Success with alert
  if (isValid) {
    alert("Form submitted successfully!");
    successMsg.textContent = ""; // optional: clear any message
    form.reset();
  }
});

// Show error
function showError(input, message) {
  const formGroup = input.closest(".form-group");
  const error = formGroup.querySelector(".error");
  error.textContent = message;
}
