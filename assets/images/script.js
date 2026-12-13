
const registrationForm = document.getElementById("registrationForm");

const successModal = document.getElementById("successModal");

const successText = document.getElementById("successText");

const registrationID = document.getElementById("registrationID");

const closeModal = document.getElementById("closeModal");


// Generate a unique registration ID
function generateRegistrationID() {

    const randomNumber = Math.floor(10000 + Math.random() * 90000);

    return "SAVEETHA2026-" + randomNumber;
}


// Handle form submission
registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    const studentName = document
        .getElementById("studentName")
        .value.trim();

    const studentClass = document
        .getElementById("studentClass")
        .value;

    const section = document
        .getElementById("section")
        .value.trim();

    const rollNumber = document
        .getElementById("rollNumber")
        .value.trim();

    const phone = document
        .getElementById("phone")
        .value.trim();

    const program = document
        .getElementById("program")
        .value;


    // Validate name
    if (studentName.length < 2) {
        alert("Please enter a valid student name.");
        return;
    }

    // Validate phone number
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // Validate section
    if (!/^[a-zA-Z]+$/.test(section)) {
        alert("Please enter a valid section.");
        return;
    }

    // Validate roll number
    if (!/^[a-zA-Z0-9-]+$/.test(rollNumber)) {
        alert("Please enter a valid roll number.");
        return;
    }


    // Create registration ID
    const newRegistrationID = generateRegistrationID();


    // Display success information
    successText.textContent =
        `Congratulations ${studentName}! Your registration for ${program}, ${studentClass}, Section ${section} has been completed successfully.`;

    registrationID.textContent =
        "Registration ID: " + newRegistrationID;


    // Open success popup
    successModal.classList.add("show");


    // Reset registration form
    registrationForm.reset();

});


// Close popup
closeModal.addEventListener("click", function() {

    successModal.classList.remove("show");

});


// Close popup when clicking outside
successModal.addEventListener("click", function(event) {

    if (event.target === successModal) {
        successModal.classList.remove("show");
    }

});


// Close popup using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        successModal.classList.remove("show");
    }

});
