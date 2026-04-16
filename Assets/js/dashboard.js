document.addEventListener("DOMContentLoaded", function() {
    const loader = document.getElementById("loader");
    const dashboardContainer = document.getElementById("dashboard-container");
    const eyeBtn = document.getElementById("eye-btn");
    const withdrawBtn = document.getElementById("withdraw-btn");
    const popupOverlay = document.getElementById("popup-overlay");
    const okBtn = document.getElementById("ok-btn");
    const usdBalance = document.getElementById("usd-balance");
    const btcBalance = document.getElementById("btc-balance");
    
    let balanceHidden = false;

    // Hide loader and show dashboard
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
                if (dashboardContainer) {
                    dashboardContainer.style.opacity = "1";
                    dashboardContainer.style.transform = "translateY(0)";
                }
            }, 300);
        }
    }, 2000);

    // Eye toggle functionality
    if (eyeBtn) {
        eyeBtn.addEventListener("click", function() {
            balanceHidden = !balanceHidden;
            
            if (balanceHidden) {
                if (usdBalance) usdBalance.textContent = "********";
                if (usdBalance) usdBalance.classList.add("hidden");
                if (btcBalance) btcBalance.textContent = "********";
                if (btcBalance) btcBalance.classList.add("hidden");
                eyeBtn.innerHTML = '<i class="fas fa-eye"></i>';
            } else {
                if (usdBalance) usdBalance.textContent = "$170,000.00";
                if (usdBalance) usdBalance.classList.remove("hidden");
                if (btcBalance) btcBalance.innerHTML = '≈ 2.49 <i class="fa-brands fa-bitcoin"></i>';
                if (btcBalance) btcBalance.classList.remove("hidden");
                eyeBtn.innerHTML = '<i class="fas fa-eye-slash"></i>';
            }
        });
    }

    // Function to open popup with ease-in
    function openPopup() {
        if (popupOverlay) {
            popupOverlay.style.display = "flex";
            // Small delay to ensure display:flex is applied before adding active class for transition
            setTimeout(() => {
                popupOverlay.classList.add("active");
            }, 10);
            document.body.style.overflow = "hidden"; // Prevent body scrolling
        }
    }

    // Function to close popup with ease-out
    function closePopup() {
        if (popupOverlay) {
            popupOverlay.classList.remove("active");
            // Wait for transition to finish before hiding display
            setTimeout(() => {
                popupOverlay.style.display = "none";
            }, 400); // Matches CSS transition duration
            document.body.style.overflow = "auto"; // Restore body scrolling
        }
    }

    // Withdraw button functionality
    if (withdrawBtn) {
        withdrawBtn.addEventListener("click", openPopup);
    }

    // Close popup via OK button
    if (okBtn) {
        okBtn.addEventListener("click", closePopup);
    }

    // Close popup on overlay click
    if (popupOverlay) {
        popupOverlay.addEventListener("click", function(e) {
            if (e.target === popupOverlay) {
                closePopup();
            }
        });
    }

    // Add smooth entrance animation to dashboard
    if (dashboardContainer) {
        dashboardContainer.style.opacity = "0";
        dashboardContainer.style.transform = "translateY(20px)";
        dashboardContainer.style.transition = "all 0.5s ease";
    }
});
