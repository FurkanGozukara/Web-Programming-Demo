const form = document.getElementById("registrationForm"); // Grab the registration form element.
const errorBox = document.getElementById("formError"); // Grab the element used to show custom error text.
const passwordInput = form.password; // Keep a direct reference to the password field.
const confirmPasswordInput = form.confirmPassword; // Keep a direct reference to the re-enter password field.
const showPasswordsToggle = form.showPasswords; // Keep a direct reference to the show-password checkbox.
const uppercasePattern = /[A-Z]/; // Regex that checks for at least one uppercase letter.

function validatePasswordUppercase() { // Validate only the custom uppercase password rule.
    if (!passwordInput.value) { // If password is empty, let native "required" handle it.
        passwordInput.setCustomValidity(""); // Clear any previous custom validation message.
        passwordInput.removeAttribute("aria-invalid"); // Remove invalid state styling/accessibility marker.
        return; // Stop because no custom rule should run on empty value.
    } // End empty-password branch.

    if (!uppercasePattern.test(passwordInput.value)) { // If no uppercase character exists.
        passwordInput.setCustomValidity("Password must include at least one uppercase letter."); // Set custom browser validation message.
        passwordInput.setAttribute("aria-invalid", "true"); // Mark the field invalid for styling/accessibility.
        return; // Stop because the field is currently invalid.
    } // End uppercase-check branch.

    passwordInput.setCustomValidity(""); // Clear custom error when rule is satisfied.
    passwordInput.removeAttribute("aria-invalid"); // Remove invalid marker when input is valid.
} // End validation helper function.

function validatePasswordMatch() { // Validate that both password fields contain the same value.
    if (!confirmPasswordInput.value) { // If confirmation is empty, let native "required" handle it.
        confirmPasswordInput.setCustomValidity(""); // Clear any previous custom mismatch message.
        confirmPasswordInput.removeAttribute("aria-invalid"); // Remove invalid marker from confirmation input.
        return; // Stop because native required should handle empty confirmation.
    } // End empty-confirmation branch.

    if (passwordInput.value !== confirmPasswordInput.value) { // If password and confirmation are different.
        confirmPasswordInput.setCustomValidity("Passwords do not match."); // Set a browser validation message for mismatched passwords.
        confirmPasswordInput.setAttribute("aria-invalid", "true"); // Mark confirmation field invalid for styling/accessibility.
        return; // Stop because confirmation is currently invalid.
    } // End mismatch branch.

    confirmPasswordInput.setCustomValidity(""); // Clear mismatch message when both fields match.
    confirmPasswordInput.removeAttribute("aria-invalid"); // Remove invalid marker when confirmation is valid.
} // End password match validator.

function revalidatePassword() { // Revalidate password and refresh custom error output.
    validatePasswordUppercase(); // Apply custom uppercase rule before reading validity state.
    validatePasswordMatch(); // Apply password match rule after checking uppercase requirement.
    const hasCustomPasswordError = passwordInput.validity.customError; // Detect only uppercase custom errors.
    const hasCustomConfirmPasswordError = confirmPasswordInput.validity.customError; // Detect only confirm-password custom errors.

    if (hasCustomPasswordError) { // If custom password rule currently fails.
        errorBox.textContent = passwordInput.validationMessage; // Show custom uppercase validation message.
        return; // Stop because error text is already set.
    } // End custom-error branch.

    if (hasCustomConfirmPasswordError) { // If password confirmation rule currently fails.
        errorBox.textContent = confirmPasswordInput.validationMessage; // Show confirmation mismatch validation message.
        return; // Stop because error text is already set.
    } // End confirmation-error branch.

    errorBox.textContent = ""; // Clear custom error text when password custom rule is valid.
} // End password revalidation helper.

function updatePasswordVisibility() { // Toggle password fields between hidden and visible text.
    const targetInputType = showPasswordsToggle.checked ? "text" : "password"; // Pick visible or hidden type from checkbox state.
    passwordInput.type = targetInputType; // Apply chosen type to main password field.
    confirmPasswordInput.type = targetInputType; // Apply chosen type to confirmation field.
} // End password visibility helper.

passwordInput.addEventListener("input", () => { // Revalidate as the user types in the password field.
    revalidatePassword(); // Re-run password checks on each keystroke.
}); // End password input event listener.

passwordInput.addEventListener("blur", () => { // Revalidate once more when the field loses focus.
    revalidatePassword(); // Ensure the latest password value is validated on blur.
}); // End password blur event listener.

confirmPasswordInput.addEventListener("input", () => { // Revalidate as the user types in the confirmation field.
    revalidatePassword(); // Re-run password checks on each confirmation keystroke.
}); // End confirmation input event listener.

confirmPasswordInput.addEventListener("blur", () => { // Revalidate once more when confirmation loses focus.
    revalidatePassword(); // Ensure the latest confirmation value is validated on blur.
}); // End confirmation blur event listener.

showPasswordsToggle.addEventListener("change", () => { // Update input visibility when show-password checkbox changes.
    updatePasswordVisibility(); // Switch both password inputs to text or password.
}); // End show-password change event listener.

form.addEventListener("submit", (event) => { // Validate the whole form when the user submits.
    revalidatePassword(); // Ensure password checks run right before form submission.

    if (!form.checkValidity()) { // If any native or custom validation rule fails.
        event.preventDefault(); // Block form submission to keep user on the form.
        form.reportValidity(); // Trigger browser validation UI/messages.

        if (passwordInput.validity.customError) { // If the password failed the custom uppercase rule.
            errorBox.textContent = passwordInput.validationMessage; // Mirror the custom message in the error box.
        } // End custom-password-error display condition.

        if (confirmPasswordInput.validity.customError) { // If the confirmation failed the custom match rule.
            errorBox.textContent = confirmPasswordInput.validationMessage; // Mirror the confirmation custom message in the error box.
        } // End custom-password-error display condition.
    } // End invalid form branch.
}); // End form submit event listener.

updatePasswordVisibility(); // Initialize password field visibility from the current checkbox state.
