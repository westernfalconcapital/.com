document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoader = document.querySelector('.btn-loader');
    const errorMessage = document.getElementById('error-message');
    const loadingOverlay = document.getElementById('loadingOverlay');

    // Correct credentials
    const CORRECT_USERNAME = 'Kathy_Kissinger2026X';
    const CORRECT_PASSWORD = 'T9#vQ!2mZ@7Lp$4R';

    // Make entire checkbox label clickable
    const checkboxLabel = document.querySelector('.checkbox');
    if (checkboxLabel && rememberMeCheckbox) {
        checkboxLabel.addEventListener('click', function(e) {
            // Prevent double-toggle if clicking the checkbox directly
            if (e.target !== rememberMeCheckbox) {
                rememberMeCheckbox.checked = !rememberMeCheckbox.checked;
            }
        });
    }

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            // Show button loading state
            submitBtn.classList.add('loading');
            btnText.style.opacity = '0';
            btnLoader.classList.add('active');
            errorMessage.classList.remove('show');

            // Simulate API delay
            setTimeout(() => {
                if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
                    // Show full screen loader (PERFECTLY CENTERED)
                    if (loadingOverlay) {
                        loadingOverlay.classList.add('show');
                    }
                    
                    // Redirect after 2 seconds
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 2000);
                } else {
                    // Show error
                    submitBtn.classList.remove('loading');
                    btnText.style.opacity = '1';
                    btnLoader.classList.remove('active');
                    
                    errorMessage.textContent = '❌ Invalid username or password!';
                    errorMessage.classList.add('show');
                    
                    // Clear inputs
                    usernameInput.value = '';
                    passwordInput.value = '';
                }
            }, 1500);
        });
    }
});
