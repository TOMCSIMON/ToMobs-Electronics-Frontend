// Handle the login request
const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        // Send request to your Spring Boot backend
        const res = await axios.post('http://localhost:8080/api/auth/login', { 
            email, 
            password 
        });

        // The backend returns a JwtResponse with 'token' and 'roles'
        if (res.data && res.data.token) {
            
            // 1. Store the JWT token for future API calls
            localStorage.setItem('token', res.data.token);
            
            // 2. Store the roles (useful for conditional UI later)
            localStorage.setItem('roles', JSON.stringify(res.data.roles));

            // 3. Simple redirection to the home page
            // Use '../index.html' if your login.js is inside a subfolder
            window.location.href = '../user-homepage/user-homepage.html'; 
        }

    } catch (error) {
        // Check if the error came from the server (like 401 Unauthorized)
        if (error.response) {
            alert("Login Failed: " + (error.response.data.message || "Invalid credentials"));
        } else {
            alert("Connection failed. Please check if the Spring Boot server is running.");
        }
    }
});