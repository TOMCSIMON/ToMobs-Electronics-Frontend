const signupForm = document.getElementById("signup-form");

const showError = (inputId, message) => {
    const inputField = document.getElementById(inputId);
    const errorSpan = document.getElementById(`${inputId}-error`);

    inputField.classList.add('error-border');
    errorSpan.innerText = message;
};

const clearErrors = () => {
    document.querySelectorAll('.error-message').forEach(span => span.innerText = "");
    document.querySelectorAll('input').forEach(input => input.classList.remove('error-border'));
};

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    let isValid = true;

    const name = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const phoneNumber = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (name.length < 3) {
        showError('username', 'Username must be at least 3 characters.');
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('email', 'Please enter a valid email.');
        isValid = false;
    }

    if (phoneNumber.length > 0 && !/^\d{10,15}$/.test(phoneNumber)) {
        showError('phone', 'Phone number must contain 10 to 15 digits.');
        isValid = false;
    }

    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/;
    if (!passwordRegex.test(password)) {
        showError('password', 'Password must be 6-16 characters and include at least one number and one special character.');
        isValid = false;
    }

    if (password !== confirmPassword) {
        showError('confirm-password', 'Passwords do not match.');
        isValid = false;
    }

    if (!isValid) return;

    try {
        
        const userData = {name, email, phoneNumber, password};
        const res = await axios.post('http://localhost:8080/api/v1/users/signup', userData);

        if(res.status === 202) {

            sessionStorage.setItem('pendingEmail', email);
            
            const toast = document.getElementById('success-toast');
            toast.style.display = 'block';
            signupForm.reset();

            setTimeout(() => {
                window.location.href = 'otp-verification.html';
            },3000);
        }

    }catch (error) {
        
        console.error("Signup Error:", error);

        if (error.response) {
            
            const status = error.response.status;
            const serverMessage = error.response.data.message || "Something went wrong";

            if (status === 400) {

                if (serverMessage.toLowerCase().includes("email")) {
                    showError('email', 'This email is already registered.');
                } else {
                    alert("Validation Error: " + serverMessage);
                }
            } else if (status === 409) {       
                showError('email', 'Email already exists.');
            } else {
                alert("Server Error: " + serverMessage);
            }

        } else if (error.request) {
            alert("Connection failed. Please check if the backend server is running.");
        } else {
            alert("Error: " + error.message);
        }
    }
});

// Function to toggle password visibility
function setupPasswordToggle(toggleId, inputId) {
    const toggleIcon = document.getElementById(toggleId);
    const passwordInput = document.getElementById(inputId);

    // Paths to your icons
    const hideIcon = "/icons/hide.png";  // Eye with a slash (Hidden)
    const viewIcon = "/icons/view.png";  // Eye open (Visible) - Change name if needed

    toggleIcon.addEventListener('click', () => {
        // Toggle the type attribute
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Toggle the image icon src
        toggleIcon.src = type === 'password' ? hideIcon : viewIcon;
    });
}

// Initialize for both fields
setupPasswordToggle('toggle-password', 'password');
setupPasswordToggle('toggle-confirm-password', 'confirm-password');