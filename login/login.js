// Toggle password visibility
const togglePassword = document.querySelector('#toggle-password');
const password = document.querySelector('#password');

togglePassword.addEventListener('click', function () {
    const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
    password.setAttribute('type', type);
    // Toggle icon src between hide and view if you have both
    this.src = type === 'password' ? '/icons/hide.png' : '/icons/view.png';
});

//Handle the login request
const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        const res = await axios.post('http://localhost:8080/api/auth/login', { email, password });
        if (res.data.success) {
            localStorage.setItem(res.data)
        }
        window.location.href = 'index.html';
    } catch (error) {
        alert("Connection failed. Please check if the backend server is running.");
    }
});