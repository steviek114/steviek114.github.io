// This section uses the getElementById to store the form and the success message tag in variables, so we can control them later
const form = document.getElementById("regForm");
const successMessage = document.getElementById("successMessage");

// Here instead of creating 7 seperate inout variables, we group them all together
const fields = {
  firstName: document.getElementById("firstName"),
  lastName: document.getElementById("lastName"),
  phone: document.getElementById("phone"),
  email: document.getElementById("email"),
  address: document.getElementById("address"),
  password: document.getElementById("password"),
  confirmPassword: document.getElementById("confirmPassword")
};

// Here we group all 7 error span elements, which makes it easeier to match an input with its error message.
const errors = {
  firstName: document.getElementById("firstNameError"),
  lastName: document.getElementById("lastNameError"),
  phone: document.getElementById("phoneError"),
  email: document.getElementById("emailError"),
  address: document.getElementById("addressError"),
  password: document.getElementById("passwordError"),
  confirmPassword: document.getElementById("confirmPasswordError")
};

// Array of field names so we can loop through them easily
const fieldNames = [
  "firstName",
  "lastName",
  "phone",
  "email",
  "address",
  "password",
  "confirmPassword"
];

// This is a helper function used to show or clear an inline error message
function setError(fieldName, message) {
  errors[fieldName].textContent = message;
}

// Here we are validating the required text fields (firstName, lastName, address)
function checkRequired(fieldName, label) {
  const value = fields[fieldName].value.trim();

  if (value === "") {
    setError(fieldName, "Error: " + label + " is required.");
    return false;
  }

  setError(fieldName, "");
  return true;
}

// Here this helper function checks that the phone number is valid by using a while loop, Checking it has at least ten digits
function checkPhone() {
  const value = fields.phone.value.trim();

  if (value === "") {
    setError("phone", "Error: Phone number is required.");
    return false;
  }

  let digitCount = 0;
  let i = 0;

  
  while (i < value.length) {
    const ch = value[i];
    if (ch >= "0" && ch <= "9") {
      digitCount = digitCount + 1;
    }
    i = i + 1;
  }

  if (digitCount !== 10) {
    setError("phone", "Error: Phone number must contain 10 digits.");
    return false;
  }

  setError("phone", "");
  return true;
}

// This function validates the Email format using basic string checks
function checkEmail() {
  const value = fields.email.value.trim();

  if (value === "") {
    setError("email", "Error: Email is required.");
    return false;
  }

  const atIndex = value.indexOf("@");
  const dotAfterAt = value.indexOf(".", atIndex);

  
  if (value.includes(" ") || atIndex < 1 || dotAfterAt <= atIndex + 1 || dotAfterAt === value.length - 1) {
    setError("email", "Error: Enter a valid email (example@domain.com).");
    return false;
  }

  setError("email", "");
  return true;
}

// Another helper function that checks password length and complexity using a FOR loop
function checkPassword() {
  const value = fields.password.value;

  if (value.trim() === "") {
    setError("password", "Error: Password is required.");
    return false;
  }

  if (value.length < 8) {
    setError("password", "Error: Password must be at least 8 characters.");
    return false;
  }

  let hasUpper = false;
  let hasLower = false;
  let hasNumber = false;
  let hasSpecial = false;
  const specials = "!@#$%^&*()_+-=[]{}|;':\",./<>?";

  // Here we check each character one by one
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];

    if (ch >= "A" && ch <= "Z") {
      hasUpper = true;
    } else if (ch >= "a" && ch <= "z") {
      hasLower = true;
    } else if (ch >= "0" && ch <= "9") {
      hasNumber = true;
    } else if (specials.includes(ch)) {
      hasSpecial = true;
    }
  }

  if (!hasUpper || !hasLower || !hasNumber || !hasSpecial) {
    setError("password", "Error: Needs 1 uppercase, 1 lowercase, 1 number, and 1 special character.");
    return false;
  }

  setError("password", "");
  return true;
}

// This function makes sure passwords match
function checkConfirmPassword() {
  const passwordValue = fields.password.value;
  const confirmValue = fields.confirmPassword.value;

  if (confirmValue.trim() === "") {
    setError("confirmPassword", "Error: Please confirm your password.");
    return false;
  }

  if (confirmValue !== passwordValue) {
    setError("confirmPassword", "Error: Passwords do not match.");
    return false;
  }

  setError("confirmPassword", "");
  return true;
}

// Helper function to validate a single field by name
function validateField(name) {
  if (name === "firstName") {
    return checkRequired("firstName", "First name");
  } else if (name === "lastName") {
    return checkRequired("lastName", "Last name");
  } else if (name === "phone") {
    return checkPhone();
  } else if (name === "email") {
    return checkEmail();
  } else if (name === "address") {
    return checkRequired("address", "Address");
  } else if (name === "password") {
    return checkPassword();
  } else if (name === "confirmPassword") {
    return checkConfirmPassword();
  }
  return false;
}

// Here we attach 'blur' and 'input' events to all fields using a FOR loop
for (let i = 0; i < fieldNames.length; i++) {
  const name = fieldNames[i];

  fields[name].addEventListener("blur", function () {
    validateField(name);
  });

  fields[name].addEventListener("input", function () {
    // This part checks for clear/update error live if an error is currently showing
    if (errors[name].textContent !== "") {
      validateField(name);
    }
  });
}

// this is where we handle the form submit
form.addEventListener("submit", function (event) {
  // and this stops the page from refreshing 
  event.preventDefault();
  successMessage.textContent = "";

  let allValid = true;

  // This section loops through every field and validate it
  for (let i = 0; i < fieldNames.length; i++) {
    const name = fieldNames[i];
    const isFieldValid = validateField(name);

    if (!isFieldValid) {
      allValid = false;
    }
  }

  // Making sure Only "submit" (show success message) if every single field passed
  if (allValid) {
    successMessage.textContent = "Success! Registration complete for " + fields.firstName.value.trim() + " " + fields.lastName.value.trim() + ".";
    form.reset();
  }
});
