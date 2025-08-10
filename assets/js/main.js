// Main JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    // Toggle mobile navigation menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('open');
    });

    // Newsletter subscription (mock function)
    window.subscribeNewsletter = function() {
        const email = document.getElementById('newsletter-email').value;
        if (email) {
            alert(`Subscribed successfully with email: ${email}`);
        } else {
            alert('Please enter a valid email address.');
        }
    };

    // Additional JS functionality can be added here
});

// Password visibility toggle
function togglePassword(inputId) {
    const passwordInput = document.getElementById(inputId);
    const eyeIcon = document.getElementById(inputId + '-eye');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
}

// Load saved credentials on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on login page and load saved credentials
    const emailPhoneInput = document.getElementById('email-phone');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('remember-me');
    
    if (emailPhoneInput && passwordInput && rememberMeCheckbox) {
        const savedCredentials = localStorage.getItem('bihhsCredentials');
        if (savedCredentials) {
            const { emailPhone, password } = JSON.parse(savedCredentials);
            emailPhoneInput.value = emailPhone;
            passwordInput.value = password;
            rememberMeCheckbox.checked = true;
        }
    }
});

// Enhanced validation functions
function validateFullName(name) {
    const nameRegex = /^[A-Za-z\s]+$/;
    return nameRegex.test(name) && name.length <= 25;
}

function validatePhone(phone) {
    const phoneRegex = /^03[0-9]{9}$/;
    return phoneRegex.test(phone) && phone.length === 11;
}

function validatePassword(password) {
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;
    return passwordRegex.test(password);
}

function validateEmailOrPhone(input) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^03[0-9]{9}$/;
    return emailRegex.test(input) || phoneRegex.test(input);
}

// Form handling functions
function handleLogin(event) {
    event.preventDefault();
    
    const emailPhone = document.getElementById('email-phone').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Enhanced validation
    if (!emailPhone || !password) {
        alert('Please fill in all fields.');
        return;
    }
    
    if (!validateEmailOrPhone(emailPhone)) {
        alert('Please enter a valid email address or phone number (11 digits starting with 03).');
        return;
    }
    
    // Save credentials if remember me is checked
    if (rememberMe) {
        localStorage.setItem('bihhsCredentials', JSON.stringify({
            emailPhone: emailPhone,
            password: password
        }));
    } else {
        localStorage.removeItem('bihhsCredentials');
    }
    
    // Simulate login process
    alert('Login successful! Redirecting to dashboard...');
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
}

function handleSignup(event, userType) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const password = formData.get('password');
    const confirmPassword = formData.get('confirm-password');
    
    // Enhanced validation
    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }
    
    if (!validatePassword(password)) {
        alert('Password must be at least 6 characters long and contain at least one letter and one number.');
        return;
    }
    
    // Validate specific fields based on user type
    if (userType === 'farm-owner') {
        const fullName = formData.get('full-name');
        const phone = formData.get('phone');
        const farmName = formData.get('farm-name');
        
        if (!validateFullName(fullName)) {
            alert('Full name must contain only letters and spaces, and be maximum 25 characters.');
            return;
        }
        
        if (!validatePhone(phone)) {
            alert('Phone number must be exactly 11 digits starting with 03.');
            return;
        }
        
        if (farmName.length > 25) {
            alert('Farm name must be maximum 25 characters.');
            return;
        }
    } else if (userType === 'cattle-company') {
        const companyName = formData.get('company-name');
        const contactPerson = formData.get('contact-person');
        const phone = formData.get('phone');
        
        if (companyName.length > 25) {
            alert('Company name must be maximum 25 characters.');
            return;
        }
        
        if (!validateFullName(contactPerson)) {
            alert('Contact person name must contain only letters and spaces, and be maximum 25 characters.');
            return;
        }
        
        if (!validatePhone(phone)) {
            alert('Phone number must be exactly 11 digits starting with 03.');
            return;
        }
    }
    
    // Simulate registration process
    alert(`${userType === 'farm-owner' ? 'Farm Owner' : 'Cattle Company'} registration successful! Redirecting to dashboard...`);
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
}
