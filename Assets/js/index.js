document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    const btnText = document.querySelector('.btn-text');
    const btnLoader = document.querySelector('.loader');

    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show button loader immediately
            btnText.style.opacity = '0';
            btnLoader.classList.add('active');
            
            // Show full-screen loader after 500ms
            setTimeout(() => {
                showFullScreenLoader();
            }, 500);
        });
    }

    function showFullScreenLoader() {
        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'loading-overlay active';
        overlay.innerHTML = `
            <div class="loader-big"></div>
            <div class="loading-text">Redirecting to Login...</div>
        `;
        
        document.body.appendChild(overlay);
        
        // Redirect after 2.5 seconds
        setTimeout(() => {
            window.location.href = 'login.html'; // Make sure login.html exists
        }, 2500);
    }
});
