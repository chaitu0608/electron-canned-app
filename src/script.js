// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the app
    initializeApp();
});

function initializeApp() {
    // Display platform information
    displayPlatformInfo();
    
    // Set up interactive elements
    setupClickCounter();
    setupTimer();
    
    // Add some initial styling effects
    addInitialEffects();
}

function displayPlatformInfo() {
    // Get platform information from Electron
    const platform = process.platform;
    const electronVersion = process.versions.electron;
    const nodeVersion = process.versions.node;
    
    // Update the DOM elements
    document.getElementById('platform').textContent = formatPlatformName(platform);
    document.getElementById('electron-version').textContent = electronVersion;
    document.getElementById('node-version').textContent = nodeVersion;
}

function formatPlatformName(platform) {
    const platformNames = {
        'win32': 'Windows',
        'darwin': 'macOS',
        'linux': 'Linux'
    };
    return platformNames[platform] || platform;
}

function setupClickCounter() {
    const clickButton = document.getElementById('click-me');
    const clickCountElement = document.getElementById('click-count');
    let clickCount = 0;
    
    clickButton.addEventListener('click', function() {
        clickCount++;
        clickCountElement.textContent = `Click count: ${clickCount}`;
        
        // Add a visual feedback
        clickButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            clickButton.style.transform = 'scale(1)';
        }, 100);
        
        // Change button text occasionally
        if (clickCount === 5) {
            clickButton.textContent = 'Keep Going!';
        } else if (clickCount === 10) {
            clickButton.textContent = 'Amazing!';
        } else if (clickCount === 20) {
            clickButton.textContent = 'Incredible!';
        }
    });
}

function setupTimer() {
    const timeElement = document.getElementById('current-time');
    const toggleButton = document.getElementById('toggle-timer');
    let timerInterval = null;
    let isRunning = false;
    
    // Initial time display
    updateTime();
    
    // Toggle timer functionality
    toggleButton.addEventListener('click', function() {
        if (isRunning) {
            stopTimer();
        } else {
            startTimer();
        }
    });
    
    function startTimer() {
        isRunning = true;
        toggleButton.textContent = 'Stop Timer';
        timerInterval = setInterval(updateTime, 1000);
    }
    
    function stopTimer() {
        isRunning = false;
        toggleButton.textContent = 'Start Timer';
        clearInterval(timerInterval);
    }
    
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        timeElement.textContent = timeString;
    }
}


function addInitialEffects() {
    // Add a subtle animation to cards when they come into view
    const cards = document.querySelectorAll('.card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Add some utility functions for potential future use
function showNotification(message) {
    // Simple notification system
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Example: Show a welcome notification after 2 seconds
setTimeout(() => {
    showNotification('Welcome to your Electron app! 🎉');
}, 2000);
