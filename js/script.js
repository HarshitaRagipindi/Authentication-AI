// Authentication App
class AuthApp {
    constructor() {
        this.currentForm = 'login';
        this.users = this.loadUsers();
        this.initElements();
        this.bindEvents();
        this.loadTheme();
    }

    initElements() {
        // Forms
        this.loginForm = document.getElementById('loginForm');
        this.signupForm = document.getElementById('signupForm');
        this.forgotPasswordForm = document.getElementById('forgotPasswordForm');
        
        // Form elements
        this.loginFormElement = document.getElementById('loginFormElement');
        this.signupFormElement = document.getElementById('signupFormElement');
        this.forgotPasswordFormElement = document.getElementById('forgotPasswordFormElement');
        
        // Theme toggle
        this.themeToggle = document.getElementById('themeToggle');
        
        // Toast
        this.toast = document.getElementById('toast');
    }

    bindEvents() {
        // Form submissions
        this.loginFormElement.addEventListener('submit', (e) => this.handleLogin(e));
        this.signupFormElement.addEventListener('submit', (e) => this.handleSignup(e));
        this.forgotPasswordFormElement.addEventListener('submit', (e) => this.handleForgotPassword(e));
        
        // Form switching
        document.getElementById('showSignup').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchForm('signup');
        });
        
        document.getElementById('showLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchForm('login');
        });
        
        document.getElementById('backToLogin').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchForm('login');
        });
        
        document.getElementById('showForgotPassword').addEventListener('click', (e) => {
            e.preventDefault();
            this.switchForm('forgot');
        });
        
        // Password toggles
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', () => this.togglePassword(btn));
        });
        
        // Real-time validation
        document.getElementById('signupPassword').addEventListener('input', (e) => {
            this.checkPasswordStrength(e.target.value);
        });
        
        document.getElementById('signupConfirmPassword').addEventListener('input', (e) => {
            this.validatePasswordMatch();
        });
        
        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        
        // Input validation on blur
        this.setupInputValidation();
    }

    // Form Switching
    switchForm(formType) {
        this.loginForm.classList.remove('active');
        this.signupForm.classList.remove('active');
        this.forgotPasswordForm.classList.remove('active');
        
        if (formType === 'login') {
            this.loginForm.classList.add('active');
        } else if (formType === 'signup') {
            this.signupForm.classList.add('active');
        } else if (formType === 'forgot') {
            this.forgotPasswordForm.classList.add('active');
        }
        
        this.currentForm = formType;
        this.clearAllErrors();
    }

    // Password Toggle
    togglePassword(btn) {
        const targetId = btn.dataset.target;
        const input = document.getElementById(targetId);
        
        if (input.type === 'password') {
            input.type = 'text';
            btn.textContent = '🙈';
        } else {
            input.type = 'password';
            btn.textContent = '👁️';
        }
    }

    // Password Strength
    checkPasswordStrength(password) {
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;
        
        strengthBar.className = 'strength-bar';
        
        if (strength <= 1) {
            strengthBar.classList.add('weak');
            strengthText.textContent = 'Weak password';
        } else if (strength <= 3) {
            strengthBar.classList.add('medium');
            strengthText.textContent = 'Medium password';
        } else {
            strengthBar.classList.add('strong');
            strengthText.textContent = 'Strong password';
        }
    }

    // Validation
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    validatePassword(password) {
        return password.length >= 6;
    }

    validatePasswordMatch() {
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        const errorEl = document.getElementById('signupConfirmPasswordError');
        
        if (confirmPassword && password !== confirmPassword) {
            errorEl.textContent = 'Passwords do not match';
            return false;
        } else {
            errorEl.textContent = '';
            return true;
        }
    }

    showError(inputId, message) {
        const input = document.getElementById(inputId);
        const errorEl = document.getElementById(inputId + 'Error');
        
        input.classList.add('error');
        errorEl.textContent = message;
        input.parentElement.classList.add('shake');
        
        setTimeout(() => {
            input.parentElement.classList.remove('shake');
        }, 300);
    }

    clearError(inputId) {
        const input = document.getElementById(inputId);
        const errorEl = document.getElementById(inputId + 'Error');
        
        input.classList.remove('error');
        errorEl.textContent = '';
    }

    clearAllErrors() {
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('input').forEach(input => input.classList.remove('error'));
    }

    setupInputValidation() {
        // Email validation
        ['loginEmail', 'signupEmail', 'forgotEmail'].forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('blur', () => {
                    if (input.value && !this.validateEmail(input.value)) {
                        this.showError(id, 'Please enter a valid email');
                    } else {
                        this.clearError(id);
                    }
                });
            }
        });
    }

    // Handle Login
    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        let isValid = true;
        
        if (!this.validateEmail(email)) {
            this.showError('loginEmail', 'Please enter a valid email');
            isValid = false;
        }
        
        if (!password) {
            this.showError('loginPassword', 'Password is required');
            isValid = false;
        }
        
        if (!isValid) return;
        
        // Check credentials
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            if (rememberMe) {
                localStorage.setItem('rememberedUser', email);
            }
            this.showToast(`Welcome back, ${user.name}!`, 'success');
            setTimeout(() => {
                this.loginFormElement.reset();
            }, 1500);
        } else {
            this.showToast('Invalid email or password', 'error');
        }
    }

    // Handle Signup
    handleSignup(e) {
        e.preventDefault();
        
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;
        
        let isValid = true;
        
        if (!name || name.length < 2) {
            this.showError('signupName', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        if (!this.validateEmail(email)) {
            this.showError('signupEmail', 'Please enter a valid email');
            isValid = false;
        }
        
        if (!this.validatePassword(password)) {
            this.showError('signupPassword', 'Password must be at least 6 characters');
            isValid = false;
        }
        
        if (password !== confirmPassword) {
            this.showError('signupConfirmPassword', 'Passwords do not match');
            isValid = false;
        }
        
        if (!isValid) return;
        
        // Check if user exists
        if (this.users.find(u => u.email === email)) {
            this.showToast('Email already registered', 'error');
            return;
        }
        
        // Register user
        const newUser = { name, email, password };
        this.users.push(newUser);
        this.saveUsers();
        
        this.showToast('Account created successfully!', 'success');
        setTimeout(() => {
            this.signupFormElement.reset();
            this.switchForm('login');
        }, 1500);
    }

    // Handle Forgot Password
    handleForgotPassword(e) {
        e.preventDefault();
        
        const email = document.getElementById('forgotEmail').value;
        
        if (!this.validateEmail(email)) {
            this.showError('forgotEmail', 'Please enter a valid email');
            return;
        }
        
        const user = this.users.find(u => u.email === email);
        
        if (user) {
            this.showToast('Password reset link sent to your email!', 'success');
            setTimeout(() => {
                this.forgotPasswordFormElement.reset();
                this.switchForm('login');
            }, 2000);
        } else {
            this.showToast('Email not found', 'error');
        }
    }

    // Toast Notification
    showToast(message, type = 'success') {
        this.toast.textContent = message;
        this.toast.className = `toast ${type}`;
        
        setTimeout(() => this.toast.classList.add('show'), 100);
        
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }

    // LocalStorage
    loadUsers() {
        const saved = localStorage.getItem('authUsers');
        return saved ? JSON.parse(saved) : [];
    }

    saveUsers() {
        localStorage.setItem('authUsers', JSON.stringify(this.users));
    }

    // Theme
    loadTheme() {
        const theme = localStorage.getItem('authTheme') || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        this.themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        this.themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('authTheme', newTheme);
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    new AuthApp();
});
