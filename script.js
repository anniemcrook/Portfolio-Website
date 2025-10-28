/**
 * Portfolio Script: Handles global UI interactions (Light/Dark Mode) and
 * client-side Contact Form validation logic.
 */

// Executes a function once the entire window has finished loading resources
window.onload = function () {
  console.log("Hello from JavaScript! Script loaded successfully.");
};

// ----- DARK MODE -----

/**
 * Toggles the 'dark-mode' class on the body element.
 * This switches the site's theme based on CSS rules defined in style.css.
 */
function toggleTheme() {
  const element = document.body;
  element.classList.toggle("dark-mode");
}

// ----- FORM VALIDATION SETUP -----

// Global references to the main form elements
const messageBox = document.getElementById("message-box");
const form = document.getElementById("contact-form");

// Input fields
const firstName = document.getElementById("input-first-name");
const lastName = document.getElementById("input-last-name");
const email = document.getElementById("input-email");
const confirmEmail = document.getElementById("confirm-email");
const phoneNumber = document.getElementById("input-phone-number");
const projectDetails = document.getElementById("input-project-details");
const dateSelector = document.getElementById("date-selector");
const duration = document.getElementById("input-duration");

// Group containers for radio buttons and checkboxes
const radioGroup = document.getElementById("radio-group-container");
const checkboxGroup = document.getElementById("checkbox-group-container");

// ----- FORM SUBMISSION SUMMARY POP-UP SETUP (MODAL) -----

// A constant email to display in the modal summary "To:" field
const CONTACT_EMAIL = "250291988@aston.ac.uk";

/**
 * Collects and formats validated form data, then shows the Bootstrap modal.
 */
const showSummaryModal = () => {
  // Collect all validated data
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const emailValue = email.value.trim();
  const phoneNumberValue = phoneNumber.value.trim();
  const projectDetailsValue = projectDetails.value.trim();
  const dateSelectorValue = dateSelector.value.trim();
  const durationValue = duration.value.trim();

  // Format the summary content using Bootstrap styling classes
  const summaryHTML = `
    <p class="mb-2"><strong>To:</strong> <span class="text-primary font-weight-bold">${CONTACT_EMAIL}</span></p>
    <hr class="my-2">
    <p class="mb-1"><strong>Name:</strong> ${firstNameValue} ${lastNameValue}</p>
    <p class="mb-1"><strong>Email:</strong> ${emailValue}</p>
    <p class="mb-1"><strong>Phone Number:</strong> ${phoneNumberValue}</p>
    <p class="mb-1"><strong>Requested Start Date:</strong> ${dateSelectorValue}</p>
    <p class="mb-1"><strong>Expected Duration:</strong> ${durationValue}</p>
    <p class="mb-1"><strong>Project Details:</strong></p>
    <div class="p-2 border rounded bg-light">${projectDetailsValue}</div>`;

  // Insert the summary content into the modal body element
  const modalBodyContent = document.getElementById("form-submission-modal");
  if (modalBodyContent) {
    modalBodyContent.innerHTML = summaryHTML;
  }

  // Use the Bootstrap JavaScript method to show the modal
  if (typeof $ !== "undefined" && $.fn.modal) {
    $("#form-modal").modal("show");
  } else {
    console.error("jQuery/Bootstrap is not loaded. Cannot display modal.");
  }
};

/**
 * Attaches a submit event listener to the contact form.
 * Prevents default form submission to handle validation client-side.
 */
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevents the form from submitting before validating

  validateInputs();
});

/**
 * Displays a custom success or error message in the message box element.
 * @param {string} message - The text content to display.
 * @param {boolean} isSuccess - True for success styling (green), false for error styling (red).
 */
const displayMessage = (message, isSuccess) => {
  if (!messageBox) {
    console.error("Message box element with ID 'messageBox' not found.");
    return;
  }

  // Clear previous content and reset classes for a fresh state
  messageBox.innerHTML = "";
  messageBox.className = "message-box-base";

  // Add content to the box
  messageBox.innerHTML = `<p class="font-semibold">${message}</p>`;

  // Apply success or error specific styling classes
  if (isSuccess) {
    messageBox.classList.add("success-message");
  } else {
    messageBox.classList.add("error-message");
  }
};

/**
 * Applies error state styling and displays the feedback message for a single input element.
 * @param {HTMLElement} element - The input element (e.g., inputFirstName).
 * @param {string} message - The error message to show.
 */
const setInvalid = (element, message) => {
  const formCheck = element.parentElement;
  const errorDisplay = formCheck.querySelector(".invalid-feedback");

  errorDisplay.innerText = message;
  errorDisplay.style.display = "block"; // Show the message

  element.classList.add("is-invalid"); // Add error border
  element.classList.remove("is-valid"); // Clean up success class
};

/**
 * Applies valid state styling and hides the feedback message for a single input element.
 * @param {HTMLElement} element - The input element.
 */
const setValid = (element) => {
  const formCheck = element.parentElement;
  const errorDisplay = formCheck.querySelector(".invalid-feedback");

  errorDisplay.innerText = "";
  errorDisplay.style.display = "none"; // Hide the message

  element.classList.remove("is-invalid"); // Clean up error class
  element.classList.add("is-valid"); // Add success class
};

/**
 * Applies error state styling and displays the feedback message for a radio/checkbox group.
 * Groups are handled differently since the error message is not a direct sibling of an input.
 * @param {HTMLElement} groupContainer - The parent element holding the group.
 * @param {string} feedbackElementId - The ID of the specific feedback <div>.
 * @param {string} message - The error message to show.
 */
