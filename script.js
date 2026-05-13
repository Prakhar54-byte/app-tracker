document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const countEmailEl = document.getElementById('count-email');
    const countInternEl = document.getElementById('count-intern');
    
    const btnIncEmail = document.getElementById('inc-email');
    const btnDecEmail = document.getElementById('dec-email');
    
    const btnIncIntern = document.getElementById('inc-intern');
    const btnDecIntern = document.getElementById('dec-intern');
    
    const btnResetAll = document.getElementById('reset-all');

    // State Initialization
    let emails = parseInt(localStorage.getItem('appTracker_emails')) || 0;
    let interns = parseInt(localStorage.getItem('appTracker_interns')) || 0;

    // Update UI Function
    const updateUI = () => {
        countEmailEl.textContent = emails;
        countInternEl.textContent = interns;
    };

    // Save to LocalStorage Function
    const saveState = () => {
        localStorage.setItem('appTracker_emails', emails);
        localStorage.setItem('appTracker_interns', interns);
    };

    // Animation Function
    const animateValue = (element) => {
        element.style.transform = 'scale(1.2)';
        element.style.color = 'var(--accent-1)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.color = 'var(--text-primary)';
        }, 150);
    };

    // Event Listeners - Emails
    btnIncEmail.addEventListener('click', () => {
        emails++;
        updateUI();
        saveState();
        animateValue(countEmailEl);
    });

    btnDecEmail.addEventListener('click', () => {
        if (emails > 0) {
            emails--;
            updateUI();
            saveState();
            animateValue(countEmailEl);
        }
    });

    // Event Listeners - Internships
    btnIncIntern.addEventListener('click', () => {
        interns++;
        updateUI();
        saveState();
        animateValue(countInternEl);
    });

    btnDecIntern.addEventListener('click', () => {
        if (interns > 0) {
            interns--;
            updateUI();
            saveState();
            animateValue(countInternEl);
        }
    });

    // Reset Function
    btnResetAll.addEventListener('click', () => {
        if (confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
            emails = 0;
            interns = 0;
            updateUI();
            saveState();
            animateValue(countEmailEl);
            animateValue(countInternEl);
        }
    });

    // Initial Render
    updateUI();
});
