const inputs = document.querySelectorAll('.otp-field');

inputs.forEach((input, index) => {
    // Handle typing: Move to next box
    input.addEventListener('input', (e) => {
        if (e.target.value.length > 1) {
            e.target.value = e.target.value.slice(0, 1);
        }
        if (e.target.value !== "" && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });

    // Handle backspace: Move to previous box
    input.addEventListener('keydown', (e) => {
        if (e.key === "Backspace" && e.target.value === "" && index > 0) {
            inputs[index - 1].focus();
        }
    });
});

// Email setting in otp page with Asterik
document.addEventListener('DOMContentLoaded', () => {

    const email = sessionStorage.getItem('pendingEmail');
    const displayElement = document.getElementById('display-email');

    if(email) {
        displayElement.textContent = maskEmail(email);
    }else{
        displayElement.textContent = 'your Email';
    }
})

function maskEmail(email) {
    const[user, domain] = email.split('@');

    if(user.length < 3) return email;
    
    const maskedUser = user.substring(0, 3) + "*".repeat(user.length - 1);
    return `${maskedUser}@${domain}`;
}

// sending the otpForm to backend to verify

const otpForm = document.getElementById('otp-form');

otpForm.addEventListener('submit', async (e) =>{

    e.preventDefault();

    const inputs = document.querySelectorAll('.otp-field');
    let otpValue = "";
    inputs.forEach(input =>{
        otpValue += input.value;
    })

    const email = sessionStorage.getItem('pendingEmail');

    const requestData = {
        otp : otpValue,
        email : email,
       
    };

    try {
        
        const res = await axios.post('http://localhost:8080/api/auth/otp/request', requestData);
        if(res.status === 200) {
            const toast = document.getElementById('success-toast');
            toast.style.display = 'block';
            otpForm.reset();

            setTimeout(() => {
                window.location.href = 'login.html';
            },3000);
        }
    } catch (error) {
        console.error("Verification failed:", error);
        alert(error.response?.data?.message || "Invalid OTP. Please try again.");
    }
})