const setGroupInvalid = (groupContainer, feedbackElementId, message) => {
  const errorDisplay = document.getElementById(feedbackElementId);
  errorDisplay.innerText = message;
  errorDisplay.style.display = "block";
  groupContainer.classList.add("group-invalid"); // Placeholder class for container styling
};

/**
 * Applies valid state styling and hides the feedback message for a radio/checkbox group.
 * @param {HTMLElement} groupContainer - The parent element holding the group.
 * @param {string} feedbackElementId - The ID of the specific feedback <div>.
 */
const setGroupValid = (groupContainer, feedbackElementId) => {
  const errorDisplay = document.getElementById(feedbackElementId);
  errorDisplay.innerText = "";
  errorDisplay.style.display = "none";
  groupContainer.classList.remove("group-invalid");
};

/**
 * Checks if the provided string is a valid email format using a regular expression.
 * @param {string} email - The string to test.
 * @returns {boolean} - True if the email is valid, false otherwise.
 */
const isValidEmail = (email) => {
  const re =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; /* regex for email */
  return re.test(String(email).toLowerCase());
};

/**
 * Checks if phone number input is a valid phone number format.
 * @param {string} phoneNumber - The string to test.
 * @returns {boolean} - True is the number is valid, false otherwise.
 */
const isValidPhoneNumber = (phoneNumber) => {
  const re = /^[\s()+-]*([0-9][\s()+-]*){6,15}$/;
  return re.test(String(phoneNumber));
};

/**
 * Checks if at least one input within a named group (radio/checkbox) is checked.
 * @param {string} groupName - The 'name' attribute value of the inputs.
 * @returns {boolean} - True if at least one is checked, false otherwise.
 */
const validateGroup = (groupName) => {
  // Get all inputs with the specified name attribute
  const inputs = document.querySelectorAll(`input[name="${groupName}"]`);
  // Check if any of them are currently checked
  return Array.from(inputs).some((input) => input.checked);
};

// ----- MAIN VALIDATION LOGIC -----

/**
 * Performs sequential validation on all required form inputs.
 * Toggles validation classes and displays global error messages.
 */
const validateInputs = () => {
  let allValid = true;

  // Input values for validation
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const emailValue = email.value.trim();
  const confirmEmailValue = confirmEmail.value.trim();
  const phoneNumberValue = phoneNumber.value.trim();
  const projectDetailsValue = projectDetails.value.trim();
  const dateSelectorValue = dateSelector.value.trim();

  // Validate First Name
  if (firstNameValue === "") {
    setInvalid(firstName, "Please enter your first name");
    allValid = false;
  } else {
    setValid(firstName);
  }

  // Validate Last Name
  if (lastNameValue === "") {
    setInvalid(lastName, "Please enter your last name");
    allValid = false;
  } else {
    setValid(lastName);
  }

  // Validate Email Format
  if (emailValue === "") {
    setInvalid(email, "Please enter your email address");
    allValid = false;
  } else if (!isValidEmail(emailValue)) {
    setInvalid(email, "Please provide a valid email address");
    allValid = false;
  } else {
    setValid(email);
  }

  // Validate Email Match
  if (confirmEmailValue === "") {
    setInvalid(confirmEmail, "Please confirm your email address");
    allValid = false;
  } else if (confirmEmailValue !== emailValue) {
    setInvalid(confirmEmail, "Emails do not match");
    allValid = false;
  } else {
    setValid(confirmEmail);
  }

  // Validate Phone Number (Optional)
  if (phoneNumberValue !== "") {
    // If a value is provided, it MUST pass the format validation
    if (!isValidPhoneNumber(phoneNumberValue)) {
      setInvalid(phoneNumber, "Please enter a valid phone number.");
      allValid = false;
    } else {
      setValid(phoneNumber);
    }
  } else {
    // If the field is empty, it is considered valid (it is optional)
    setValid(phoneNumber);
  }

  // Validate Radio Group ('contact-reason')
  if (!validateGroup("contact-reason")) {
    setGroupInvalid(
      radioGroup,
      "feedback-reason",
      "Please select a primary reason for contact."
    );
    allValid = false;
  } else {
    setGroupValid(radioGroup, "feedback-reason");
  }

  // Validate Checkbox Group ('contact-method')
  if (!validateGroup("contact-method")) {
    setGroupInvalid(
      checkboxGroup,
      "feedback-method",
      "Please select at least one preferred contact method."
    );
    allValid = false;
  } else {
    setGroupValid(checkboxGroup, "feedback-method");
  }

  // Validate Project Details Textarea
  if (projectDetailsValue === "") {
    setInvalid(projectDetails, "Please leave some brief details.");
    allValid = false;
  } else {
    setValid(projectDetails);
  }

  // Validate Date Selector (Must be at least one day in the future)
  if (dateSelectorValue === "") {
    setInvalid(dateSelector, "Please select a project start date.");
    allValid = false;
  } else {
    // Check if the date is at least one day in the future
    const selectedDate = new Date(dateSelectorValue);
    // Get today's date and set its time to midnight to ensure accurate day comparison.
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // Calculate tomorrow's date by adding one day to today.
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    // Check if date selected is at least one day in the future (today + 1)
    if (selectedDate < tomorrow) {
      setInvalid(dateSelector, "Please select a date in the future.");
      allValid = false;
    } else {
      setValid(dateSelector);
    }
  }

  // Final Submission Logic
  if (allValid) {
    // Display pop-up summary modal
    showSummaryModal();
    // If successful, display message and clear form
    displayMessage("Success! Form submitted.", true);
    form.reset();
  } else {
    displayMessage(
      // If errors exist, display global error message
      "Form could not be submitted. Please complete all required sections.",
      false
    );
  }
};
